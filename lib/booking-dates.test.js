import { describe, expect, it } from 'vitest';
import {
  addCalendarDays,
  getMinBookingDateString,
  getTodayJakartaString,
  getWeekdayJakarta,
  validateBookingDate,
} from './booking-dates.js';

describe('booking-dates (Asia/Jakarta)', () => {
  it('menolak tanggal jauh di masa lalu', () => {
    const result = validateBookingDate('2020-01-01');
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/terlalu awal/i);
  });

  it('menolak hari Minggu (hari tutup)', () => {
    expect(getWeekdayJakarta('2026-12-13')).toBe(0);
    const result = validateBookingDate('2026-12-13');
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/tutup/i);
  });

  it('menolak format tidak valid', () => {
    expect(validateBookingDate('01-01-2020').ok).toBe(false);
  });

  it('menerima tanggal setelah minimum jika bukan hari tutup', () => {
    const min = getMinBookingDateString();
    let candidate = min;
    for (let i = 0; i < 14; i += 1) {
      if (getWeekdayJakarta(candidate) !== 0) break;
      candidate = addCalendarDays(candidate, 1);
    }
    expect(validateBookingDate(candidate).ok).toBe(true);
  });

  it('getTodayJakartaString format YYYY-MM-DD', () => {
    expect(getTodayJakartaString()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});