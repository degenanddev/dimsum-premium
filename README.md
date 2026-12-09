# Dimsum Premium — Pre-order + QRIS

Toko pre-order mobile-first untuk usaha dimsum rumahan. Stack: **Vite + React (JavaScript)**, **Tailwind CSS**, **lucide-react**, API serverless Vercel di `/api` dengan **Midtrans Core API (QRIS sandbox)**.

## Mulai cepat

```bash
cp .env.example .env.local   # isi kunci Midtrans sandbox
npm install
npm run images               # hero dari poster + menu dari uploads/
npm run dev                  # Vite :5173 + API mirror :3001
```

Buka http://localhost:5173 — permintaan `/api/*` diproxy ke mirror lokal.

## Edit menu, harga, WhatsApp, jadwal

| File | Isi |
|------|-----|
| `src/config/menu.js` | Nama rasa, deskripsi, **harga contoh**, path gambar |
| `src/config/shop.js` | Nama toko, **nomor WhatsApp**, klaim halal, biaya antar |
| `src/config/booking.js` | Lead days, hari tutup, slot waktu |

### Gambar menu

1. Letakkan foto per rasa (1024×1024 JPG) di folder uploads dengan prefix nama:  
   `original-ayam`, `udang`, `crab-stick`, `mentai`, `keju-lumer`, `mix-box`
2. Set `MENU_UPLOADS_DIR` jika folder uploads bukan lokasi default, lalu `npm run images`.
3. Output di `public/images/menu/`:
   - `{slug}-400.webp` dan `{slug}.webp` (800px) untuk `srcset`
   - `{slug}.jpg` fallback
4. Poster produk tetap untuk hero (`public/images/hero.*`).

## Variabel lingkungan

Lihat `.env.example`. Jangan commit `.env.local` atau mengekspos server/signature key ke frontend.

## Pembayaran sandbox

1. Checkout hingga layar QRIS.
2. [Simulator QRIS Midtrans](https://simulator.sandbox.midtrans.com/v2/qris/index)
3. Webhook: `https://<domain>/api/midtrans-webhook`

## Deploy (Vercel)

Push ke `main`, impor repo, set env. Production Midtrans memerlukan KYC.

## Tes

```bash
npm test
npm run build
```