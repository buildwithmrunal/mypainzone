"use client";

import React, { useState } from "react";
import { ProtectedImage } from "@/components/ProtectedImage";
import { Icon } from "@/components/Icon";
import type { DetailProductRecord } from "@/lib/content";

type TabId = "showcase" | "labTest" | "facts" | "usage";

export function ProductGallery({ product }: { product: DetailProductRecord }) {
  const [activeTab, setActiveTab] = useState<TabId>("showcase");

  const activePanel =
    activeTab === "labTest"
      ? product.galleryPanels.labTest
      : activeTab === "facts"
      ? product.galleryPanels.facts
      : activeTab === "usage"
      ? product.galleryPanels.usage
      : null;

  return (
    <div className="flex flex-col-reverse sm:flex-row gap-4 w-full items-start lg:sticky lg:top-28 self-start">
      <div
        role="tablist"
        aria-label="Product media and technical panels"
        className="flex flex-row sm:flex-col gap-3 w-full sm:w-20 md:w-24 shrink-0"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "showcase"}
          aria-label="View product packshot"
          onClick={() => setActiveTab("showcase")}
          className={`relative w-full aspect-square rounded bg-[#0e0e11] p-2 flex items-center justify-center overflow-hidden transition-all ${
            activeTab === "showcase"
              ? "border-2 border-[#fe7c01] opacity-100"
              : "border border-white/[0.08] hover:border-white/[0.2] opacity-70 hover:opacity-100"
          }`}
        >
          <ProtectedImage
            assetId={product.pdpAssetId}
            alt={product.pdpThumbAlt}
            className="max-h-full w-auto object-contain"
            priority
          />
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "labTest"}
          onClick={() => setActiveTab("labTest")}
          className={`relative w-full aspect-square rounded bg-[#0e0e11] p-2 flex items-center justify-center overflow-hidden transition-all ${
            activeTab === "labTest"
              ? "border-2 border-[#fe7c01] opacity-100"
              : "border border-white/[0.08] hover:border-white/[0.2] opacity-70 hover:opacity-100"
          }`}
        >
          <div className="flex flex-col items-center justify-center text-center text-[#71717a] gap-1">
            <Icon name="verified" className="w-5 h-5 text-[#fe7c01]" />
            <span className="font-label-caps-sub text-[9px] uppercase tracking-wider text-white">
              LAB TEST
            </span>
          </div>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "facts"}
          onClick={() => setActiveTab("facts")}
          className={`relative w-full aspect-square rounded bg-[#0e0e11] p-2 flex items-center justify-center overflow-hidden transition-all ${
            activeTab === "facts"
              ? "border-2 border-[#fe7c01] opacity-100"
              : "border border-white/[0.08] hover:border-white/[0.2] opacity-70 hover:opacity-100"
          }`}
        >
          <div className="flex flex-col items-center justify-center text-center text-[#71717a] gap-1">
            <Icon name="nutrition" className="w-5 h-5 text-[#fe7c01]" />
            <span className="font-label-caps-sub text-[9px] uppercase tracking-wider text-white">
              FACTS
            </span>
          </div>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "usage"}
          onClick={() => setActiveTab("usage")}
          className={`relative w-full aspect-square rounded bg-[#0e0e11] p-2 flex items-center justify-center overflow-hidden transition-all ${
            activeTab === "usage"
              ? "border-2 border-[#fe7c01] opacity-100"
              : "border border-white/[0.08] hover:border-white/[0.2] opacity-70 hover:opacity-100"
          }`}
        >
          <div className="flex flex-col items-center justify-center text-center text-[#71717a] gap-1">
            <Icon name="sports_gymnastics" className="w-5 h-5 text-[#fe7c01]" />
            <span className="font-label-caps-sub text-[9px] uppercase tracking-wider text-white">
              USAGE
            </span>
          </div>
        </button>
      </div>

      <div
        role="tabpanel"
        className="flex-1 w-full aspect-square relative bg-[#0e0e11] border border-white/[0.08] rounded-lg flex items-center justify-center overflow-hidden group shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
      >
        <div className="absolute inset-0 bg-radial from-[#fe7c01]/10 via-transparent to-transparent opacity-60 pointer-events-none" />

        {product.badgeUppercase && (
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
            <span className="px-2.5 py-1 bg-[#fe7c01] text-black font-anton text-xs tracking-wider uppercase rounded">
              {product.badgeUppercase}
            </span>
          </div>
        )}

        {activeTab === "showcase" || !activePanel ? (
          <ProtectedImage
            assetId={product.pdpAssetId}
            alt={product.pdpImageAlt}
            priority
            className="relative z-10 w-full h-full object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_15px_35px_rgba(0,0,0,0.9)]"
          />
        ) : (
          <div className="relative z-10 w-full h-full p-6 sm:p-10 flex flex-col justify-center text-left bg-[#0b0b0e]">
            <div className="space-y-1 pb-4 border-b border-white/[0.1]">
              <div className="font-label-caps-mono text-[10px] uppercase tracking-widest text-[#fe7c01]">
                {activePanel.eyebrow}
              </div>
              <h2 className="font-anton text-2xl sm:text-3xl uppercase tracking-tight text-white">
                {activePanel.heading}
              </h2>
            </div>

            <dl className="divide-y divide-white/[0.08] pt-2">
              {activePanel.items.map((row) => (
                <div key={row.label} className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <dt className="font-label-caps-sub text-[10px] uppercase tracking-widest text-[#9ca3af]">
                    {row.label}
                  </dt>
                  <dd className="font-body-md text-sm font-medium text-[#f4f4f5]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
