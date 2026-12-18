"use client";

import React, { useEffect, useState } from "react";
import {
  createOrder,
  listOrders,
  logAdminAction,
  updateOrderStatus,
  type FirestoreOrder,
  type OrderStatus,
} from "@/lib/firebase";
import { ALL_PRODUCTS } from "@/lib/content";
import { useAdminAuth } from "@admin/components/AdminAuthProvider";
import { AdminShell } from "@admin/components/AdminShell";

const STATUS_OPTIONS: OrderStatus[] = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];

export default function AdminOrdersPage() {
  const { adminProfile } = useAdminAuth();
  const [orders, setOrders] = useState<FirestoreOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [productName, setProductName] = useState(ALL_PRODUCTS[0]?.shopTitle ?? "Creatine Monohydrate");
  const [amount, setAmount] = useState(String(ALL_PRODUCTS[0]?.price ?? 799));
  const [promoCode, setPromoCode] = useState("");
  const [saving, setSaving] = useState(false);

  const loadOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const rows = await listOrders(100);
      setOrders(rows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleCreateOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) return;
    setSaving(true);
    setError(null);
    try {
      const newId = await createOrder({
        customerName: customerName.trim(),
        phone: phone.trim(),
        productName,
        amount: Number(amount) || 0,
        status: "pending",
        promoCode: promoCode.trim() ? promoCode.trim().toUpperCase() : undefined,
      });
      if (adminProfile) {
        await logAdminAction(adminProfile.uid, "create_order", newId).catch(() => {});
      }
      setCustomerName("");
      setPhone("");
      setPromoCode("");
      await loadOrders();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create order.");
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (orderId: string, nextStatus: OrderStatus) => {
    try {
      await updateOrderStatus(orderId, nextStatus);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
      );
      if (adminProfile) {
        await logAdminAction(adminProfile.uid, `order_status_${nextStatus}`, orderId).catch(
          () => {}
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update order status.");
    }
  };

  return (
    <AdminShell title="Orders" subtitle="Record WhatsApp orders & manage fulfillment status">
      <div className="space-y-8">
        {error && (
          <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-xs text-red-200">
            {error}
          </div>
        )}

        <form
          onSubmit={handleCreateOrder}
          className="bg-[#0e0e11] border border-white/[0.08] rounded-xl p-5 sm:p-6 space-y-4"
        >
          <h2 className="font-label-caps-mono text-xs font-bold uppercase tracking-widest text-[#fe7c01]">
            Log New Order
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Customer Name"
              className="px-3 py-2 rounded bg-[#141417] border border-white/[0.1] text-sm text-[#f4f4f5] focus:border-[#fe7c01] focus:outline-none"
            />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 Phone"
              className="px-3 py-2 rounded bg-[#141417] border border-white/[0.1] text-sm text-[#f4f4f5] focus:border-[#fe7c01] focus:outline-none"
            />
            <select
              value={productName}
              onChange={(e) => {
                const chosen = ALL_PRODUCTS.find((p) => p.shopTitle === e.target.value);
                setProductName(e.target.value);
                if (chosen) setAmount(String(chosen.price));
              }}
              className="px-3 py-2 rounded bg-[#141417] border border-white/[0.1] text-sm text-[#f4f4f5] focus:border-[#fe7c01] focus:outline-none"
            >
              {ALL_PRODUCTS.map((p) => (
                <option key={p.id} value={p.shopTitle}>
                  {p.shopTitle}
                </option>
              ))}
            </select>
            <input
              type="number"
              min="0"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Amount (₹)"
              className="px-3 py-2 rounded bg-[#141417] border border-white/[0.1] text-sm text-[#f4f4f5] focus:border-[#fe7c01] focus:outline-none"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Promo (optional)"
                className="w-full px-3 py-2 rounded bg-[#141417] border border-white/[0.1] text-sm text-[#f4f4f5] uppercase focus:border-[#fe7c01] focus:outline-none"
              />
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-label-caps-mono text-xs font-bold uppercase tracking-widest shrink-0"
              >
                {saving ? "..." : "Add"}
              </button>
            </div>
          </div>
        </form>

        <div className="bg-[#0e0e11] border border-white/[0.08] rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#08080a] border-b border-white/[0.08] font-label-caps-mono text-[10px] uppercase tracking-widest text-[#9ca3af]">
                <tr>
                  <th className="py-3.5 px-4">Customer</th>
                  <th className="py-3.5 px-4">Phone</th>
                  <th className="py-3.5 px-4">Product</th>
                  <th className="py-3.5 px-4">Amount</th>
                  <th className="py-3.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-8 px-4 text-center text-xs text-[#9ca3af]">
                      Loading orders from Firestore...
                    </td>
                  </tr>
                ) : orders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 px-4 text-center text-xs text-[#9ca3af]">
                      No orders logged in Firestore yet.
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className="hover:bg-white/[0.02]">
                      <td className="py-3 px-4 font-medium text-[#f4f4f5]">
                        {order.customerName}
                        {order.promoCode && (
                          <span className="ml-2 px-1.5 py-0.5 rounded bg-[#fe7c01]/15 text-[#fe7c01] text-[10px] font-label-caps-mono">
                            {order.promoCode}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-[#9ca3af]">{order.phone}</td>
                      <td className="py-3 px-4 text-[#f4f4f5]">{order.productName}</td>
                      <td className="py-3 px-4 font-semibold text-white">
                        ₹{Number(order.amount || 0).toLocaleString("en-IN")}
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleStatusChange(order.id, e.target.value as OrderStatus)
                          }
                          className="px-2.5 py-1 rounded bg-[#141417] border border-white/[0.12] text-xs font-label-caps-mono uppercase text-[#f4f4f5] focus:border-[#fe7c01] focus:outline-none"
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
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
