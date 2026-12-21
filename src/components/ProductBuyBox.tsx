"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import {
  buildWhatsAppTemplateUrl,
  formatPrice,
  getDiscountSummary,
  getProductUrl,
  type DetailProductRecord,
} from "@/lib/content";

interface SparkParticle {
  kind: "spark" | "ember";
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  coreColor: string;
  age: number;
  life: number;
  swayPhase: number;
  swayFreq: number;
  swayAmp: number;
}

const SPARK_PALETTE = [
  { color: "#fe7c01", core: "#fde68a" },
  { color: "#ff8f24", core: "#fff7ed" },
  { color: "#ffbd59", core: "#ffffff" },
  { color: "#22c55e", core: "#bbf7d0" },
];

function spawnPerimeterBurst(
  width: number,
  height: number,
  cardRect: { width: number; height: number },
  sparkCount: number,
  emberCount: number
): SparkParticle[] {
  const cx = width / 2;
  const cy = height / 2;
  const rx = Math.max(cardRect.width * 0.44, 140);
  const ry = Math.max(cardRect.height * 0.44, 110);
  const scale = Math.min(Math.max(Math.min(width, height) / 680, 0.72), 1.35);
  const particles: SparkParticle[] = [];

  for (let i = 0; i < sparkCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const x = cx + Math.cos(angle) * rx * (0.85 + Math.random() * 0.18);
    const y = cy + Math.sin(angle) * ry * (0.85 + Math.random() * 0.18);
    const speed = (280 + Math.random() * 440) * scale;
    const palette = SPARK_PALETTE[i % SPARK_PALETTE.length];

    particles.push({
      kind: "spark",
      x,
      y,
      px: x,
      py: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 35 * scale,
      size: 1.4 + Math.random() * 1.6,
      color: palette.color,
      coreColor: palette.core,
      age: 0,
      life: 0.75 + Math.random() * 0.7,
      swayPhase: 0,
      swayFreq: 0,
      swayAmp: 0,
    });
  }

  for (let i = 0; i < emberCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const x = cx + Math.cos(angle) * rx * (0.78 + Math.random() * 0.34);
    const y = cy + Math.sin(angle) * ry * (0.78 + Math.random() * 0.34);
    const outwardSpeed = (70 + Math.random() * 170) * scale;
    const palette = SPARK_PALETTE[(i + 1) % SPARK_PALETTE.length];

    particles.push({
      kind: "ember",
      x,
      y,
      px: x,
      py: y,
      vx: Math.cos(angle) * outwardSpeed,
      vy: Math.sin(angle) * outwardSpeed * 0.55 - (85 + Math.random() * 120) * scale,
      size: 1.8 + Math.random() * 2.8,
      color: palette.color,
      coreColor: palette.core,
      age: 0,
      life: 1.55 + Math.random() * 1.2,
      swayPhase: Math.random() * Math.PI * 2,
      swayFreq: 2.2 + Math.random() * 2.4,
      swayAmp: 18 + Math.random() * 26,
    });
  }

  return particles;
}

