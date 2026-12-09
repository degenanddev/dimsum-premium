import { ShoppingCart } from 'lucide-react';
import { SHOP } from '../config/shop.js';
import { useCart } from '../context/CartContext.jsx';
import { formatRupiah } from '../lib/format.js';

export default function SiteHeader({ hidden }) {
  const { itemCount, subtotal, setDrawerOpen } = useCart();
  if (hidden) return null;

  return (
    <header className="sticky top-0 z-30 border-b border-cream-200 bg-cream-50/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#" className="font-bold text-brown-800">
          {SHOP.name}
        </a>
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="hidden items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white md:inline-flex"
          aria-label={`Keranjang, ${itemCount} item`}
        >
          <ShoppingCart className="h-4 w-4" aria-hidden />
          {itemCount > 0 ? (
            <>
              <span>{itemCount}</span>
              <span className="opacity-90">· {formatRupiah(subtotal)}</span>
            </>
          ) : (
            'Keranjang'
          )}
        </button>
      </div>
    </header>
  );
}