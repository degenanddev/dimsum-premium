import { ChevronDown } from 'lucide-react';
import { SHOP } from '../config/shop.js';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream-100" aria-labelledby="hero-heading">
      <div className="mx-auto grid max-w-6xl gap-0 md:grid-cols-2 md:gap-8">
        <div className="relative order-2 flex flex-col justify-center px-5 py-10 md:order-1 md:px-8 md:py-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-600">
            Pre-order
          </p>
          <h1
            id="hero-heading"
            className="mt-2 text-3xl font-bold leading-tight text-brown-800 sm:text-4xl md:text-5xl"
          >
            {SHOP.name}
          </h1>
          <p className="mt-2 text-xl font-semibold text-orange-500 sm:text-2xl">{SHOP.tagline}</p>
          <p className="mt-4 max-w-md text-base text-brown-700">
            Dimsum homemade fresh — pesan online, bayar QRIS, pilih jadwal ambil atau antar.
          </p>
          <a
            href="#menu"
            className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-base font-semibold text-white shadow-md transition hover:bg-orange-600"
          >
            Lihat menu
            <ChevronDown className="h-5 w-5" aria-hidden />
          </a>
        </div>
        <div className="relative order-1 aspect-[4/3] md:order-2 md:aspect-auto md:min-h-[420px]">
          <picture>
            <source type="image/webp" srcSet="/images/hero.webp" />
            <img
              src="/images/hero.png"
              alt="Dimsum Premium — poster produk dengan siomay topping mentai dan kani"
              width={1400}
              height={1050}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}