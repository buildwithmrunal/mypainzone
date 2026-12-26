import type { Metadata } from "next";
import Link from "next/link";
import { ABOUT_CONTENT } from "@/lib/content";
import { ProtectedImage } from "@/components/ProtectedImage";
import { Icon, type IconName } from "@/components/Icon";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: ABOUT_CONTENT.seo.title,
  description: ABOUT_CONTENT.seo.description,
};

export default function AboutPage() {
  const { breadcrumb, hero, expertise, philosophy, commitments, missionVision, closing } =
    ABOUT_CONTENT;

  return (
    <>
      {/* HERO */}
      <section
        id="about-mypainzone"
        className="relative w-full overflow-hidden bg-[#050505] border-b border-white/[0.06] py-16 lg:py-24"
      >
        <div className="absolute inset-0 pointer-events-none flex items-center justify-end overflow-hidden z-0">
          <div className="w-[640px] h-[640px] rounded-full bg-[radial-gradient(circle_at_center,rgba(254,124,1,0.16)_0%,rgba(5,5,5,0)_70%)] blur-3xl animate-ambient-glow animate-glow-drift translate-x-1/4" />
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
              <div className="flex flex-col items-start text-left space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111114] border border-white/[0.08] text-[11px] font-label-caps-mono text-[#fe7c01] uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01] animate-pulse" />
                  <span>{hero.eyebrow}</span>
                </div>

                <h1 className="font-anton text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.02] text-[#f4f4f5] text-balance">
                  {hero.titleLine1}
                  <br />
                  <span className="text-[#fe7c01]">{hero.titleAccent}</span>
                </h1>

                <div className="space-y-4 max-w-prose text-pretty">
                  <p className="font-body-md text-base sm:text-lg text-[#e4e4e7] leading-relaxed font-normal">
                    {hero.paragraphs[0]}
                  </p>
                  {hero.paragraphs.slice(1).map((paragraph: string) => (
                    <p
                      key={paragraph}
                      className="font-body-md text-sm sm:text-base text-[#a1a1aa] leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                  <p className="font-body-md text-sm sm:text-base text-[#d4d4d8] leading-relaxed font-medium border-l-2 border-[#fe7c01] pl-4 py-1">
                    {hero.quote}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={hero.ctaPrimaryHref}
                    className="px-6 py-3.5 bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-semibold font-label-caps-mono text-xs uppercase tracking-widest rounded transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_24px_rgba(254,124,1,0.28)] inline-flex items-center gap-2"
                  >
                    <span>{hero.ctaPrimaryLabel}</span>
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
                      →
                    </span>
                  </a>
                  <a
                    href={hero.ctaSecondaryHref}
                    className="px-6 py-3.5 bg-[#111114] hover:bg-[#18181b] text-[#f4f4f5] border border-white/[0.1] hover:border-[#fe7c01]/40 font-label-caps-mono text-xs uppercase tracking-widest rounded transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-2"
                  >
                    <span>{hero.ctaSecondaryLabel}</span>
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={120} className="lg:col-span-5">
              <div className="flex flex-col items-center">
                <div className="relative w-full max-w-[440px] rounded-xl overflow-hidden bg-[#050505] border border-white/[0.08] shadow-[0_20px_60px_rgba(0,0,0,0.9)] transition-transform duration-500 hover:-translate-y-1">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(254,124,1,0.14)_0%,rgba(5,5,5,0)_70%)] pointer-events-none z-0" />
                  <ProtectedImage
                    assetId={hero.imageAssetId}
                    alt={hero.imageAlt}
                    priority
                    className="relative z-10 w-full aspect-[3/4] object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent z-20 pointer-events-none" />
                  <div className="absolute bottom-5 left-5 right-5 z-30 flex items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#0b0b0e]/85 backdrop-blur-md border border-white/[0.08]">
                    <div className="flex flex-col">
                      <span className="font-label-caps-mono text-[10px] uppercase tracking-widest text-[#fe7c01] font-semibold">
                        {hero.imageCaptionEyebrow}
                      </span>
                      <span className="font-body-md text-xs text-[#e4e4e7]">
                        {hero.imageCaptionText}
                      </span>
                    </div>
                    <Icon name="verified" className="text-[#fe7c01] text-xl w-5 h-5" />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section id="expertise" className="w-full bg-[#08080a] border-b border-white/[0.06] py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-gutter lg:px-gutter-desktop w-full space-y-12">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-[11px] font-label-caps-mono text-[#fe7c01] uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
                  <span>{expertise.eyebrow}</span>
                </div>
                <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#f4f4f5] uppercase tracking-tight leading-none">
                  {expertise.heading}
                </h2>
              </div>
              <p className="font-body-md text-sm text-[#9ca3af] max-w-md text-pretty">
                {expertise.description}
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {expertise.pillars.map((pillar, i) => (
              <ScrollReveal key={pillar.title} delay={i * 110}>
                <article className="group h-full rounded-xl bg-[#0e0e11] border border-white/[0.08] hover:border-[#fe7c01]/40 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col justify-between">
                  <div
                    className={`relative w-full aspect-[16/9] overflow-hidden ${
                      pillar.imageFit === "contain" ? "bg-[#050505]" : "bg-[#08080a]"
                    }`}
                  >
                    <ProtectedImage
                      assetId={pillar.imageAssetId}
                      alt={pillar.imageAlt}
                      className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${
                        pillar.imageFit === "contain"
                          ? "object-contain object-center p-6"
                          : "object-cover object-center"
                      }`}
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0e0e11] via-[#0e0e11]/40 to-transparent pointer-events-none" />
                    <div className="absolute bottom-3 left-6 w-10 h-10 rounded-lg bg-[#18181b]/90 border border-white/[0.1] flex items-center justify-center text-[#fe7c01] transition-transform duration-300 group-hover:scale-110">
                      <Icon name={pillar.icon as IconName} className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="p-7 pt-4 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <h3 className="font-anton text-2xl text-[#f4f4f5] uppercase tracking-wide">
                        {pillar.title}
                      </h3>
                      <p className="font-body-md text-sm text-[#a1a1aa] leading-relaxed text-pretty">
                        {pillar.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-label-caps-mono uppercase tracking-widest text-[#9ca3af]">
                      <span>{pillar.tagLeft}</span>
                      <span className="text-[#fe7c01]">{pillar.tagRight}</span>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section id="philosophy" className="w-full bg-[#050505] border-b border-white/[0.06] py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-gutter lg:px-gutter-desktop w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <ScrollReveal direction="left" className="lg:col-span-6">
              <div className="relative w-full aspect-[4/3] rounded-xl bg-[#0b0b0e] border border-white/[0.08] overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:-translate-y-1">
                <ProtectedImage
                  assetId={philosophy.imageAssetId}
                  alt={philosophy.imageAlt}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#050505]/90 via-[#050505]/40 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-[#0b0b0e]/80 backdrop-blur-md border border-white/[0.08]">
                  <span className="font-label-caps-mono text-[10px] uppercase tracking-widest text-[#fe7c01] font-semibold">
                    {philosophy.captionEyebrow}
                  </span>
                  <span className="font-body-md text-xs text-[#e4e4e7]">
                    {philosophy.captionText}
                  </span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={120} className="lg:col-span-6">
              <div className="flex flex-col items-start text-left space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111114] border border-white/[0.08] text-[11px] font-label-caps-mono text-[#fe7c01] uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01] animate-pulse" />
                  <span>{philosophy.eyebrow}</span>
                </div>

                <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#f4f4f5] uppercase tracking-tight leading-[1.04] text-balance">
                  {philosophy.headingLine1}
                  <br />
                  <span className="text-[#fe7c01]">{philosophy.headingAccent}</span>
                </h2>

                <div className="space-y-4 max-w-prose text-pretty">
                  {philosophy.paragraphs.map((paragraph: string, i: number) => (
                    <p
                      key={paragraph}
                      className={`font-body-md leading-relaxed ${
                        i === 0
                          ? "text-base sm:text-lg text-[#e4e4e7]"
                          : "text-sm sm:text-base text-[#a1a1aa]"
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

      {/* CORE COMMITMENTS */}
      <section
        id="commitments"
        className="relative w-full overflow-hidden bg-[#08080a] border-b border-white/[0.06] py-16 lg:py-24"
      >
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <ProtectedImage
            assetId={commitments.backgroundAssetId}
            alt=""
            decorative
            className="w-full h-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#08080a] via-[#08080a]/70 to-[#08080a]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(254,124,1,0.08)_0%,rgba(8,8,10,0.85)_75%)]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-gutter lg:px-gutter-desktop w-full space-y-12">
          <ScrollReveal direction="scale">
            <div className="flex flex-col items-center text-center space-y-3 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 text-[11px] font-label-caps-mono text-[#fe7c01] uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
                <span>{commitments.eyebrow}</span>
              </div>
              <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-[#f4f4f5] uppercase tracking-tight leading-none">
                {commitments.heading}
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {commitments.featured.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 110}>
                <article className="group h-full rounded-xl bg-[#0e0e11] border border-white/[0.08] hover:border-[#fe7c01]/40 transition-all duration-300 hover:-translate-y-1 p-7 sm:p-8 flex flex-col justify-between space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#18181b] border border-[#fe7c01]/30 flex items-center justify-center text-[#fe7c01] shrink-0 transition-transform duration-300 group-hover:scale-110">
                      <Icon name={item.icon as IconName} className="w-5 h-5" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-anton text-xl sm:text-2xl text-[#f4f4f5] uppercase tracking-wide">
                        {item.title}
                      </h3>
                      <p className="font-body-md text-sm text-[#a1a1aa] leading-relaxed text-pretty">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {commitments.secondary.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 110}>
                <article className="group h-full rounded-xl bg-[#0e0e11] border border-white/[0.08] hover:border-[#fe7c01]/40 transition-all duration-300 hover:-translate-y-1 p-7 flex flex-col space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-[#18181b] border border-white/[0.08] flex items-center justify-center text-[#fe7c01] transition-transform duration-300 group-hover:scale-110">
                    <Icon name={item.icon as IconName} className="w-5 h-5" />
                  </div>
                  <h3 className="font-anton text-xl text-[#f4f4f5] uppercase tracking-wide">
                    {item.title}
                  </h3>
                  <p className="font-body-md text-sm text-[#a1a1aa] leading-relaxed text-pretty">
                    {item.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section id="mission-vision" className="w-full bg-[#050505] border-b border-white/[0.06] py-16 lg:py-24 overflow-x-hidden">
        <div className="max-w-6xl mx-auto px-gutter lg:px-gutter-desktop w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <ScrollReveal direction="left">
              <div className="relative overflow-hidden h-full rounded-xl bg-[#0b0b0e] border border-white/[0.08] p-8 sm:p-10 flex flex-col justify-between space-y-6 transition-transform duration-500 hover:-translate-y-1">
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                  <ProtectedImage
                    assetId={missionVision.mission.imageAssetId}
                    alt=""
                    decorative
                    className="w-full h-full object-cover object-center opacity-55"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0e]/90 via-[#0b0b0e]/55 to-[#0b0b0e]/35" />
                </div>
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-2.5 text-[#fe7c01]">
                    <Icon name={missionVision.mission.icon as IconName} className="w-5 h-5" />
                    <span className="font-label-caps-mono text-xs uppercase tracking-widest font-semibold">
                      {missionVision.mission.label}
                    </span>
                  </div>
                  <p className="font-body-md text-base sm:text-lg text-[#f4f4f5] leading-relaxed text-pretty drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                    {missionVision.mission.text}
                  </p>
                </div>
                <div className="relative z-10 pt-4 border-t border-white/[0.1] font-label-caps-mono text-[10px] uppercase tracking-widest text-[#d4d4d8]">
                  {missionVision.mission.footer}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={120}>
              <div className="relative overflow-hidden h-full rounded-xl bg-[#0b0b0e] border border-[#fe7c01]/25 p-8 sm:p-10 flex flex-col justify-between space-y-6 transition-transform duration-500 hover:-translate-y-1">
                <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                  <ProtectedImage
                    assetId={missionVision.vision.imageAssetId}
                    alt=""
                    decorative
                    className="w-full h-full object-cover object-center opacity-55"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0e]/90 via-[#0b0b0e]/55 to-[#0b0b0e]/35" />
                </div>
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-2.5 text-[#fe7c01]">
                    <Icon name={missionVision.vision.icon as IconName} className="w-5 h-5" />
                    <span className="font-label-caps-mono text-xs uppercase tracking-widest font-semibold">
                      {missionVision.vision.label}
                    </span>
                  </div>
                  <p className="font-body-md text-base sm:text-lg text-[#f4f4f5] leading-relaxed text-pretty drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                    {missionVision.vision.text}
                  </p>
                </div>
                <div className="relative z-10 pt-4 border-t border-white/[0.1] font-label-caps-mono text-[10px] uppercase tracking-widest text-[#fe7c01]">
                  {missionVision.vision.footer}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative w-full overflow-hidden bg-[#08080a] py-20 lg:py-28">
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-0">
          <div className="w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(254,124,1,0.14)_0%,rgba(5,5,5,0)_70%)] blur-3xl animate-ambient-glow animate-glow-drift" />
        </div>
        <ScrollReveal direction="scale" className="relative z-10">
          <div className="max-w-4xl mx-auto px-gutter lg:px-gutter-desktop text-center flex flex-col items-center space-y-6">
            <h2 className="font-anton text-3xl sm:text-5xl lg:text-6xl text-[#f4f4f5] uppercase tracking-tight leading-[1.04] text-balance">
              {closing.heading}
            </h2>
            <div className="space-y-3 max-w-2xl text-pretty">
              {closing.paragraphs.map((paragraph: string, i: number) => (
                <p
                  key={paragraph}
                  className={`font-body-md leading-relaxed ${
                    i === 0 ? "text-base sm:text-lg text-[#d4d4d8]" : "text-sm sm:text-base text-[#9ca3af]"
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="pt-4 space-y-2">
              <div className="font-anton text-2xl sm:text-3xl text-[#fe7c01] uppercase tracking-wide">
                {closing.welcomeLine}
              </div>
              <div className="font-label-caps-mono text-xs sm:text-sm text-[#e4e4e7] uppercase tracking-[0.2em]">
                {closing.tagline}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href={closing.ctaPrimaryHref}
                prefetch={false}
                className="px-8 py-4 bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-semibold font-label-caps-mono text-xs uppercase tracking-widest rounded transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_24px_rgba(254,124,1,0.3)] inline-flex items-center gap-2"
              >
                <span>{closing.ctaPrimaryLabel}</span>
                <span aria-hidden="true">→</span>
              </Link>
              <a
                href={closing.ctaSecondaryHref}
                className="px-8 py-4 bg-[#111114] hover:bg-[#18181b] text-[#f4f4f5] border border-white/[0.1] hover:border-[#fe7c01]/40 font-label-caps-mono text-xs uppercase tracking-widest rounded transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>{closing.ctaSecondaryLabel}</span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
