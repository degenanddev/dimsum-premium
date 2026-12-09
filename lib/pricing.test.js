import { describe, expect, it } from 'vitest';
import { validateAndPriceCart, computeCartSubtotal } from './pricing.js';

describe('validateAndPriceCart', () => {
  it('menghitung subtotal dari harga server', () => {
    const result = validateAndPriceCart([
      { menuItemId: 'original-ayam', boxSizeId: '10', quantity: 2 },
      { menuItemId: 'mentai', boxSizeId: '20', quantity: 1 },
    ]);
    expect(result.ok).toBe(true);
    expect(result.subtotal).toBe(35000 * 2 + 78000);
    expect(result.grossAmount).toBe(result.subtotal);
  });

  it('menolak harga/manipulasi menu dari klien', () => {
    const bad = validateAndPriceCart([
      { menuItemId: 'tidak-ada', boxSizeId: '10', quantity: 1 },
    ]);
    expect(bad.ok).toBe(false);
  });

  it('menambahkan biaya antar hanya saat delivery', () => {
    const lines = [{ menuItemId: 'udang', boxSizeId: '10', quantity: 1 }];
    const pickup = validateAndPriceCart(lines, { includeDelivery: false });
    const delivery = validateAndPriceCart(lines, { includeDelivery: true });
    expect(pickup.grossAmount).toBe(40000);
    expect(delivery.grossAmount).toBe(40000 + 15000);
  });
});

describe('computeCartSubtotal', () => {
  it('sesuai validate tanpa delivery', () => {
    const lines = [{ menuItemId: 'mix-box', boxSizeId: '20', quantity: 1 }];
    expect(computeCartSubtotal(lines)).toBe(72000);
  });
});