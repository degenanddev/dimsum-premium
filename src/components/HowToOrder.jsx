const STEPS = [
  { n: 1, title: 'Pilih menu', text: 'Tambahkan rasa favorit ke keranjang.' },
  { n: 2, title: 'Isi pre-order', text: 'Nama, WhatsApp, tanggal, slot, pickup atau antar.' },
  { n: 3, title: 'Bayar QRIS', text: 'Scan kode QR di layar — sandbox bisa pakai simulator.' },
  { n: 4, title: 'Konfirmasi', text: 'Kirim bukti ke WhatsApp toko setelah pembayaran sukses.' },
];

export default function HowToOrder() {
  return (
    <section className="bg-cream-100 px-5 py-14" aria-labelledby="how-heading">
      <div className="mx-auto max-w-4xl">
        <h2 id="how-heading" className="text-center text-2xl font-bold text-brown-800">
          Cara pesan
        </h2>
        <ol className="mt-10 space-y-6">
          {STEPS.map(({ n, title, text }) => (
            <li key={n} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 text-lg font-bold text-white"
                aria-hidden
              >
                {n}
              </span>
              <div>
                <h3 className="font-semibold text-brown-800">{title}</h3>
                <p className="mt-1 text-sm text-brown-600">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}