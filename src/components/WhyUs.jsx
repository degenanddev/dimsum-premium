import { motion } from 'framer-motion';
import { CalendarClock, ChefHat, Leaf, QrCode, Sparkles } from 'lucide-react';
import { SHOP } from '../config/shop.js';
import { useMotionPrefs } from '../hooks/useMotionPrefs.js';

export default function WhyUs() {
  const { reduceMotion } = useMotionPrefs();

  const tiles = [
    {
      icon: Sparkles,
      title: 'Dikukus fresh',
      text: 'Dimsum dikukus setelah Anda pesan — bukan stok bekukan.',
      tint: 'from-orange-100 to-white',
      iconBg: 'bg-orange-500/15 text-orange-600',
    },
    {
      icon: ChefHat,
      title: 'Homemade',
      text: 'Resep keluarga, dibuat penuh perhatian di dapur rumah.',
      tint: 'from-fuchsia-100 to-white',
      iconBg: 'bg-magenta-600/15 text-magenta-600',
    },
  ];

  if (SHOP.showHalalClaim) {
    tiles.push({
      icon: Leaf,
      title: SHOP.halalClaimText,
      text: 'Bahan dipilih dengan teliti untuk ketenangan Anda.',
      tint: 'from-emerald-50 to-white',
      iconBg: 'bg-emerald-600/15 text-emerald-700',
    });
  } else {
    tiles.push({
      icon: CalendarClock,
      title: 'Pre-order terjadwal',
      text: 'Pilih tanggal & slot — kami siapkan pesanan tepat waktu.',
      tint: 'from-amber-50 to-white',
      iconBg: 'bg-amber-500/15 text-amber-700',
    });
  }

  tiles.push({
    icon: QrCode,
    title: 'Bayar QRIS',
    text: 'Checkout aman & cepat — scan, bayar, langsung dapat jadwal ambil/antar.',
    tint: 'from-violet-100 to-white',
    iconBg: 'bg-violet-600/15 text-violet-600',
  });

  return (
    <section className="bg-cream-50 px-5 py-16 md:py-20" aria-labelledby="why-heading">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-magenta-600">
          Keunggulan
        </p>
        <h2
          id="why-heading"
          className="font-display mt-2 text-center text-3xl font-extrabold text-plum-950 md:text-4xl"
        >
          Kenapa {SHOP.name}?
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map(({ icon: Icon, title, text, tint, iconBg }, i) => (
            <li
              key={title}
              className={`rounded-3xl border border-magenta-600/10 bg-gradient-to-br ${tint} p-6 shadow-lg shadow-magenta-900/5`}
            >
              <motion.div
                initial={false}
                animate={
                  reduceMotion
                    ? undefined
                    : { opacity: 1, y: [0, -3, 0] }
                }
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 4, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }
                }
              >
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${iconBg}`}>
                  <Icon className="h-7 w-7" aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-plum-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-plum-950/70">{text}</p>
              </motion.div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}