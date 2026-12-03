import React from "react";
import Link from "next/link";
import { ProtectedImage } from "@/components/ProtectedImage";
import { Icon } from "@/components/Icon";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductBuyBox } from "@/components/ProductBuyBox";
import { ReviewSection } from "@/components/ReviewSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TrustPillars } from "@/components/TrustPillars";
import type { DetailProductRecord } from "@/lib/content";

export function ProductDetailView({ product }: { product: DetailProductRecord }) {
  return (
    <section id="shop" className="w-full bg-[#050505] pt-12 pb-8 border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-gutter lg:px-gutter-desktop w-full">
        <div className="w-full flex flex-col items-center text-center">
          <nav
            aria-label="Breadcrumb"
            className="w-full flex items-center justify-start flex-wrap text-left gap-2 text-xs font-label-caps-mono uppercase tracking-wider text-[#9ca3af]"
          >
            <Link href="/" prefetch={false} className="hover:text-[#fe7c01] transition-colors">
              Home
            </Link>
            <span className="text-[#71717a]">/</span>
            <Link href="/shop" prefetch={false} className="hover:text-[#fe7c01] transition-colors">
              Shop
            </Link>
            <span className="text-[#71717a]">/</span>
            <Link href="/shop" prefetch={false} className="text-white hover:text-[#fe7c01] transition-colors">
              All Products
            </Link>
            <span className="text-[#71717a]">/</span>
            <span className="text-[#fe7c01] font-semibold">{product.breadcrumbTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start w-full pt-6 pb-12 text-left relative">
            <ProductGallery product={product} />
            <ProductBuyBox product={product} />
          </div>
        </div>

        {/* Science / Anatomy Showcase */}
        {product.scienceVariant === "lab-standard" && product.labStandard && (
          <div
            id="lab-standard"
            className="w-full my-8 relative rounded-xl border border-white/[0.08] bg-[#0c0c0f] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.85)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[380px]">
              <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center relative z-10">
                <div className="absolute -top-12 -left-12 w-64 h-64 bg-[#fe7c01]/10 rounded-full blur-3xl pointer-events-none" />
                <div className="relative space-y-4">
                  <div className="font-body-md text-lg sm:text-2xl lg:text-3xl text-white font-medium tracking-tight">
                    {product.labStandard.eyebrow}
                  </div>
                  <div className="relative flex flex-col">
                    <div
                      aria-hidden="true"
                      className="absolute -top-4 -left-1 select-none font-anton text-4xl sm:text-6xl lg:text-7xl uppercase text-transparent pointer-events-none opacity-20 tracking-tight"
                      style={{ WebkitTextStroke: "1px rgb(254, 124, 1)" }}
                    >
                      {product.labStandard.heading}
                    </div>
                    <h2 className="relative z-10 font-anton text-3xl sm:text-5xl lg:text-6xl text-[#fe7c01] uppercase tracking-tight leading-none drop-shadow-[0_2px_12px_rgba(254,124,1,0.35)]">
                      {product.labStandard.heading}
                    </h2>
                  </div>
                  <p className="font-body-md text-sm sm:text-base text-[#9ca3af] leading-relaxed max-w-md">
                    {product.labStandard.description}
                  </p>
                  <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-white/[0.08]">
                    {product.labStandard.verifications.map((label) => (
                      <div key={label} className="flex items-center gap-2">
                        <Icon name="verified" className="w-4 h-4 text-[#fe7c01] shrink-0" />
                        <span className="font-label-caps-mono text-xs uppercase tracking-wider text-[#f4f4f5]">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-1 flex items-center gap-2 text-[11px] font-label-caps-sub uppercase tracking-wider text-[#71717a]">
                    <span>{product.labStandard.footnote}</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-full overflow-hidden bg-white/5 flex items-center justify-center">
                <ProtectedImage
                  assetId={product.labStandard.assetId}
                  alt={product.labStandard.imageAlt}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0c0c0f] via-transparent to-transparent opacity-80 pointer-events-none" />
              </div>
            </div>
          </div>
        )}

        {product.scienceVariant === "moringa-anatomy" && product.moringaAnatomy && (
          <>
            <div className="w-full my-8 relative rounded-xl border border-white/[0.08] bg-[#0c0c0f] overflow-hidden p-6 sm:p-10 lg:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.85)]">
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-[#fe7c01]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-[#fe7c01]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 flex justify-center items-center relative">
                  <div className="absolute inset-0 bg-radial from-[#fe7c01]/15 via-transparent to-transparent opacity-70 blur-2xl pointer-events-none" />
                  <div className="relative w-full max-w-[340px] aspect-square flex items-center justify-center p-1 sm:p-2 scale-105 lg:scale-125 transition-transform duration-500">
                    <ProtectedImage
                      assetId={product.moringaAnatomy.pouchAssetId}
                      alt={product.moringaAnatomy.pouchAlt}
                      className="w-full h-full object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.95)] transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>
                <div className="lg:col-span-4 flex flex-col justify-center space-y-8 sm:space-y-12 py-2">
                  {product.moringaAnatomy.callouts.map((callout) => (
                    <div
                      key={callout.title}
                      className="relative pl-6 sm:pl-8 border-l border-white/[0.1] hover:border-[#fe7c01]/50 transition-colors"
                    >
                      <div className="absolute -left-1 top-2 w-2 h-2 rounded-full bg-[#fe7c01] ring-4 ring-[#fe7c01]/20" />
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug mb-1 font-body-md">
                        {callout.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#9ca3af] leading-relaxed font-body-md">
                        {callout.line1}
                        <br />
                        <span className="text-[#fe7c01]">{callout.highlight}</span>
                      </p>
                    </div>
                  ))}
                </div>
                <div className="lg:col-span-4 flex flex-col justify-center text-left lg:pl-6 border-t lg:border-t-0 lg:border-l border-white/[0.08] pt-6 lg:pt-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-label-caps-mono text-xs uppercase tracking-widest text-[#9ca3af]">
                      {product.moringaAnatomy.brandTag}
                    </span>
                  </div>
                  <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#f4f4f5] uppercase tracking-tight leading-none mb-3">
                    {product.moringaAnatomy.productHeading}
                  </h2>
                  <div className="relative my-2">
                    <div className="font-anton text-5xl sm:text-6xl lg:text-7xl text-[#fe7c01] uppercase tracking-tight leading-none drop-shadow-[0_2px_12px_rgba(254,124,1,0.35)]">
                      {product.moringaAnatomy.bigMetric}
                    </div>
                  </div>
                  <p className="font-body-md text-base sm:text-lg text-[#9ca3af] font-light tracking-wide pt-1">
                    {product.moringaAnatomy.metricSubline}
                  </p>
                </div>
              </div>
            </div>

            {product.nutrientStrip && (
              <div className="w-full py-12 px-4 sm:px-6 my-4 border-t border-b border-white/[0.06] bg-[#08080a]/60 relative overflow-hidden rounded-xl">
                <div className="absolute -top-12 -left-12 w-64 h-64 bg-[#fe7c01]/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-[#fe7c01]/10 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
                  <div className="font-label-caps-mono text-xs uppercase tracking-[0.25em] text-[#9ca3af] font-semibold mb-2">
                    {product.nutrientStrip.eyebrow}
                  </div>
                  <h2 className="font-body-md font-light text-2xl sm:text-3xl lg:text-4xl text-[#f4f4f5] tracking-tight leading-tight mb-8 sm:mb-10">
                    {product.nutrientStrip.heading}
                  </h2>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 w-full max-w-4xl mx-auto py-2">
                    {product.nutrientStrip.metrics.map((m) => (
                      <div key={m.labelLine1} className="flex flex-col items-center text-center group">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-white/20 hover:border-[#fe7c01]/60 flex flex-col items-center justify-center transition-all bg-[#0e0e11]/80 shadow-[0_4px_20px_rgba(0,0,0,0.5)] group-hover:scale-105 duration-300">
                          <span
                            className={`font-anton text-2xl sm:text-3xl leading-none tracking-wide ${
                              m.accent ? "text-[#fe7c01]" : "text-[#f4f4f5]"
                            }`}
                          >
                            {m.value}
                            {m.unit && (
                              <span className="text-lg sm:text-xl font-normal">{m.unit}</span>
                            )}
                          </span>
                        </div>
                        <div className="font-label-caps-mono text-xs sm:text-sm text-[#9ca3af] uppercase tracking-wider text-center pt-3 font-semibold leading-snug">
                          {m.labelLine1}
                          <br />
                          <span className="text-[#71717a] font-normal text-[11px]">
                            {m.labelLine2}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {product.scienceVariant === "root-potency" && product.rootPotency && (
          <div
            id="root-potency"
            className="w-full my-8 relative rounded-xl border border-white/[0.08] bg-[#0c0c0f] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.85)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-10 lg:p-12 bg-gradient-to-br from-[#111115] via-[#0c0c0f] to-[#08080a] border-b lg:border-b-0 lg:border-r border-white/[0.08] space-y-8">
                <div className="space-y-4">
                  <h3 className="font-anton text-4xl sm:text-5xl lg:text-6xl text-[#f4f4f5] uppercase tracking-tight leading-[0.98]">
                    {product.rootPotency.headingLine1}
                    <br />
                    <span className="text-[#fe7c01]">{product.rootPotency.headingLine2}</span>
                  </h3>
                  <p className="font-body-md text-sm sm:text-base text-[#a1a1aa] leading-relaxed max-w-xl">
                    {product.rootPotency.description}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-4 py-5 border-t border-b border-white/[0.08]">
                  {product.rootPotency.stats.map((stat, idx) => (
                    <div
                      key={stat.label}
                      className={`space-y-1 ${idx > 0 ? "border-l border-white/[0.08] pl-4" : ""}`}
                    >
                      <div
                        className={`font-anton text-2xl sm:text-3xl tracking-tight ${
                          stat.accent ? "text-[#fe7c01]" : "text-[#f4f4f5]"
                        }`}
                      >
                        {stat.value}
                      </div>
                      <div className="font-label-caps-mono text-[10px] uppercase tracking-wider text-[#9ca3af]">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                  {product.rootPotency.verifications.map((label) => (
                    <div key={label} className="flex items-center gap-2">
                      <Icon name="verified" className="w-4 h-4 text-[#fe7c01]" />
                      <span className="font-label-caps-mono text-xs uppercase tracking-wider text-[#e4e4e7]">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[360px] lg:min-h-full bg-[#09090b] overflow-hidden">
                <ProtectedImage
                  assetId={product.rootPotency.assetId}
                  alt={product.rootPotency.imageAlt}
                  pendingLabel={`Stitch Visual: ${product.rootPotency.imageAlt}`}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-black/75 backdrop-blur-md border border-white/[0.1]">
                  <div className="flex flex-col">
                    <span className="font-label-caps-mono text-[10px] uppercase tracking-widest text-[#fe7c01] font-semibold">
                      {product.rootPotency.captionLabel}
                    </span>
                    <span className="font-body-md text-xs text-[#e4e4e7]">
                      {product.rootPotency.captionValue}
                    </span>
                  </div>
                  <Icon name="spa" className="w-5 h-5 text-[#fe7c01]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {product.scienceVariant === "beet-conversion" && product.beetConversion && (
          <div
            id="beet-conversion"
            className="w-full my-8 relative rounded-xl border border-white/[0.08] bg-[#0c0c0f] overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.85)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[420px]">
              <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] bg-[#0e0e11] overflow-hidden flex flex-col justify-between p-6 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/[0.08]">
                <ProtectedImage
                  assetId={product.beetConversion.leftAssetId}
                  alt={product.beetConversion.leftAlt}
                  pendingLabel={`Stitch Visual: ${product.beetConversion.leftAlt}`}
                  className="absolute inset-0 w-full h-full object-cover object-bottom"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0e0e11]/95 via-[#0e0e11]/45 to-transparent pointer-events-none" />
                <div className="relative z-10 space-y-2">
                  <span className="font-label-caps-mono text-xs uppercase tracking-[0.2em] text-[#fe7c01] font-semibold block">
                    {product.beetConversion.eyebrow}
                  </span>
                  <h3 className="font-anton text-4xl sm:text-5xl lg:text-6xl text-[#f4f4f5] uppercase tracking-tight leading-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                    <span className="text-[#fe7c01]">{product.beetConversion.leftHeadingAccent}</span>{" "}
                    {product.beetConversion.leftHeadingSuffix}
                  </h3>
                </div>
              </div>
              <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] bg-[#09090b] overflow-hidden flex flex-col justify-between p-6 sm:p-10 lg:p-12">
                <ProtectedImage
                  assetId={product.beetConversion.rightAssetId}
                  alt={product.beetConversion.rightAlt}
                  pendingLabel={`Stitch Visual: ${product.beetConversion.rightAlt}`}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/35 pointer-events-none" />
                <div className="relative z-10 space-y-4">
                  <h3 className="font-anton text-4xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight leading-[1.02] drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
                    <span className="text-[#fe7c01]">{product.beetConversion.rightHeadingAccent}</span>{" "}
                    {product.beetConversion.rightHeadingSuffix}
                  </h3>
                  <p className="font-body-md text-sm text-[#e4e4e7] leading-relaxed max-w-md">
                    {product.beetConversion.description}
                  </p>
                </div>
                <div className="relative z-10 pt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-t border-white/[0.15]">
                  {product.beetConversion.verifications.map((label) => (
                    <div key={label} className="flex items-center gap-2">
                      <Icon name="verified" className="w-4 h-4 text-[#fe7c01]" />
                      <span className="font-label-caps-mono text-xs uppercase tracking-wider text-[#f4f4f5]">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Staggered 4-Card Benefit Grid */}
        <section className="w-full py-10 my-4 border-t border-b border-white/[0.06] relative overflow-hidden">
          <div className="flex flex-col items-center text-center pt-6 pb-6 mb-12 sm:mb-16 relative">
            <div className="font-label-caps-mono text-xs sm:text-sm text-[#9ca3af] uppercase tracking-[0.25em] font-semibold mb-2">
              {product.benefitsSection.kicker}
            </div>
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute select-none font-anton text-5xl sm:text-7xl lg:text-8xl tracking-widest text-transparent uppercase pointer-events-none"
                style={{
                  WebkitTextStroke: "1px rgba(254, 124, 1, 0.22)",
                  letterSpacing: "0.18em",
                  opacity: 0.85,
                }}
              >
                {product.benefitsSection.watermark}
              </div>
              <h2 className="relative z-10 font-anton text-3xl sm:text-5xl lg:text-6xl text-[#fe7c01] uppercase tracking-wide drop-shadow-[0_2px_12px_rgba(254,124,1,0.35)]">
                {product.benefitsSection.heading}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full pt-4 pb-8">
            {product.benefitsSection.cards.map((card, idx) => {
              const staggered = idx % 2 === 1;
              return (
                <div
                  key={card.titleLine1}
                  className={`relative rounded-lg overflow-hidden border border-white/[0.08] hover:border-[#fe7c01]/50 transition-all duration-300 group shadow-[0_8px_30px_rgba(0,0,0,0.85)] h-[380px] sm:h-[420px] bg-[#0e0e11] flex flex-col justify-end ${
                    staggered ? "sm:translate-y-6 lg:translate-y-8" : ""
                  }`}
                >
                  <ProtectedImage
                    assetId={card.assetId}
                    alt={card.alt}
                    pendingLabel={`Stitch Visual: ${card.titleLine1} ${card.titleLine2}`}
                    className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 filter ${card.imageClass}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none" />
                  <div className="relative z-10 p-5 text-center flex flex-col items-center justify-end">
                    <span className="text-[11px] sm:text-xs font-semibold text-[#a1a1aa] tracking-[0.2em] uppercase mb-1 font-label-caps-mono">
                      {card.kicker}
                    </span>
                    <h3 className="font-anton text-xl sm:text-2xl text-white tracking-wide uppercase leading-tight">
                      {card.titleLine1}
                      <br />
                      {card.titleLine2}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <ReviewSection reviews={product.reviews} />

        <FaqAccordion items={product.faqs} />

        <TrustPillars pillars={product.trustPillars} />
      </div>
    </section>
  );
}
