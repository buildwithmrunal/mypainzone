import { preload } from "react-dom";
import { MEDIA_MANIFEST } from "@/lib/content";

export function VaultPreload({ assetId }: { assetId: string }) {
  const entry = MEDIA_MANIFEST[assetId];
  if (entry) {
    preload(entry.vaultPath, {
      as: "fetch",
      crossOrigin: "anonymous",
      fetchPriority: "high",
    });
  }
  return null;
}
