"use client";

import React, { useEffect, useRef, useState } from "react";
import { getMediaMeta, loadProtectedImageUrl } from "@/lib/protectedMedia";

const TRANSPARENT_PLACEHOLDER =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

interface ProtectedImageProps {
  assetId: string;
  alt: string;
  className?: string;
  priority?: boolean;
  decorative?: boolean;
  /** Optional fallback styling while Stitch MCP asset is pending fetch/generation */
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
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [shouldLoad, setShouldLoad] = useState<boolean>(priority);

  useEffect(() => {
    if (!meta || priority) return;
    const node = imgRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [meta, priority]);

  useEffect(() => {
    if (!meta || !shouldLoad) return;
    let active = true;
    loadProtectedImageUrl(assetId)
      .then((objectUrl) => {
        if (active && objectUrl) {
          setSrc(objectUrl);
        }
      })
      .catch(() => {
        // Keep neutral placeholder surface if blocked cross-origin or offline
      });
    return () => {
      active = false;
    };
  }, [assetId, meta, shouldLoad]);

  if (!meta) {
    return (
      <div
        role={decorative ? undefined : "img"}
        aria-hidden={decorative || undefined}
        aria-label={decorative ? undefined : alt}
        className={`bg-[radial-gradient(ellipse_at_center,rgba(254,124,1,0.14)_0%,rgba(14,14,17,0.96)_68%,#050505_100%)] flex items-center justify-center ${className}`}
      >
        {pendingLabel ? (
          <span className="font-label-caps-sub text-[10px] uppercase tracking-widest text-[#71717a] px-3 text-center">
            {pendingLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={src || TRANSPARENT_PLACEHOLDER}
      alt={decorative ? "" : alt}
      aria-hidden={decorative || undefined}
      width={meta.width}
      height={meta.height}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? "sync" : "async"}
      draggable={false}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className={`${className} select-none ${src ? "opacity-100" : "opacity-0"} transition-opacity duration-200`}
    />
  );
}
