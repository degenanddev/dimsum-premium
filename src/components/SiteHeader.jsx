import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { SHOP } from '../config/shop.js';
import { useCart } from '../context/CartContext.jsx';
import { useFlyCart } from '../context/FlyCartContext.jsx';
import { formatRupiah } from '../lib/format.js';

export default function SiteHeader() {
  const { itemCount, subtotal, setDrawerOpen, badgeBump } = useCart();
  const { registerCartTarget } = useFlyCart();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-plum-950/80 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
        <a href="#" className="font-display text-lg font-bold tracking-tight md:text-xl">
          {SHOP.name}
        </a>
        <motion.button
          type="button"
          ref={registerCartTarget}
          onClick={() => setDrawerOpen(true)}
          className="relative hidden items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur md:inline-flex"
          aria-label={`Keranjang, ${itemCount} item`}
          animate={badgeBump ? { scale: [1, 1.12, 1] } : { scale: 1 }}
          transition={{ duration: 0.35 }}
          key={`desk-${badgeBump}`}
        >
          <ShoppingBag className="h-4 w-4" aria-hidden />
          <span>Keranjang</span>
          {itemCount > 0 && (
            <span className="rounded-full bg-orange-pop px-2 py-0.5 text-xs font-bold">{itemCount}</span>
          )}
          {itemCount > 0 && (
            <span className="text-white/80">{formatRupiah(subtotal)}</span>
          )}
        </motion.button>
      </div>
    </header>
  );
}