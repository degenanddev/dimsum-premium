import { useId, useState } from 'react';
import { ChevronRight } from 'lucide-react';

const FAQS = [
  {
    q: 'Kapan pesanan bisa diambil?',
    a: 'Pilih tanggal dan slot saat checkout. Minimal H+1 dari hari ini (bisa diatur di konfigurasi).',
  },
  {
    q: 'Area antar ke mana saja?',
    a: 'Saat ini biaya antar flat untuk seluruh area yang disepakati dengan toko — hubungi WhatsApp untuk detail.',
  },
  {
    q: 'Metode pembayaran?',
    a: 'QRIS via Midtrans (saat ini mode sandbox untuk uji coba).',
  },
  {
    q: 'Bisa ubah pesanan setelah bayar?',
    a: 'Hubungi toko lewat WhatsApp sesegera mungkin dengan Order ID Anda.',
  },
];

export default function FAQ() {
  const baseId = useId();
  const [open, setOpen] = useState(0);

  return (
    <section className="px-5 py-14" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-2xl">
        <h2 id="faq-heading" className="text-center text-2xl font-bold text-brown-800">
          FAQ
        </h2>
        <dl className="mt-8 space-y-3">
          {FAQS.map((item, i) => {
            const panelId = `${baseId}-panel-${i}`;
            const expanded = open === i;
            return (
              <div key={item.q} className="rounded-xl border border-cream-200 bg-white">
                <dt>
                  <button
                    type="button"
                    id={`${baseId}-btn-${i}`}
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left font-semibold text-brown-800"
                    onClick={() => setOpen(expanded ? -1 : i)}
                  >
                    {item.q}
                    <ChevronRight
                      className={`h-5 w-5 shrink-0 transition ${expanded ? 'rotate-90' : ''}`}
                      aria-hidden
                    />
                  </button>
                </dt>
                {expanded && (
                  <dd id={panelId} className="border-t border-cream-100 px-4 py-3 text-sm text-brown-600">
                    {item.a}
                  </dd>
                )}
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}