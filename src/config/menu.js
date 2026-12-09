/**
 * Satu file untuk edit menu — nama, harga, gambar, aksen warna kartu.
 * Harga di bawah adalah NILAI CONTOH saja.
 * Gambar: `npm run images` dari assets/source/menu/*.png
 */

export const BOX_SIZES = [
  { id: '10', label: 'Isi 10', pieces: 10 },
  { id: '20', label: 'Isi 20', pieces: 20 },
];

const MENU_IMAGE_SIZES = '(max-width: 640px) 72vw, (max-width: 1024px) 40vw, 280px';

function menuImages(slug) {
  const base = `/images/menu/${slug}`;
  return {
    image: `${base}.webp`,
    imageFallback: `${base}.png`,
    imageSrcSet: `${base}-400.webp 400w, ${base}.webp 800w`,
    imageSizes: MENU_IMAGE_SIZES,
  };
}

/** @typedef {{ id: string, name: string, description: string, accent: string, accentSoft: string, image: string, imageFallback: string, imageSrcSet: string, imageSizes: string, prices: Record<string, number> }} MenuItem */

/** @type {MenuItem[]} */
export const MENU_ITEMS = [
  {
    id: 'original-ayam',
    name: 'Original Ayam',
    description: 'Siomay ayam homemade — lembut, gurih, lumer di mulut.',
    accent: '#FF6B35',
    accentSoft: '#FFE8DC',
    ...menuImages('original-ayam'),
    prices: { 10: 35000, 20: 65000 },
  },
  {
    id: 'udang',
    name: 'Udang',
    description: 'Topping udang segar untuk pecinta seafood.',
    accent: '#E91E8C',
    accentSoft: '#FDE7F3',
    ...menuImages('udang'),
    prices: { 10: 40000, 20: 75000 },
  },
  {
    id: 'kani',
    name: 'Crab Stick (Kani)',
    description: 'Slice kani merah-putih, favorit keluarga.',
    accent: '#FF3D57',
    accentSoft: '#FFE5E9',
    ...menuImages('crab-stick'),
    prices: { 10: 38000, 20: 70000 },
  },
  {
    id: 'mentai',
    name: 'Mentai Topping',
    description: 'Taburan mentai gurih dengan sentuhan torched.',
    accent: '#FFB020',
    accentSoft: '#FFF3D6',
    ...menuImages('mentai'),
    prices: { 10: 42000, 20: 78000 },
  },
  {
    id: 'keju-lumer',
    name: 'Keju Lumer',
    description: 'Keju meleleh di setiap gigitan.',
    accent: '#F4B400',
    accentSoft: '#FFF8E1',
    ...menuImages('keju-lumer'),
    prices: { 10: 40000, 20: 74000 },
  },
  {
    id: 'mix-box',
    name: 'Mix Box',
    description: 'Assorted rasa — cocok sharing atau cobain semua.',
    accent: '#9B5DE5',
    accentSoft: '#F0E6FF',
    ...menuImages('mix-box'),
    prices: { 10: 39000, 20: 72000 },
  },
];

export function getMenuItemById(id) {
  return MENU_ITEMS.find((item) => item.id === id);
}