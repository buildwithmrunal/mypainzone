"use client";

import React, { useEffect, useState } from "react";
import {
  getSiteConfigDoc,
  logAdminAction,
  saveSiteConfigDoc,
} from "@/lib/firebase";
import { SITE_CONTENT, WHATSAPP_TEMPLATES } from "@/lib/content";
import { useAdminAuth } from "@admin/components/AdminAuthProvider";
import { AdminShell } from "@admin/components/AdminShell";

export default function AdminContentPage() {
  const { adminProfile } = useAdminAuth();
  const [bannerHighlight, setBannerHighlight] = useState(
    SITE_CONTENT.announcementBanner.highlight
  );
  const [templates, setTemplates] = useState<Record<string, string>>(WHATSAPP_TEMPLATES);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    getSiteConfigDoc<Record<string, unknown>>("whatsapp_templates")
      .then((docData) => {
        if (active && docData) {
          const next: Record<string, string> = { ...WHATSAPP_TEMPLATES };
          for (const key of Object.keys(WHATSAPP_TEMPLATES)) {
            if (typeof docData[key] === "string") {
              next[key] = docData[key] as string;
            }
          }
          setTemplates(next);
        }
      })
      .catch(() => {});

    getSiteConfigDoc<{ highlight?: string }>("announcement")
      .then((docData) => {
        if (active && docData?.highlight) {
          setBannerHighlight(docData.highlight);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg(null);
    try {
      await Promise.all([
        saveSiteConfigDoc("whatsapp_templates", templates),
        saveSiteConfigDoc("announcement", { highlight: bannerHighlight }),
      ]);
      if (adminProfile) {
        await logAdminAction(adminProfile.uid, "update_cms_config", "site_config").catch(
          () => {}
        );
      }
      setStatusMsg("Saved CMS & WhatsApp template settings to Firestore.");
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Failed to save configuration.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="CMS & WhatsApp"
      subtitle="Centralized storefront banner & WhatsApp template overrides stored in Firestore"
    >
      <form onSubmit={handleSave} className="space-y-6">
        {statusMsg && (
          <div className="p-4 rounded-xl bg-[#0e0e11] border border-[#fe7c01]/40 text-xs text-[#f4f4f5]">
            {statusMsg}
          </div>
        )}

        <div className="bg-[#0e0e11] border border-white/[0.08] rounded-xl p-5 sm:p-6 space-y-3">
          <label
            htmlFor="banner-highlight"
            className="block font-label-caps-mono text-xs font-bold uppercase tracking-widest text-[#fe7c01]"
          >
            Announcement Banner Highlight
          </label>
          <input
            id="banner-highlight"
            type="text"
            value={bannerHighlight}
            onChange={(e) => setBannerHighlight(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded bg-[#141417] border border-white/[0.1] text-sm text-[#f4f4f5] focus:border-[#fe7c01] focus:outline-none"
          />
        </div>

        <div className="bg-[#0e0e11] border border-white/[0.08] rounded-xl p-5 sm:p-6 space-y-4">
          <h2 className="font-label-caps-mono text-xs font-bold uppercase tracking-widest text-[#fe7c01]">
            WhatsApp Templates (Synced to site_config/whatsapp_templates)
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {Object.entries(templates).map(([key, value]) => (
              <div key={key} className="space-y-1.5">
                <label
                  htmlFor={`tpl-${key}`}
                  className="block font-label-caps-mono text-[10px] uppercase tracking-widest text-[#9ca3af]"
                >
                  {key}
                </label>
                <textarea
                  id={`tpl-${key}`}
                  rows={4}
                  value={value}
                  onChange={(e) =>
                    setTemplates((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded bg-[#141417] border border-white/[0.1] text-xs font-mono text-[#f4f4f5] focus:border-[#fe7c01] focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-6 py-3 rounded bg-[#fe7c01] hover:bg-[#ff8f24] disabled:opacity-50 text-black font-label-caps-mono text-xs font-bold uppercase tracking-widest"
        >
          {saving ? "Saving..." : "Save to Firestore"}
        </button>
      </form>
    </AdminShell>
  );
}
