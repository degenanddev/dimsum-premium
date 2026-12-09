import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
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

  return (
    <AnimatePresence>
      {drawerOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex justify-end"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-plum-950/50 backdrop-blur-sm"
            aria-label="Tutup keranjang"
            onClick={() => setDrawerOpen(false)}
          />
          <motion.aside
            className="relative flex h-full w-full max-w-md flex-col bg-gradient-to-b from-cream-50 to-cream-100 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          >
            <header className="flex items-center justify-between border-b border-magenta-600/10 px-5 py-4">
              <h2 id="cart-title" className="font-display flex items-center gap-2 text-xl font-bold text-plum-950">
                <ShoppingBag className="h-5 w-5 text-magenta-600" aria-hidden />
                Keranjang ({itemCount})
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-full bg-white p-2 shadow"
                aria-label="Tutup"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
              {enrichedLines.length === 0 ? (
                <li className="py-16 text-center text-plum-950/60">Keranjang masih kosong.</li>
              ) : (
                enrichedLines.map((line) => (
                  <li
                    key={`${line.menuItemId}-${line.boxSizeId}`}
                    className="rounded-2xl border border-magenta-600/10 bg-white/90 p-4 shadow-md backdrop-blur"
                  >
                    <motion.div layout className="flex justify-between gap-2">
                      <div>
                        <p className="font-bold text-plum-950">{line.name}</p>
                        <p className="text-xs text-plum-950/60">{line.boxLabel}</p>
                        <p className="mt-1 text-sm font-semibold text-magenta-600">
                          {formatRupiah(line.unitPrice)} / box
                        </p>
                      </div>
                      <button
                        type="button"
                        className="rounded-full p-2 text-plum-950/50 hover:bg-red-50 hover:text-red-600"
                        aria-label={`Hapus ${line.name}`}
                        onClick={() => removeLine(line.menuItemId, line.boxSizeId)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </motion.div>
                    <motion.div layout className="mt-3 flex items-center justify-between">
                      <motion.div layout className="flex items-center rounded-full bg-cream-100">
                        <button
                          type="button"
                          className="rounded-full p-2"
                          aria-label="Kurangi"
                          onClick={() =>
                            setQuantity(line.menuItemId, line.boxSizeId, line.quantity - 1)
                          }
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-[2rem] text-center text-sm font-bold">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          className="rounded-full p-2"
                          aria-label="Tambah"
                          onClick={() =>
                            setQuantity(line.menuItemId, line.boxSizeId, line.quantity + 1)
                          }
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </motion.div>
                      <span className="font-display font-bold text-plum-950">
                        {formatRupiah(line.lineTotal)}
                      </span>
                    </motion.div>
                  </li>
                ))
              )}
            </ul>

            <footer className="border-t border-magenta-600/10 bg-white/80 px-5 py-5 backdrop-blur">
              <div className="flex justify-between text-lg font-bold">
                <span>Subtotal</span>
                <span className="font-display text-magenta-600">{formatRupiah(subtotal)}</span>
              </div>
              <button
                type="button"
                disabled={enrichedLines.length === 0}
                onClick={() => {
                  setDrawerOpen(false);
                  onCheckout();
                }}
                className="mt-4 w-full rounded-2xl bg-gradient-to-r from-magenta-600 to-orange-pop py-3.5 font-bold text-white shadow-lg disabled:opacity-50"
              >
                Lanjut pre-order
              </button>
            </footer>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}