import { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { MessageCircle } from 'lucide-react';
import { formatRupiah } from '../lib/format.js';
import { formatBookingDateId } from '../lib/booking-dates.js';
import { buildOrderWhatsAppUrl } from '../lib/whatsapp.js';
import { useMotionPrefs } from '../hooks/useMotionPrefs.js';

export default function SuccessScreen({ order, orderStatus, onDone }) {
  const { reduceMotion } = useMotionPrefs();
  const booking = order.booking;
  const waUrl = buildOrderWhatsAppUrl({
    orderId: order.order_id,
    booking,
    items: order.item_details || [],
    grossAmount: order.gross_amount,
  });

  useEffect(() => {
    if (reduceMotion) return undefined;
    const t = setTimeout(() => {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.55 },
        colors: ['#b5179e', '#ff6b35', '#ffd166', '#ffffff'],
      });
    }, 200);
    return () => clearTimeout(t);
  }, [reduceMotion]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-magenta-600 via-plum-950 to-plum-950 px-5 py-12">
      {!reduceMotion && (
        <motion.img
          src="/images/hero/single-dimsum.png"
          alt=""
          aria-hidden
          className="pointer-events-none absolute left-[8%] top-16 w-24 food-shadow opacity-80"
          animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
      <motion.div
        className="relative mx-auto max-w-lg rounded-[2rem] border border-white/25 bg-white/95 p-7 shadow-2xl backdrop-blur"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      >
        <p className="text-sm font-bold uppercase tracking-wide text-green-600">Pembayaran berhasil</p>
        <h1 className="font-display mt-2 text-3xl font-extrabold text-plum-950">Terima kasih!</h1>
        <p className="mt-2 text-sm text-plum-950/65">
          Status: <strong>{orderStatus?.transaction_status || 'settlement'}</strong>
        </p>

        <dl className="mt-6 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-plum-950/55">Order ID</dt>
            <dd className="font-mono font-semibold">{order.order_id}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-plum-950/55">Total</dt>
            <dd className="font-display text-xl font-extrabold text-magenta-600">
              {formatRupiah(order.gross_amount)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="shrink-0 text-plum-950/55">Tanggal</dt>
            <dd className="text-right font-medium">{formatBookingDateId(booking.date)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-plum-950/55">Slot</dt>
            <dd>{booking.slot}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-plum-950/55">Nama</dt>
            <dd>{booking.customerName}</dd>
          </div>
          {booking.address && (
            <div>
              <dt className="text-plum-950/55">Alamat antar</dt>
              <dd className="mt-1">{booking.address}</dd>
            </div>
          )}
        </dl>

        <ul className="mt-6 border-t border-magenta-600/10 pt-4 text-sm">
          {(order.item_details || []).map((i) => (
            <li key={i.id} className="flex justify-between py-1">
              <span>
                {i.name} ×{i.quantity}
              </span>
              <span className="font-medium">{formatRupiah(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-3.5 font-bold text-white shadow-lg hover:opacity-95"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          Kirim ke WhatsApp
        </a>
        <button
          type="button"
          onClick={onDone}
          className="mt-3 w-full rounded-2xl border border-magenta-600/15 py-3 text-sm font-semibold text-plum-950 hover:bg-cream-50"
        >
          Pesan lagi
        </button>
      </motion.div>
    </div>
  );
}