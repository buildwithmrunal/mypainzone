"use client";

import React from "react";
import { firebaseConfig } from "@/lib/firebase";
import { SITE_CONFIG } from "@/lib/content";
import { useAdminAuth } from "@admin/components/AdminAuthProvider";
import { AdminShell } from "@admin/components/AdminShell";

export default function AdminSettingsPage() {
  const { adminProfile } = useAdminAuth();

  return (
    <AdminShell
      title="Security & DNS"
      subtitle="Shared Firebase project verification & subdomain deployment details"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 space-y-4">
          <h2 className="font-label-caps-mono text-xs font-bold uppercase tracking-widest text-[#fe7c01]">
            Centralized Firebase Project
          </h2>
          <dl className="space-y-2.5 text-xs">
            <div className="flex justify-between py-2 border-b border-white/[0.06]">
              <dt className="text-[#9ca3af]">Project ID</dt>
              <dd className="text-[#f4f4f5] font-mono">{firebaseConfig.projectId || "—"}</dd>
            </div>
            <div className="flex justify-between py-2 border-b border-white/[0.06]">
              <dt className="text-[#9ca3af]">Auth Domain</dt>
              <dd className="text-[#f4f4f5] font-mono">{firebaseConfig.authDomain || "—"}</dd>
            </div>
            <div className="flex justify-between py-2 border-b border-white/[0.06]">
              <dt className="text-[#9ca3af]">Public Storefront URL</dt>
              <dd className="text-[#f4f4f5] font-mono">{SITE_CONFIG.siteUrl}</dd>
            </div>
            <div className="flex justify-between py-2">
              <dt className="text-[#9ca3af]">Authenticated Admin UID</dt>
              <dd className="text-[#fe7c01] font-mono">{adminProfile?.uid}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 space-y-4">
          <h2 className="font-label-caps-mono text-xs font-bold uppercase tracking-widest text-[#fe7c01]">
            Subdomain & DNS Checklist
          </h2>
          <ul className="space-y-2.5 text-xs text-[#9ca3af] leading-relaxed">
            <li>
              • Add <code className="text-white">admin.yourdomain.com</code> and{" "}
              <code className="text-white">yourdomain.com</code> to{" "}
              <strong className="text-[#f4f4f5]">Firebase Console → Authentication → Authorized domains</strong>.
            </li>
            <li>
              • Create admin user document at{" "}
              <code className="text-white">admins/{adminProfile?.uid || "{uid}"}</code> with{" "}
              <code className="text-white">{`{ active: true, role: "super_admin" }`}</code>.
            </li>
            <li>
              • Configure <code className="text-white">CNAME admin → your-host</code> in DNS (or Firebase Hosting multi-site target records).
            </li>
          </ul>
        </div>
      </div>
    </AdminShell>
  );
}
