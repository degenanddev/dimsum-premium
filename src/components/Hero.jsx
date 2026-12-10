import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SHOP } from '../config/shop.js';
import { useMotionPrefs } from '../hooks/useMotionPrefs.js';
import CurvedDivider from './CurvedDivider.jsx';

/** One loop: approach → pinch → lift → reset */
const PINCH = {
  duration: 5.2,
  delay: 1.1,
  times: [0, 0.32, 0.42, 0.5, 0.68, 1],
};

const easePinch = [0.42, 0.05, 0.2, 1];

export default function Hero() {
  const { reduceMotion } = useMotionPrefs();

  const floatTransition = reduceMotion
    ? undefined
    : { duration: 5, repeat: Infinity, ease: 'easeInOut' };

  const pinchTransition = reduceMotion
    ? undefined
    : {
        duration: PINCH.duration,
        repeat: Infinity,
        repeatDelay: PINCH.delay,
        times: PINCH.times,
        ease: easePinch,
      };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-magenta-700 via-magenta-600 to-plum-950 text-white">
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-orange-pop/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-8 pt-10 md:grid-cols-2 md:items-center md:px-8 md:pb-4 md:pt-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-white/80">
            <Sparkles className="h-4 w-4 text-orange-pop" aria-hidden />
            Pre-order homemade
          </p>
          <h1 className="font-display mt-3 text-balance text-[2.125rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            {SHOP.name}
          </h1>
          <p className="font-display mt-2 text-[1.65rem] font-bold tracking-tight text-orange-pop sm:text-4xl">
            {SHOP.tagline}
          </p>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/85 md:text-lg">
            Dimsum homemade dikukus fresh sesuai jadwal — pilih rasa, bayar QRIS, ambil atau
            antar.
          </p>
          <a
            href="#menu"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-pop px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-orange-pop/40 transition hover:scale-[1.02] hover:bg-[#ff7f4f]"
          >
            Lihat menu
            <ArrowRight className="h-5 w-5" aria-hidden />
          </a>
        </motion.div>

        <motion.div
          className="relative mx-auto aspect-square w-full max-w-md md:max-w-none"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.65 }}
        >
          <div className="absolute bottom-[8%] left-1/2 h-10 w-[58%] -translate-x-1/2 food-ground-shadow" />

          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -14, 0] }}
            transition={floatTransition}
            className="relative z-10"
          >
            <picture>
              <source type="image/webp" srcSet="/images/hero/steamer-hero.webp" />
              <img
                src="/images/hero/steamer-hero.png"
                alt="Keranjang kukusan berisi aneka dimsum premium"
                width={1280}
                height={720}
                fetchPriority="high"
                decoding="async"
                className="mx-auto w-full max-w-lg food-shadow"
              />
            </picture>
            {!reduceMotion && (
              <div className="pointer-events-none absolute left-[38%] top-[18%] flex gap-3">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-10 w-2 rounded-full bg-white/25 blur-[1px]"
                    animate={{ y: [0, -18, 0], opacity: [0.2, 0.55, 0.15] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      delay: i * 0.45,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
            )}
          </motion.div>

          {/* Pinch anchor: dimsum on steamer, chopsticks descend from above (tips down) */}
          <div className="pointer-events-none absolute inset-0 z-20">
            <motion.div
              className="absolute left-[50%] top-[56%] h-0 w-0 -translate-x-1/2"
              animate={
                reduceMotion
                  ? undefined
                  : {
                      y: [0, 0, 2, 2, -46, 0],
                      scale: [1, 1, 0.97, 0.97, 1.03, 1],
                    }
              }
              transition={pinchTransition}
            >
              <img
                src="/images/hero/single-dimsum.png"
                alt=""
                className="absolute bottom-0 left-1/2 w-[min(36vw,9rem)] max-w-none -translate-x-1/2 food-shadow hero-food-pop"
              />
            </motion.div>

            <motion.img
              src="/images/hero/chopsticks.png"
              alt=""
              className="absolute left-1/2 top-[6%] w-[min(40vw,10.5rem)] max-w-none -translate-x-1/2 food-shadow"
              style={{ transformOrigin: '50% 12%' }}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      y: [-64, 6, 0, 2, -52, -64],
                      x: [0, 0, -3, 3, -2, 0],
                      rotate: [-2, 4, -3, 3, -4, -2],
                    }
              }
              transition={pinchTransition}
            />
          </div>

          <motion.a
            href="#menu"
            className="glass absolute bottom-6 right-0 z-30 flex max-w-[220px] items-center gap-3 rounded-3xl px-4 py-3 text-left shadow-xl md:bottom-10 md:right-4"
            animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-pop text-lg">
              🥟
            </span>
            <span>
              <span className="block text-xs font-semibold uppercase tracking-wide text-white/75">
                Siap order?
              </span>
              <span className="font-display text-lg font-bold leading-tight">Pesan Sekarang</span>
            </span>
            <span className="ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-white text-magenta-700">
              <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </motion.a>
        </motion.div>
      </div>

      <CurvedDivider />
    </section>
  );
}