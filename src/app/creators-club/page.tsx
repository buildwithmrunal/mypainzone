import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CREATORS_CLUB_CONTENT } from "@/lib/content";
import { ProtectedImage } from "@/components/ProtectedImage";
import { Icon } from "@/components/Icon";
import { CreatorsApplyCard } from "@/components/CreatorsApplyCard";

export const metadata: Metadata = {
  title: CREATORS_CLUB_CONTENT.seo.title,
  description: CREATORS_CLUB_CONTENT.seo.description,
};

export default function CreatorsClubPage() {
  const { breadcrumb, hero, showcase, benefits, eligibility } =
    CREATORS_CLUB_CONTENT;

  return (
    <section
      id="creators-club-page"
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

          <h1 className="font-anton text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight leading-none mt-2 text-center mx-auto text-[#fe7c01]">
            <span className="text-[#f4f4f5]">{hero.titlePrefix}</span>{" "}
            {hero.titleAccent}
          </h1>

          <div
            className="normal-case font-light italic text-[#fe7c01] font-script mt-1"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", letterSpacing: "0.04em" }}
          >
            {hero.scriptLine}
          </div>

          <p className="font-body-md text-sm sm:text-base font-light tracking-wide max-w-2xl mx-auto text-[#c6c6c7] mt-3 leading-relaxed">
            {hero.description}
          </p>

          <div className="w-full max-w-xl mx-auto pt-5 flex items-center justify-center">
            <div className="inline-flex items-center flex-wrap justify-center gap-2 sm:gap-4 px-4 sm:px-6 py-2.5 rounded-full bg-[#0e0e11]/90 border border-white/[0.08] backdrop-blur-md">
              {hero.steps.map((step, i) => (
                <Fragment key={step}>
                  <span className="font-label-caps-mono text-[11px] sm:text-xs font-bold text-white tracking-widest uppercase">
                    {step}
                  </span>
                  {i < hero.steps.length - 1 && (
                    <span className="text-[#fe7c01] text-xs font-bold select-none">
                      →
                    </span>
                  )}
                </Fragment>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <a
              href={hero.ctaHref}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-label-caps-mono text-label-caps-mono font-bold uppercase tracking-widest rounded transition-colors"
            >
              <span>{hero.ctaLabel}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <hr className="w-full border-t border-white/[0.12] my-8" />

        <div className="w-full space-y-10 py-2">
          {/* Creator Community Visual Showcase */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {showcase.map((card) => (
              <div
                key={card.handle}
                className="group bg-[#0e0e11] border border-white/[0.08] hover:border-[#fe7c01]/40 rounded-xl overflow-hidden flex flex-col transition-colors"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0a0a0d]">
                  <ProtectedImage
                    assetId={card.assetId}
                    alt={card.alt}
                    className="w-full h-full object-cover object-center filter contrast-110 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent pointer-events-none" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#fe7c01]/40 font-label-caps-mono text-[10px] font-bold uppercase tracking-widest text-[#fe7c01]">
                    {card.tag}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-left space-y-1 pointer-events-none">
                    <div className="font-anton text-3xl uppercase tracking-tight leading-none text-white">
                      {card.stepHeadline}
                    </div>
                    <div className="font-label-caps-mono text-[11px] font-bold text-[#fe7c01] tracking-wider">
                      {card.handle}
                    </div>
                    <p className="font-body-md text-xs text-[#d4d4d8] leading-snug">
                      {card.caption}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* What Members Get & Who Can Apply */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 sm:p-8 space-y-5 text-left">
              <div className="space-y-2">
                <span className="font-label-caps-mono text-xs text-[#fe7c01] tracking-widest uppercase font-bold block">
                  {benefits.eyebrow}
                </span>
                <h2 className="text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f4f5] font-body-md font-light">
                  {benefits.heading}
                </h2>
                <div className="w-12 h-0.5 bg-[#fe7c01]" />
              </div>

              <ul className="space-y-3 font-body-md text-sm sm:text-base text-[#c6c6c7]">
                {benefits.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Icon
                      name="check_circle"
                      className="w-5 h-5 text-[#fe7c01] shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6 text-left">
              <div className="space-y-5">
                <div className="space-y-2">
                  <span className="font-label-caps-mono text-xs text-[#fe7c01] tracking-widest uppercase font-bold block">
                    {eligibility.eyebrow}
                  </span>
                  <h2 className="text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f4f5] font-body-md font-light">
                    {eligibility.heading}
                  </h2>
                  <div className="w-12 h-0.5 bg-[#fe7c01]" />
                </div>

                <p className="font-body-md text-sm text-[#9ca3af]">
                  {eligibility.lead}
                </p>

                <ul className="space-y-3 font-body-md text-sm sm:text-base text-[#c6c6c7]">
                  {eligibility.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-[#fe7c01] shrink-0 mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#0a0a0d] border border-[#fe7c01]/35 rounded-lg p-4 sm:p-5">
                <p className="font-body-md text-sm text-[#f4f4f5] leading-relaxed font-medium">
                  {eligibility.callout}
                </p>
              </div>
            </div>
          </div>

          {/* Apply Section */}
          <CreatorsApplyCard />
        </div>
      </div>
    </section>
  );
}
