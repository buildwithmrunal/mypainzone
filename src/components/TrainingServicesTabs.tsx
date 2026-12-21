"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { TRAINING_CONTENT, buildWhatsAppTemplateUrl } from "@/lib/content";

interface PackageRow {
  label: string;
  price: string;
}

interface PersonalTrainingService {
  id: string;
  tabLabel: string;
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

function PersonalTrainingPanel({ service }: { service: PersonalTrainingService }) {
  const tableHeadingId = useId();
  const whatsappHref = buildWhatsAppTemplateUrl("trainingEnquiry", {
    program: service.whatsappProgram,
  });

  return (
    <div className="bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 sm:p-10 space-y-8">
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
    </div>
  );
}

export function TrainingServicesTabs() {
  const { gymPt, homePt, onlineCoaching, transformationProgram, partnerPt } = TRAINING_CONTENT;
  const tabIds = [
    gymPt.id,
    homePt.id,
    partnerPt.id,
    onlineCoaching.id,
    transformationProgram.id,
  ] as const;

  const [activeTabId, setActiveTabId] = useState<string>(tabIds[0]);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const selectTab = (nextId: string, focusTab = false) => {
    setActiveTabId(nextId);
    requestAnimationFrame(() => {
      const btn = tabRefs.current[nextId];
      if (btn) {
        btn.scrollIntoView({ block: "nearest", inline: "nearest" });
        if (focusTab) btn.focus();
      }
    });
  };

  // Sync find-in-page matches inside hidden="until-found" panels
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    for (const id of tabIds) {
      const panel = panelRefs.current[id];
      if (!panel) continue;
      const handleBeforeMatch = () => setActiveTabId(id);
      panel.addEventListener("beforematch", handleBeforeMatch);
      cleanups.push(() => panel.removeEventListener("beforematch", handleBeforeMatch));
    }
    return () => {
      for (const cleanup of cleanups) cleanup();
    };
  }, []);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = tabIds.indexOf(activeTabId as (typeof tabIds)[number]);
    if (idx === -1) return;

    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabIds.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabIds.length) % tabIds.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabIds.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      selectTab(tabIds[nextIdx], true);
    }
  };

  const tabsMeta = [
    { id: gymPt.id, label: gymPt.tabLabel },
    { id: homePt.id, label: homePt.tabLabel },
    { id: partnerPt.id, label: partnerPt.tabLabel },
    { id: onlineCoaching.id, label: onlineCoaching.tabLabel },
    { id: transformationProgram.id, label: transformationProgram.tabLabel },
  ];

  return (
    <div id="services" className="scroll-mt-28 space-y-6">
      <div className="space-y-2 text-left">
        <h2 className="text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f4f5] font-body-md font-light">
          {TRAINING_CONTENT.servicesHeading}
        </h2>
        <p className="font-body-md text-sm text-[#9ca3af]">
          {TRAINING_CONTENT.servicesSubheading}
        </p>
      </div>

      <div
        role="tablist"
        aria-label="MPZ Coaching Services"
        onKeyDown={handleTabKeyDown}
        className="mpz-tablist border-b border-white/[0.1] gap-2"
      >
        {tabsMeta.map((tab) => {
          const selected = activeTabId === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              type="button"
              role="tab"
              id={`service-tab-${tab.id}`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectTab(tab.id, false)}
              className={`mpz-tab px-4 py-3 font-label-caps-mono text-xs uppercase tracking-widest whitespace-nowrap transition-colors ${
                selected ? "text-[#fe7c01]" : "text-[#9ca3af] hover:text-[#f4f4f5]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div>
          {/* 01–03. Personal Training (Gym, Home, Partner) */}
          {[gymPt, homePt, partnerPt].map((service) => (
            <div
              key={service.id}
              ref={(el) => {
                panelRefs.current[service.id] = el;
              }}
              role="tabpanel"
              aria-labelledby={`service-tab-${service.id}`}
              tabIndex={activeTabId === service.id ? 0 : undefined}
              {...(activeTabId === service.id
                ? {}
                : ({ hidden: "until-found" } as Record<string, unknown>))}
            >
              <PersonalTrainingPanel service={service} />
            </div>
          ))}

          {/* 04. Online Coaching */}
          <div
            ref={(el) => {
              panelRefs.current[onlineCoaching.id] = el;
            }}
            role="tabpanel"
            aria-labelledby={`service-tab-${onlineCoaching.id}`}
            tabIndex={activeTabId === onlineCoaching.id ? 0 : undefined}
            {...(activeTabId === onlineCoaching.id
              ? {}
              : ({ hidden: "until-found" } as Record<string, unknown>))}
          >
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

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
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
          </div>

          {/* 05. 12-Week Transformation Program */}
          <div
            ref={(el) => {
              panelRefs.current[transformationProgram.id] = el;
            }}
            role="tabpanel"
            aria-labelledby={`service-tab-${transformationProgram.id}`}
            tabIndex={activeTabId === transformationProgram.id ? 0 : undefined}
            {...(activeTabId === transformationProgram.id
              ? {}
              : ({ hidden: "until-found" } as Record<string, unknown>))}
          >
            <div className="bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 sm:p-10 space-y-8 text-left">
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
            </div>
          </div>
      </div>
    </div>
  );
}
