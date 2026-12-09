import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Loader2 } from 'lucide-react';
import { formatRupiah } from '../lib/format.js';

const POLL_MS = 3500;
const SUCCESS_STATUSES = new Set(['capture', 'settlement']);
const PENDING = new Set(['pending', 'authorize']);

export default function PaymentScreen({ order, onPaid, onExpire }) {
  const [status, setStatus] = useState('pending');
  const [pollError, setPollError] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(null);

  const expiryMs = useMemo(() => {
    if (!order?.expiry_time) return null;
    const t = new Date(order.expiry_time).getTime();
    return Number.isFinite(t) ? t : null;
  }, [order?.expiry_time]);

  useEffect(() => {
    if (!expiryMs) return undefined;
    const tick = () => {
      const left = Math.max(0, Math.floor((expiryMs - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) onExpire?.();
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [expiryMs, onExpire]);

  useEffect(() => {
    if (!order?.order_id) return undefined;
    let cancelled = false;

    async function poll() {
      try {
        const res = await fetch(`/api/order-status/${encodeURIComponent(order.order_id)}`);
        const data = await res.json();
        if (cancelled) return;
        if (!res.ok) {
          setPollError(data.error || 'Gagal cek status');
          return;
        }
        setPollError('');
        const tx = data.transaction_status;
        setStatus(tx);
        if (SUCCESS_STATUSES.has(tx)) {
          onPaid(data);
        } else if (tx === 'expire' || tx === 'cancel' || tx === 'deny') {
          onExpire?.();
        }
      } catch {
        if (!cancelled) setPollError('Koneksi terputus, mencoba lagi…');
      }
    }

    poll();
    const id = setInterval(poll, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [order?.order_id, onPaid, onExpire]);

  const countdown =
    secondsLeft != null
      ? `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`
      : '—';

  const qrSrc = order.qr_image_url;

  return (
    <div className="min-h-screen bg-cream-50 px-5 py-8">
      <div className="mx-auto max-w-md text-center">
        <h1 className="text-2xl font-bold text-brown-800">Bayar dengan QRIS</h1>
        <p className="mt-1 text-sm text-brown-600">Order ID: {order.order_id}</p>
        <p className="mt-4 text-2xl font-bold text-orange-600">
          {formatRupiah(order.gross_amount)}
        </p>
        <p className="mt-2 text-sm text-brown-700">
          Berlaku: <span className="font-mono font-semibold">{countdown}</span>
        </p>

        <div className="mx-auto mt-6 max-w-[280px] rounded-2xl border-4 border-white bg-white p-3 shadow-lg">
          {qrSrc ? (
            <img
              src={qrSrc}
              alt="Kode QRIS untuk pembayaran"
              width={256}
              height={256}
              className="mx-auto h-auto w-full"
            />
          ) : order.qr_string ? (
            <p className="break-all p-4 text-xs text-brown-800">{order.qr_string}</p>
          ) : (
            <div className="flex h-48 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
            </div>
          )}
        </div>

        <p className="mt-4 text-sm text-brown-600">
          Scan dengan e-wallet atau m-banking yang mendukung QRIS.
        </p>

        {(PENDING.has(status) || status === 'pending') && (
          <p className="mt-3 flex items-center justify-center gap-2 text-sm text-brown-700">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Menunggu pembayaran…
          </p>
        )}
        {pollError && <p className="mt-2 text-sm text-amber-700">{pollError}</p>}

        <SandboxNotice />
      </div>
    </div>
  );
}

function SandboxNotice() {
  return (
    <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-left text-sm text-amber-900">
      <p className="font-semibold">Mode sandbox</p>
      <p className="mt-1">
        Uji pembayaran di simulator Midtrans:
      </p>
      <a
        href="https://simulator.sandbox.midtrans.com/v2/qris/index"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center gap-1 font-medium text-orange-700 underline"
      >
        Buka simulator QRIS
        <ExternalLink className="h-4 w-4" aria-hidden />
      </a>
    </div>
  );
}