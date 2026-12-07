"use client";

import React, { useEffect, useRef, useState } from "react";
import { ProtectedImage } from "@/components/ProtectedImage";
import { Icon } from "@/components/Icon";
import type { DetailProductRecord } from "@/lib/content";

export function ReviewSection({ reviews }: { reviews: DetailProductRecord["reviews"] }) {
  const [currentIndex, setCurrentIndex] = useState(reviews.initialSlideIndex ?? 0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const totalSlides = reviews.items.length;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    touchStartX.current = null;
    setPaused(false);
    if (startX === null || totalSlides <= 1) return;
    const endX = e.changedTouches[0]?.clientX;
    if (typeof endX !== "number") return;
    const deltaX = endX - startX;
    if (deltaX <= -40) {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    } else if (deltaX >= 40) {
      setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    }
  };

  useEffect(() => {
    if (paused || totalSlides <= 1) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const id = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused, totalSlides]);

  return (
    <section id="reviews" className="w-full py-12 border-b border-white/[0.06] text-left">
      <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 sm:p-8 flex flex-col space-y-6 shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
            <div className="text-center space-y-2">
              <h2 className="font-semibold text-lg sm:text-xl text-[#f4f4f5] tracking-tight">
                {reviews.heading}
              </h2>
              <div className="flex items-center justify-center gap-3 pt-1">
                <span className="font-anton text-4xl sm:text-5xl text-[#f4f4f5] tracking-tight">
                  {reviews.averageRating}
                </span>
                <div className="flex items-center text-[#fe7c01] text-xl gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" className="w-6 h-6" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#9ca3af] font-label-caps-mono">
                {reviews.totalRatingsLabel}
              </p>
            </div>

            <div className="space-y-3 pt-2 border-t border-b border-white/[0.06] py-5">
              {reviews.distribution.map((row) => (
                <div
                  key={row.stars}
                  className="flex items-center gap-3 text-xs font-label-caps-mono text-[#9ca3af]"
                >
                  <span className="w-12 shrink-0">{row.stars}</span>
                  <div className="flex-1 h-2 bg-[#18181b] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#fe7c01] rounded-full"
                      style={{ width: `${row.percent}%` }}
                    />
                  </div>
                  <span className="w-8 text-right font-medium text-[#f4f4f5]">{row.percent}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col space-y-4 justify-center">
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={() => setPaused(false)}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="w-full flex flex-col bg-[#0e0e11] border border-white/[0.08] rounded-xl p-5 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.8)] relative overflow-hidden my-auto touch-pan-y select-none"
            >
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#fe7c01]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.06] relative z-10">
                <div className="flex items-center gap-2">
                  <Icon name="format_quote" className="w-4 h-4 text-[#fe7c01]" />
                  <span className="font-label-caps-mono text-[10px] uppercase tracking-widest text-[#fe7c01] font-semibold">
                    {reviews.carouselEyebrow}
                  </span>
                </div>
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Customer review slides">
                  {reviews.items.map((item, idx) => {
                    const active = idx === currentIndex;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`Slide ${idx + 1}: ${item.name}`}
                        onClick={() => setCurrentIndex(idx)}
                        className={`review-dot h-1.5 rounded-full transition-all duration-300 ${
                          active ? "w-8 bg-[#fe7c01]" : "w-3 bg-white/20 hover:bg-white/40"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="relative min-h-[195px] sm:min-h-[165px] flex items-center">
                {reviews.items.map((item, idx) => {
                  const active = idx === currentIndex;
                  return (
                    <article
                      key={item.name}
                      aria-hidden={!active}
                      className={`transition-all duration-500 ease-out w-full ${
                        idx === 0 ? "relative" : "absolute inset-0 flex flex-col justify-center"
                      } ${
                        active
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-3 pointer-events-none"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-2.5">
                        <div className="flex items-center gap-3">
                          <ProtectedImage
                            assetId={item.avatarAssetId}
                            alt={item.name}
                            className="w-10 h-10 rounded-full object-cover border-2 border-[#fe7c01]/40 shrink-0"
                          />
                          <div className="flex flex-col text-left">
                            <div className="flex items-center gap-1.5">
                              <span className="font-medium text-sm sm:text-base text-[#f4f4f5]">
                                {item.name}
                              </span>
                              <Icon name="check_circle" className="w-3.5 h-3.5 text-[#25D366]" />
                            </div>
                            <span className="text-[10px] font-label-caps-mono text-[#71717a] uppercase tracking-wider">
                              {item.date} · {item.verifiedText}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center text-[#fe7c01] text-xs gap-0.5 shrink-0" aria-hidden="true">
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <Icon key={starIdx} name="star" className="w-4 h-4" />
                          ))}
                        </div>
                      </div>
                      <h3 className="text-base sm:text-lg font-semibold text-[#f4f4f5] mb-1.5 tracking-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#9ca3af] leading-relaxed">
                        {item.quote}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
