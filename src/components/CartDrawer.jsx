import { useEffect, useRef } from 'react';
import { Minus, Plus, ShoppingCart, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { formatRupiah } from '../lib/format.js';

export default function CartDrawer({ onCheckout }) {
  const { drawerOpen, setDrawerOpen, enrichedLines, subtotal, setQuantity, removeLine, itemCount } =
    useCart();
  const closeRef = useRef(null);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
      closeRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  if (!drawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-brown-800/40 backdrop-blur-[2px]"
        aria-label="Tutup keranjang"
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        className="relative flex h-full w-full max-w-md flex-col bg-cream-50 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <header className="flex items-center justify-between border-b border-cream-200 px-4 py-4">
          <h2 id="cart-title" className="flex items-center gap-2 text-lg font-bold text-brown-800">
            <ShoppingCart className="h-5 w-5" aria-hidden />
            Keranjang ({itemCount})
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="rounded-lg p-2 hover:bg-cream-200"
            aria-label="Tutup"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <ul className="flex-1 overflow-y-auto px-4 py-3">
          {enrichedLines.length === 0 ? (
            <li className="py-12 text-center text-brown-600">Keranjang masih kosong.</li>
          ) : (
            enrichedLines.map((line) => (
              <li
                key={`${line.menuItemId}-${line.boxSizeId}`}
                className="mb-4 rounded-xl border border-cream-200 bg-white p-3"
              >
                <div className="flex justify-between gap-2">
                  <div>
                    <p className="font-semibold text-brown-800">{line.name}</p>
                    <p className="text-xs text-brown-600">{line.boxLabel}</p>
                    <p className="mt-1 text-sm text-orange-600">
                      {formatRupiah(line.unitPrice)} / box
                    </p>
                  </div>
                  <button
                    type="button"
                    className="self-start p-1 text-brown-500 hover:text-red-600"
                    aria-label={`Hapus ${line.name}`}
                    onClick={() => removeLine(line.menuItemId, line.boxSizeId)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center rounded-lg border border-cream-200">
                    <button
                      type="button"
                      className="p-2"
                      aria-label="Kurangi"
                      onClick={() =>
                        setQuantity(line.menuItemId, line.boxSizeId, line.quantity - 1)
                      }
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[2rem] text-center text-sm font-semibold">
                      {line.quantity}
                    </span>
                    <button
                      type="button"
                      className="p-2"
                      aria-label="Tambah"
                      onClick={() =>
                        setQuantity(line.menuItemId, line.boxSizeId, line.quantity + 1)
                      }
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <span className="font-bold text-brown-800">{formatRupiah(line.lineTotal)}</span>
                </div>
              </li>
            ))
          )}
        </ul>

        <footer className="border-t border-cream-200 bg-white px-4 py-4">
          <div className="flex justify-between text-base font-semibold">
            <span>Subtotal</span>
            <span>{formatRupiah(subtotal)}</span>
          </div>
          <button
            type="button"
            disabled={enrichedLines.length === 0}
            onClick={() => {
              setDrawerOpen(false);
              onCheckout();
            }}
            className="mt-4 w-full rounded-xl bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Lanjut pre-order
          </button>
        </footer>
      </aside>
    </div>
  );
}