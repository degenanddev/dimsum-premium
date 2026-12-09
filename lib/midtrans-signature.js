import crypto from 'crypto';

/**
 * Verifikasi signature Midtrans (SHA512).
 * Urutan: order_id + status_code + gross_amount + key
 * @param {{ orderId: string, statusCode: string, grossAmount: string, signatureKey: string, secretKeys: string[] }} params
 */
export function verifyMidtransSignature({
  orderId,
  statusCode,
  grossAmount,
  signatureKey,
  secretKeys,
}) {
  if (!signatureKey || !orderId || statusCode === undefined || grossAmount === undefined) {
    return false;
  }
  const payload = `${orderId}${statusCode}${grossAmount}`;

  for (const key of secretKeys) {
    if (!key) continue;
    const expected = crypto.createHash('sha512').update(payload + key).digest('hex');
    try {
      const a = Buffer.from(expected, 'utf8');
      const b = Buffer.from(signatureKey, 'utf8');
      if (a.length !== b.length) continue;
      if (crypto.timingSafeEqual(a, b)) return true;
    } catch {
      // length mismatch
    }
  }
  return false;
}