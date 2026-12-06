import React from "react";
import { getMediaMeta } from "@/lib/protectedMedia";

interface ProtectedImageProps {
  assetId: string;
  alt: string;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
  pendingLabel?: string;
}

export function ProtectedImage({
  assetId,
  alt,
  className = "",
  priority = false,
  decorative = false,
  pendingLabel,
}: ProtectedImageProps) {
  const meta = getMediaMeta(assetId);

  if (!meta) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[#0b0b0e] border border-white/[0.08] text-center p-4 ${className}`}
      >
        <span className="font-label-caps-mono text-[10px] uppercase tracking-widest text-[#71717a]">
          {pendingLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={meta.vaultPath}
      alt={decorative ? "" : alt}
      aria-hidden={decorative ? true : undefined}
      width={meta.width}
      height={meta.height}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      draggable={false}
      className={`${className} select-none`}
    />
  );
}
