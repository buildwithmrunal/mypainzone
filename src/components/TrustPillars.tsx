import React from "react";
import { Icon } from "@/components/Icon";

export interface TrustPillar {
  icon: string;
  title: string;
  description: string;
}

export function TrustPillars({ pillars }: { pillars: TrustPillar[] }) {
  return (
    <div
      id="brand-trust-pillars"
      data-component="trust-pillars"
      className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 py-8 w-full trust-pillars-section"
    >
      {pillars.map((pillar) => (
        <div key={pillar.title} className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full bg-[#18181b] border border-[#fe7c01]/30 flex items-center justify-center text-[#fe7c01] mb-4 shadow-[0_4px_20px_rgba(254,124,1,0.15)]">
            <Icon name={pillar.icon} className="w-6 h-6" />
          </div>
          <h3 className="font-body-md font-light text-sm sm:text-base uppercase tracking-wider text-[#f4f4f5] mb-2">
            {pillar.title}
          </h3>
          <p className="font-body-md text-xs text-[#9ca3af] font-light leading-relaxed">
            {pillar.description}
          </p>
        </div>
      ))}
    </div>
  );
}
