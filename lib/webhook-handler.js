import { createCoreApi, getSignatureSecretKeys } from './midtrans-client.js';
import { verifyMidtransSignature } from './midtrans-signature.js';

const processedNotifications = new Set();
const MAX_CACHE = 5000;

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

function cacheKey(payload) {
  return `${payload.order_id}:${payload.status_code}:${payload.transaction_status}`;
}

export async function handleMidtransWebhook(req, res) {
  if (req.method !== 'POST') {
    return json(res, 405, { error: 'Method not allowed' });
  }

  let body = req.body;
  if (!body && req.on) {
    body = await new Promise((resolve, reject) => {
      let data = '';
      req.on('data', (chunk) => {
        data += chunk;
      });
      req.on('end', () => {
        try {
          resolve(data ? JSON.parse(data) : {});
        } catch (e) {
          reject(e);
        }
      });
      req.on('error', reject);
    });
  }

  const {
    order_id: orderId,
    status_code: statusCode,
    gross_amount: grossAmount,
    signature_key: signatureKey,
    transaction_status: transactionStatus,
  } = body || {};

  const validSig = verifyMidtransSignature({
    orderId,
    statusCode: String(statusCode ?? ''),
    grossAmount: String(grossAmount ?? ''),
    signatureKey,
    secretKeys: getSignatureSecretKeys(),
  });

  if (!validSig) {
    console.warn(
      JSON.stringify({
        event: 'webhook_rejected',
        reason: 'invalid_signature',
        order_id: orderId,
      }),
    );
    return json(res, 401, { error: 'Invalid signature' });
  }

  const key = cacheKey(body);
  if (processedNotifications.has(key)) {
    console.log(
      JSON.stringify({
        event: 'webhook_duplicate',
        order_id: orderId,
        transaction_status: transactionStatus,
      }),
    );
    return json(res, 200, { message: 'Already processed' });
  }

  try {
    const core = createCoreApi();
    const status = await core.transaction.status(orderId);

    processedNotifications.add(key);
    if (processedNotifications.size > MAX_CACHE) {
      const first = processedNotifications.values().next().value;
      processedNotifications.delete(first);
    }

    console.log(
      JSON.stringify({
        event: 'webhook_processed',
        order_id: orderId,
        status_code: statusCode,
        transaction_status: status.transaction_status,
        gross_amount: grossAmount,
      }),
    );

    return json(res, 200, {
      message: 'OK',
      verified_status: status.transaction_status,
    });
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'webhook_status_check_failed',
        order_id: orderId,
        message: err.message,
      }),
    );
    return json(res, 502, { error: 'Status verification failed' });
  }
}