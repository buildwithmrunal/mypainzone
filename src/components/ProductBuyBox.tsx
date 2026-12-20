"use client";

import React, { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { buildWhatsAppTemplateUrl, getProductUrl, type DetailProductRecord } from "@/lib/content";

const CONFETTI_PIECES = [
  { tx: "-140px", ty: "-150px", rot: "-240deg", color: "#fe7c01", delay: "0ms" },
  { tx: "-90px", ty: "-180px", rot: "190deg", color: "#ffbd59", delay: "30ms" },
  { tx: "-35px", ty: "-195px", rot: "-310deg", color: "#ffffff", delay: "15ms" },
  { tx: "40px", ty: "-190px", rot: "270deg", color: "#fe7c01", delay: "40ms" },
  { tx: "95px", ty: "-170px", rot: "-180deg", color: "#25D366", delay: "20ms" },
  { tx: "145px", ty: "-145px", rot: "320deg", color: "#ffbd59", delay: "35ms" },
  { tx: "-165px", ty: "-65px", rot: "-150deg", color: "#25D366", delay: "45ms" },
  { tx: "165px", ty: "-60px", rot: "210deg", color: "#ffffff", delay: "25ms" },
  { tx: "-130px", ty: "60px", rot: "160deg", color: "#ffbd59", delay: "55ms" },
  { tx: "-70px", ty: "95px", rot: "-210deg", color: "#fe7c01", delay: "50ms" },
  { tx: "75px", ty: "90px", rot: "240deg", color: "#fe7c01", delay: "40ms" },
  { tx: "135px", ty: "55px", rot: "-270deg", color: "#25D366", delay: "60ms" },
  { tx: "-185px", ty: "-120px", rot: "300deg", color: "#ff8f24", delay: "10ms" },
  { tx: "185px", ty: "-115px", rot: "-300deg", color: "#ff8f24", delay: "15ms" },
  { tx: "0px", ty: "-210px", rot: "420deg", color: "#fe7c01", delay: "0ms" },
  { tx: "-55px", ty: "-130px", rot: "-120deg", color: "#ffffff", delay: "70ms" },
  { tx: "55px", ty: "-135px", rot: "145deg", color: "#ffbd59", delay: "65ms" },
  { tx: "0px", ty: "115px", rot: "195deg", color: "#ffffff", delay: "75ms" },
];

export function ProductBuyBox({ product }: { product: DetailProductRecord }) {
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; benefit: string } | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  const handleApplyPromo = () => {
    const normalized = promoCode.trim().toUpperCase();
    if (!normalized) {
      setAppliedPromo(null);
      setPromoError("Enter a membership or promo code first.");
      return;
    }
    const validCodes = product.validPromoCodes as Record<string, string>;
    if (validCodes[normalized]) {
      setPromoError(null);
      setAppliedPromo({ code: normalized, benefit: validCodes[normalized] });
      setModalOpen(true);
    } else {
      setAppliedPromo(null);
      setPromoError(
        `Code "${normalized}" not recognized. Try MPZCLUB for Creator's Club benefits.`
      );
    }
  };

  const productUrl = getProductUrl(product.slug);
  const priceLabel = `${product.currency}${product.price}`;
  const whatsappHref = appliedPromo
    ? buildWhatsAppTemplateUrl("productOrderWithPromo", {
        productName: product.shopTitle,
        price: priceLabel,
        promoCode: appliedPromo.code,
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
              promoError ? "text-[#9ca3af]" : "sr-only"
            }`}
          >
            {promoError}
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

      <div className="grid grid-cols-2 gap-3 pt-2">
        {product.highlights.map((item) => (
          <div
            key={item.title}
            className="p-3 rounded bg-[#0e0e11] border border-white/[0.06] flex items-center gap-2.5"
          >
            <Icon name="check_circle" className="w-4 h-4 text-[#fe7c01] shrink-0" />
            <div>
              <div className="font-label-caps-mono text-[11px] font-semibold text-[#f4f4f5] uppercase tracking-wider">
                {item.title}
              </div>
              <div className="font-body-md text-[11px] text-[#71717a]">{item.subtitle}</div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && appliedPromo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`promo-modal-title-${product.id}`}
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-xl bg-[#0e0e11] border border-[#fe7c01]/50 p-6 sm:p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.95)] animate-promo-pop overflow-visible"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Party popper confetti burst centered on modal */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
            >
              {CONFETTI_PIECES.map((piece, idx) => (
                <span
                  key={`${appliedPromo.code}-${idx}`}
                  className="animate-confetti-piece absolute w-2.5 h-4 rounded-sm"
                  style={
                    {
                      backgroundColor: piece.color,
                      animationDelay: piece.delay,
                      "--tx": piece.tx,
                      "--ty": piece.ty,
                      "--rot": piece.rot,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>

            <div className="relative z-10 flex flex-col items-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#fe7c01]/15 border border-[#fe7c01]/50 flex items-center justify-center text-3xl">
                🎉
              </div>

              <div className="space-y-1.5">
                <span className="font-label-caps-mono text-[10px] uppercase tracking-widest text-[#fe7c01]">
                  REWARD UNLOCKED
                </span>
                <h2
                  id={`promo-modal-title-${product.id}`}
                  className="font-anton text-2xl sm:text-3xl uppercase tracking-tight text-[#f4f4f5]"
                >
                  Promo Code Applied!
                </h2>
              </div>

              <p className="font-body-md text-sm text-[#e4e4e7] leading-relaxed">
                Promo code{" "}
                <span className="font-label-caps-mono font-bold text-[#fe7c01]">
                  &lsquo;{appliedPromo.code}&rsquo;
                </span>{" "}
                applied successfully.
              </p>

              <p className="font-body-md text-xs text-[#9ca3af] bg-[#141417] border border-white/[0.08] rounded-lg px-4 py-2.5 w-full">
                {appliedPromo.benefit}
              </p>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-full py-3 px-5 rounded bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-label-caps-mono text-xs font-bold uppercase tracking-widest transition-colors"
              >
                Continue to Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
