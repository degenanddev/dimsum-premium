import midtransClient from 'midtrans-client';

export function createCoreApi() {
  const isProduction = process.env.MIDTRANS_IS_PRODUCTION === 'true';
  return new midtransClient.CoreApi({
    isProduction,
    serverKey: process.env.MIDTRANS_SERVER_KEY || '',
    clientKey: process.env.MIDTRANS_CLIENT_KEY || '',
  });
}

export function getSignatureSecretKeys() {
  const keys = [];
  if (process.env.MIDTRANS_SIGNATURE_KEY) keys.push(process.env.MIDTRANS_SIGNATURE_KEY);
  if (process.env.MIDTRANS_SERVER_KEY) keys.push(process.env.MIDTRANS_SERVER_KEY);
  return keys;
}