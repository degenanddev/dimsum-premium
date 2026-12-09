import { motion } from 'framer-motion';

const STEPS = [
  { n: 1, title: 'Pilih menu', text: 'Tambahkan rasa favorit — lihat animasi & fly-to-cart.' },
  { n: 2, title: 'Isi pre-order', text: 'Nama, WhatsApp, tanggal, slot, pickup atau antar.' },
  { n: 3, title: 'Bayar QRIS', text: 'Scan kode di layar pembayaran (sandbox: pakai simulator).' },
  { n: 4, title: 'Konfirmasi', text: 'Kirim pesan ke WhatsApp toko setelah bayar.' },
];

export default function HowToOrder() {
  return (
    <section className="bg-gradient-to-b from-cream-100 to-white px-5 py-16" aria-labelledby="how-heading">
      <div className="mx-auto max-w-4xl">
        <h2 id="how-heading" className="font-display text-center text-3xl font-extrabold text-plum-950">
          Cara pesan
        </h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2">
          {STEPS.map(({ n, title, text }, i) => (
            <motion.li
              key={n}
              className="flex gap-4 rounded-3xl bg-white p-5 shadow-md"
              initial={{ opacity: 0, x: i % 2 ? 12 : -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-magenta-600 to-orange-pop text-lg font-extrabold text-white">
                {n}
              </span>
              <div>
                <h3 className="font-bold text-plum-950">{title}</h3>
                <p className="mt-1 text-sm text-plum-950/65">{text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}