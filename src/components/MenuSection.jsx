import { MENU_ITEMS } from '../config/menu.js';
import MenuCard from './MenuCard.jsx';

export default function MenuSection() {
  return (
    <section id="menu" className="scroll-mt-20 px-5 py-14" aria-labelledby="menu-heading">
      <div className="mx-auto max-w-6xl">
        <h2 id="menu-heading" className="text-center text-2xl font-bold text-brown-800 md:text-3xl">
          Menu &amp; Harga
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-brown-600">
          Semua harga per box. Pilih rasa dan ukuran, lalu checkout untuk pre-order.
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MENU_ITEMS.map((item) => (
            <li key={item.id}>
              <MenuCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}