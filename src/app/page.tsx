import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { HOMEPAGE_CONTENT, buildWhatsAppTemplateUrl, getProductUrl } from "@/lib/content";
import { ProtectedImage } from "@/components/ProtectedImage";
import { Icon } from "@/components/Icon";
import { VaultPreload } from "@/components/VaultPreload";

export const metadata: Metadata = {
  title: HOMEPAGE_CONTENT.seo.title,
  description: HOMEPAGE_CONTENT.seo.description,
};

export default function HomePage() {
  const { hero, creatorsClub, founder, featuredProduct } = HOMEPAGE_CONTENT;

  return (
    <>
      <VaultPreload assetId={hero.backgroundAssetId} />
      <VaultPreload assetId="brand-logo" />
      {/* SECTION 1: HERO / BRAND INTRODUCTION & VISION */}
      <section
        id={hero.id}
        className="relative w-full overflow-clip bg-[#050505] flex flex-col justify-center items-center py-10 sm:py-14 lg:py-20 px-gutter lg:px-gutter-desktop"
      >
        <div
          className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 48%, rgba(0, 0, 0, 0.55) 78%, transparent 100%)",
          }}
        >
          <ProtectedImage
            assetId={hero.backgroundAssetId}
            alt={hero.backgroundAlt}
            priority
            decorative
            className="w-full h-full object-cover object-center filter contrast-125 opacity-65 animate-hero-bg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-[#050505]/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/40 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(254,124,1,0.12)_0%,rgba(5,5,5,0)_70%)]" />
        </div>

        <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-0">
          <div className="w-[780px] h-[780px] rounded-full bg-[radial-gradient(circle_at_center,rgba(254,124,1,0.18)_0%,rgba(5,5,5,0)_70%)] blur-3xl animate-ambient-glow" />
        </div>

        {/* Seamless bottom fade merging hero photo and glow into Section 2 (#050505) */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 sm:h-40 z-[1] pointer-events-none bg-gradient-to-t from-[#050505] via-[#050505]/80 to-transparent"
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-start text-left space-y-3 bg-transparent">
          <div className="flex items-center gap-2 font-label-caps-mono text-xl sm:text-2xl uppercase tracking-widest text-[#fe7c01]">
            <span className="text-[#9ca3af] tracking-widest font-semibold">
              {hero.kickerPrefix}
            </span>
            <div className="relative inline-flex items-center h-8 overflow-hidden min-w-[180px]">
              <span className="animate-phrase-1 absolute inset-y-0 left-0 flex items-center font-bold tracking-widest text-[#fe7c01] select-none">
                {hero.rotatingPhrases[0]}
              </span>
              <span className="animate-phrase-2 absolute inset-y-0 left-0 flex items-center font-bold tracking-widest text-[#fe7c01] select-none opacity-0">
                {hero.rotatingPhrases[1]}
              </span>
              <span className="animate-phrase-3 absolute inset-y-0 left-0 flex items-center font-bold tracking-widest text-[#fe7c01] select-none opacity-0">
                {hero.rotatingPhrases[2]}
              </span>
            </div>
          </div>

          <h1 className="font-anton text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.05] text-[#f4f4f5] drop-shadow-[0_16px_40px_rgba(0,0,0,0.95)] max-w-5xl text-left">
            {hero.headlinePrefix}{" "}
            <span
              className="normal-case font-light italic text-[#fe7c01] px-1 font-script inline-block align-middle"
              style={{ fontSize: "1.18em", letterSpacing: "0.04em" }}
            >
              {hero.headlineScript}
            </span>{" "}
            {hero.headlineSuffix}
            <span className="text-[#fe7c01] inline-block ml-0.5">.</span>
            <br />
            <span className="block pt-2 text-[#ffffff] font-body-md font-light text-base sm:text-xl lg:text-2xl uppercase tracking-tight drop-shadow-[0_0_40px_rgba(254,124,1,0.35)]">
              {hero.subheadline}
            </span>
          </h1>

          <p className="font-body-md text-base sm:text-lg lg:text-xl text-[#c6c6c7] leading-relaxed max-w-2xl font-light tracking-wide text-left">
            {hero.description}
          </p>

          <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3 pt-2">
            {hero.pills.map((pill) => (
              <div
                key={pill}
                className="px-3.5 py-1.5 bg-[#0e0e11]/85 border border-white/[0.08] hover:border-[#fe7c01]/40 rounded-full text-[11px] font-label-caps-mono text-[#e5e2e1] uppercase tracking-wider backdrop-blur-sm transition-colors flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
                <span>{pill}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4 w-full sm:w-auto pt-2">
            <a
              href={hero.primaryCta.href}
              className="group relative px-space-xl py-4 bg-gradient-to-r from-[#fe7c01]/20 via-[#18181b] to-[#fe7c01]/10 hover:from-[#fe7c01] hover:to-[#ff8f24] text-[#ffffff] hover:text-black font-label-caps-mono text-label-caps-mono uppercase tracking-widest text-center transition-all duration-300 border-2 border-[#fe7c01] rounded whitespace-nowrap shadow-[0_0_30px_rgba(254,124,1,0.35)] hover:shadow-[0_0_45px_rgba(254,124,1,0.6)] backdrop-blur-md inline-flex items-center justify-center gap-2.5"
            >
              <span className="font-bold tracking-widest">{hero.primaryCta.label}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1 font-bold">
                →
              </span>
            </a>
          </div>

          <div className="pt-1">
            <a
              href={hero.scrollCue.href}
              className="inline-flex flex-col items-start gap-2 text-[#71717a] hover:text-[#fe7c01] transition-colors group cursor-pointer"
            >
              <span className="font-label-caps-mono text-[10px] tracking-[0.25em] uppercase text-[#71717a] group-hover:text-[#fe7c01] transition-colors">
                {hero.scrollCue.label}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2: CREATORS CLUB COMMUNITY */}
      <section
        id={creatorsClub.id}
        className="relative w-full overflow-hidden bg-[#050505] py-20 lg:py-28 border-b border-white/[0.06] flex flex-col items-center justify-center text-center"
      >
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-0">
          <div className="w-[560px] h-[560px] lg:w-[700px] lg:h-[700px] rounded-full bg-[radial-gradient(circle_at_center,rgba(254,124,1,0.18)_0%,rgba(5,5,5,0)_70%)] blur-3xl animate-ambient-glow" />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center text-center px-gutter lg:px-gutter-desktop space-y-8">
          <div className="flex flex-col items-center justify-center text-center space-y-3 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111114] border border-white/[0.08] text-[11px] font-label-caps-mono text-[#fe7c01] uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01] animate-pulse" />
              <span>{creatorsClub.badge}</span>
            </div>
            <h2 className="font-anton text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.05] text-[#f4f4f5] drop-shadow-[0_16px_40px_rgba(0,0,0,0.95)]">
              {creatorsClub.headingPrefix}{" "}
              <span
                className="normal-case font-light italic text-[#fe7c01] px-1 font-script inline-block"
                style={{ fontSize: "1.15em", letterSpacing: "0.04em" }}
              >
                {creatorsClub.headingScript}
              </span>
            </h2>
            <p className="font-body-md text-base sm:text-lg text-[#9ca3af] max-w-xl mx-auto leading-relaxed font-light tracking-wide text-center">
              {creatorsClub.description}
            </p>
          </div>

          <div className="w-full max-w-xl mx-auto py-2 sm:py-3 flex items-center justify-center">
            <div className="inline-flex items-center flex-wrap justify-center gap-2 sm:gap-4 px-4 sm:px-6 py-2.5 rounded-full bg-[#0e0e11]/90 border border-white/[0.08] backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
              {creatorsClub.steps.map((step, i) => (
                <Fragment key={step}>
                  <div className="flex items-center">
                    <span className="font-label-caps-mono text-[11px] sm:text-[12px] font-bold text-white tracking-widest uppercase">
                      {step}
                    </span>
                  </div>
                  {i < creatorsClub.steps.length - 1 && (
                    <span className="text-[#fe7c01] text-xs font-bold select-none">→</span>
                  )}
                </Fragment>
              ))}
            </div>
          </div>

          {/* 3-Reel Collage Composition */}
          <div className="w-full max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-8 pt-6">
            {/* Primary Left Reel (CREATE) */}
            <div className="relative w-full max-w-[340px] sm:max-w-[360px] lg:max-w-[380px] h-[520px] sm:h-[560px] group flex-shrink-0">
              <div className="absolute -top-5 sm:-top-7 left-4 z-40 pointer-events-none select-none">
                <span className="font-anton text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-none text-[#ffffff] drop-shadow-[0_12px_28px_rgba(0,0,0,1)]">
                  {creatorsClub.primaryReel.stepHeadline}
                </span>
              </div>
              <div className="w-full h-full rounded-xl overflow-hidden border border-white/[0.1] bg-[#0e0e11] shadow-[0_16px_40px_rgba(0,0,0,0.8)] relative">
                <ProtectedImage
                  assetId={creatorsClub.primaryReel.assetId}
                  alt={creatorsClub.primaryReel.alt}
                  className="w-full h-full object-cover object-center filter contrast-125 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 pointer-events-none" />

                <div className="absolute top-6 inset-x-4 flex items-center justify-between text-white pointer-events-none z-10">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-label-caps-mono uppercase tracking-wider text-[#fe7c01]">
                    <Icon name="play_arrow" className="w-3.5 h-3.5" />
                    <span>{creatorsClub.primaryReel.reelBadge}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-white flex items-center justify-center">
                      <Icon name="volume_up" className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                <div className="absolute right-3 bottom-20 flex flex-col items-center gap-3.5 z-10 pointer-events-auto">
                  <div className="flex flex-col items-center text-white/90">
                    <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center">
                      <Icon name="favorite" className="w-5 h-5 text-[#fe7c01]" />
                    </div>
                    <span className="text-[10px] font-label-caps-mono mt-0.5">
                      {creatorsClub.primaryReel.likes}
                    </span>
                  </div>
                  <div className="flex flex-col items-center text-white/90">
                    <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center">
                      <Icon name="chat_bubble" className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-label-caps-mono mt-0.5">
                      {creatorsClub.primaryReel.comments}
                    </span>
                  </div>
                  <div className="flex flex-col items-center text-white/90">
                    <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center">
                      <Icon name="share" className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-16 text-left pointer-events-none z-10 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full border border-[#fe7c01] p-0.5 bg-black">
                      <div className="w-full h-full rounded-full bg-[#fe7c01] flex items-center justify-center font-bold text-[10px] text-black">
                        {creatorsClub.primaryReel.initials}
                      </div>
                    </div>
                    <span className="font-label-caps-mono text-[12px] font-bold text-white tracking-wider">
                      {creatorsClub.primaryReel.handle}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
                    <span className="text-[10px] font-label-caps-mono text-[#9ca3af]">
                      {creatorsClub.primaryReel.followers}
                    </span>
                  </div>
                  <p className="text-[12px] font-body-md text-[#e5e2e1] truncate leading-snug">
                    {creatorsClub.primaryReel.caption}
                  </p>
                  <div className="flex items-center gap-1.5 text-[10px] font-label-caps-mono text-[#fe7c01]">
                    <Icon name="music_note" className="w-3 h-3" />
                    <span className="truncate max-w-[180px]">{creatorsClub.primaryReel.audio}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Staggered Right Reels (CONNECT & GROW) */}
            <div className="relative w-full max-w-[340px] sm:max-w-[360px] lg:max-w-[420px] h-[540px] sm:h-[560px] flex items-center justify-center">
              {creatorsClub.secondaryReels.map((reel) => {
                const isUpper = reel.position === "upper";
                return (
                  <div
                    key={reel.handle}
                    className={`absolute ${
                      isUpper
                        ? "top-0 right-2 lg:right-0 w-[210px] sm:w-[230px] lg:w-[250px] h-[310px] sm:h-[340px] z-20"
                        : "bottom-0 left-2 lg:left-0 w-[220px] sm:w-[240px] lg:w-[260px] h-[320px] sm:h-[350px] z-30"
                    } group`}
                  >
                    <div
                      className={`absolute z-40 pointer-events-none select-none ${
                        isUpper
                          ? "-top-5 sm:-top-6 right-3"
                          : "-bottom-5 sm:-bottom-6 left-3"
                      }`}
                    >
                      <span className="font-anton text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-none text-[#ffffff] drop-shadow-[0_12px_28px_rgba(0,0,0,1)]">
                        {reel.stepHeadline}
                      </span>
                    </div>

                    <div
                      className={`w-full h-full rounded-xl overflow-hidden bg-[#0e0e11] relative transition-transform duration-300 group-hover:scale-105 ${
                        isUpper
                          ? "border border-white/[0.1] shadow-[0_12px_32px_rgba(0,0,0,0.85)]"
                          : "border border-white/[0.12] shadow-[0_20px_45px_rgba(0,0,0,0.95)]"
                      }`}
                    >
                      <ProtectedImage
                        assetId={reel.assetId}
                        alt={reel.alt}
                        className="w-full h-full object-cover object-center filter contrast-110"
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-t ${
                          isUpper
                            ? "from-black/85 via-black/20 to-transparent"
                            : "from-black/90 via-black/20 to-transparent"
                        } pointer-events-none`}
                      />

                      <div
                        className={`absolute ${
                          isUpper
                            ? "top-4 left-3 bg-black/60 backdrop-blur-md border border-white/10 text-[#fe7c01]"
                            : "top-3 left-3 bg-[#fe7c01] text-black font-bold"
                        } flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-label-caps-mono uppercase tracking-wider`}
                      >
                        <Icon name={reel.badgeIcon} className="w-3 h-3" />
                        <span>{reel.badgeLabel}</span>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 text-left pointer-events-none space-y-0.5">
                        <div className="font-label-caps-mono text-[11px] font-bold text-white tracking-wider flex items-center gap-1.5">
                          <span>{reel.handle}</span>
                          {reel.verified && (
                            <>
                              <span className="w-1 h-1 rounded-full bg-[#fe7c01]" />
                              <span className="text-[#fe7c01] text-[10px]">Verified</span>
                            </>
                          )}
                        </div>
                        <p
                          className={`text-[11px] font-body-md truncate ${
                            isUpper ? "text-[#9ca3af]" : "text-[#e5e2e1]"
                          }`}
                        >
                          {reel.caption}
                        </p>
                        <div className="flex items-center gap-1 text-[9px] font-label-caps-mono text-[#fe7c01]">
                          <Icon name="favorite" className="w-3 h-3" />
                          <span>{reel.likesLabel}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-10">
            <Link
              href="/creators-club/"
              prefetch={false}
              className="px-6 py-3 rounded-full border border-white/[0.16] hover:border-[#fe7c01] text-[12px] font-label-caps-mono uppercase tracking-widest text-[#f4f4f5] hover:text-[#fe7c01] transition-all text-center bg-black/40 backdrop-blur-sm"
            >
              Program Details →
            </Link>
            <a
              href={buildWhatsAppTemplateUrl("creatorsClub")}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-6 py-3 bg-[#111114] border border-[#fe7c01]/40 hover:border-[#fe7c01] rounded-full text-[12px] font-label-caps-mono uppercase tracking-widest text-[#f4f4f5] hover:text-[#fe7c01] transition-all flex items-center gap-2 shadow-[0_4px_20px_rgba(254,124,1,0.15)]"
            >
              <span className="w-2 h-2 rounded-full bg-[#fe7c01] animate-pulse" />
              <span>{creatorsClub.ctaLabel}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 3: FOUNDER MANIFESTO & VISION */}
      <section
        id={founder.id}
        className="relative w-full overflow-hidden bg-[#050505] border-b border-white/[0.06] flex flex-col items-center justify-center py-16 sm:py-20 lg:py-28"
      >
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-0">
          <div className="w-[560px] h-[560px] lg:w-[700px] lg:h-[700px] rounded-full bg-[radial-gradient(circle_at_center,rgba(254,124,1,0.18)_0%,rgba(5,5,5,0)_70%)] blur-3xl animate-ambient-glow" />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-gutter lg:px-gutter-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center w-full">
            <div className="lg:col-span-5 relative flex items-center justify-center group">
              <div className="absolute w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] rounded-full bg-[radial-gradient(circle_at_center,rgba(254,124,1,0.22)_0%,rgba(5,5,5,0)_70%)] blur-2xl pointer-events-none" />
              <div className="relative z-10 w-full max-w-[340px] sm:max-w-[380px] mx-auto overflow-hidden rounded-xl border border-white/[0.08] bg-[#0e0e11]/90 shadow-[0_20px_45px_rgba(0,0,0,0.95)]">
                <ProtectedImage
                  assetId={founder.portraitAssetId}
                  alt={founder.portraitAlt}
                  className="w-full h-auto object-cover object-center filter contrast-110 drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 pointer-events-none flex items-center justify-between text-left">
                  <div className="space-y-0.5">
                    <div className="font-label-caps-mono text-[12px] font-bold text-white uppercase tracking-wider">
                      {founder.name}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#fe7c01]/40 text-[9px] font-label-caps-mono text-[#fe7c01] uppercase tracking-wider">
                    <Icon name="verified" className="w-3 h-3" />
                    <span>{founder.roleBadge}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
              <h2 className="font-anton text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.05] text-[#f4f4f5] drop-shadow-[0_16px_40px_rgba(0,0,0,0.95)]">
                {founder.headingPrefix}{" "}
                <span
                  className="normal-case font-light italic text-[#fe7c01] px-1 font-script inline-block"
                  style={{ fontSize: "1.15em", letterSpacing: "0.04em" }}
                >
                  {founder.headingScript}
                </span>
              </h2>

              <div className="space-y-4 font-body-md text-base sm:text-lg text-[#c6c6c7] font-light leading-relaxed">
                <p>{founder.paragraphs[0]}</p>
                <p className="text-[#9ca3af]">{founder.paragraphs[1]}</p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-6">
                  <a
                    href={founder.storyLinkHref}
                    className="text-sm font-label-caps-mono uppercase tracking-widest text-[#fe7c01] hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    {founder.storyLinkLabel}
                  </a>
                  <span className="text-[#71717a] hidden sm:inline select-none">|</span>
                  <a
                    href={founder.nextSectionHref}
                    className="group inline-flex items-center gap-2 text-sm font-label-caps-mono uppercase tracking-widest text-[#c6c6c7] hover:text-[#fe7c01] transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span className="text-[#9ca3af] group-hover:text-[#fe7c01] transition-colors">
                      {founder.nextSectionLabel}
                    </span>
                    <Icon
                      name="chevron_down"
                      className="w-4 h-4 shrink-0 transition-transform group-hover:translate-y-1 text-[#fe7c01]"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED PRODUCT CREATINE */}
      <section
        id={featuredProduct.id}
        className="relative w-full overflow-hidden px-gutter lg:px-gutter-desktop py-16 sm:py-20 lg:py-28 bg-[#050505] flex flex-col justify-center items-center border-b border-white/[0.06]"
      >
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden z-0">
          <div className="w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle_at_center,rgba(254,124,1,0.12)_0%,rgba(5,5,5,0)_70%)] blur-3xl" />
        </div>

        <div id="shop" className="relative w-full max-w-6xl mx-auto flex flex-col z-10 py-6 lg:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full min-h-[520px] lg:min-h-[580px]">
            <div className="flex flex-col items-start text-left space-y-6 z-10 lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111114] border border-white/[0.08] text-[11px] font-label-caps-mono text-[#fe7c01] uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01] animate-pulse" />
                <span>{featuredProduct.badge}</span>
              </div>

              <h2 className="font-anton text-5xl sm:text-6xl lg:text-[76px] uppercase tracking-tight leading-[1.0] text-[#ffffff] drop-shadow-[0_16px_40px_rgba(0,0,0,0.95)]">
                {featuredProduct.headlineLines[0]}
                <br />
                {featuredProduct.headlineLines[1]}
                <br />
                <span className="text-[#fe7c01]">{featuredProduct.headlineAccent}</span>
              </h2>

              <p className="font-body-md text-base sm:text-lg text-[#9ca3af] max-w-lg leading-relaxed font-light tracking-wide text-left">
                {featuredProduct.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {featuredProduct.specs.map((spec) => (
                  <div
                    key={spec}
                    className="px-3.5 py-1.5 bg-[#0e0e11]/90 border border-white/[0.08] rounded-full text-[11px] font-label-caps-mono text-[#e5e2e1] uppercase tracking-wider backdrop-blur-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex items-center justify-center min-h-[440px] sm:min-h-[520px] lg:min-h-[600px] lg:col-span-6">
              <div className="absolute w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] lg:w-[380px] lg:h-[380px] rounded-full border-4 sm:border-[6px] border-[#fe7c01] shadow-[0_0_50px_rgba(254,124,1,0.55),inset_0_0_35px_rgba(254,124,1,0.35)] opacity-95 pointer-events-none z-0" />
              <div className="absolute w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] lg:w-[440px] lg:h-[440px] rounded-full bg-[radial-gradient(circle_at_center,rgba(254,124,1,0.22)_0%,rgba(5,5,5,0)_70%)] blur-2xl pointer-events-none z-0" />
              <Link
                href={featuredProduct.productHref}
                prefetch={false}
                aria-label="Inspect Micronised Creatine Monohydrate product details"
                className="relative flex items-center justify-center z-10 group w-full h-full max-h-[75vh]"
              >
                <ProtectedImage
                  assetId={featuredProduct.assetId}
                  alt={featuredProduct.assetAlt}
                  className="w-auto h-full max-h-[500px] lg:max-h-[620px] max-w-[85vw] lg:max-w-[48vw] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] transform group-hover:scale-105 transition-transform duration-500"
                />
              </Link>
            </div>
          </div>

          <div className="w-full pt-10 sm:pt-14 mt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="font-label-caps-mono text-[11px] uppercase tracking-widest text-[#71717a]">
              {featuredProduct.bottomPrompt}
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              <Link
                href={featuredProduct.exploreHref}
                prefetch={false}
                className="flex-1 sm:flex-initial px-6 py-2.5 rounded-full border border-white/[0.16] hover:border-[#fe7c01] text-[11px] font-label-caps-mono uppercase tracking-widest text-[#f4f4f5] hover:text-[#fe7c01] transition-all text-center bg-black/40 backdrop-blur-sm"
              >
                {featuredProduct.exploreLabel}
              </Link>
              <a
                href={buildWhatsAppTemplateUrl("featuredCreatine", {
                  productUrl: getProductUrl("creatine-monohydrate"),
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#fe7c01] to-[#ff8f24] hover:brightness-110 text-black font-bold text-[11px] font-label-caps-mono uppercase tracking-widest leading-none transition-all text-center shadow-[0_4px_24px_rgba(254,124,1,0.35)]"
              >
                <Icon name="whatsapp" className="w-4 h-4 shrink-0" />
                <span className="inline-flex items-center leading-none">
                  {featuredProduct.whatsappLabel}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