export function ProductBuyBox({ product }: { product: DetailProductRecord }) {
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; benefit: string } | null>(null);
  const [promoStatus, setPromoStatus] = useState<{ message: string; isError: boolean } | null>(
    null
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [celebrationTick, setCelebrationTick] = useState(0);
  const [highlightWhatsapp, setHighlightWhatsapp] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const sparksCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const promoInputRef = useRef<HTMLInputElement | null>(null);
  const modalPrimaryCtaRef = useRef<HTMLAnchorElement | null>(null);
  const modalTitleId = useId();

  const closePromoModal = (shouldHighlightWhatsapp = true) => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      setModalOpen(false);
    }
    if (shouldHighlightWhatsapp) {
      setHighlightWhatsapp(true);
    }
  };

  useEffect(() => {
    if (!highlightWhatsapp) return;
    const timer = window.setTimeout(() => setHighlightWhatsapp(false), 1500);
    return () => window.clearTimeout(timer);
  }, [highlightWhatsapp]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (modalOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      requestAnimationFrame(() => {
        modalPrimaryCtaRef.current?.focus();
      });
    } else if (dialog.open) {
      dialog.close();
    }
  }, [modalOpen]);

  // Fallback for browsers without native <dialog closedby="any"> light-dismiss support
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutsideDialog = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = dialog.open && isOutsideDialog(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && dialog.open && isOutsideDialog(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  // Branded ember & energy sparks radiating behind the modal card above the backdrop
  useEffect(() => {
    const canvas = sparksCanvasRef.current;
    if (!canvas || !modalOpen || celebrationTick === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const syncCanvasSize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncCanvasSize();
    window.addEventListener("resize", syncCanvasSize);

    const rect = cardRef.current?.getBoundingClientRect() ?? { width: 420, height: 280 };
    const particles: SparkParticle[] = spawnPerimeterBurst(width, height, rect, 56, 46);
    const waveTwoTimer = window.setTimeout(() => {
      const latestRect = cardRef.current?.getBoundingClientRect() ?? rect;
      particles.push(...spawnPerimeterBurst(width, height, latestRect, 34, 34));
    }, 150);

    let rafId = 0;
    const startTime = performance.now();
    let lastTime = startTime;

    const frame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // Subtle expanding radial energy wave from behind the modal card
      if (elapsed < 0.55) {
        const progress = elapsed / 0.55;
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const cx = width / 2;
        const cy = height / 2;
        const baseR = Math.hypot(rect.width, rect.height) * 0.42;
        const ringR = baseR + easeOut * Math.min(width, height) * 0.28;
        ctx.beginPath();
        ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(254, 124, 1, ${(1 - progress) * 0.35})`;
        ctx.lineWidth = 2.5 * (1 - progress * 0.6);
        ctx.stroke();
      }

      const sparkDrag = Math.pow(0.92, dt * 60);
      const emberDrag = Math.pow(0.97, dt * 60);
      let activeCount = 0;

      for (const p of particles) {
        p.age += dt;
        if (p.age >= p.life) continue;
        activeCount++;

        p.px = p.x;
        p.py = p.y;

        if (p.kind === "spark") {
          p.vx *= sparkDrag;
          p.vy = p.vy * sparkDrag - 22 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          const t = p.age / p.life;
          const alpha = t < 0.2 ? t / 0.2 : Math.max(0, 1 - (t - 0.2) / 0.8);

          // Outer warm streak
          ctx.beginPath();
          ctx.moveTo(p.px, p.py);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = alpha * 0.72;
          ctx.lineWidth = p.size * 2.2;
          ctx.lineCap = "round";
          ctx.stroke();

          // Hot bright core streak
          ctx.beginPath();
          ctx.moveTo(p.px, p.py);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = p.coreColor;
          ctx.globalAlpha = alpha * 0.95;
          ctx.lineWidth = p.size * 0.85;
          ctx.stroke();
        } else {
          p.vx *= emberDrag;
          p.vy = p.vy * emberDrag - 18 * dt;
          p.x += (p.vx + Math.sin(p.age * p.swayFreq + p.swayPhase) * p.swayAmp) * dt;
          p.y += p.vy * dt;

          const fadeStart = p.life * 0.52;
          const baseAlpha =
            p.age > fadeStart
              ? Math.max(0, 1 - (p.age - fadeStart) / (p.life - fadeStart))
              : 1;
          const shimmer = 0.75 + 0.25 * Math.sin(p.age * 7 + p.swayPhase);
          const alpha = baseAlpha * shimmer;

          const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3.2);
          glow.addColorStop(0, p.coreColor);
          glow.addColorStop(0.35, p.color);
          glow.addColorStop(1, "rgba(254, 124, 1, 0)");

          ctx.globalAlpha = alpha;
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

      if (activeCount > 0 || elapsed < 0.55) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.clearTimeout(waveTwoTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", syncCanvasSize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [modalOpen, celebrationTick]);

  const handleApplyPromo = () => {
    if (appliedPromo) return;
    const normalized = promoCode.trim().toUpperCase();
    if (!normalized) {
      setPromoStatus({ message: "Enter a membership or promo code first.", isError: true });
      return;
    }
    const validCodes = product.validPromoCodes as Record<string, string>;
    if (validCodes[normalized]) {
      setPromoStatus({ message: `Promo code ${normalized} applied.`, isError: false });
      setAppliedPromo({ code: normalized, benefit: validCodes[normalized] });
      setCelebrationTick((n) => n + 1);
      setModalOpen(true);
      try {
        if ("vibrate" in navigator) {
          navigator.vibrate(35);
        }
      } catch {
        // Ignore on platforms where vibration is disallowed
      }
    } else {
      setPromoStatus({
        message: `Code "${normalized}" not recognized. Try MPZCLUB for Creator's Club benefits.`,
        isError: true,
      });
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoCode("");
    setHighlightWhatsapp(false);
    setPromoStatus({ message: "Promo code removed.", isError: false });
    requestAnimationFrame(() => {
      promoInputRef.current?.focus();
    });
  };

  const productUrl = getProductUrl(product.slug);
  const priceLabel = formatPrice(product.price, product.currency);
  const discount = getDiscountSummary(product.price, product.compareAtPrice);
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
    <>
      <div className="flex flex-col w-full space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#f4f4f5] leading-none font-body-md font-light">
            {product.title}
          </h1>
          <div className="flex items-center flex-wrap gap-3 pt-1">
            <div
              className="flex items-center text-[#fe7c01] text-sm"
              aria-label={`Rated ${product.rating} out of 5`}
            >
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

        <div className="flex items-baseline flex-wrap gap-2.5 pb-4 border-b border-white/[0.08]">
          <span className="font-anton text-4xl text-[#f4f4f5] tracking-tight leading-none">
            {priceLabel}
          </span>
          {discount && (
            <>
              <del className="font-anton text-xl text-[#71717a] line-through leading-none">
                <span className="sr-only">Original price: </span>
                {formatPrice(discount.compareAtPrice, product.currency)}
              </del>
              <span className="self-end mb-[2px] px-2 py-0.5 rounded bg-[#22c55e]/15 border border-[#22c55e]/40 text-[#4ade80] font-label-caps-mono text-[10px] font-bold uppercase tracking-widest leading-none">
                {discount.discountPercent}% OFF
              </span>
            </>
          )}
          <span className="text-xs text-[#71717a] font-label-caps-mono leading-none">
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

            {appliedPromo ? (
              <div
                data-testid="applied-promo-chip"
                className="flex items-center justify-between gap-3 bg-[#22c55e]/10 border border-[#22c55e]/40 rounded px-3.5 py-2.5"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon name="check_circle" className="w-4 h-4 text-[#22c55e] shrink-0" />
                  <div className="flex items-center gap-2 flex-wrap min-w-0">
                    <span className="font-label-caps-mono text-xs font-bold uppercase tracking-wider text-[#f4f4f5]">
                      {appliedPromo.code}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#22c55e]/20 text-[#4ade80] font-label-caps-mono text-[10px] font-semibold uppercase tracking-widest">
                      Applied
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRemovePromo}
                  aria-label={`Remove promo code ${appliedPromo.code}`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/[0.06] hover:bg-red-500/20 border border-white/[0.1] hover:border-red-500/40 text-[#9ca3af] hover:text-red-300 font-label-caps-mono text-[10px] uppercase tracking-wider transition-colors shrink-0"
                >
                  <Icon name="close" className="w-3 h-3" />
                  <span>Remove</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <input
                  ref={promoInputRef}
                  id={`promo-${product.id}`}
                  type="text"
                  value={promoCode}
                  onChange={(e) => {
                    setPromoCode(e.target.value);
                    if (promoStatus) setPromoStatus(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleApplyPromo();
                    }
                  }}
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
            )}

            <div
              aria-live="polite"
              className={`text-xs font-body-md min-h-[1rem] ${
                promoStatus?.isError ? "text-[#9ca3af]" : "sr-only"
              }`}
            >
              {promoStatus?.message || ""}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`py-3 px-4 rounded bg-[#18181b] hover:bg-[#222226] border border-white/[0.1] hover:border-[#fe7c01]/40 text-white font-label-caps-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all w-full ${
                highlightWhatsapp ? "animate-cta-highlight" : ""
              }`}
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
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={modalTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="mpz-promo-modal"
        onClose={() => {
          if (dialogRef.current) {
            dialogRef.current.returnValue = "";
          }
          setModalOpen(false);
          setHighlightWhatsapp(true);
        }}
      >
        <canvas ref={sparksCanvasRef} aria-hidden="true" className="mpz-sparks-canvas" />

        {appliedPromo && (
          <div
            ref={cardRef}
            key={celebrationTick}
            className="relative z-10 overflow-hidden rounded-xl bg-[#0e0e11] border border-[#fe7c01]/50 p-6 sm:p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.95)] max-h-[calc(100dvh-2rem)] overflow-y-auto animate-promo-pop"
          >
            {/* Single metallic shimmer sweep across the modal card */}
            <div
              aria-hidden="true"
              className="animate-promo-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
            />

            <div className="relative z-10 flex flex-col items-center space-y-4">
              <div
                aria-hidden="true"
                className="relative w-16 h-16 flex items-center justify-center animate-check-badge"
              >
                <span className="animate-check-ring absolute inset-0 rounded-full bg-[#22c55e]/25 border border-[#22c55e]/60" />
                <svg
                  viewBox="0 0 48 48"
                  className="relative w-16 h-16 overflow-visible"
                  fill="none"
                >
                  <circle cx="24" cy="24" r="21" fill="rgba(34, 197, 94, 0.14)" />
                  <circle
                    cx="24"
                    cy="24"
                    r="21"
                    stroke="#22c55e"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    pathLength={100}
                    transform="rotate(-90 24 24)"
                    className="animate-check-circle"
                  />
                  <path
                    d="M15 24.5L21 30.5L33.5 18"
                    stroke="#22c55e"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={100}
                    className="animate-check-mark"
                  />
                </svg>
              </div>

              <h1
                id={modalTitleId}
                className="font-anton text-2xl sm:text-3xl uppercase tracking-tight text-[#f4f4f5]"
              >
                Promo Code Applied
              </h1>

              <p className="font-body-md text-sm text-[#e4e4e7] leading-relaxed">
                Promo code{" "}
                <span className="font-label-caps-mono font-bold text-[#fe7c01]">
                  &lsquo;{appliedPromo.code}&rsquo;
                </span>{" "}
                applied successfully.
              </p>

              <div className="w-full space-y-2.5 pt-1">
                <a
                  ref={modalPrimaryCtaRef}
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => closePromoModal(false)}
                  className="relative overflow-hidden w-full py-3 px-5 rounded bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-label-caps-mono text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                >
                  <Icon name="whatsapp" className="w-4 h-4 shrink-0" />
                  <span>Order on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => closePromoModal(true)}
                  className="w-full py-2 px-4 rounded text-[#9ca3af] hover:text-[#f4f4f5] font-label-caps-mono text-[11px] uppercase tracking-widest transition-colors"
                >
                  Continue on Page
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
