import type { Metadata } from "next";
import Link from "next/link";
import { OUR_STORY_CONTENT } from "@/lib/content";
import { ProtectedImage } from "@/components/ProtectedImage";
import { Icon, type IconName } from "@/components/Icon";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: OUR_STORY_CONTENT.seo.title,
  description: OUR_STORY_CONTENT.seo.description,
};

export default function OurStoryPage() {
  const { breadcrumb, hero, journeyBegan, firstProduct, biggerVision, growingVision, familyLegacy } =
    OUR_STORY_CONTENT;

  return (
    <>
      {/* HERO */}
      <section id="our-story" className="relative w-full overflow-hidden bg-[#050505] border-b border-white/[0.06] py-16 lg:py-24">
        <div className="absolute inset-0 pointer-events-none flex items-center justify-end overflow-hidden z-0">
          <div className="w-[640px] h-[640px] rounded-full bg-[radial-gradient(circle_at_center,rgba(254,124,1,0.12)_0%,rgba(5,5,5,0)_70%)] blur-3xl animate-ambient-glow animate-glow-drift translate-x-1/4 -translate-y-1/6" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-gutter lg:px-gutter-desktop w-full">
          <nav
            aria-label="Breadcrumb"
            className="w-full flex items-center gap-2 text-xs font-label-caps-mono uppercase tracking-wider text-[#9ca3af] pb-10"
          >
            <Link href={breadcrumb.homeHref} className="hover:text-[#fe7c01] transition-colors">
              {breadcrumb.homeLabel}
            </Link>
            <span className="text-[#71717a]">/</span>
            <span className="text-[#fe7c01] font-semibold">{breadcrumb.currentLabel}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <ScrollReveal direction="left" className="lg:col-span-7">
              <div className="flex flex-col space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111114] border border-white/[0.08] w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01] animate-pulse" />
                  <span className="font-label-caps-mono text-[10px] text-[#fe7c01] uppercase tracking-[0.22em]">
                    {hero.eyebrow}
                  </span>
                </div>

                <h1 className="font-anton text-4xl sm:text-5xl lg:text-6xl text-[#f4f4f5] uppercase tracking-tight leading-[1.02] text-balance">
                  {hero.titleLine1} <span className="text-[#fe7c01]">{hero.titleAccent}</span>
                </h1>

                <div className="space-y-4 max-w-2xl text-pretty">
                  {hero.paragraphs.map((paragraph: string, i: number) => (
                    <p
                      key={paragraph}
                      className={`font-body-md leading-relaxed ${
                        i === 0 ? "text-base sm:text-lg text-[#e4e4e7]" : "text-sm sm:text-base text-[#9ca3af]"
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={hero.ctaPrimaryHref}
                    className="px-6 py-3.5 bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-semibold font-label-caps-mono text-xs uppercase tracking-widest rounded transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(254,124,1,0.28)] inline-flex items-center gap-2"
                  >
                    <span>{hero.ctaPrimaryLabel}</span>
                    <Icon name="arrow_downward" className="w-4 h-4" />
                  </a>
                  <a
                    href={hero.ctaSecondaryHref}
                    className="px-6 py-3.5 bg-[#111114] hover:bg-[#18181b] text-[#f4f4f5] border border-white/[0.1] hover:border-[#fe7c01]/40 font-label-caps-mono text-xs uppercase tracking-widest rounded transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>{hero.ctaSecondaryLabel}</span>
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={120} className="lg:col-span-5">
              <div className="rounded-2xl bg-[#0b0b0e] border border-white/[0.08] p-7 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.85)] space-y-6">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <span className="font-label-caps-mono text-[10px] text-[#fe7c01] uppercase tracking-[0.2em]">
                    {hero.timeline.label}
                  </span>
                  <span className="font-label-caps-mono text-[10px] text-[#9ca3af] uppercase tracking-widest">
                    {hero.timeline.est}
                  </span>
                </div>

                <div className="space-y-5">
                  {hero.timeline.items.map((item) => (
                    <div key={item.tag} className="flex items-start gap-4">
                      <div className="w-9 h-9 rounded-lg bg-[#18181b] border border-white/[0.08] flex items-center justify-center text-[#fe7c01] shrink-0">
                        <Icon name={item.icon as IconName} className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <div className="font-label-caps-mono text-[10px] text-[#fe7c01] uppercase tracking-widest">
                          {item.tag}
                        </div>
                        <p className="font-body-md text-sm text-[#e4e4e7]">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* WHERE OUR JOURNEY BEGAN — FATHER */}
      <section id="journey-began" className="w-full bg-[#08080a] border-b border-white/[0.06] py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-gutter lg:px-gutter-desktop w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <ScrollReveal direction="left" className="lg:col-span-5">
              <div className="relative rounded-2xl bg-[#0e0e11] border border-white/[0.08] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#050505]">
                  <ProtectedImage
                    assetId={journeyBegan.portrait.imageAssetId}
                    alt={journeyBegan.portrait.imageAlt}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5 bg-[#0e0e11] border-t border-white/[0.08] flex items-center justify-between gap-4">
                  <div>
                    <div className="font-anton text-xl text-[#f4f4f5] uppercase tracking-wide">
                      {journeyBegan.portrait.name}
                    </div>
                    <div className="font-body-sm text-xs text-[#9ca3af] mt-0.5">{journeyBegan.portrait.caption}</div>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#18181b] border border-[#fe7c01]/30 flex items-center justify-center text-[#fe7c01] shrink-0">
                    <Icon name={journeyBegan.portrait.icon as IconName} className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={120} className="lg:col-span-7">
              <div className="flex flex-col space-y-5">
                <div className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
                  <span className="font-label-caps-mono text-[10px] text-[#fe7c01] uppercase tracking-[0.22em]">
                    {journeyBegan.eyebrow}
                  </span>
                </div>

                <h2 className="font-anton text-3xl sm:text-5xl text-[#f4f4f5] uppercase tracking-tight leading-[1.03] text-balance">
                  {journeyBegan.heading}
                </h2>

                <p className="font-body-xl text-lg sm:text-xl text-[#fe7c01] font-medium">{journeyBegan.lead}</p>

                <div className="space-y-4 text-pretty">
                  {journeyBegan.paragraphs.map((paragraph: string, i: number) => (
                    <p
                      key={paragraph}
                      className={`font-body-md leading-relaxed ${
                        i === 0 ? "text-base text-[#d4d4d8]" : "text-sm sm:text-base text-[#9ca3af]"
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* OUR FIRST PRODUCT. OUR FIRST STEP. */}
      <section className="w-full bg-[#050505] border-b border-white/[0.06] py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-gutter lg:px-gutter-desktop w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <ScrollReveal direction="right" className="lg:col-span-7 order-2 lg:order-1">
              <div className="flex flex-col space-y-5">
                <div className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
                  <span className="font-label-caps-mono text-[10px] text-[#fe7c01] uppercase tracking-[0.22em]">
                    {firstProduct.eyebrow}
                  </span>
                </div>

                <h2 className="font-anton text-3xl sm:text-5xl text-[#f4f4f5] uppercase tracking-tight leading-[1.03] text-balance">
                  {firstProduct.headingLine1} <span className="text-[#fe7c01]">{firstProduct.headingAccent}</span>
                </h2>

                <div className="space-y-4 text-pretty">
                  {firstProduct.paragraphs.map((paragraph: string, i: number) => (
                    <p
                      key={paragraph}
                      className={`font-body-md leading-relaxed ${
                        i === 0 ? "text-base sm:text-lg text-[#e4e4e7]" : "text-sm sm:text-base text-[#9ca3af]"
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                  <div className="pt-2 border-l-2 border-[#fe7c01] pl-4">
                    <p className="font-body-md text-sm sm:text-base text-[#f4f4f5] font-medium">
                      {firstProduct.quote}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={120} className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative rounded-2xl bg-[#0b0b0e] border border-white/[0.08] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
                <div className="aspect-square w-full overflow-hidden bg-[#050505]">
                  <ProtectedImage
                    assetId={firstProduct.product.imageAssetId}
                    alt={firstProduct.product.imageAlt}
                    className="w-full h-full object-contain object-center p-2"
                  />
                </div>
                <div className="p-5 bg-[#0b0b0e] border-t border-white/[0.08] flex items-center justify-between gap-4">
                  <div>
                    <div className="font-label-caps-mono text-[10px] text-[#fe7c01] uppercase tracking-widest">
                      {firstProduct.product.tagLabel}
                    </div>
                    <div className="font-anton text-lg text-[#f4f4f5] uppercase tracking-wide mt-0.5">
                      {firstProduct.product.title}
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#18181b] border border-white/[0.08] font-label-caps-mono text-[10px] text-[#d4d4d8] uppercase tracking-wider">
                    {firstProduct.product.badge}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* A VISION FOR SOMETHING BIGGER — SON */}
      <section className="w-full bg-[#08080a] border-b border-white/[0.06] py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-gutter lg:px-gutter-desktop w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <ScrollReveal direction="left" className="lg:col-span-5">
              <div className="relative rounded-2xl bg-[#0e0e11] border border-[#fe7c01]/25 overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#050505]">
                  <ProtectedImage
                    assetId={biggerVision.portrait.imageAssetId}
                    alt={biggerVision.portrait.imageAlt}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5 bg-[#0e0e11] border-t border-white/[0.08] flex items-center justify-between gap-4">
                  <div>
                    <div className="font-label-caps-mono text-[10px] text-[#fe7c01] uppercase tracking-widest">
                      {biggerVision.portrait.tagLabel}
                    </div>
                    <div className="font-body-sm text-xs text-[#f4f4f5] mt-0.5">{biggerVision.portrait.caption}</div>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#18181b] border border-[#fe7c01]/30 flex items-center justify-center text-[#fe7c01] shrink-0">
                    <Icon name={biggerVision.portrait.icon as IconName} className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={120} className="lg:col-span-7">
              <div className="flex flex-col space-y-5">
                <div className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
                  <span className="font-label-caps-mono text-[10px] text-[#fe7c01] uppercase tracking-[0.22em]">
                    {biggerVision.eyebrow}
                  </span>
                </div>

                <h2 className="font-anton text-3xl sm:text-5xl text-[#f4f4f5] uppercase tracking-tight leading-[1.03] text-balance">
                  {biggerVision.headingLine1} <span className="text-[#fe7c01]">{biggerVision.headingAccent}</span>
                </h2>

                <div className="space-y-4 text-pretty">
                  {biggerVision.paragraphs.map((paragraph: string, i: number) => (
                    <p
                      key={paragraph}
                      className={`font-body-md leading-relaxed ${
                        i === 0
                          ? "text-base sm:text-lg text-[#e4e4e7]"
                          : i === biggerVision.paragraphs.length - 1
                            ? "text-sm sm:text-base text-[#d4d4d8]"
                            : "text-sm sm:text-base text-[#9ca3af]"
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* FROM NATURAL NUTRITION TO SPORTS PERFORMANCE */}
      <section className="w-full bg-[#050505] border-b border-white/[0.06] py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-gutter lg:px-gutter-desktop w-full space-y-10">
          <ScrollReveal>
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
                <span className="font-label-caps-mono text-[10px] text-[#fe7c01] uppercase tracking-[0.22em]">
                  {growingVision.eyebrow}
                </span>
              </div>
              <h2 className="font-anton text-3xl sm:text-5xl text-[#f4f4f5] uppercase tracking-tight leading-none text-balance">
                {growingVision.headingLine1} <span className="text-[#fe7c01]">{growingVision.headingAccent}</span>
              </h2>
              <p className="font-body-md text-sm sm:text-base text-[#9ca3af]">{growingVision.intro}</p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {growingVision.pillars.map((pillar, i) => (
              <ScrollReveal key={pillar.title} delay={i * 110}>
                <article className="h-full rounded-xl bg-[#0b0b0e] border border-white/[0.08] hover:border-[#fe7c01]/40 transition-all duration-300 hover:-translate-y-1 p-7 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-lg bg-[#18181b] border border-white/[0.08] flex items-center justify-center text-[#fe7c01]">
                      <Icon name={pillar.icon as IconName} className="w-5 h-5" />
                    </div>
                    <h3 className="font-anton text-2xl text-[#f4f4f5] uppercase tracking-wide">{pillar.title}</h3>
                    <p className="font-body-md text-sm text-[#a1a1aa] leading-relaxed text-pretty">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/[0.06] font-label-caps-mono text-[10px] text-[#fe7c01] uppercase tracking-widest">
                    {pillar.tag}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <p className="font-body-md text-sm sm:text-base text-[#d4d4d8] text-pretty max-w-2xl">
            {growingVision.closingLine}
          </p>
        </div>
      </section>

      {/* MORE THAN A BUSINESS. A FAMILY LEGACY. */}
      <section id="family-legacy" className="relative w-full overflow-hidden bg-[#08080a] py-20 lg:py-28">
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-0">
          <div className="w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(254,124,1,0.14)_0%,rgba(5,5,5,0)_70%)] blur-3xl animate-ambient-glow" />
        </div>

        <ScrollReveal direction="scale" className="relative z-10">
          <div className="max-w-4xl mx-auto px-gutter lg:px-gutter-desktop text-center flex flex-col items-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111114] border border-white/[0.08]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
              <span className="font-label-caps-mono text-[10px] text-[#fe7c01] uppercase tracking-[0.22em]">
                {familyLegacy.eyebrow}
              </span>
            </div>

            <h2 className="font-anton text-3xl sm:text-5xl lg:text-6xl text-[#f4f4f5] uppercase tracking-tight leading-[1.04] text-balance">
              {familyLegacy.headingLine1} <span className="text-[#fe7c01]">{familyLegacy.headingAccent}</span>
            </h2>

            <div className="space-y-4 max-w-2xl text-pretty">
              {familyLegacy.paragraphs.map((paragraph: string, i: number) => (
                <p
                  key={paragraph}
                  className={`font-body-md leading-relaxed ${
                    i === 0 ? "text-base sm:text-lg text-[#e4e4e7]" : "text-sm sm:text-base text-[#9ca3af]"
                  }`}
                >
                  {paragraph}
                </p>
              ))}
              <p className="font-body-md text-sm sm:text-base text-[#9ca3af] leading-relaxed">
                {familyLegacy.closingLinePrefix}
                <br />
                <span className="text-[#f4f4f5] font-medium">{familyLegacy.closingLineBold}</span>
              </p>
            </div>

            <div className="pt-4 space-y-2">
              <div className="font-anton text-2xl sm:text-3xl text-[#fe7c01] uppercase tracking-wide">
                {familyLegacy.welcomeLine}
              </div>
              <div className="font-label-caps-mono text-xs sm:text-sm text-[#e4e4e7] uppercase tracking-[0.2em]">
                {familyLegacy.tagline}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href={familyLegacy.ctaPrimaryHref}
                prefetch={false}
                className="px-8 py-4 bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-semibold font-label-caps-mono text-xs uppercase tracking-widest rounded transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_24px_rgba(254,124,1,0.3)] inline-flex items-center gap-2"
              >
                <span>{familyLegacy.ctaPrimaryLabel}</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href={familyLegacy.ctaSecondaryHref}
                prefetch={false}
                className="px-8 py-4 bg-[#111114] hover:bg-[#18181b] text-[#f4f4f5] border border-white/[0.1] hover:border-[#fe7c01]/40 font-label-caps-mono text-xs uppercase tracking-widest rounded transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>{familyLegacy.ctaSecondaryLabel}</span>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
