import type { Metadata } from "next";
import Link from "next/link";
import { RETURNS_CONTENT, SHOP_CONTENT, buildMailtoUrl, buildWhatsAppTemplateUrl } from "@/lib/content";
import { TrustPillars } from "@/components/TrustPillars";

export const metadata: Metadata = {
  title: RETURNS_CONTENT.seo.title,
  description: RETURNS_CONTENT.seo.description,
};

export default function ReturnsPage() {
  const { breadcrumb, hero, confidence, sections, helpCta } = RETURNS_CONTENT;

  return (
    <section
      id="returns"
      className="w-full bg-[#050505] pt-12 pb-16 border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-gutter lg:px-gutter-desktop w-full">
        <div className="w-full flex flex-col items-center text-center">
          <nav
            aria-label="Breadcrumb"
            className="w-full flex items-center justify-start text-left gap-2 text-xs font-label-caps-mono uppercase tracking-wider text-[#9ca3af]"
          >
            <Link href={breadcrumb.homeHref} className="hover:text-[#fe7c01] transition-colors">
              {breadcrumb.homeLabel}
            </Link>
            <span className="text-[#71717a]">/</span>
            <span className="text-[#fe7c01] font-semibold">{breadcrumb.currentLabel}</span>
          </nav>

          <h1 className="font-anton text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight leading-none mt-2 mb-4 text-center mx-auto text-[#fe7c01]">
            <span className="text-[#f4f4f5]">{hero.titlePrefix}</span> {hero.titleAccent}
          </h1>

          <p className="font-body-md text-sm sm:text-base font-light tracking-wide max-w-2xl mx-auto text-[#f4f4f5]">
            {hero.subtitle}
          </p>
        </div>

        <hr className="w-full border-t border-white/[0.12] my-8" />

        <div className="w-full space-y-8 py-4">
          <div className="w-full bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 sm:p-10 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f4f5] font-body-md font-light">
                {confidence.heading}
              </h2>
              <div className="w-12 h-0.5 bg-[#fe7c01]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {confidence.pillars.map((pillar) => (
                <div
                  key={pillar.code}
                  className="bg-[#0c0c0f] border border-white/[0.08] rounded-lg p-5 space-y-2 hover:border-[#fe7c01]/40 transition-colors"
                >
                  <span className="font-label-caps-mono text-xs text-[#fe7c01] tracking-widest uppercase font-bold">
                    {pillar.code}
                  </span>
                  <p className="font-body-md text-sm text-[#f4f4f5] font-medium">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full flex flex-col space-y-6">
            {sections.map((section) => (
              <div
                key={section.id}
                id={section.id}
                className="bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 sm:p-8 space-y-4"
              >
                <h3 className="font-body-md font-light text-2xl uppercase tracking-wide text-[#f4f4f5]">
                  {section.titlePrefix}
                  <span className="text-[#fe7c01]">{section.titleAccent}</span>
                  {section.titleSuffix}
                </h3>

                <p className="font-body-md text-sm text-[#9ca3af] leading-relaxed">
                  {section.lead}
                </p>

                <ul className="space-y-2 font-body-md text-sm text-[#9ca3af]">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {section.note ? (
                  <p className="font-body-md text-xs text-[#71717a] pt-2 border-t border-white/[0.06]">
                    {section.note}
                  </p>
                ) : null}
              </div>
            ))}
          </div>

          <div className="w-full bg-[#0e0e11] border border-[#fe7c01]/30 rounded-xl p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h3 className="text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f4f5] font-body-md font-light">
                {helpCta.titlePrefix}
                <span className="text-[#fe7c01]">{helpCta.titleAccent}</span>
              </h3>
              <p className="font-body-md text-sm text-[#9ca3af] leading-relaxed">
                {helpCta.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
              <a
                href={buildWhatsAppTemplateUrl("returnsSupport")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-label-caps-mono text-label-caps-mono font-bold uppercase tracking-widest rounded text-center transition-colors whitespace-nowrap"
              >
                {helpCta.whatsappLabel}
              </a>
              <a
                href={buildMailtoUrl("Return / Replacement Request")}
                className="px-6 py-3 bg-[#141417] hover:bg-[#1f1f23] text-[#f4f4f5] border border-white/[0.12] hover:border-[#fe7c01]/40 font-label-caps-mono text-label-caps-mono uppercase tracking-widest rounded text-center transition-colors whitespace-nowrap"
              >
                {helpCta.emailLabel}
              </a>
            </div>
          </div>

          <TrustPillars pillars={SHOP_CONTENT.trustPillars} />
        </div>
      </div>
    </section>
  );
}
