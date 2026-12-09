import { useId, useState } from 'react';
import { ChevronRight } from 'lucide-react';

const FAQS = [
  {
    q: 'Kapan pesanan bisa diambil?',
    a: 'Pilih tanggal & slot saat checkout. Minimal H+1 (Asia/Jakarta), Minggu tutup.',
  },
  {
    q: 'Area antar?',
    a: 'Biaya antar flat — hubungi WhatsApp untuk detail wilayah.',
  },
  { q: 'Pembayaran?', a: 'QRIS via Midtrans (sandbox untuk uji coba).' },
  { q: 'Ubah pesanan setelah bayar?', a: 'Hubungi toko via WhatsApp dengan Order ID.' },
];

export default function FAQ() {
  const baseId = useId();
  const [open, setOpen] = useState(0);

  return (
    <section className="px-5 py-16" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-2xl">
        <h2 id="faq-heading" className="font-display text-center text-3xl font-extrabold text-plum-950">
          FAQ
        </h2>
        <dl className="mt-8 space-y-3">
          {FAQS.map((item, i) => {
            const panelId = `${baseId}-panel-${i}`;
            const expanded = open === i;
            return (
              <div key={item.q} className="overflow-hidden rounded-2xl border border-magenta-600/10 bg-white shadow-sm">
                <dt>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-2 px-5 py-4 text-left font-semibold text-plum-950"
                    onClick={() => setOpen(expanded ? -1 : i)}
                  >
                    {item.q}
                    <ChevronRight
                      className={`h-5 w-5 text-magenta-600 transition ${expanded ? 'rotate-90' : ''}`}
                      aria-hidden
                    />
                  </button>
                </dt>
                {expanded && (
                  <dd id={panelId} className="border-t border-magenta-600/10 px-5 py-3 text-sm text-plum-950/70">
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