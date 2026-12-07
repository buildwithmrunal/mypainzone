"use client";

import React, { useState } from "react";
import { Icon } from "@/components/Icon";
import { buildWhatsAppTemplateUrl, getProductUrl, type DetailProductRecord } from "@/lib/content";

export function ProductBuyBox({ product }: { product: DetailProductRecord }) {
  const [promoCode, setPromoCode] = useState("");
  const [promoMessage, setPromoMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const handleApplyPromo = () => {
    const normalized = promoCode.trim().toUpperCase();
    if (!normalized) {
      setPromoMessage({ ok: false, text: "Enter a membership or promo code first." });
      return;
    }
    const validCodes = product.validPromoCodes as Record<string, string>;
    if (validCodes[normalized]) {
      setPromoMessage({ ok: true, text: validCodes[normalized] });
    } else {
      setPromoMessage({
        ok: false,
        text: `Code "${normalized}" not recognized. Try MPZCLUB for Creator's Club benefits.`,
      });
    }
  };

  const productUrl = getProductUrl(product.slug);
  const priceLabel = `${product.currency}${product.price}`;
  const whatsappHref =
    promoMessage?.ok && promoCode.trim()
      ? buildWhatsAppTemplateUrl("productOrderWithPromo", {
          productName: product.shopTitle,
          price: priceLabel,
          promoCode: promoCode.trim().toUpperCase(),
          productUrl,
        })
      : buildWhatsAppTemplateUrl("productOrder", {
          productName: product.shopTitle,
          price: priceLabel,
          productUrl,
        });

  return (
    <div className="flex flex-col w-full space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#f4f4f5] leading-none font-body-md font-light">
          {product.title}
        </h1>
        <div className="flex items-center flex-wrap gap-3 pt-1">
          <div className="flex items-center text-[#fe7c01] text-sm" aria-label={`Rated ${product.rating} out of 5`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Icon key={i} name="star" className="w-4 h-4" />
            ))}
          </div>
          <span className="font-semibold text-white text-sm">{product.rating}</span>
          <span className="text-[#71717a] text-sm">·</span>
          <a
            href="#reviews"
            className="text-xs font-label-caps-mono text-[#9ca3af] hover:text-[#fe7c01] underline underline-offset-4 uppercase tracking-wider"
          >
            {product.reviewCountLabel}
          </a>
          <span className="px-2 py-0.5 rounded bg-[#18181b] border border-[#fe7c01]/30 text-[#fe7c01] font-label-caps-sub text-[10px] uppercase tracking-wider">
            {product.inStockLabel}
          </span>
        </div>
      </div>

      <div className="flex items-baseline gap-2 pb-4 border-b border-white/[0.08]">
        <span className="font-anton text-4xl text-[#f4f4f5] tracking-tight">
          {product.currency}
          {product.price}
        </span>
        <span className="text-xs text-[#71717a] font-label-caps-mono self-end pb-0.5">
          {product.taxNote}
        </span>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-label-caps-mono">
            <span className="text-[#9ca3af] uppercase tracking-wider">SIZE</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="py-2.5 px-4 rounded bg-[#18181b] border border-white/[0.08] text-left flex items-center justify-between text-white">
              <div className="flex flex-col text-left">
                <span className="font-label-caps-mono text-xs uppercase tracking-wider font-semibold text-[#f4f4f5]">
                  {product.sizeLabel}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-xs font-label-caps-mono">
            <label
              htmlFor={`promo-${product.id}`}
              className="text-[#9ca3af] uppercase tracking-wider font-label-caps-mono text-xs"
            >
              MEMBERSHIP / PROMO CODE
            </label>
          </div>
          <div className="flex items-center gap-2">
            <input
              id={`promo-${product.id}`}
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder={product.promoPlaceholder}
              className="bg-[#18181b] border border-white/[0.08] rounded px-4 py-2.5 text-xs font-label-caps-mono uppercase tracking-wider text-white placeholder:text-[#52525b] focus:outline-none focus:border-[#fe7c01] flex-1 transition-colors"
            />
            <button
              type="button"
              onClick={handleApplyPromo}
              className="py-2.5 px-5 rounded bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-semibold font-label-caps-mono text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_4px_20px_rgba(254,124,1,0.25)] shrink-0 flex items-center justify-center"
            >
              APPLY
            </button>
          </div>
          <div
            aria-live="polite"
            className={`text-xs font-body-md min-h-[1rem] ${
              promoMessage ? (promoMessage.ok ? "text-[#fe7c01]" : "text-[#9ca3af]") : "sr-only"
            }`}
          >
            {promoMessage?.text}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3 px-4 rounded bg-[#18181b] hover:bg-[#222226] border border-white/[0.1] hover:border-[#fe7c01]/40 text-white font-label-caps-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all w-full"
          >
            <Icon name="whatsapp" className="w-4 h-4 text-[#25D366] shrink-0" />
            <span>{product.whatsappButtonLabel}</span>
          </a>
        </div>

        <div className="p-3 rounded bg-[#0f0f12] border border-white/[0.06] flex items-center gap-3 text-xs text-[#9ca3af]">
          <Icon name="local_shipping" className="w-5 h-5 text-[#fe7c01] shrink-0" />
          <div>
            <span className="text-[#f4f4f5] font-semibold">{product.deliveryHighlight}</span>{" "}
            {product.deliveryDetail}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        {product.highlights.map((item) => (
          <div
            key={item.title}
            className="p-3 rounded bg-[#0e0e11] border border-white/[0.06] flex items-center gap-2.5"
          >
            <Icon name={item.icon} className="w-5 h-5 text-[#fe7c01] shrink-0" />
            <div>
              <div className="font-label-caps-mono text-[11px] font-semibold text-[#f4f4f5] uppercase tracking-wider">
                {item.title}
              </div>
              <div className="font-body-md text-[11px] text-[#71717a]">{item.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
