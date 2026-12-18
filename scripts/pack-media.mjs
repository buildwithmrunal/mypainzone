import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, "src", "assets", "stitch");
const MEDIA_DIR = path.join(ROOT, "public", "media");
const OG_DIR = path.join(ROOT, "public", "og");
const ADMIN_PUBLIC_DIR = path.join(ROOT, "admin", "public");
const OG_ASSETS = new Set([
  "creatine-pdp-showcase",
  "moringa-pdp-showcase",
  "shop-creatine-jar",
  "shop-moringa-pouch",
  "shop-beetroot-pouch",
  "shop-ashwagandha-pouch",
]);
const MANIFEST_PATH = path.join(ROOT, "src", "data", "media-manifest.json");

const MAGIC = Buffer.from("MPZ1", "ascii");
const SITE_SALT = "MY-PAIN-ZONE-OBSIDIAN-VAULT-V1";

function readImageDimensions(buf, ext) {
  if (
    ext === ".png" &&
    buf.length >= 24 &&
    buf.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  ) {
    return {
      mimeType: "image/png",
      width: buf.readUInt32BE(16),
      height: buf.readUInt32BE(20),
    };
  }
  if ((ext === ".jpg" || ext === ".jpeg") && buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length - 9) {
      if (buf[i] !== 0xff) break;
      const marker = buf[i + 1];
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
        return {
          mimeType: "image/jpeg",
          width: buf.readUInt16BE(i + 7),
          height: buf.readUInt16BE(i + 5),
        };
      }
      if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        i += 2;
        continue;
      }
      const segLen = buf.readUInt16BE(i + 2);
      i += 2 + segLen;
    }
    return { mimeType: "image/jpeg", width: 800, height: 800 };
  }
  if (ext === ".webp" && buf.slice(0, 4).toString("ascii") === "RIFF") {
    return { mimeType: "image/webp", width: 800, height: 800 };
  }
  throw new Error(`Unsupported image format for extension: ${ext}`);
}

/** Deterministic 32-byte key shared with src/lib/protectedMedia.ts (works in any browser context). */
function deriveKeyBytes(assetId) {
  const input = `${SITE_SALT}:${assetId}`;
  let h = 2166136261 >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  const key = new Uint8Array(32);
  let state = h || 0x9e3779b9;
  for (let i = 0; i < 32; i++) {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    key[i] = ((t ^ (t >>> 14)) >>> 0) & 0xff;
  }
  return key;
}

function encodePayload(rawBuffer, assetId, mimeType) {
  const key = deriveKeyBytes(assetId);
  const mimeByte = mimeType === "image/png" ? 1 : mimeType === "image/jpeg" ? 2 : 3;
  const header = Buffer.alloc(16);
  MAGIC.copy(header, 0);
  header[4] = mimeByte;
  header.writeUInt32BE(rawBuffer.length, 8);

  const scrambled = Buffer.allocUnsafe(rawBuffer.length);
  for (let i = 0; i < rawBuffer.length; i++) {
    scrambled[i] = rawBuffer[i] ^ key[i & 31] ^ ((i * 31) & 0xff);
  }
  return Buffer.concat([header, scrambled]);
}

function main() {
  fs.mkdirSync(MEDIA_DIR, { recursive: true });
  fs.mkdirSync(OG_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });

  for (const dir of [MEDIA_DIR, OG_DIR]) {
    for (const existing of fs.readdirSync(dir)) {
      if (/\.(png|jpe?g|webp)$/i.test(existing)) {
        fs.unlinkSync(path.join(dir, existing));
      }
    }
  }

  const files = fs.existsSync(SOURCE_DIR)
    ? fs.readdirSync(SOURCE_DIR).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort()
    : [];

  const manifest = {};
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const assetId = path.basename(file, ext);
    const fullPath = path.join(SOURCE_DIR, file);
    const rawBuffer = fs.readFileSync(fullPath);
    const { mimeType, width, height } = readImageDimensions(rawBuffer, ext);
    fs.copyFileSync(fullPath, path.join(MEDIA_DIR, file));
    if (OG_ASSETS.has(assetId)) {
      fs.copyFileSync(fullPath, path.join(OG_DIR, file));
    }
    if (assetId === "brand-logo") {
      fs.mkdirSync(ADMIN_PUBLIC_DIR, { recursive: true });
      fs.copyFileSync(fullPath, path.join(ADMIN_PUBLIC_DIR, file));
    }

    manifest[assetId] = {
      id: assetId,
      vaultPath: `/media/${file}`,
      mimeType,
      width,
      height,
      bytes: rawBuffer.length,
    };
  }

  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`Synced ${Object.keys(manifest).length} Stitch assets into public/media/`);
}

main();
