import { SHOP } from '../config/shop.js';
import { formatRupiah } from './format.js';
import { formatBookingDateId } from './booking-dates.js';

export function buildOrderWhatsAppUrl({ orderId, booking, items, grossAmount }) {
  const lines = [
    `Halo ${SHOP.name}! Saya sudah bayar pre-order:`,
    '',
    `Order ID: ${orderId}`,
    `Nama: ${booking.customerName}`,
    `WA: ${booking.customerPhone}`,
    `Tanggal: ${formatBookingDateId(booking.date)}`,
    `Jam: ${booking.slot}`,
    booking.fulfillment === 'delivery'
      ? `Antar ke: ${booking.address}`
      : 'Ambil sendiri (pickup)',
    '',
    'Pesanan:',
    ...items.map(
      (i) => `• ${i.name} x${i.quantity} — ${formatRupiah(i.price * i.quantity)}`,
    ),
    '',
    `Total: ${formatRupiah(grossAmount)}`,
  ];
  if (booking.notes) {
    lines.push('', `Catatan: ${booking.notes}`);
  }
  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${SHOP.whatsappNumber}?text=${text}`;
}