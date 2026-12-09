import { motion } from 'framer-motion';
import { ArrowRight, Calendar, QrCode, UtensilsCrossed } from 'lucide-react';
import { useMotionPrefs } from '../hooks/useMotionPrefs.js';

const STEPS = [
  {
    id: 1,
    title: 'Pilih rasa',
    text: 'Tambah ke keranjang — isi 10 atau 20 sesuai kebutuhan.',
    icon: UtensilsCrossed,
    image: '/images/menu/mix-box.webp',
    accent: '#FF6B35',
  },
  {
    id: 2,
    title: 'Pilih jadwal',
    text: 'Isi nama, WhatsApp, tanggal & slot, pickup atau antar.',
    icon: Calendar,
    image: '/images/hero/steamer-hero.webp',
    accent: '#B5179E',
  },
  {
    id: 3,
    title: 'Bayar QRIS',
    text: 'Scan kode pembayaran, tunggu konfirmasi, kirim ke WhatsApp toko.',
    icon: QrCode,
    image: '/images/menu/mentai.webp',
    accent: '#9B5DE5',
  },
];

export default function HowToOrder() {
  const { reduceMotion } = useMotionPrefs();

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-white via-cream-100 to-cream-50 px-5 py-16 md:py-20"
      aria-labelledby="how-heading"
    >
      <div className="pointer-events-none absolute right-0 top-10 h-64 w-64 rounded-full bg-magenta-600/10 blur-3xl" />
      <div className="mx-auto max-w-6xl">
        <h2
          id="how-heading"
          className="font-display text-center text-3xl font-extrabold text-plum-950 md:text-4xl"
        >
          Cara pesan
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-plum-950/65">
          Tiga langkah — dari pilih rasa sampai pembayaran QRIS.
        </p>

        <ol className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-stretch lg:justify-center">
          {STEPS.map((step, i) => (
            <li key={step.id} className="relative flex-1 lg:max-w-sm">
              <motion.div
                className="relative rounded-[2rem] border border-magenta-600/10 bg-white p-6 pt-24 shadow-xl"
                initial={false}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        y: [0, -5, 0],
                        transition: {
                          duration: 4.5,
                          repeat: Infinity,
                          delay: i * 0.35,
                          ease: 'easeInOut',
                        },
                      }
                }
              >
                <div className="absolute -top-10 left-1/2 flex -translate-x-1/2 flex-col items-center">
                  <div
                    className="food-ground-shadow absolute bottom-0 h-5 w-28"
                    aria-hidden
                  />
                  <img
                    src={step.image}
                    alt=""
                    className="relative h-28 w-28 object-contain food-shadow"
                    loading="lazy"
                  />
                  <span
                    className="font-display absolute -right-2 -top-2 flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-extrabold text-white shadow-lg"
                    style={{ backgroundColor: step.accent }}
                  >
                    {step.id}
                  </span>
                </div>

                <div
                  className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: step.accent }}
                >
                  <step.icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="font-display text-xl font-bold text-plum-950">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-plum-950/70">{step.text}</p>
              </motion.div>

              {i < STEPS.length - 1 && (
                <div
                  className="mx-auto my-2 flex justify-center text-magenta-600 lg:absolute lg:-right-6 lg:top-1/2 lg:my-0 lg:-translate-y-1/2"
                  aria-hidden
                >
                  <ArrowRight className="hidden h-8 w-8 lg:block" />
                  <ArrowRight className="h-7 w-7 rotate-90 lg:hidden" />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}