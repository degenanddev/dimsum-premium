import { useState } from 'react';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { BOX_SIZES } from '../config/menu.js';
import { formatRupiah } from '../lib/format.js';
import { useCart } from '../context/CartContext.jsx';
import MenuImage from './MenuImage.jsx';

export default function MenuCard({ item }) {
  const { addItem } = useCart();
  const [boxSizeId, setBoxSizeId] = useState(BOX_SIZES[0].id);
  const [qty, setQty] = useState(1);
  const unitPrice = item.prices[boxSizeId];

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="aspect-square overflow-hidden bg-cream-100">
        <MenuImage item={item} className="h-full w-full object-cover transition duration-300 hover:scale-[1.02]" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg font-bold text-brown-800">{item.name}</h3>
        <p className="mt-1 flex-1 text-sm text-brown-600">{item.description}</p>
        <div className="mt-4">
          <label htmlFor={`box-${item.id}`} className="text-xs font-medium text-brown-700">
            Ukuran box
          </label>
          <select
            id={`box-${item.id}`}
            value={boxSizeId}
            onChange={(e) => setBoxSizeId(e.target.value)}
            className="mt-1 w-full rounded-lg border border-cream-200 bg-cream-50 px-3 py-2 text-sm"
          >
            {BOX_SIZES.map((b) => (
              <option key={b.id} value={b.id}>
                {b.label} — {formatRupiah(item.prices[b.id])}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center rounded-lg border border-cream-200">
            <button
              type="button"
              className="p-2 text-brown-700 hover:bg-cream-100"
              aria-label="Kurangi jumlah"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-[2rem] text-center text-sm font-semibold">{qty}</span>
            <button
              type="button"
              className="p-2 text-brown-700 hover:bg-cream-100"
              aria-label="Tambah jumlah"
              onClick={() => setQty((q) => Math.min(99, q + 1))}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <p className="text-lg font-bold text-orange-600">{formatRupiah(unitPrice * qty)}</p>
        </div>
        <button
          type="button"
          onClick={() => addItem(item.id, boxSizeId, qty)}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden />
          Tambah ke keranjang
        </button>
      </div>
    </article>
  );
}