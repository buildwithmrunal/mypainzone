import type { Metadata } from "next";
import Link from "next/link";
import {
  TRAINING_CONTENT,
  buildWhatsAppTemplateUrl,
} from "@/lib/content";
import { ProtectedImage } from "@/components/ProtectedImage";
import { Icon } from "@/components/Icon";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: TRAINING_CONTENT.seo.title,
  description: TRAINING_CONTENT.seo.description,
};

interface PackageRow {
  label: string;
  price: string;
}

interface PersonalTrainingService {
  id: string;
  code: string;
  title: string;
  description: string[];
  includesHeading: string;
  includes: string[];
  tableCaption: string;
  packageColumnLabel: string;
  priceColumnLabel: string;
  packages: PackageRow[];
  notes: string[];
  ctaLabel: string;
  whatsappProgram: string;
}

/** Render a visible, full-width Personal Training service card with a semantic package table. */
function PersonalTrainingCard({ service }: { service: PersonalTrainingService }) {
  const tableHeadingId = `${service.id}-packages-heading`;
  const whatsappHref = buildWhatsAppTemplateUrl("trainingEnquiry", {
    program: service.whatsappProgram,
  });

  return (
    <article
      id={service.id}
      className="scroll-mt-28 bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 sm:p-10 space-y-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-5 text-left">
          <div className="space-y-2">
            <span className="font-label-caps-mono text-xs text-[#fe7c01] tracking-widest uppercase font-bold block">
              {service.code}
            </span>
            <h3 className="text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f4f5] font-body-md font-light">
              {service.title}
            </h3>
            <div className="w-12 h-0.5 bg-[#fe7c01]" />
          </div>

          <div className="space-y-3 font-body-md text-sm sm:text-base text-[#9ca3af] leading-relaxed">
            {service.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="space-y-3 pt-2">
            <div className="font-label-caps-mono text-[11px] uppercase tracking-widest text-[#f4f4f5] font-bold">
              {service.includesHeading}
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#c6c6c7] font-body-md">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Icon name="check_circle" className="w-4 h-4 text-[#fe7c01] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#0a0a0d] border border-white/[0.08] rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h4
              id={tableHeadingId}
              className="font-label-caps-mono text-xs font-bold uppercase tracking-widest text-[#fe7c01]"
            >
              Coaching Packages
            </h4>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby={tableHeadingId}
            className="overflow-x-auto rounded-lg border border-white/[0.08]"
          >
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">{service.tableCaption}</caption>
              <thead className="bg-[#141417] border-b border-white/[0.08]">
                <tr>
                  <th
                    scope="col"
                    className="py-2.5 px-4 font-label-caps-mono text-[10px] uppercase tracking-widest text-[#9ca3af]"
                  >
                    {service.packageColumnLabel}
                  </th>
                  <th
                    scope="col"
                    className="py-2.5 px-4 text-right font-label-caps-mono text-[10px] uppercase tracking-widest text-[#9ca3af]"
                  >
                    {service.priceColumnLabel}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {service.packages.map((row) => (
                  <tr key={row.label} className="hover:bg-white/[0.02] transition-colors">
                    <th
                      scope="row"
                      className="py-3 px-4 font-body-md font-normal text-[#e4e4e7]"
                    >
                      {row.label}
                    </th>
                    <td className="py-3 px-4 text-right font-anton text-lg text-[#f4f4f5] tracking-tight">
                      {row.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-1.5 text-xs text-[#71717a] font-body-md leading-relaxed">
            {service.notes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-5 bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-label-caps-mono text-xs font-bold uppercase tracking-widest rounded text-center transition-colors flex items-center justify-center gap-2"
          >
            <Icon name="whatsapp" className="w-4 h-4 shrink-0" />
            <span>{service.ctaLabel}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function TrainingPage() {
  const {
    breadcrumb,
    hero,
    onlineSection,
    onlineCoaching,
    transformationProgram,
    personalTrainingSection,
    gymPt,
    homePt,
    partnerPt,
    coach,
    whyHeading,
    whyPillars,
    stepsHeading,
    steps,
    faqs,
    finalCta,
  } = TRAINING_CONTENT;

  const personalTrainingServices: PersonalTrainingService[] = [
    gymPt,
    homePt,
    partnerPt,
  ];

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

          <div className="flex flex-wrap items-center justify-center gap-3 mt-7 w-full">
            <a
              href={hero.primaryCtaHref}
              className="px-6 py-3 bg-[#141417] hover:bg-[#1f1f23] text-[#f4f4f5] border border-white/[0.12] hover:border-[#fe7c01]/50 font-label-caps-mono text-label-caps-mono uppercase tracking-widest rounded text-center transition-colors whitespace-nowrap"
            >
              {hero.primaryCtaLabel}
            </a>
            <a
              href={hero.personalTrainingCtaHref}
              className="px-6 py-3 bg-[#141417] hover:bg-[#1f1f23] text-[#f4f4f5] border border-white/[0.12] hover:border-[#fe7c01]/50 font-label-caps-mono text-label-caps-mono uppercase tracking-widest rounded text-center transition-colors whitespace-nowrap"
            >
              {hero.personalTrainingCtaLabel}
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

        <div className="w-full space-y-14 py-2">
          {/* Category 01: Online Coaching (Monthly Tiers + 12-Week Transformation Program) */}
          <section
            id={onlineSection.id}
            aria-labelledby="online-coaching-heading"
            className="scroll-mt-28 space-y-6"
          >
            <div className="space-y-2 text-left">
              <span className="font-label-caps-mono text-xs text-[#fe7c01] tracking-widest uppercase font-bold block">
                {onlineSection.eyebrow}
              </span>
              <h2
                id="online-coaching-heading"
                className="text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f4f5] font-body-md font-light"
              >
                {onlineSection.heading}
              </h2>
              <p className="font-body-md text-sm text-[#9ca3af] max-w-2xl">
                {onlineSection.subheading}
              </p>
            </div>

            {/* Monthly Online Coaching Tiers */}
            <div className="bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 sm:p-10 space-y-8 text-left">
              <div className="space-y-2 max-w-3xl">
                <span className="font-label-caps-mono text-xs text-[#fe7c01] tracking-widest uppercase font-bold block">
                  {onlineCoaching.code}
                </span>
                <h3 className="text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f4f5] font-body-md font-light">
                  {onlineCoaching.title}
                </h3>
                <div className="w-12 h-0.5 bg-[#fe7c01]" />
                <div className="space-y-2 pt-2 font-body-md text-sm sm:text-base text-[#9ca3af] leading-relaxed">
                  {onlineCoaching.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
                {onlineCoaching.tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className={`rounded-xl p-6 flex flex-col justify-between space-y-6 border ${
                      tier.featured
                        ? "bg-[#121216] border-[#fe7c01]/60 shadow-[0_12px_36px_rgba(254,124,1,0.12)]"
                        : "bg-[#0a0a0d] border-white/[0.08]"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-label-caps-mono text-xs font-bold uppercase tracking-widest text-[#f4f4f5]">
                          {tier.name}
                        </h4>
                        {"badge" in tier && tier.badge && (
                          <span className="px-2 py-0.5 rounded bg-[#fe7c01]/15 border border-[#fe7c01]/40 text-[#fe7c01] font-label-caps-mono text-[9px] font-bold uppercase tracking-widest">
                            {tier.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-baseline gap-1.5">
                        <span className="font-anton text-4xl text-[#f4f4f5] tracking-tight">
                          {tier.price}
                        </span>
                        <span className="font-label-caps-mono text-[10px] uppercase tracking-widest text-[#71717a]">
                          {tier.cadence}
                        </span>
                      </div>

                      <p className="font-body-md text-xs text-[#9ca3af] leading-relaxed">
                        {tier.summary}
                      </p>

                      <ul className="space-y-2 pt-2 border-t border-white/[0.06] text-xs sm:text-sm text-[#c6c6c7] font-body-md">
                        {tier.includes.map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <Icon
                              name="check_circle"
                              className="w-4 h-4 text-[#fe7c01] shrink-0 mt-0.5"
                            />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={buildWhatsAppTemplateUrl("trainingEnquiry", {
                        program: tier.whatsappProgram,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3 px-4 rounded font-label-caps-mono text-xs font-bold uppercase tracking-widest text-center transition-colors flex items-center justify-center gap-2 ${
                        tier.featured
                          ? "bg-[#fe7c01] hover:bg-[#ff8f24] text-black"
                          : "bg-[#18181b] hover:bg-[#222226] border border-white/[0.1] hover:border-[#fe7c01]/50 text-[#f4f4f5]"
                      }`}
                    >
                      <Icon name="whatsapp" className="w-4 h-4 shrink-0" />
                      <span>{tier.ctaLabel}</span>
                    </a>
                  </div>
                ))}
              </div>

              <p className="text-xs text-[#71717a] font-body-md pt-2 border-t border-white/[0.06]">
                {onlineCoaching.note}
              </p>
            </div>

            {/* MPZ 12-Week Transformation Program */}
            <article
              id={transformationProgram.id}
              className="scroll-mt-28 bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 sm:p-10 space-y-8 text-left"
            >
              <div className="space-y-2 max-w-3xl">
                <span className="font-label-caps-mono text-xs text-[#fe7c01] tracking-widest uppercase font-bold block">
                  {transformationProgram.code}
                </span>
                <h3 className="text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f4f5] font-body-md font-light">
                  {transformationProgram.title}
                </h3>
                <div className="w-12 h-0.5 bg-[#fe7c01]" />
                <div className="space-y-2 pt-2 font-body-md text-sm sm:text-base text-[#9ca3af] leading-relaxed">
                  {transformationProgram.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="font-label-caps-mono text-xs font-bold uppercase tracking-widest text-[#f4f4f5]">
                  {transformationProgram.phasesHeading}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {transformationProgram.phases.map((phase) => (
                    <div
                      key={phase.code}
                      className="bg-[#0a0a0d] border border-white/[0.08] rounded-xl p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-label-caps-mono text-[11px] font-bold text-[#fe7c01] uppercase tracking-widest">
                          {phase.code}
                        </span>
                        <span className="text-[11px] font-label-caps-mono text-[#71717a] uppercase">
                          {phase.weeks}
                        </span>
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#c6c6c7] font-body-md">
                        {phase.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01] shrink-0 mt-1.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2 border-t border-white/[0.06]">
                <div className="lg:col-span-7 space-y-3">
                  <div className="font-label-caps-mono text-xs font-bold uppercase tracking-widest text-[#f4f4f5]">
                    {transformationProgram.inclusionsHeading}
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#c6c6c7] font-body-md">
                    {transformationProgram.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Icon
                          name="check_circle"
                          className="w-4 h-4 text-[#fe7c01] shrink-0 mt-0.5"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 bg-[#0a0a0d] border border-[#fe7c01]/40 rounded-xl p-6 space-y-4">
                  <div className="font-label-caps-mono text-[10px] font-bold uppercase tracking-widest text-[#fe7c01]">
                    {transformationProgram.investmentLabel}
                  </div>
                  <div>
                    <div className="font-anton text-4xl text-[#f4f4f5] tracking-tight">
                      {transformationProgram.price}
                    </div>
                    <p className="text-xs text-[#9ca3af] font-body-md mt-1">
                      {transformationProgram.investmentSubtitle}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppTemplateUrl("trainingEnquiry", {
                      program: transformationProgram.whatsappProgram,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-5 bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-label-caps-mono text-xs font-bold uppercase tracking-widest rounded text-center transition-colors flex items-center justify-center gap-2"
                  >
                    <Icon name="whatsapp" className="w-4 h-4 shrink-0" />
                    <span>{transformationProgram.ctaLabel}</span>
                  </a>
                  <p className="text-[11px] text-[#71717a] font-body-md leading-relaxed">
                    {transformationProgram.disclaimer}
                  </p>
                </div>
              </div>
            </article>
          </section>

          {/* Category 02: Personal Training (Gym, Home, Partner — all visible vertically) */}
          <section
            id={personalTrainingSection.id}
            aria-labelledby="personal-training-heading"
            className="scroll-mt-28 space-y-6"
          >
            <div className="space-y-2 text-left">
              <span className="font-label-caps-mono text-xs text-[#fe7c01] tracking-widest uppercase font-bold block">
                {personalTrainingSection.eyebrow}
              </span>
              <h2
                id="personal-training-heading"
                className="text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f4f5] font-body-md font-light"
              >
                {personalTrainingSection.heading}
              </h2>
              <p className="font-body-md text-sm text-[#9ca3af] max-w-2xl">
                {personalTrainingSection.subheading}
              </p>
            </div>

            <div className="space-y-6">
              {personalTrainingServices.map((service) => (
                <PersonalTrainingCard key={service.id} service={service} />
              ))}
            </div>
          </section>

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
