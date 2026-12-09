import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { formatRupiah } from '../lib/format.js';

export default function StickyCartButton() {
  const { itemCount, subtotal, setDrawerOpen, enrichedLines } = useCart();

  if (enrichedLines.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 md:hidden">
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        className="flex w-full items-center justify-between rounded-2xl bg-brown-800 px-5 py-3.5 text-white shadow-lg"
      >
        <span className="flex items-center gap-2 font-semibold">
          <ShoppingCart className="h-5 w-5" aria-hidden />
          Keranjang ({itemCount})
        </span>
        <span className="font-bold text-orange-300">{formatRupiah(subtotal)}</span>
      </button>
    </div>
  );
}