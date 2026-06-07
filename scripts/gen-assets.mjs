// Generate minimal valid PNG assets (icon, splash, favicon) so Expo builds.
// Solid premium-black canvas with a centered gold square mark. No deps.
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const assetsDir = join(root, "apps", "mobile", "assets");
mkdirSync(assetsDir, { recursive: true });

const BG = [10, 10, 11]; // #0A0A0B
const GOLD = [201, 162, 75]; // #C9A24B

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

function makePng(size, withMark) {
  const w = size, h = size;
  // RGBA rows with a 1-byte filter prefix per row.
  const stride = w * 4;
  const raw = Buffer.alloc((stride + 1) * h);
  const markLo = Math.floor(size * 0.32);
  const markHi = Math.floor(size * 0.68);
  for (let y = 0; y < h; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0; // filter: none
    for (let x = 0; x < w; x++) {
      const inMark = withMark && x >= markLo && x < markHi && y >= markLo && y < markHi;
      const [r, g, b] = inMark ? GOLD : BG;
      const p = rowStart + 1 + x * 4;
      raw[p] = r;
      raw[p + 1] = g;
      raw[p + 2] = b;
      raw[p + 3] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    sig,
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

writeFileSync(join(assetsDir, "icon.png"), makePng(1024, true));
writeFileSync(join(assetsDir, "splash.png"), makePng(1024, true));
writeFileSync(join(assetsDir, "favicon.png"), makePng(64, true));
writeFileSync(join(assetsDir, "adaptive-icon.png"), makePng(1024, true));
console.log("[gen-assets] wrote icon/splash/favicon to apps/mobile/assets");
