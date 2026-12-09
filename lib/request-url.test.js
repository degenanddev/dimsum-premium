import { describe, expect, it, beforeEach, afterEach } from 'vitest';
import { resolveMidtransWebhookUrl, resolveSiteUrl } from './request-url.js';

describe('resolveSiteUrl', () => {
  const orig = process.env.SITE_URL;

  afterEach(() => {
    if (orig === undefined) delete process.env.SITE_URL;
    else process.env.SITE_URL = orig;
  });

  it('memakai x-forwarded-host dan x-forwarded-proto', () => {
    const url = resolveSiteUrl({
      headers: {
        'x-forwarded-host': 'dimsum-premium.vercel.app',
        'x-forwarded-proto': 'https',
      },
    });
    expect(url).toBe('https://dimsum-premium.vercel.app');
  });

  it('fallback ke SITE_URL', () => {
    delete process.env.SITE_URL;
    expect(resolveSiteUrl({ headers: {} })).toBeNull();
    process.env.SITE_URL = 'https://example.test/';
    expect(resolveSiteUrl({ headers: {} })).toBe('https://example.test');
  });
});

describe('resolveMidtransWebhookUrl', () => {
  it('menambahkan path webhook', () => {
    expect(
      resolveMidtransWebhookUrl({
        headers: { host: 'localhost:3001', 'x-forwarded-proto': 'http' },
      }),
    ).toBe('http://localhost:3001/api/midtrans-webhook');
  });
});