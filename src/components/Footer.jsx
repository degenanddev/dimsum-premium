import { MessageCircle } from 'lucide-react';
import { SHOP } from '../config/shop.js';

export default function Footer() {
  const waLink = `https://wa.me/${SHOP.whatsappNumber}`;

  return (
    <footer className="bg-plum-950 px-5 py-12 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-display text-2xl font-extrabold">{SHOP.name}</p>
          <p className="mt-1 text-orange-pop">{SHOP.tagline}</p>
        </div>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold shadow-lg"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          Chat WhatsApp
        </a>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-center text-xs text-white/50">
        © {new Date().getFullYear()} {SHOP.name}. Pembayaran sandbox Midtrans.
      </p>
    </footer>
  );
}