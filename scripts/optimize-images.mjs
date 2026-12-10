import sharp from 'sharp';
import { mkdir, copyFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const sourceMenu = path.join(root, 'assets/source/menu');
const sourceHero = path.join(root, 'assets/source/hero');
const publicDir = path.join(root, 'public');
const menuDir = path.join(publicDir, 'images/menu');
const heroOutDir = path.join(publicDir, 'images/hero');

await mkdir(menuDir, { recursive: true });
await mkdir(heroOutDir, { recursive: true });

const MENU_SLUGS = [
  'original-ayam',
  'udang',
  'crab-stick',
  'mentai',
  'keju-lumer',
  'mix-box',
];

const widths = [
  { suffix: '-400', width: 400 },
  { suffix: '', width: 800 },
];

for (const slug of MENU_SLUGS) {
  const src = path.join(sourceMenu, `${slug}.png`);
  for (const { suffix, width } of widths) {
    await sharp(src)
      .resize(width, width, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .webp({ quality: 86, effort: 4 })
      .toFile(path.join(menuDir, `${slug}${suffix}.webp`));
  }
  await sharp(src)
    .resize(800, 800, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(path.join(menuDir, `${slug}.png`));
}

const HERO_ASSETS = [
  { name: 'steamer-hero', max: 1280, height: 720 },
  { name: 'chopsticks', max: 512 },
  { name: 'single-dimsum', max: 512 },
];

const transparent = { r: 0, g: 0, b: 0, alpha: 0 };

function loadHeroSource(name) {
  const src = path.join(sourceHero, `${name}.png`);
  let img = sharp(src);
  // Source cutout is diagonal (tips BL, handles TR) → upright for pinch-from-above UI
  if (name === 'chopsticks') {
    // Thick handles up, thin tips down (source diagonal BL→TR)
    img = img.rotate(-45, { background: transparent });
  }
  return img;
}

for (const asset of HERO_ASSETS) {
  const resizeOpts = asset.height
    ? { width: asset.max, height: asset.height }
    : { width: asset.max, height: asset.max };
  const base = loadHeroSource(asset.name).resize({
    ...resizeOpts,
    fit: 'contain',
    background: transparent,
  });
  await base.clone().webp({ quality: 88 }).toFile(path.join(heroOutDir, `${asset.name}.webp`));
  await base.clone().png().toFile(path.join(heroOutDir, `${asset.name}.png`));
}

await copyFile(
  path.join(heroOutDir, 'steamer-hero.webp'),
  path.join(publicDir, 'og-image.webp'),
);
await copyFile(
  path.join(heroOutDir, 'steamer-hero.png'),
  path.join(publicDir, 'og-image.png'),
);

console.log('Optimized 3D menu + hero assets → public/images/');