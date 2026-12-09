import { MessageCircle } from 'lucide-react';
import { formatRupiah } from '../lib/format.js';
import { formatBookingDateId } from '../lib/booking-dates.js';
import { buildOrderWhatsAppUrl } from '../lib/whatsapp.js';

export default function SuccessScreen({ order, orderStatus, onDone }) {
  const booking = order.booking;
  const waUrl = buildOrderWhatsAppUrl({
    orderId: order.order_id,
    booking,
    items: order.item_details || [],
    grossAmount: order.gross_amount,
  });

  return (
    <div className="min-h-screen bg-cream-50 px-5 py-10">
      <div className="mx-auto max-w-lg rounded-2xl border border-cream-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase text-green-700">Pembayaran berhasil</p>
        <h1 className="mt-2 text-2xl font-bold text-brown-800">Terima kasih!</h1>
        <p className="mt-2 text-sm text-brown-600">
          Status: <strong>{orderStatus?.transaction_status || 'settlement'}</strong>
        </p>

        <dl className="mt-6 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-brown-600">Order ID</dt>
            <dd className="font-mono font-medium">{order.order_id}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-brown-600">Total</dt>
            <dd className="font-bold text-orange-600">{formatRupiah(order.gross_amount)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="shrink-0 text-brown-600">Tanggal</dt>
            <dd className="text-right">{formatBookingDateId(booking.date)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-brown-600">Slot</dt>
            <dd>{booking.slot}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-brown-600">Nama</dt>
            <dd>{booking.customerName}</dd>
          </div>
          {booking.address && (
            <div>
              <dt className="text-brown-600">Alamat antar</dt>
              <dd className="mt-1">{booking.address}</dd>
            </div>
          )}
        </dl>

        <ul className="mt-6 border-t border-cream-100 pt-4 text-sm">
          {(order.item_details || []).map((i) => (
            <li key={i.id} className="flex justify-between py-1">
              <span>
                {i.name} ×{i.quantity}
              </span>
              <span>{formatRupiah(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 font-semibold text-white hover:opacity-95"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          Kirim ke WhatsApp
        </a>
        <button
          type="button"
          onClick={onDone}
          className="mt-3 w-full rounded-xl border border-cream-200 py-3 text-sm font-medium text-brown-700 hover:bg-cream-50"
        >
          Pesan lagi
        </button>
      </div>
    </div>
  );
}