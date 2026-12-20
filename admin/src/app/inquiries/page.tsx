"use client";

import React, { useEffect, useState } from "react";
import {
  listInquiries,
  listNewsletterSubscribers,
  type FirestoreInquiry,
  type FirestoreNewsletterSubscriber,
} from "@/lib/firebase";
import { AdminShell } from "@admin/components/AdminShell";

export default function AdminInquiriesPage() {
  const [items, setItems] = useState<FirestoreInquiry[]>([]);
  const [subscribers, setSubscribers] = useState<FirestoreNewsletterSubscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([listInquiries(100), listNewsletterSubscribers(100)])
      .then(([inquiryRows, subscriberRows]) => {
        if (active) {
          setItems(inquiryRows);
          setSubscribers(subscriberRows);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to load inquiries.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <AdminShell
      title="Inquiries & Leads"
      subtitle="Unique newsletter subscribers, concierge messages, and Creators Club leads"
    >
      <div className="space-y-8">
        {error && (
          <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-xs text-red-200">
            {error}
          </div>
        )}

        <div className="space-y-3">
          <h2 className="font-label-caps-mono text-xs font-bold uppercase tracking-widest text-[#fe7c01]">
            Unique Newsletter Subscribers ({subscribers.length})
          </h2>
          <div className="bg-[#0e0e11] border border-white/[0.08] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#08080a] border-b border-white/[0.08] font-label-caps-mono text-[10px] uppercase tracking-widest text-[#9ca3af]">
                  <tr>
                    <th className="py-3.5 px-4">Email</th>
                    <th className="py-3.5 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {loading ? (
                    <tr>
                      <td colSpan={2} className="py-6 px-4 text-center text-xs text-[#9ca3af]">
                        Loading subscribers...
                      </td>
                    </tr>
                  ) : subscribers.length === 0 ? (
                    <tr>
                      <td colSpan={2} className="py-6 px-4 text-center text-xs text-[#9ca3af]">
                        No unique newsletter subscribers yet.
                      </td>
                    </tr>
                  ) : (
                    subscribers.map((sub) => (
                      <tr key={sub.id} className="hover:bg-white/[0.02]">
                        <td className="py-3 px-4 text-[#f4f4f5]">{sub.email}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] font-label-caps-mono text-[10px] uppercase tracking-widest">
                            Verified Unique
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="font-label-caps-mono text-xs font-bold uppercase tracking-widest text-[#fe7c01]">
            General Inquiries &amp; Leads ({items.length})
          </h2>
          <div className="bg-[#0e0e11] border border-white/[0.08] rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#08080a] border-b border-white/[0.08] font-label-caps-mono text-[10px] uppercase tracking-widest text-[#9ca3af]">
                  <tr>
                    <th className="py-3.5 px-4">Type</th>
                    <th className="py-3.5 px-4">Contact</th>
                    <th className="py-3.5 px-4">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {loading ? (
                    <tr>
                      <td colSpan={3} className="py-6 px-4 text-center text-xs text-[#9ca3af]">
                        Loading inquiries...
                      </td>
                    </tr>
                  ) : items.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="py-6 px-4 text-center text-xs text-[#9ca3af]">
                        No inquiries recorded yet.
                      </td>
                    </tr>
                  ) : (
                    items.map((row) => (
                      <tr key={row.id} className="hover:bg-white/[0.02]">
                        <td className="py-3 px-4">
                          <span className="px-2 py-0.5 rounded bg-[#fe7c01]/15 text-[#fe7c01] font-label-caps-mono text-[10px] uppercase tracking-widest">
                            {row.type}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-[#f4f4f5]">
                          {row.email || row.phone || row.name || "—"}
                        </td>
                        <td className="py-3 px-4 text-xs text-[#9ca3af]">
                          {row.message || "Submitted via storefront"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
