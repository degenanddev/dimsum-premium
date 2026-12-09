import { createCoreApi } from './midtrans-client.js';

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

export async function handleOrderStatus(req, res, orderId) {
  if (req.method !== 'GET') {
    return json(res, 405, { error: 'Method not allowed' });
  }

  if (!orderId || !/^DSP-[A-Z0-9-]+$/i.test(orderId)) {
    return json(res, 400, { error: 'Order ID tidak valid' });
  }

  if (!process.env.MIDTRANS_SERVER_KEY) {
    return json(res, 500, { error: 'Konfigurasi pembayaran belum lengkap' });
  }

  try {
    const core = createCoreApi();
    const status = await core.transaction.status(orderId);
    return json(res, 200, {
      order_id: status.order_id,
      transaction_status: status.transaction_status,
      fraud_status: status.fraud_status,
      gross_amount: status.gross_amount,
      payment_type: status.payment_type,
      transaction_time: status.transaction_time,
      settlement_time: status.settlement_time,
    });
  } catch (err) {
    if (err.httpStatusCode === 404) {
      return json(res, 404, { error: 'Transaksi tidak ditemukan' });
    }
    console.error(
      JSON.stringify({
        event: 'order_status_failed',
        order_id: orderId,
        message: err.message,
      }),
    );
    return json(res, 502, { error: 'Gagal memeriksa status' });
  }
}