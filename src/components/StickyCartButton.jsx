import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useFlyCart } from '../context/FlyCartContext.jsx';
import { formatRupiah } from '../lib/format.js';

export default function StickyCartButton() {
  const { itemCount, subtotal, setDrawerOpen, enrichedLines, badgeBump } = useCart();
  const { registerCartTarget } = useFlyCart();

  if (enrichedLines.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-40 md:hidden">
      <motion.button
        type="button"
        ref={registerCartTarget}
        onClick={() => setDrawerOpen(true)}
        className="flex w-full items-center justify-between rounded-3xl bg-gradient-to-r from-magenta-700 to-plum-950 px-5 py-4 text-white shadow-2xl shadow-magenta-900/40"
        animate={badgeBump ? { scale: [1, 1.04, 1] } : { scale: 1 }}
        transition={{ duration: 0.35 }}
        key={`mob-${badgeBump}`}
      >
        <span className="flex items-center gap-2 font-bold">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-pop">
            <ShoppingBag className="h-5 w-5" aria-hidden />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-white px-1 text-[10px] font-extrabold text-magenta-700">
              {itemCount}
            </span>
          </span>
          Keranjang
        </span>
        <span className="font-display text-lg font-extrabold text-orange-pop">{formatRupiah(subtotal)}</span>
      </motion.button>
    </div>
  );
}