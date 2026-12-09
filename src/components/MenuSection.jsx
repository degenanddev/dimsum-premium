import { MENU_ITEMS } from '../config/menu.js';
import MenuCard from './MenuCard.jsx';

export default function MenuSection() {
  return (
    <section
      id="menu"
      className="scroll-mt-16 overflow-x-hidden bg-cream-50 py-14 md:px-5 md:py-20"
      aria-labelledby="menu-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-0">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-magenta-600">Menu</p>
          <h2
            id="menu-heading"
            className="font-display mt-2 text-3xl font-extrabold text-plum-950 md:text-4xl"
          >
            Pilih rasa favoritmu
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-plum-950/65">
            Geser di HP untuk lihat semua rasa, pilih isi 10 atau 20 per box.
          </p>
        </div>

        <ul className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 pt-8 [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:snap-none md:pb-4 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {MENU_ITEMS.map((item, index) => (
            <li
              key={item.id}
              className="w-[min(calc(100vw-2.5rem),280px)] shrink-0 snap-center md:w-auto md:shrink"
            >
              <MenuCard item={item} index={index} />
            </li>
          ))}
          <li className="w-3 shrink-0 md:hidden" aria-hidden />
        </ul>
      </div>
    </section>
  );
}