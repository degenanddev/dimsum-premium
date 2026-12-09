import sharp from 'sharp';
import { mkdir, copyFile, readdir, unlink } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const uploadsDir =
  process.env.MENU_UPLOADS_DIR ||
  '/home/ubuntu/.cursor/projects/workspace/uploads';
const heroSource = path.join(
  process.env.HERO_SOURCE ||
    '/home/ubuntu/.cursor/projects/workspace/assets/8c9fb988557170b0fc4b554f698a15b4ae0f55d2274ece092ccf5dce32fc79bf.png',
);
const publicDir = path.join(root, 'public');
const heroDir = path.join(publicDir, 'images');
const menuDir = path.join(publicDir, 'images', 'menu');

await mkdir(menuDir, { recursive: true });

const heroBase = path.join(heroDir, 'hero');
await sharp(heroSource)
  .resize(1400, null, { withoutEnlargement: true })
  .webp({ quality: 82 })
  .toFile(`${heroBase}.webp`);
await sharp(heroSource)
  .resize(1400, null, { withoutEnlargement: true })
  .png({ compressionLevel: 9 })
  .toFile(`${heroBase}.png`);

await copyFile(`${heroBase}.webp`, path.join(publicDir, 'og-image.webp'));
await copyFile(`${heroBase}.png`, path.join(publicDir, 'og-image.png'));

const MENU_SLUGS = [
  'original-ayam',
  'udang',
  'crab-stick',
  'mentai',
  'keju-lumer',
  'mix-box',
];

const uploadFiles = await readdir(uploadsDir);
function sourceForSlug(slug) {
  const match = uploadFiles.find(
    (f) => f.startsWith(`${slug}_`) || f.startsWith(`${slug}.`),
  );
  if (!match) {
    throw new Error(`Upload tidak ditemukan untuk: ${slug}`);
  }
  return path.join(uploadsDir, match);
}

const widths = [
  { suffix: '-400', width: 400 },
  { suffix: '', width: 800 },
];

for (const slug of MENU_SLUGS) {
  const src = sourceForSlug(slug);
  for (const { suffix, width } of widths) {
    const out = path.join(menuDir, `${slug}${suffix}.webp`);
    await sharp(src)
      .resize(width, width, { fit: 'cover' })
      .webp({ quality: 82 })
      .toFile(out);
  }
  await sharp(src)
    .resize(800, 800, { fit: 'cover' })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(path.join(menuDir, `${slug}.jpg`));
}

const legacy = ['kani'];
for (const name of legacy) {
  for (const ext of ['webp', 'png']) {
    try {
      await unlink(path.join(menuDir, `${name}.${ext}`));
    } catch {
      /* absent */
    }
  }
}

for (const slug of MENU_SLUGS) {
  try {
    await unlink(path.join(menuDir, `${slug}.png`));
  } catch {
    /* absent */
  }
}

console.log('Hero from poster; menu images optimized from uploads → public/images/menu/');