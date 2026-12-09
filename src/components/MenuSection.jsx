import { MENU_ITEMS } from '../config/menu.js';
import MenuCard from './MenuCard.jsx';

export default function MenuSection() {
  return (
    <section id="menu" className="scroll-mt-16 bg-cream-50 px-5 py-14 md:py-20" aria-labelledby="menu-heading">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-magenta-600">Menu</p>
          <h2 id="menu-heading" className="font-display mt-2 text-3xl font-extrabold text-plum-950 md:text-4xl">
            Pilih rasa favoritmu
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-plum-950/65">
            Geser di HP atau pilih box isi 10 / 20 — harga contoh, bisa diubah di config.
          </p>
        </div>

        <ul className="mt-10 flex gap-5 overflow-x-auto pb-4 pt-6 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:grid-cols-2 md:overflow-visible md:snap-none lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {MENU_ITEMS.map((item, index) => (
            <li key={item.id} className="shrink-0 md:shrink">
              <MenuCard item={item} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}