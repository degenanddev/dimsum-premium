import { useMemo, useState } from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { SHOP } from '../config/shop.js';
import { TIME_SLOTS } from '../config/booking.js';
import { useCart } from '../context/CartContext.jsx';
import { formatRupiah } from '../lib/format.js';
import { getMinBookingDateString, validateBookingDate } from '../lib/booking-dates.js';
import { isValidIndonesianPhone } from '../lib/phone.js';

const inputClass =
  'mt-1 w-full rounded-2xl border border-magenta-600/15 bg-white/90 px-4 py-3 text-sm shadow-inner focus:border-magenta-600 focus:outline-none';

export default function CheckoutForm({ onBack, onOrderCreated }) {
  const { lines, enrichedLines, subtotal } = useCart();
  const minDate = useMemo(() => getMinBookingDateString(), []);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [fulfillment, setFulfillment] = useState('pickup');
  const [address, setAddress] = useState('');
  const [bookingDate, setBookingDate] = useState(minDate);
  const [timeSlotId, setTimeSlotId] = useState(TIME_SLOTS[0]?.id ?? '');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const deliveryFee = fulfillment === 'delivery' ? SHOP.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Nama wajib diisi.');
      return;
    }
    if (!isValidIndonesianPhone(phone)) {
      setError('Nomor WhatsApp tidak valid (gunakan 08… atau +62…).');
      return;
    }
    const dateCheck = validateBookingDate(bookingDate);
    if (!dateCheck.ok) {
      setError(dateCheck.error);
      return;
    }
    if (fulfillment === 'delivery' && address.trim().length < 5) {
      setError('Alamat antar wajib diisi.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cart: lines,
          customerName: name.trim(),
          customerPhone: phone.trim(),
          fulfillment,
          address: fulfillment === 'delivery' ? address.trim() : '',
          bookingDate,
          timeSlotId,
          notes: notes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Gagal membuat pesanan.');
        return;
      }
      onOrderCreated(data);
    } catch {
      setError('Koneksi gagal. Pastikan API berjalan (npm run dev).');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-magenta-700 via-plum-950 to-plum-950 px-5 py-8 pb-28 text-white">
      <div className="mx-auto max-w-lg">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 flex items-center gap-1 text-sm font-medium text-white/80 hover:text-orange-pop"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> Kembali ke menu
        </button>

        <h1 className="font-display text-3xl font-extrabold">Pre-order &amp; checkout</h1>

        <ul className="glass mt-6 space-y-2 rounded-3xl p-5 text-sm text-white">
          {enrichedLines.map((l) => (
            <li key={`${l.menuItemId}-${l.boxSizeId}`} className="flex justify-between gap-2">
              <span>
                {l.name} ({l.boxLabel}) ×{l.quantity}
              </span>
              <span className="shrink-0">{formatRupiah(l.lineTotal)}</span>
            </li>
          ))}
          {deliveryFee > 0 && (
            <li className="flex justify-between text-plum-950/60">
              <span>Biaya antar</span>
              <span>{formatRupiah(deliveryFee)}</span>
            </li>
          )}
          <li className="flex justify-between border-t border-white/20 pt-2 font-bold">
            <span>Total</span>
            <span className="font-display text-orange-pop">{formatRupiah(total)}</span>
          </li>
        </ul>

        <form className="mt-6 space-y-4 rounded-3xl bg-cream-50 p-5 text-plum-950 shadow-xl" onSubmit={handleSubmit} noValidate>
          <div>
            <label htmlFor="co-name" className="text-sm font-medium text-plum-950">
              Nama lengkap
            </label>
            <input
              id="co-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
              autoComplete="name"
            />
          </div>
          <div>
            <label htmlFor="co-phone" className="text-sm font-medium text-plum-950">
              Nomor WhatsApp
            </label>
            <input
              id="co-phone"
              required
              type="tel"
              placeholder="08xxxxxxxxxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
              autoComplete="tel"
            />
          </div>
          <fieldset>
            <legend className="text-sm font-medium text-plum-950">Pengambilan</legend>
            <div className="mt-2 flex flex-wrap gap-4">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="fulfillment"
                  value="pickup"
                  checked={fulfillment === 'pickup'}
                  onChange={() => setFulfillment('pickup')}
                />
                Ambil sendiri
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="fulfillment"
                  value="delivery"
                  checked={fulfillment === 'delivery'}
                  onChange={() => setFulfillment('delivery')}
                />
                Antar (+{formatRupiah(SHOP.deliveryFee)})
              </label>
            </div>
          </fieldset>
          {fulfillment === 'delivery' && (
            <div>
              <label htmlFor="co-address" className="text-sm font-medium text-plum-950">
                Alamat lengkap
              </label>
              <textarea
                id="co-address"
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={`${inputClass} resize-none`}
              />
            </div>
          )}
          <div>
            <label htmlFor="co-date" className="text-sm font-medium text-plum-950">
              Tanggal pre-order
            </label>
            <input
              id="co-date"
              type="date"
              min={minDate}
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label htmlFor="co-slot" className="text-sm font-medium text-plum-950">
              Slot waktu
            </label>
            <select
              id="co-slot"
              value={timeSlotId}
              onChange={(e) => setTimeSlotId(e.target.value)}
              className={inputClass}
            >
              {TIME_SLOTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="co-notes" className="text-sm font-medium text-plum-950">
              Catatan (opsional)
            </label>
            <textarea
              id="co-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className={`${inputClass} resize-none`}
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || enrichedLines.length === 0}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-magenta-600 to-orange-pop py-3.5 font-bold text-white shadow-lg disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : null}
            Bayar dengan QRIS
          </button>
        </form>
      </div>
    </div>
  );
}