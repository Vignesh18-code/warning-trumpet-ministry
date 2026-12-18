// Generates labelled placeholder images in /public/images.
// Run: npm run images   (existing files are NOT overwritten — your real photos are safe)
import sharp from "sharp";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";

const out = path.join(process.cwd(), "public", "images");
mkdirSync(out, { recursive: true });

const palettes = [
  ["#D82318", "#7A0F0A"],
  ["#BA1B15", "#3B0A08"],
  ["#E2553F", "#8E1A12"],
  ["#9F1D17", "#2B0907"],
];

const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function photoSvg(w, h, rawLabel, i = 0) {
  const label = esc(rawLabel);
  const [a, b] = palettes[i % palettes.length];
  const s = Math.min(w, h);
  const cx = w / 2;
  const cy = h / 2 - s * 0.06;
  const ch = s * 0.34;
  const cw = ch * 0.62;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>
    <radialGradient id="l" cx="0.3" cy="0.2" r="0.9"><stop offset="0" stop-color="#fff" stop-opacity="0.28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#l)"/>
  <g fill="#fff" opacity="0.22">
    <rect x="${cx - cw * 0.09}" y="${cy - ch / 2}" width="${cw * 0.18}" height="${ch}" rx="${cw * 0.03}"/>
    <rect x="${cx - cw / 2}" y="${cy - ch * 0.22}" width="${cw}" height="${cw * 0.18}" rx="${cw * 0.03}"/>
  </g>
  ${label ? `<rect x="${s * 0.04}" y="${s * 0.04}" width="${Math.min(w * 0.6, label.length * s * 0.03 + s * 0.08)}" height="${s * 0.11}" rx="${s * 0.055}" fill="#000" opacity="0.25"/>
  <text x="${s * 0.08}" y="${s * 0.04 + s * 0.072}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(s * 0.042)}" font-weight="700" fill="#fff" opacity="0.9">${label}</text>` : ""}
</svg>`;
}

function logoSvg(size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D82318"/><stop offset="1" stop-color="#BA1B15"/></linearGradient></defs>
  <circle cx="50" cy="50" r="48" fill="url(#g)"/>
  <rect x="45" y="20" width="10" height="60" rx="2" fill="#fff"/>
  <rect x="30" y="34" width="40" height="10" rx="2" fill="#fff"/>
</svg>`;
}

function qrSvg(size) {
  const n = 25, cell = size / (n + 4);
  let rects = "";
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const finder = (x, y) => {
    rects += `<rect x="${(x + 2) * cell}" y="${(y + 2) * cell}" width="${7 * cell}" height="${7 * cell}" fill="#111"/>`;
    rects += `<rect x="${(x + 3) * cell}" y="${(y + 3) * cell}" width="${5 * cell}" height="${5 * cell}" fill="#fff"/>`;
    rects += `<rect x="${(x + 4) * cell}" y="${(y + 4) * cell}" width="${3 * cell}" height="${3 * cell}" fill="#111"/>`;
  };
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const inFinder = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
      if (!inFinder && rnd() > 0.52) rects += `<rect x="${(x + 2) * cell}" y="${(y + 2) * cell}" width="${cell}" height="${cell}" fill="#111"/>`;
    }
  finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">
  <rect width="100%" height="100%" fill="#fff"/>${rects}
  <rect x="${size * 0.22}" y="${size * 0.42}" width="${size * 0.56}" height="${size * 0.16}" rx="8" fill="#D82318"/>
  <text x="50%" y="${size * 0.515}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="${size * 0.05}" font-weight="700" fill="#fff">SAMPLE UPI QR</text>
</svg>`;
}

const photos = [
  // Images shown cropped (object-cover) have no label: the crop would slice it.
  ["hero.jpg", 2400, 1600, ""],
  ["pastor.jpg", 1000, 1250, ""],
  ["leader-1.jpg", 600, 800, ""],
  ["leader-2.jpg", 600, 800, ""],
  ["leader-3.jpg", 600, 800, ""],
  ["leader-4.jpg", 600, 800, ""],
  ["leader-5.jpg", 600, 800, ""],
  ["leader-6.jpg", 600, 800, ""],
  ["ministry-bible-study.jpg", 1200, 750, ""],
  ["ministry-youth.jpg", 1200, 750, ""],
  ["ministry-kids.jpg", 1200, 750, ""],
  ["ministry-couples.jpg", 1200, 750, ""],
  ["ministry-choir.jpg", 1200, 750, ""],
  ["ministry-outreach.jpg", 1200, 750, ""],
  ["event-communion.jpg", 1200, 750, ""],
  ["event-youth.jpg", 1200, 750, ""],
  ["event-couples.jpg", 1200, 750, ""],
  // keep these sizes in sync with gallery.images width/height in content/site.ts
  ["g1.jpg", 1200, 1500, "Gallery 1 · Worship"],
  ["g2.jpg", 1200, 800, "Gallery 2 · Worship"],
  ["g3.jpg", 1200, 1200, "Gallery 3 · Youth"],
  ["g4.jpg", 1200, 1600, "Gallery 4 · Kids"],
  ["g5.jpg", 1200, 800, "Gallery 5 · Outreach"],
  ["g6.jpg", 1200, 1500, "Gallery 6 · Worship"],
  ["g7.jpg", 1200, 900, "Gallery 7 · Youth"],
  ["g8.jpg", 1200, 1200, "Gallery 8 · Kids"],
  ["g9.jpg", 1200, 1500, "Gallery 9 · Outreach"],
  ["g10.jpg", 1200, 800, "Gallery 10 · Worship"],
  ["og.jpg", 1200, 630, "Warning Trumpet Ministry"],
];

let made = 0;
for (const [i, [file, w, h, label]] of photos.entries()) {
  const dest = path.join(out, file);
  if (existsSync(dest)) continue;
  await sharp(Buffer.from(photoSvg(w, h, label, i))).jpeg({ quality: 82, mozjpeg: true }).toFile(dest);
  made++;
}
const extras = [
  ["logo.png", () => sharp(Buffer.from(logoSvg(320))).png()],
  ["upi-qr.png", () => sharp(Buffer.from(qrSvg(600))).png()],
];
for (const [file, fn] of extras) {
  const dest = path.join(out, file);
  if (existsSync(dest)) continue;
  await fn().toFile(dest);
  made++;
}
// Favicon set (App Router file conventions)
const appDir = path.join(process.cwd(), "app");
if (!existsSync(path.join(appDir, "apple-icon.png"))) {
  await sharp(Buffer.from(logoSvg(180))).png().toFile(path.join(appDir, "apple-icon.png"));
  made++;
}
if (!existsSync(path.join(appDir, "icon.png"))) {
  await sharp(Buffer.from(logoSvg(512))).png().toFile(path.join(appDir, "icon.png"));
  made++;
}
console.log(`Placeholder images created: ${made}`);
