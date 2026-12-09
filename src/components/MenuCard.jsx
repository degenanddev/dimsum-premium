import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { BOX_SIZES } from '../config/menu.js';
import { formatRupiah } from '../lib/format.js';
import { useCart } from '../context/CartContext.jsx';
import { useFlyCart } from '../context/FlyCartContext.jsx';
import { useMotionPrefs } from '../hooks/useMotionPrefs.js';
import MenuImage from './MenuImage.jsx';

export default function MenuCard({ item, index = 0 }) {
  const { addItem } = useCart();
  const { flyToCart } = useFlyCart();
  const { reduceMotion } = useMotionPrefs();
  const imgWrapRef = useRef(null);
  const [boxSizeId, setBoxSizeId] = useState(BOX_SIZES[0].id);
  const [qty, setQty] = useState(1);
  const [hovered, setHovered] = useState(false);
  const unitPrice = item.prices[boxSizeId];

  function handleAdd() {
    const rect = imgWrapRef.current?.getBoundingClientRect();
    flyToCart({ fromRect: rect, image: item.image });
    addItem(item.id, boxSizeId, qty);
  }

  return (
    <motion.article
      layout
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative flex h-full min-w-[min(100%,280px)] flex-col snap-center md:min-w-0"
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      whileHover={reduceMotion ? undefined : { y: -8, rotate: hovered ? -1.2 : 0 }}
      style={{ '--accent': item.accent, '--accent-soft': item.accentSoft }}
    >
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 4 + index * 0.3, repeat: Infinity, ease: 'easeInOut' }}
        className="relative -mb-14 flex justify-center px-4 pt-2"
        ref={imgWrapRef}
      >
        <div className="absolute bottom-2 h-6 w-[70%] food-ground-shadow" />
        <MenuImage
          item={item}
          className="relative z-10 h-44 w-44 transition-transform duration-500 group-hover:scale-105 sm:h-48 sm:w-48"
        />
        {!reduceMotion && (
          <motion.img
            src="/images/hero/chopsticks.png"
            alt=""
            aria-hidden
            className="pointer-events-none absolute -right-1 top-6 z-20 w-28 food-shadow opacity-0"
            animate={{
              opacity: hovered ? 1 : 0,
              x: hovered ? 6 : 48,
              y: hovered ? -8 : -32,
              rotate: hovered ? -14 : 22,
            }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </motion.div>

      <div
        className="flex flex-1 flex-col rounded-3xl border border-white/60 px-4 pb-5 pt-16 shadow-xl shadow-magenta-900/10"
        style={{ background: `linear-gradient(165deg, ${item.accentSoft} 0%, #fff 55%)` }}
      >
        <h3 className="font-display text-xl font-bold text-plum-950">{item.name}</h3>
        <p className="mt-1 flex-1 text-sm text-plum-950/70">{item.description}</p>

        <motion.p
          key={unitPrice}
          className="mt-4 font-display text-3xl font-extrabold"
          style={{ color: item.accent }}
          initial={reduceMotion ? false : { scale: 0.92 }}
          animate={{ scale: 1 }}
        >
          {formatRupiah(unitPrice)}
          <span className="ml-1 text-sm font-medium text-plum-950/50">/ box</span>
        </motion.p>

        <motion.div
          layout
          className="mt-3 flex rounded-full p-1"
          style={{ backgroundColor: `${item.accent}22` }}
          role="group"
          aria-label="Ukuran box"
        >
          {BOX_SIZES.map((b) => {
            const active = b.id === boxSizeId;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setBoxSizeId(b.id)}
                className={`relative flex-1 rounded-full px-3 py-2 text-xs font-bold transition sm:text-sm ${
                  active ? 'text-white' : 'text-plum-950/70'
                }`}
                aria-pressed={active}
              >
                {active && !reduceMotion && (
                  <motion.span
                    layoutId={`pill-${item.id}`}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: item.accent }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  />
                )}
                {active && reduceMotion && (
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: item.accent }}
                  />
                )}
                <span className="relative">{b.label}</span>
              </button>
            );
          })}
        </motion.div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <motion.div layout className="flex items-center rounded-full bg-white/80 shadow-inner">
            <button
              type="button"
              className="rounded-full p-2.5 text-plum-950 hover:bg-white"
              aria-label="Kurangi jumlah"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-[2rem] text-center text-sm font-bold">{qty}</span>
            <button
              type="button"
              className="rounded-full p-2.5 text-plum-950 hover:bg-white"
              aria-label="Tambah jumlah"
              onClick={() => setQty((q) => Math.min(99, q + 1))}
            >
              <Plus className="h-4 w-4" />
            </button>
          </motion.div>
          <span className="text-sm font-bold text-plum-950/80">{formatRupiah(unitPrice * qty)}</span>
        </div>

        <motion.button
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          onClick={handleAdd}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold text-white shadow-lg"
          style={{ backgroundColor: item.accent, boxShadow: `0 14px 30px ${item.accent}44` }}
        >
          <ShoppingBag className="h-4 w-4" aria-hidden />
          Tambah ke keranjang
        </motion.button>
      </div>
    </motion.article>
  );
}