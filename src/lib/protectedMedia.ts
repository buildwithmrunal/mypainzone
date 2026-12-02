import { MEDIA_MANIFEST, type MediaAssetEntry } from "@/lib/content";

const MAGIC_BYTES = [0x4d, 0x50, 0x5a, 0x31]; // "MPZ1"
const SITE_SALT = "MY-PAIN-ZONE-OBSIDIAN-VAULT-V1";

const decodedUrlCache = new Map<string, string>();
const inFlightCache = new Map<string, Promise<string>>();

function deriveKeyBytes(assetId: string): Uint8Array {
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

function decodeVaultPayload(bytes: Uint8Array, assetId: string, fallbackMime: string): Blob {
  if (bytes.length < 16) {
    throw new Error("Invalid vault payload length");
  }
  for (let i = 0; i < 4; i++) {
    if (bytes[i] !== MAGIC_BYTES[i]) {
      throw new Error("Invalid vault payload signature");
    }
  }
  const mimeByte = bytes[4];
  const mimeType =
    mimeByte === 1 ? "image/png" : mimeByte === 2 ? "image/jpeg" : mimeByte === 3 ? "image/webp" : fallbackMime;

  const expectedLen =
    ((bytes[8] << 24) | (bytes[9] << 16) | (bytes[10] << 8) | bytes[11]) >>> 0;
  const body = bytes.subarray(16);
  if (body.length !== expectedLen) {
    throw new Error("Corrupted vault payload size");
  }

  const key = deriveKeyBytes(assetId);
  const plain = new Uint8Array(body.length);
  for (let i = 0; i < body.length; i++) {
    plain[i] = body[i] ^ key[i & 31] ^ ((i * 31) & 0xff);
  }
  return new Blob([plain], { type: mimeType });
}

export function getMediaMeta(assetId: string): MediaAssetEntry | undefined {
  return MEDIA_MANIFEST[assetId];
}

export async function loadProtectedImageUrl(assetId: string): Promise<string | null> {
  if (typeof window === "undefined") return null;

  const existing = decodedUrlCache.get(assetId);
  if (existing) return existing;

  const inflight = inFlightCache.get(assetId);
  if (inflight) return inflight;

  const entry = getMediaMeta(assetId);
  if (!entry) return null;

  const promise = (async () => {
    const targetUrl = new URL(entry.vaultPath, window.location.origin);
    if (targetUrl.origin !== window.location.origin) {
      throw new Error("Cross-origin protected media access blocked");
    }

    const res = await fetch(targetUrl.toString(), {
      method: "GET",
      credentials: "same-origin",
      referrerPolicy: "same-origin",
    });

    if (!res.ok) {
      throw new Error(`Protected media fetch failed (${res.status})`);
    }

    const buffer = await res.arrayBuffer();
    const blob = decodeVaultPayload(new Uint8Array(buffer), assetId, entry.mimeType);
    const objectUrl = URL.createObjectURL(blob);
    decodedUrlCache.set(assetId, objectUrl);
    return objectUrl;
  })();

  inFlightCache.set(assetId, promise);
  try {
    return await promise;
  } finally {
    inFlightCache.delete(assetId);
  }
}
