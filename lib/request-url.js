/**
 * @param {{ headers?: Record<string, string | string[] | undefined> } | null | undefined} req
 */
export function resolveSiteUrl(req) {
  const headers = req?.headers || {};
  const hostHeader = headers['x-forwarded-host'] || headers.host;
  const host = Array.isArray(hostHeader) ? hostHeader[0] : hostHeader;
  if (host) {
    const protoHeader = headers['x-forwarded-proto'] || 'https';
    const proto = Array.isArray(protoHeader) ? protoHeader[0] : protoHeader;
    return `${proto}://${host}`.replace(/\/$/, '');
  }
  const envUrl = process.env.SITE_URL;
  if (envUrl) return envUrl.replace(/\/$/, '');
  return null;
}

export function resolveMidtransWebhookUrl(req) {
  const base = resolveSiteUrl(req);
  if (!base) return null;
  return `${base}/api/midtrans-webhook`;
}