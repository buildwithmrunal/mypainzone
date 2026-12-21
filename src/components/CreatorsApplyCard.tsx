"use client";

import React, { useState } from "react";
import { Icon } from "@/components/Icon";
import {
  CREATORS_CLUB_CONTENT,
  buildWhatsAppTemplateUrl,
} from "@/lib/content";

export function CreatorsApplyCard() {
  const { apply } = CREATORS_CLUB_CONTENT;
  const [handle, setHandle] = useState("");
  const [contentFocus, setContentFocus] = useState("");

  const trimmedHandle = handle.trim();
  const trimmedFocus = contentFocus.trim();

  const whatsappHref =
    trimmedHandle || trimmedFocus
      ? buildWhatsAppTemplateUrl("creatorsClubApply", {
          handle: trimmedHandle || "(Not specified yet)",
          contentFocus: trimmedFocus || "(Fitness / Nutrition / Wellness)",
        })
      : buildWhatsAppTemplateUrl("creatorsClub");

  return (
    <div
      id="apply"
      className="scroll-mt-28 w-full bg-[#0e0e11] border border-[#fe7c01]/35 rounded-xl p-6 sm:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-3 text-left">
          <span className="font-label-caps-mono text-xs text-[#fe7c01] tracking-widest uppercase font-bold block">
            {apply.eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl uppercase tracking-wide text-[#f4f4f5] font-body-md font-light">
            {apply.heading}
          </h2>
          <p className="font-body-md text-sm sm:text-base text-[#9ca3af] leading-relaxed">
            {apply.description}
          </p>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5 text-left">
              <label
                htmlFor="creator-handle"
                className="block font-label-caps-mono text-[10px] uppercase tracking-widest text-[#9ca3af]"
              >
                {apply.handleLabel}
              </label>
              <input
                id="creator-handle"
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder={apply.handlePlaceholder}
                className="w-full px-3.5 py-2.5 bg-[#141417] border border-white/[0.1] rounded text-sm text-[#f4f4f5] placeholder:text-[#52525b] focus:outline-none focus:border-[#fe7c01] transition-colors"
              />
            </div>

            <div className="space-y-1.5 text-left">
              <label
                htmlFor="creator-focus"
                className="block font-label-caps-mono text-[10px] uppercase tracking-widest text-[#9ca3af]"
              >
                {apply.focusLabel}
              </label>
              <input
                id="creator-focus"
                type="text"
                value={contentFocus}
                onChange={(e) => setContentFocus(e.target.value)}
                placeholder={apply.focusPlaceholder}
                className="w-full px-3.5 py-2.5 bg-[#141417] border border-white/[0.1] rounded text-sm text-[#f4f4f5] placeholder:text-[#52525b] focus:outline-none focus:border-[#fe7c01] transition-colors"
              />
            </div>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full px-6 py-3 bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-label-caps-mono text-label-caps-mono font-bold uppercase tracking-widest rounded text-center transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Icon name="whatsapp" className="w-4 h-4 shrink-0" />
            <span>{apply.whatsappLabel}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
