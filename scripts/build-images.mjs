// Derives website assets from the supplied reference image (public/images/original-reference.png).
// The original is preserved untouched; only the architectural photography is used (no branding / device mockups).
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SRC = "public/images/original-reference.png";
const OUT = "public/images";
mkdirSync(OUT, { recursive: true });

const gradMask = (w, h, stops, dir) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" ${
      dir === "v" ? 'x1="0" y1="0" x2="0" y2="1"' : 'x1="0" y1="0" x2="1" y2="0"'
    }>${stops.map(([o, a]) => `<stop offset="${o}" stop-color="#fff" stop-opacity="${a}"/>`).join("")}</linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/></svg>`
  );

// 1. Hero: clean roofline strip of the building on a dark canvas
const W = 2400;
const H = 1350;
const bandH = 520;
const strip = await sharp(SRC)
  .extract({ left: 430, top: 0, width: 722, height: 122 })
  .resize({ width: W, height: bandH, fit: "fill", kernel: "lanczos3" })
  .sharpen({ sigma: 1.2 })
  .toBuffer();
let masked = await sharp(strip)
  .composite([{ input: gradMask(W, bandH, [[0, 0.15], [0.12, 1], [0.9, 1], [1, 1]], "h"), blend: "dest-in" }])
  .toBuffer();
masked = await sharp(masked)
  .composite([{ input: gradMask(W, bandH, [[0, 1], [0.6, 1], [1, 0]], "v"), blend: "dest-in" }])
  .toBuffer();

const canvas = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>
  <radialGradient id="glow" cx="0.72" cy="0.3" r="0.45"><stop offset="0" stop-color="#F2B84B" stop-opacity="0.16"/><stop offset="1" stop-color="#F2B84B" stop-opacity="0"/></radialGradient></defs>
  <rect width="100%" height="100%" fill="#080808"/><rect width="100%" height="100%" fill="url(#glow)"/></svg>`
);
await sharp(canvas)
  .composite([{ input: masked, left: 0, top: 0 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(`${OUT}/xyz-architectural-hero.jpg`);

// 2. Building facade (front elevation with interior glow)
await sharp(SRC)
  .extract({ left: 718, top: 214, width: 262, height: 254 })
  .resize({ width: 1048, kernel: "lanczos3" })
  .sharpen({ sigma: 1 })
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(`${OUT}/xyz-building-facade.jpg`);

// 3. Roofline wide crop
await sharp(SRC)
  .extract({ left: 430, top: 0, width: 722, height: 122 })
  .resize({ width: 1900, kernel: "lanczos3" })
  .sharpen({ sigma: 1 })
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(`${OUT}/xyz-building-roofline.jpg`);

// 4. Mobile hero: portrait composition built from the facade photo
{
  const MW = 1080;
  const MH = 1350;
  const fw = MW;
  const fh = Math.round((fw * 254) / 262);
  const facade = await sharp(SRC)
    .extract({ left: 718, top: 214, width: 262, height: 254 })
    .resize({ width: fw, height: fh, kernel: "lanczos3" })
    .sharpen({ sigma: 1.1 })
    .toBuffer();
  const faded = await sharp(facade)
    .composite([{ input: gradMask(fw, fh, [[0, 0.4], [0.12, 1], [0.5, 1], [0.95, 0]], "v"), blend: "dest-in" }])
    .toBuffer();
  const mcanvas = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${MW}" height="${MH}"><rect width="100%" height="100%" fill="#080808"/></svg>`
  );
  await sharp(mcanvas)
    .composite([{ input: faded, left: 0, top: 0 }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(`${OUT}/xyz-hero-mobile.jpg`);
}

// 5. Open Graph image
await sharp(`${OUT}/xyz-architectural-hero.jpg`)
  .resize(1200, 630, { fit: "cover", position: "top" })
  .jpeg({ quality: 85 })
  .toFile(`${OUT}/og-image.jpg`);
console.log("assets built");
