/**
 * Pre-order: lead time, hari tutup, slot waktu.
 * TODO: Batas maks box per slot (butuh penyimpanan/server) — belum diterapkan.
 */

/** Minimal hari ke depan dari hari ini untuk tanggal pre-order */
export const MIN_LEAD_DAYS = 1;

/** Hari dalam minggu yang tutup: 0=Minggu … 6=Sabtu */
export const CLOSED_WEEKDAYS = [0];

/** Slot pengambilan / pengantaran */
export const TIME_SLOTS = [
  { id: '09-11', label: '09:00 – 11:00' },
  { id: '11-13', label: '11:00 – 13:00' },
  { id: '15-17', label: '15:00 – 17:00' },
  { id: '17-19', label: '17:00 – 19:00' },
];

/** Maksimum box per slot (informasi saja; enforcement membutuhkan DB — lihat TODO di create-order) */
export const MAX_BOXES_PER_SLOT = null;