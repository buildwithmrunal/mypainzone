"use client";

import React, { useEffect, useState } from "react";
import {
  listProducts,
  logAdminAction,
  upsertProduct,
  type FirestoreProduct,
  type StockStatus,
} from "@/lib/firebase";
import { ALL_PRODUCTS } from "@/lib/content";
import { useAdminAuth } from "@admin/components/AdminAuthProvider";
import { AdminShell } from "@admin/components/AdminShell";

export default function AdminProductsPage() {
  const { adminProfile } = useAdminAuth();
  const [products, setProducts] = useState<FirestoreProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const rows = await listProducts(100);
      setProducts(rows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load Firestore products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSeedFromCatalog = async () => {
    setSyncing(true);
    setError(null);
    try {
      await Promise.all(
        ALL_PRODUCTS.map((p) =>
          upsertProduct(p.slug, {
            title: p.shopTitle,
            slug: p.slug,
            price: p.price,
            compareAtPrice: p.compareAtPrice,
            published: true,
            stockStatus: "in_stock",
            badge: p.badge ?? undefined,
          })
        )
      );
      if (adminProfile) {
        await logAdminAction(adminProfile.uid, "sync_catalog_products", "products").catch(
          () => {}
        );
      }
      await loadProducts();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sync catalog to Firestore.");
    } finally {
      setSyncing(false);
    }
  };

  const handleStockUpdate = async (item: FirestoreProduct, stockStatus: StockStatus) => {
    try {
      await upsertProduct(item.id, {
        title: item.title,
        slug: item.slug,
        price: item.price,
        compareAtPrice: item.compareAtPrice,
        published: item.published,
        stockStatus,
        badge: item.badge,
      });
      setProducts((prev) =>
        prev.map((p) => (p.id === item.id ? { ...p, stockStatus } : p))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update stock status.");
    }
  };

  const handleTogglePublished = async (item: FirestoreProduct) => {
    const nextPublished = !item.published;
    try {
      await upsertProduct(item.id, {
        title: item.title,
        slug: item.slug,
        price: item.price,
        compareAtPrice: item.compareAtPrice,
        published: nextPublished,
        stockStatus: item.stockStatus,
        badge: item.badge,
      });
      setProducts((prev) =>
        prev.map((p) => (p.id === item.id ? { ...p, published: nextPublished } : p))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update visibility.");
    }
  };

  return (
    <AdminShell
      title="Products"
      subtitle="Manage catalog SKUs, stock availability, and publishing in Firestore"
    >
      <div className="space-y-6">
        {error && (
          <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/40 text-xs text-red-200">
            {error}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#0e0e11] border border-white/[0.08] rounded-xl p-5">
          <div>
            <h2 className="font-label-caps-mono text-xs font-bold uppercase tracking-widest text-[#f4f4f5]">
              Catalog Sync ({ALL_PRODUCTS.length} Static SKUs)
            </h2>
            <p className="text-xs text-[#9ca3af] mt-1">
              Push baseline JSON catalog items from <code className="text-white">products.json</code> into Firestore.
            </p>
          </div>
          <button
            type="button"
            disabled={syncing}
            onClick={handleSeedFromCatalog}
            className="px-4 py-2.5 rounded bg-[#fe7c01] hover:bg-[#ff8f24] disabled:opacity-50 text-black font-label-caps-mono text-xs font-bold uppercase tracking-widest shrink-0"
          >
            {syncing ? "Syncing..." : "Sync Catalog to Firestore"}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {loading ? (
            <div className="col-span-full py-12 text-center text-xs text-[#9ca3af]">
              Loading products from Firestore...
            </div>
          ) : products.length === 0 ? (
            <div className="col-span-full bg-[#0e0e11] border border-white/[0.08] rounded-xl p-8 text-center text-xs text-[#9ca3af]">
              No Firestore product records found yet. Click <strong>Sync Catalog to Firestore</strong> above to initialize them.
            </div>
          ) : (
            products.map((item) => (
              <div
                key={item.id}
                className="bg-[#0e0e11] border border-white/[0.08] rounded-xl p-5 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-body-md font-medium text-base text-[#f4f4f5]">
                      {item.title}
                    </h3>
                    <div className="text-xs text-[#71717a] mt-0.5">/{item.slug}/</div>
                  </div>
                  <div className="flex items-baseline gap-2 shrink-0">
                    <span className="font-anton text-2xl text-[#fe7c01]">₹{item.price}</span>
                    {typeof item.compareAtPrice === "number" && item.compareAtPrice > item.price && (
                      <del className="font-anton text-sm text-[#71717a] line-through">
                        ₹{item.compareAtPrice}
                      </del>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/[0.06]">
                  <select
                    value={item.stockStatus}
                    onChange={(e) => handleStockUpdate(item, e.target.value as StockStatus)}
                    className="px-2.5 py-1.5 rounded bg-[#141417] border border-white/[0.1] text-xs font-label-caps-mono uppercase text-[#f4f4f5] focus:border-[#fe7c01] focus:outline-none"
                  >
                    <option value="in_stock">In Stock</option>
                    <option value="low_stock">Low Stock</option>
                    <option value="out_of_stock">Out of Stock</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleTogglePublished(item)}
                    className={`px-3 py-1.5 rounded font-label-caps-mono text-[10px] uppercase tracking-widest border ${
                      item.published
                        ? "bg-[#25D366]/10 border-[#25D366]/40 text-[#25D366]"
                        : "bg-[#18181b] border-white/[0.1] text-[#9ca3af]"
                    }`}
                  >
                    {item.published ? "Published" : "Draft"}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AdminShell>
  );
}
