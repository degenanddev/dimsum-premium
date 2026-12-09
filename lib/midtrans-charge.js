/**
 * Charge Core API dengan header X-Override-Notification (tidak didukung oleh charge() bawaan SDK).
 * @param {import('midtrans-client').CoreApi} core
 */
export async function chargeWithNotificationOverride(core, parameter, notificationUrl) {
  const baseUrl = core.apiConfig.getCoreApiBaseUrl();
  const serverKey = core.apiConfig.get().serverKey;
  /** @type {Record<string, string>} */
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Authorization: `Basic ${Buffer.from(`${serverKey}:`).toString('base64')}`,
    'User-Agent': 'dimsum-premium/1.0',
  };
  if (notificationUrl) {
    headers['X-Override-Notification'] = notificationUrl;
  }

  const response = await fetch(`${baseUrl}/v2/charge`, {
    method: 'POST',
    headers,
    body: JSON.stringify(parameter),
  });

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error(`Midtrans charge: respons bukan JSON (HTTP ${response.status})`);
  }

  if (
    data &&
    Object.prototype.hasOwnProperty.call(data, 'status_code') &&
    Number(data.status_code) >= 400 &&
    Number(data.status_code) !== 407
  ) {
    throw new Error(
      `Midtrans API error ${data.status_code}: ${data.status_message || JSON.stringify(data)}`,
    );
  }

  if (!response.ok && !data?.transaction_id) {
    throw new Error(`Midtrans charge gagal HTTP ${response.status}`);
  }

  return data;
}