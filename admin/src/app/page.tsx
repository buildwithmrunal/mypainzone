"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { fetchDashboardSummary, type DashboardSummary } from "@/lib/firebase";
import { ADMIN_MODULES } from "@admin/config/modules";
import { AdminShell } from "@admin/components/AdminShell";

export default function AdminOverviewPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchDashboardSummary()
      .then((data) => {
        if (active) setSummary(data);
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Could not load Firestore metrics.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const kpis = [
    {
      label: "Total Orders",
      value: loading ? "—" : String(summary?.totalOrders ?? 0),
      accent: "text-[#f4f4f5]",
    },
    {
      label: "Pending Dispatch",
      value: loading ? "—" : String(summary?.pendingOrders ?? 0),
      accent: "text-[#fe7c01]",
    },
    {
      label: "Gross Revenue",
      value: loading ? "—" : `₹${(summary?.totalRevenue ?? 0).toLocaleString("en-IN")}`,
      accent: "text-[#25D366]",
    },
    {
      label: "Firestore Products",
      value: loading ? "—" : String(summary?.totalProducts ?? 0),
      accent: "text-[#f4f4f5]",
    },
  ];

  return (
    <AdminShell
      title="Dashboard Overview"
      subtitle="Shared Firestore operations & live storefront telemetry"
    >
      <div className="space-y-8">
        {error && (
          <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-xs text-red-200">
            Firestore query notice: {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="bg-[#0e0e11] border border-white/[0.08] rounded-xl p-5 space-y-2"
            >
              <span className="font-label-caps-mono text-[10px] uppercase tracking-widest text-[#9ca3af]">
                {kpi.label}
              </span>
              <div className={`font-anton text-3xl sm:text-4xl tracking-tight ${kpi.accent}`}>
                {kpi.value}
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-body-md font-light text-xl uppercase tracking-wide text-[#f4f4f5]">
              Admin <span className="text-[#fe7c01]">Modules</span>
            </h2>
            <span className="font-label-caps-mono text-[10px] uppercase tracking-widest text-[#71717a]">
              Modular Subdomain Architecture
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ADMIN_MODULES.filter((m) => m.id !== "overview").map((mod) => (
              <Link
                key={mod.id}
                href={mod.href}
                className="group bg-[#0e0e11] border border-white/[0.08] hover:border-[#fe7c01]/50 rounded-xl p-5 space-y-2 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-label-caps-mono text-xs font-bold uppercase tracking-widest text-[#f4f4f5] group-hover:text-[#fe7c01] transition-colors">
                    {mod.label}
                  </span>
                  <span className="text-[#fe7c01] text-sm">→</span>
                </div>
                <p className="text-xs text-[#9ca3af] leading-relaxed">{mod.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
