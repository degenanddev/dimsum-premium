import { CLOSED_WEEKDAYS, MIN_LEAD_DAYS } from '../src/config/booking.js';

const JAKARTA = 'Asia/Jakarta';

const jakartaYmd = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: JAKARTA, year: 'numeric', month: '2-digit', day: '2-digit' });

/** Tanggal kalender hari ini di Asia/Jakarta (YYYY-MM-DD). */
export function getTodayJakartaString() {
  return jakartaYmd().format(new Date());
}

/** Anchor siang hari agar perhitungan hari konsisten di zona Jakarta. */
export function jakartaNoonInstant(dateStr) {
  return new Date(`${dateStr}T12:00:00+07:00`);
}

export function addCalendarDays(dateStr, days) {
  const dt = jakartaNoonInstant(dateStr);
  dt.setUTCDate(dt.getUTCDate() + days);
  return jakartaYmd().format(dt);
}

/** Tanggal pre-order paling awal (H+MIN_LEAD_DAYS dari “hari ini” Jakarta). */
export function getMinBookingDateString() {
  return addCalendarDays(getTodayJakartaString(), MIN_LEAD_DAYS);
}

export function getMinBookingDate() {
  const s = getMinBookingDateString();
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function getWeekdayJakarta(dateStr) {
  const short = new Intl.DateTimeFormat('en-US', {
    timeZone: JAKARTA,
    weekday: 'short',
  }).format(jakartaNoonInstant(dateStr));
  const map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return map[short];
}

/**
 * @returns {{ ok: true } | { ok: false, error: string }}
 */
export function validateBookingDate(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return { ok: false, error: 'Tanggal pre-order tidak valid.' };
  }

  const min = getMinBookingDateString();
  if (dateStr < min) {
    return {
      ok: false,
      error: `Tanggal terlalu awal. Pre-order minimal mulai ${formatBookingDateId(min)}.`,
    };
  }

  const weekday = getWeekdayJakarta(dateStr);
  if (CLOSED_WEEKDAYS.includes(weekday)) {
    return {
      ok: false,
      error: 'Hari ini kami tutup pre-order. Silakan pilih tanggal lain.',
    };
  }

  return { ok: true };
}

export function isDateAllowed(dateStr) {
  return validateBookingDate(dateStr).ok;
}

export function formatDateInputValue(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatBookingDateId(dateStr) {
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: JAKARTA,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(jakartaNoonInstant(dateStr));
}