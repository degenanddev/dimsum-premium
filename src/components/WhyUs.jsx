import { motion } from 'framer-motion';
import { ChefHat, Leaf, Sparkles } from 'lucide-react';
import { SHOP } from '../config/shop.js';

const BADGES = [
  { icon: Sparkles, title: 'Selalu fresh', text: 'Dikukus setelah dipesan — bukan stok lama.' },
  { icon: ChefHat, title: 'Homemade', text: 'Resep keluarga, dibuat dengan penuh perhatian.' },
];

export default function WhyUs() {
  const badges = [...BADGES];
  if (SHOP.showHalalClaim) {
    badges.push({
      icon: Leaf,
      title: SHOP.halalClaimText,
      text: 'Klaim dapat disesuaikan di konfigurasi toko.',
    });
  }

  return (
    <section className="bg-cream-50 px-5 py-14" aria-labelledby="why-heading">
      <div className="mx-auto max-w-6xl">
        <h2 id="why-heading" className="font-display text-center text-2xl font-extrabold text-plum-950 md:text-3xl">
          Kenapa {SHOP.name}?
        </h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-3">
          {badges.map(({ icon: Icon, title, text }, i) => (
            <motion.li
              key={title}
              className="rounded-3xl border border-magenta-600/10 bg-white p-6 shadow-lg shadow-magenta-900/5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-magenta-600/15 text-magenta-600">
                <Icon className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-plum-950">{title}</h3>
              <p className="mt-1 text-sm text-plum-950/65">{text}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}