import crypto from 'crypto';
import { describe, expect, it } from 'vitest';
import { verifyMidtransSignature } from './midtrans-signature.js';

function sign(orderId, statusCode, grossAmount, key) {
  return crypto
    .createHash('sha512')
    .update(`${orderId}${statusCode}${grossAmount}${key}`)
    .digest('hex');
}

describe('verifyMidtransSignature', () => {
  it('menerima signature dengan Signature Secret Key', () => {
    const orderId = 'DSP-TEST-1';
    const statusCode = '200';
    const grossAmount = '35000.00';
    const secret = 'test-signature-secret';
    const signatureKey = sign(orderId, statusCode, grossAmount, secret);
    expect(
      verifyMidtransSignature({
        orderId,
        statusCode,
        grossAmount,
        signatureKey,
        secretKeys: [secret],
      }),
    ).toBe(true);
  });

  it('fallback ke server key jika signature key tidak cocok', () => {
    const orderId = 'DSP-TEST-2';
    const statusCode = '201';
    const grossAmount = '10000.00';
    const serverKey = 'SB-Mid-server-fallback';
    const signatureKey = sign(orderId, statusCode, grossAmount, serverKey);
    expect(
      verifyMidtransSignature({
        orderId,
        statusCode,
        grossAmount,
        signatureKey,
        secretKeys: ['wrong-signature-key', serverKey],
      }),
    ).toBe(true);
  });

  it('menolak signature tidak valid', () => {
    expect(
      verifyMidtransSignature({
        orderId: 'DSP-X',
        statusCode: '200',
        grossAmount: '1.00',
        signatureKey: 'deadbeef',
        secretKeys: ['secret-a'],
      }),
    ).toBe(false);
  });
});