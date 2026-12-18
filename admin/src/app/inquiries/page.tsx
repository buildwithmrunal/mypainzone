"use client";

import React, { useEffect, useState } from "react";
import { listInquiries, type FirestoreInquiry } from "@/lib/firebase";
import { AdminShell } from "@admin/components/AdminShell";

export default function AdminInquiriesPage() {
  const [items, setItems] = useState<FirestoreInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    listInquiries(100)
      .then((rows) => {
        if (active) setItems(rows);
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
      subtitle="Newsletter subscribers, concierge messages, and Creators Club leads"
    >
      <div className="space-y-6">
        {error && (
          <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-xs text-red-200">
            {error}
          </div>
        )}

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
                    <td colSpan={3} className="py-8 px-4 text-center text-xs text-[#9ca3af]">
                      Loading inquiries from Firestore...
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="py-8 px-4 text-center text-xs text-[#9ca3af]">
                      No inquiries or newsletter subscribers recorded yet.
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
    </AdminShell>
  );
}
