/**
 * Validasi nomor WhatsApp Indonesia: 08… atau +62…
 * Mengembalikan digit normalisasi 62… atau null jika tidak valid.
 */
export function normalizeIndonesianPhone(input) {
  if (!input || typeof input !== 'string') return null;
  let digits = input.replace(/[\s\-().]/g, '');
  if (digits.startsWith('+')) digits = digits.slice(1);
  if (digits.startsWith('0')) digits = `62${digits.slice(1)}`;
  if (!digits.startsWith('62')) return null;
  const rest = digits.slice(2);
  if (!/^\d{8,13}$/.test(rest)) return null;
  return digits;
}

export function isValidIndonesianPhone(input) {
  return normalizeIndonesianPhone(input) !== null;
}