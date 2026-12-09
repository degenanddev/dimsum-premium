import { getMenuItemById, BOX_SIZES } from '../src/config/menu.js';
import { SHOP } from '../src/config/shop.js';

const VALID_BOX_IDS = new Set(BOX_SIZES.map((b) => b.id));

/**
 * @param {{ menuItemId: string, boxSizeId: string, quantity: number }[]} cartLines
 * @param {{ includeDelivery?: boolean }} [opts]
 */
export function validateAndPriceCart(cartLines, opts = {}) {
  if (!Array.isArray(cartLines) || cartLines.length === 0) {
    return { ok: false, error: 'Keranjang kosong' };
  }

  const itemDetails = [];
  let subtotal = 0;
  let totalBoxes = 0;

  for (const line of cartLines) {
    const qty = Number(line.quantity);
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
      return { ok: false, error: 'Jumlah tidak valid' };
    }
    const boxSizeId = String(line.boxSizeId);
    if (!VALID_BOX_IDS.has(boxSizeId)) {
      return { ok: false, error: 'Ukuran box tidak dikenali' };
    }
    const item = getMenuItemById(line.menuItemId);
    if (!item) {
      return { ok: false, error: 'Menu tidak ditemukan' };
    }
    const unitPrice = item.prices[boxSizeId];
    if (typeof unitPrice !== 'number' || unitPrice <= 0) {
      return { ok: false, error: 'Harga tidak tersedia' };
    }
    const lineTotal = unitPrice * qty;
    subtotal += lineTotal;
    totalBoxes += qty;
    const boxLabel = BOX_SIZES.find((b) => b.id === boxSizeId)?.label || boxSizeId;
    itemDetails.push({
      id: `${item.id}-${boxSizeId}`,
      name: `${item.name} (${boxLabel})`,
      price: unitPrice,
      quantity: qty,
    });
  }

  const deliveryFee = opts.includeDelivery ? SHOP.deliveryFee : 0;
  const grossAmount = subtotal + deliveryFee;

  if (deliveryFee > 0) {
    itemDetails.push({
      id: 'delivery-fee',
      name: 'Biaya antar',
      price: deliveryFee,
      quantity: 1,
    });
  }

  return {
    ok: true,
    subtotal,
    deliveryFee,
    grossAmount,
    totalBoxes,
    itemDetails,
    validatedLines: cartLines.map((l) => ({
      menuItemId: l.menuItemId,
      boxSizeId: String(l.boxSizeId),
      quantity: Number(l.quantity),
    })),
  };
}

export function computeCartSubtotal(cartLines) {
  const result = validateAndPriceCart(cartLines, { includeDelivery: false });
  return result.ok ? result.subtotal : 0;
}