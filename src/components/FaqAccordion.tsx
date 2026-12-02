"use client";

import React, { useState } from "react";
import { Icon } from "@/components/Icon";

export interface FaqEntry {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqEntry[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="w-full py-12 border-b border-white/[0.06] text-left">
      <div className="w-full space-y-6">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-[#f4f4f5] tracking-tight font-body-md">
          Frequently Asked Questions
        </h2>
        <div className="w-full">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div key={item.question} className="faq-item border-b border-white/[0.08] transition-colors">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between text-left text-base sm:text-lg font-medium text-[#f4f4f5] hover:text-[#fe7c01] transition-colors"
                  >
                    <span className="pr-4">{item.question}</span>
                    <Icon
                      name="expand_more"
                      className={`w-5 h-5 text-[#9ca3af] transition-transform duration-300 ease-out shrink-0 ${
                        isOpen ? "rotate-180 text-[#fe7c01]" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-5 pr-6 text-sm text-[#9ca3af] leading-relaxed">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
