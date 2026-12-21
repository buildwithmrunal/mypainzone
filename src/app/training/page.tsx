import type { Metadata } from "next";
import Link from "next/link";
import {
  TRAINING_CONTENT,
  buildWhatsAppTemplateUrl,
} from "@/lib/content";
import { ProtectedImage } from "@/components/ProtectedImage";
import { Icon } from "@/components/Icon";
import { TrainingServicesTabs } from "@/components/TrainingServicesTabs";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: TRAINING_CONTENT.seo.title,
  description: TRAINING_CONTENT.seo.description,
};

export default function TrainingPage() {
  const {
    breadcrumb,
    hero,
    coach,
    whyHeading,
    whyPillars,
    stepsHeading,
    steps,
    faqs,
    finalCta,
  } = TRAINING_CONTENT;

  return (
    <section
      id="training"
      className="w-full bg-[#050505] pt-12 pb-16 border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-gutter lg:px-gutter-desktop w-full">
        {/* Hero */}
        <div className="w-full flex flex-col items-center text-center">
          <nav
            aria-label="Breadcrumb"
            className="w-full flex items-center justify-start text-left gap-2 text-xs font-label-caps-mono uppercase tracking-wider text-[#9ca3af]"
          >
            <Link
              href={breadcrumb.homeHref}
              prefetch={false}
              className="hover:text-[#fe7c01] transition-colors"
            >
              {breadcrumb.homeLabel}
            </Link>
            <span className="text-[#71717a]">/</span>
            <span className="text-[#fe7c01] font-semibold">
              {breadcrumb.currentLabel}
            </span>
          </nav>

          <h1 className="font-anton text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight leading-none mt-2 mb-3 text-center mx-auto text-[#fe7c01]">
            <span className="text-[#f4f4f5]">{hero.titlePrefix}</span>{" "}
            {hero.titleAccent}
          </h1>

          <p className="font-label-caps-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#fe7c01] mb-4">
            {hero.tagline}
          </p>

          <p className="font-body-md text-base sm:text-lg font-medium tracking-wide max-w-2xl mx-auto text-[#f4f4f5]">
            {hero.lead}
          </p>

          <div className="space-y-2.5 mt-3 max-w-2xl mx-auto font-body-md text-sm sm:text-base font-light text-[#9ca3af] leading-relaxed">
            {hero.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <p className="mt-4 font-label-caps-mono text-xs uppercase tracking-widest text-[#fe7c01]">
            {hero.manifesto}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mt-7 w-full sm:w-auto">
            <a
              href={hero.primaryCtaHref}
              className="px-6 py-3 bg-[#141417] hover:bg-[#1f1f23] text-[#f4f4f5] border border-white/[0.12] hover:border-[#fe7c01]/50 font-label-caps-mono text-label-caps-mono uppercase tracking-widest rounded text-center transition-colors whitespace-nowrap"
            >
              {hero.primaryCtaLabel}
            </a>
            <a
              href={buildWhatsAppTemplateUrl("trainingEnquiry", {
                program: hero.whatsappProgramName,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-label-caps-mono text-label-caps-mono font-bold uppercase tracking-widest rounded text-center transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Icon name="whatsapp" className="w-4 h-4 shrink-0" />
              <span>{hero.secondaryCtaLabel}</span>
            </a>
          </div>
        </div>

        <hr className="w-full border-t border-white/[0.12] my-8" />

        <div className="w-full space-y-12 py-2">
          {/* Interactive Coaching Services Explorer */}
          <TrainingServicesTabs />

          {/* Why MPZ Coaching */}
          <div className="w-full bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 sm:p-10 space-y-6">
            <div className="space-y-2 text-left">
              <h2 className="text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f4f5] font-body-md font-light">
                {whyHeading}
              </h2>
              <div className="w-12 h-0.5 bg-[#fe7c01]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {whyPillars.map((pillar) => (
                <div
                  key={pillar.code}
                  className="bg-[#0a0a0d] border border-white/[0.08] rounded-lg p-5 space-y-2.5 hover:border-[#fe7c01]/40 transition-colors text-left"
                >
                  <span className="font-label-caps-mono text-xs text-[#fe7c01] tracking-widest uppercase font-bold block">
                    {pillar.code}
                  </span>
                  <h3 className="font-label-caps-mono text-xs font-bold uppercase tracking-wider text-[#f4f4f5]">
                    {pillar.title}
                  </h3>
                  <p className="font-body-md text-xs text-[#9ca3af] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Meet Your Coach */}
          <div className="w-full bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 relative flex items-center justify-center">
                <div className="relative w-full max-w-[320px] sm:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-white/[0.08] bg-[#0a0a0d] shadow-[0_20px_45px_rgba(0,0,0,0.9)]">
                  <ProtectedImage
                    assetId={coach.portraitAssetId}
                    alt={coach.portraitAlt}
                    className="w-full h-auto object-cover object-center filter contrast-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 pointer-events-none flex items-center justify-between text-left">
                    <div className="font-label-caps-mono text-xs font-bold text-white uppercase tracking-wider">
                      {coach.name}
                    </div>
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#fe7c01]/40 text-[9px] font-label-caps-mono text-[#fe7c01] uppercase tracking-wider">
                      <Icon name="verified" className="w-3 h-3" />
                      <span>FOUNDER</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5 text-left">
                <div className="space-y-1.5">
                  <span className="font-label-caps-mono text-xs text-[#fe7c01] tracking-widest uppercase font-bold block">
                    {coach.eyebrow}
                  </span>
                  <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-[#f4f4f5]">
                    {coach.name}
                  </h2>
                  <div className="font-label-caps-mono text-[11px] uppercase tracking-widest text-[#9ca3af]">
                    {coach.role}
                  </div>
                </div>

                <p className="font-body-md text-base sm:text-lg text-[#f4f4f5] font-light leading-relaxed">
                  {coach.lead}
                </p>

                <div className="space-y-3 font-body-md text-sm text-[#9ca3af] leading-relaxed">
                  {coach.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="bg-[#0a0a0d] border border-[#fe7c01]/35 rounded-lg p-4 sm:p-5 space-y-1.5">
                  <div className="font-label-caps-mono text-[10px] font-bold uppercase tracking-widest text-[#fe7c01]">
                    {coach.philosophyLabel}
                  </div>
                  <p className="font-body-md text-sm sm:text-base text-[#f4f4f5] font-medium">
                    {coach.philosophyQuote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* How to Get Started */}
          <div className="w-full space-y-6 text-left">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f4f5] font-body-md font-light">
                {stepsHeading}
              </h2>
              <div className="w-12 h-0.5 bg-[#fe7c01]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {steps.map((step) => (
                <div
                  key={step.code}
                  className="bg-[#0e0e11] border border-white/[0.08] rounded-xl p-5 space-y-2.5"
                >
                  <span className="font-label-caps-mono text-xs text-[#fe7c01] tracking-widest uppercase font-bold block">
                    {step.code}
                  </span>
                  <h3 className="font-body-md font-medium text-base uppercase tracking-wide text-[#f4f4f5]">
                    {step.title}
                  </h3>
                  <p className="font-body-md text-xs sm:text-sm text-[#9ca3af] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Frequently Asked Questions */}
          <FaqAccordion items={faqs} />

          {/* Final CTA */}
          <div className="w-full bg-[#0e0e11] border border-[#fe7c01]/30 rounded-xl p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl text-left">
              <span className="font-label-caps-mono text-xs text-[#fe7c01] tracking-widest uppercase font-bold block">
                {finalCta.eyebrow}
              </span>
              <h2 className="text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f4f5] font-body-md font-light">
                {finalCta.titlePrefix}
                <span className="text-[#fe7c01] whitespace-nowrap">{finalCta.titleAccent}</span>
              </h2>
              <p className="font-body-md text-sm text-[#9ca3af] leading-relaxed">
                {finalCta.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto">
              <a
                href={finalCta.primaryHref}
                className="px-5 py-3 bg-[#141417] hover:bg-[#1f1f23] text-[#f4f4f5] border border-white/[0.12] hover:border-[#fe7c01]/40 font-label-caps-mono text-label-caps-mono uppercase tracking-widest rounded text-center transition-colors whitespace-nowrap"
              >
                {finalCta.primaryLabel}
              </a>
              <a
                href={buildWhatsAppTemplateUrl("trainingEnquiry", {
                  program: hero.whatsappProgramName,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-label-caps-mono text-label-caps-mono font-bold uppercase tracking-widest rounded text-center transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Icon name="whatsapp" className="w-4 h-4 shrink-0" />
                <span>{finalCta.whatsappLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
