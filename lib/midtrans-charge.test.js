import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { chargeWithNotificationOverride } from './midtrans-charge.js';

describe('chargeWithNotificationOverride', () => {
  const core = {
    apiConfig: {
      getCoreApiBaseUrl: () => 'https://api.sandbox.midtrans.com',
      get: () => ({ serverKey: 'SB-test-key' }),
    },
  };

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('mengirim header X-Override-Notification', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ status_code: '201', transaction_id: 'tx-1' }),
    });
    vi.stubGlobal('fetch', fetchMock);

    await chargeWithNotificationOverride(
      core,
      { payment_type: 'qris' },
      'https://dimsum-premium.vercel.app/api/midtrans-webhook',
    );

    expect(fetchMock).toHaveBeenCalledOnce();
    const [, options] = fetchMock.mock.calls[0];
    expect(options.headers['X-Override-Notification']).toBe(
      'https://dimsum-premium.vercel.app/api/midtrans-webhook',
    );
  });
});