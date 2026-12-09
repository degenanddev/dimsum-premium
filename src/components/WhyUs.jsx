import { ChefHat, Leaf, Sparkles } from 'lucide-react';
import { SHOP } from '../config/shop.js';

const BADGES = [
  {
    icon: Sparkles,
    title: 'Selalu fresh',
    text: 'Dimsum dikukus setelah dipesan — tidak stok lama.',
  },
  {
    icon: ChefHat,
    title: 'Homemade',
    text: 'Dibuat di dapur rumah dengan resep keluarga.',
  },
];

export default function WhyUs() {
  const badges = [...BADGES];
  if (SHOP.showHalalClaim) {
    badges.push({
      icon: Leaf,
      title: SHOP.halalClaimText,
      text: 'Klaim bahan dapat disesuaikan di konfigurasi toko.',
    });
  }

  return (
    <section className="border-y border-cream-200 bg-white px-5 py-12" aria-labelledby="why-heading">
      <h2 id="why-heading" className="text-center text-2xl font-bold text-brown-800">
        Kenapa Dimsum Premium?
      </h2>
      <ul className="mx-auto mt-8 grid max-w-4xl gap-6 sm:grid-cols-3">
        {badges.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="rounded-2xl border border-cream-200 bg-cream-50 p-5 text-center shadow-sm transition hover:shadow-md"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-orange-500/15 text-orange-600">
              <Icon className="h-6 w-6" aria-hidden />
            </div>
            <h3 className="mt-3 font-semibold text-brown-800">{title}</h3>
            <p className="mt-1 text-sm text-brown-600">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}