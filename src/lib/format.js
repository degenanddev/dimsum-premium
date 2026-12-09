import { SHOP } from '../config/shop.js';

export function formatRupiah(amount) {
  return new Intl.NumberFormat(SHOP.locale, {
    style: 'currency',
    currency: SHOP.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}