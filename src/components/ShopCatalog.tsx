"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ProtectedImage } from "@/components/ProtectedImage";
import { Icon } from "@/components/Icon";
import { TrustPillars } from "@/components/TrustPillars";
import {
  ALL_PRODUCTS,
  SHOP_CONTENT,
  buildWhatsAppTemplateUrl,
  formatPrice,
  getDiscountSummary,
  getProductUrl,
  type ProductRecord,
} from "@/lib/content";

export function ShopCatalog() {
  const [sortBy, setSortBy] = useState("featured");
  const [previewProduct, setPreviewProduct] = useState<ProductRecord | null>(null);
  const modalRef = useRef<HTMLDialogElement | null>(null);

  const sortedProducts = useMemo(() => {
    const list = [...ALL_PRODUCTS];
    switch (sortBy) {
      case "best-selling":
        return list.sort((a, b) => a.bestSellerRank - b.bestSellerRank);
      case "price-low-high":
        return list.sort((a, b) => a.price - b.price);
      case "price-high-low":
        return list.sort((a, b) => b.price - a.price);
      case "newest":
        return list.sort((a, b) => b.releaseOrder - a.releaseOrder);
      case "featured":
      default:
        return list.sort((a, b) => a.featuredOrder - b.featuredOrder);
    }
  }, [sortBy]);

  const previewDiscount = previewProduct
    ? getDiscountSummary(previewProduct.price, previewProduct.compareAtPrice)
    : null;

  const openPreview = (product: ProductRecord) => {
    setPreviewProduct(product);
    modalRef.current?.showModal();
  };

  const closePreview = () => {
    modalRef.current?.close();
    setPreviewProduct(null);
  };

  return (
    <section id="shop" className="w-full bg-[#050505] pt-12 pb-8 border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-gutter lg:px-gutter-desktop w-full">
        <div className="w-full flex flex-col items-center text-center">
          <nav
            aria-label="Breadcrumb"
            className="w-full flex items-center justify-start text-left gap-2 text-xs font-label-caps-mono uppercase tracking-wider text-[#9ca3af]"
          >
            <Link href="/" prefetch={false} className="hover:text-[#fe7c01] transition-colors">
              Home
            </Link>
            <span className="text-[#71717a]">/</span>
            <Link href="/shop" prefetch={false} className="hover:text-[#fe7c01] transition-colors">
              Shop
            </Link>
            <span className="text-[#71717a]">/</span>
            <span className="text-[#fe7c01] font-semibold">
              {SHOP_CONTENT.breadcrumbLabel}
            </span>
          </nav>

          <h1 className="font-anton text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight leading-none mt-3 mb-4 text-[#fe7c01] text-center mx-auto">
            <span className="text-[#f4f4f5]">{SHOP_CONTENT.headingPrefix}</span>{" "}
            <span className="text-[#fe7c01]">{SHOP_CONTENT.headingAccent}</span>
          </h1>

          <p className="font-body-md text-sm sm:text-base text-[#9ca3af] font-light tracking-wide -mt-2 mb-2 text-center">
            <span
              className="text-[#fe7c01] font-script inline-block align-middle font-light"
              style={{ fontSize: "1.25em", letterSpacing: "0.04em" }}
            >
              {SHOP_CONTENT.subtitle.accent1}
            </span>{" "}
            {SHOP_CONTENT.subtitle.text1}{" "}
            <span
              className="text-[#fe7c01] font-script inline-block align-middle font-light"
              style={{ fontSize: "1.25em", letterSpacing: "0.04em" }}
            >
              {SHOP_CONTENT.subtitle.accent2}
            </span>{" "}
            {SHOP_CONTENT.subtitle.text2}
          </p>
        </div>

        <hr className="w-full border-t border-white/[0.12] my-6" />

        <div className="w-full py-2 flex items-center justify-end">
          <div className="flex items-center gap-3">
            <label
              htmlFor="shop-sort"
              className="font-label-caps-mono text-[11px] uppercase tracking-wider text-[#71717a]"
            >
              {SHOP_CONTENT.sortLabel}
            </label>
            <div className="relative inline-block">
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#0e0e11] text-[#f4f4f5] border border-white/[0.1] hover:border-[#fe7c01]/50 text-xs font-label-caps-mono tracking-wider rounded px-3 py-2 pr-8 uppercase focus:outline-none focus:border-[#fe7c01] cursor-pointer appearance-none transition-colors"
              >
                {SHOP_CONTENT.sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-[#9ca3af]">
                <Icon name="chevron_down" className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>

        <hr className="w-full border-t border-white/[0.12] my-6" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pt-4 pb-12 w-full">
          {sortedProducts.map((product) => {
            const discount = getDiscountSummary(product.price, product.compareAtPrice);
            const cardContent = (
              <>
                <div className="aspect-square w-full rounded-lg bg-[#0e0e11] overflow-hidden flex items-center justify-center p-6 relative border border-white/[0.06] group-hover:border-[#fe7c01]/40 transition-colors">
                  {product.badge && (
                    <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#111114] border border-[#fe7c01]/40 text-[#fe7c01] font-label-caps-mono text-[10px] tracking-widest uppercase font-bold backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01] animate-pulse" />
                      <span>{product.badge}</span>
                    </div>
                  )}
                  <ProtectedImage
                    assetId={product.shopAssetId}
                    alt={product.shopImageAlt}
                    priority={product.featuredOrder <= 2}
                    className="w-full h-full object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h2 className="font-body-md font-normal text-sm sm:text-base leading-5 sm:leading-6 min-h-[2.5rem] sm:min-h-[3rem] line-clamp-2 flex items-center justify-center text-[#f4f4f5] tracking-wide text-center group-hover:text-[#fe7c01] transition-colors mt-3 uppercase">
                  {product.shopTitle}
                </h2>
                <div className="text-center mt-1.5 flex items-baseline justify-center flex-wrap gap-2 font-label-caps-mono text-sm sm:text-base">
                  <span className="font-bold text-white leading-none">
                    {formatPrice(product.price, product.currency)}
                  </span>
                  {discount && (
                    <>
                      <del className="text-xs text-[#71717a] line-through leading-none">
                        <span className="sr-only">Original price: </span>
                        {formatPrice(discount.compareAtPrice, product.currency)}
                      </del>
                      <span className="self-end mb-[1px] px-1.5 py-0.5 rounded bg-[#fe7c01]/15 text-[#fe7c01] text-[10px] font-bold uppercase tracking-wider leading-none">
                        Save {formatPrice(discount.savings, product.currency)}
                      </span>
                    </>
                  )}
                </div>
              </>
            );

            if (product.hasDetailPage) {
              return (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  prefetch={false}
                  className="group cursor-pointer flex flex-col items-center"
                >
                  {cardContent}
                </Link>
              );
            }

            return (
              <button
                key={product.id}
                type="button"
                onClick={() => openPreview(product)}
                className="group cursor-pointer flex flex-col items-center text-center bg-transparent border-0 p-0"
              >
                {cardContent}
              </button>
            );
          })}
        </div>

        <hr className="w-full border-t border-white/[0.12] my-6" />

        <TrustPillars pillars={SHOP_CONTENT.trustPillars} />
      </div>

      <dialog
        ref={modalRef}
        aria-labelledby="quick-order-title"
        className="mpz-modal"
        onClick={(e) => {
          if (e.target === modalRef.current) {
            closePreview();
          }
        }}
      >
        {previewProduct && (
          <div className="p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <div className="font-label-caps-mono text-[10px] uppercase tracking-widest text-[#fe7c01]">
                  {previewProduct.sizeLabel}
                </div>
                <h2
                  id="quick-order-title"
                  className="font-anton text-2xl sm:text-3xl uppercase tracking-tight text-white mt-1"
                >
                  {previewProduct.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close product preview"
                onClick={closePreview}
                className="p-2 min-w-[36px] min-h-[36px] text-[#9ca3af] hover:text-[#fe7c01] transition-colors flex items-center justify-center"
              >
                <Icon name="close" className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="w-40 h-40 shrink-0 rounded-lg bg-[#050505] border border-white/[0.08] p-4 flex items-center justify-center">
                <ProtectedImage
                  assetId={previewProduct.shopAssetId}
                  alt={previewProduct.shopImageAlt}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-3 text-left">
                <div className="flex items-baseline flex-wrap gap-2.5">
                  <span className="font-anton text-3xl text-white leading-none">
                    {formatPrice(previewProduct.price, previewProduct.currency)}
                  </span>
                  {previewDiscount && (
                    <>
                      <del className="font-anton text-lg text-[#71717a] line-through leading-none">
                        <span className="sr-only">Original price: </span>
                        {formatPrice(previewDiscount.compareAtPrice, previewProduct.currency)}
                      </del>
                      <span className="self-end mb-[2px] px-2 py-0.5 rounded bg-[#22c55e]/15 border border-[#22c55e]/40 text-[#4ade80] font-label-caps-mono text-[10px] font-bold uppercase tracking-widest leading-none">
                        {previewDiscount.discountPercent}% OFF
                      </span>
                    </>
                  )}
                </div>
                {"summary" in previewProduct && previewProduct.summary && (
                  <p className="text-sm text-[#9ca3af] leading-relaxed">{previewProduct.summary}</p>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={buildWhatsAppTemplateUrl("productOrder", {
                  productName: previewProduct.shopTitle,
                  price: formatPrice(previewProduct.price, previewProduct.currency),
                  productUrl: getProductUrl(previewProduct.slug),
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-bold font-label-caps-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
              >
                <Icon name="whatsapp" className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={closePreview}
                className="py-3 px-5 rounded bg-[#18181b] border border-white/[0.1] hover:border-[#fe7c01]/50 text-[#f4f4f5] font-label-caps-mono text-xs uppercase tracking-widest transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
