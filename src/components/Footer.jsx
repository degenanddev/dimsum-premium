import { MessageCircle } from 'lucide-react';
import { SHOP } from '../config/shop.js';

export default function Footer() {
  const waLink = `https://wa.me/${SHOP.whatsappNumber}`;

  return (
    <footer className="border-t border-cream-200 bg-brown-800 px-5 py-10 text-cream-100">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="text-lg font-bold">{SHOP.name}</p>
          <p className="text-sm text-cream-200">{SHOP.tagline}</p>
        </div>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          Chat WhatsApp
        </a>
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-center text-xs text-cream-200/80">
        © {new Date().getFullYear()} {SHOP.name}. Pre-order shop demo — pembayaran sandbox.
      </p>
    </footer>
  );
}