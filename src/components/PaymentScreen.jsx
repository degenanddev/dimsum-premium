import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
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
    <div className="min-h-screen bg-gradient-to-b from-magenta-600 to-plum-950 px-5 py-10 text-white">
      <motion.div
        className="mx-auto max-w-md text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display text-3xl font-extrabold">Bayar QRIS</h1>
        <p className="mt-2 text-sm text-white/75">Order ID: {order.order_id}</p>
        <p className="mt-5 font-display text-4xl font-extrabold text-orange-pop">
          {formatRupiah(order.gross_amount)}
        </p>
        <p className="mt-2 text-sm">
          Berlaku: <span className="font-mono font-bold">{countdown}</span>
        </p>

        <motion.div
          className="mx-auto mt-8 max-w-[300px] rounded-[2rem] bg-white p-4 shadow-2xl"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {qrSrc ? (
            <img
              src={qrSrc}
              alt="Kode QRIS untuk pembayaran"
              width={256}
              height={256}
              className="mx-auto h-auto w-full rounded-2xl"
            />
          ) : order.qr_string ? (
            <p className="break-all p-4 text-xs text-plum-950">{order.qr_string}</p>
          ) : (
            <div className="flex h-48 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-magenta-600" />
            </div>
          )}
        </motion.div>

        <p className="mt-5 text-sm text-white/85">Scan dengan e-wallet / m-banking QRIS.</p>

        {(PENDING.has(status) || status === 'pending') && (
          <p className="mt-4 flex items-center justify-center gap-2 text-sm">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Menunggu pembayaran…
          </p>
        )}
        {pollError && <p className="mt-2 text-sm text-amber-200">{pollError}</p>}

        <SandboxNotice />
      </motion.div>
    </div>
  );
}

function SandboxNotice() {
  return (
    <div className="glass mt-8 rounded-2xl p-4 text-left text-sm">
      <p className="font-bold">Mode sandbox</p>
      <a
        href="https://simulator.sandbox.midtrans.com/v2/qris/index"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center gap-1 font-semibold text-orange-pop underline"
      >
        Buka simulator QRIS
        <ExternalLink className="h-4 w-4" aria-hidden />
      </a>
    </div>
  );
}