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
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative mx-auto flex w-full max-w-[300px] flex-col md:max-w-none"
      style={{ '--accent': item.accent, '--accent-soft': item.accentSoft }}
    >
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration: 3.8 + index * 0.25, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 -mb-[4.5rem] flex justify-center px-2"
        ref={imgWrapRef}
      >
        <div className="absolute bottom-3 h-8 w-[85%] food-ground-shadow opacity-90" />
        <MenuImage
          item={item}
          className="relative z-10 w-[78%] max-w-[240px] min-w-[160px] transition-transform duration-500 group-hover:scale-[1.06] group-active:scale-[1.03]"
        />
        {!reduceMotion && (
          <motion.img
            src="/images/hero/chopsticks.png"
            alt=""
            aria-hidden
            className="pointer-events-none absolute right-0 top-2 z-20 w-[42%] max-w-[7.5rem] food-shadow"
            animate={{
              opacity: hovered ? 1 : 0,
              x: hovered ? 4 : 40,
              y: hovered ? -4 : -28,
              rotate: hovered ? -16 : 24,
            }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </motion.div>

      <motion.div
        whileHover={reduceMotion ? undefined : { y: -6 }}
        className="flex flex-1 flex-col rounded-3xl border border-white/70 px-3.5 pb-4 pt-[4.75rem] shadow-2xl shadow-magenta-900/15 sm:px-4 sm:pb-5"
        style={{ background: `linear-gradient(165deg, ${item.accentSoft} 0%, #fff 58%)` }}
      >
        <h3 className="font-display text-lg font-bold leading-tight text-plum-950 sm:text-xl">
          {item.name}
        </h3>
        <p className="mt-1 line-clamp-2 flex-1 text-xs leading-snug text-plum-950/70 sm:text-sm">
          {item.description}
        </p>

        <p className="mt-3 font-display text-2xl font-extrabold sm:mt-4 sm:text-3xl" style={{ color: item.accent }}>
          {formatRupiah(unitPrice)}
          <span className="ml-1 text-xs font-medium text-plum-950/50 sm:text-sm">/ box</span>
        </p>

        <div
          className="mt-2.5 flex rounded-full p-0.5 sm:mt-3 sm:p-1"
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
                className={`relative min-w-0 flex-1 rounded-full px-2 py-2 text-[11px] font-bold sm:px-3 sm:text-sm ${
                  active ? 'text-white' : 'text-plum-950/70'
                }`}
                aria-pressed={active}
              >
                {active && (
                  <span
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: item.accent }}
                  />
                )}
                <span className="relative whitespace-nowrap">{b.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center rounded-full bg-white/90 shadow-inner">
            <button
              type="button"
              className="rounded-full p-2 text-plum-950"
              aria-label="Kurangi jumlah"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-[1.75rem] text-center text-sm font-bold">{qty}</span>
            <button
              type="button"
              className="rounded-full p-2 text-plum-950"
              aria-label="Tambah jumlah"
              onClick={() => setQty((q) => Math.min(99, q + 1))}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <span className="ml-auto shrink-0 text-xs font-bold text-plum-950/80 sm:text-sm">
            {formatRupiah(unitPrice * qty)}
          </span>
        </div>

        <motion.button
          type="button"
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          onClick={handleAdd}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-bold text-white shadow-lg sm:mt-4 sm:py-3.5"
          style={{ backgroundColor: item.accent, boxShadow: `0 16px 36px ${item.accent}55` }}
        >
          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden />
          <span className="truncate">Tambah ke keranjang</span>
        </motion.button>
      </motion.div>
    </article>
  );
}