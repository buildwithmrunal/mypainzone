import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from "firebase/firestore";
import { getFirebaseDb } from "./app";

export const FIRESTORE_COLLECTIONS = {
  admins: "admins",
  products: "products",
  orders: "orders",
  inquiries: "inquiries",
  newsletterSubscribers: "newsletter_subscribers",
  siteConfig: "site_config",
  dashboardMetrics: "dashboard_metrics",
  auditLogs: "audit_logs",
} as const;

export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export interface FirestoreOrder {
  id: string;
  customerName: string;
  phone: string;
  productName: string;
  amount: number;
  status: OrderStatus;
  promoCode?: string;
  notes?: string;
  updatedAt?: Timestamp;
}

export interface FirestoreProduct {
  id: string;
  title: string;
  slug: string;
  price: number;
  compareAtPrice?: number;
  published: boolean;
  stockStatus: StockStatus;
  badge?: string;
  updatedAt?: Timestamp;
}

export interface FirestoreInquiry {
  id: string;
  type: "newsletter" | "concierge" | "creators_club";
  email?: string;
  name?: string;
  phone?: string;
  message?: string;
  createdAt?: Timestamp;
}

export interface DashboardSummary {
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
  totalProducts: number;
  totalInquiries: number;
}

function requireDb() {
  const db = getFirebaseDb();
  if (!db) {
    throw new Error("Firestore is not initialized. Verify NEXT_PUBLIC_FIREBASE_* env vars.");
  }
  return db;
}

export async function listOrders(maxRows = 50): Promise<FirestoreOrder[]> {
  const db = requireDb();
  const q = query(
    collection(db, FIRESTORE_COLLECTIONS.orders),
    orderBy("updatedAt", "desc"),
    limit(maxRows)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<FirestoreOrder, "id">),
  }));
}

export async function createOrder(
  payload: Omit<FirestoreOrder, "id" | "updatedAt">
): Promise<string> {
  const db = requireDb();
  const docData: Record<string, unknown> = {
    customerName: payload.customerName,
    phone: payload.phone,
    productName: payload.productName,
    amount: payload.amount,
    status: payload.status,
    updatedAt: serverTimestamp(),
  };
  if (payload.promoCode) docData.promoCode = payload.promoCode;
  if (payload.notes) docData.notes = payload.notes;
  const ref = await addDoc(collection(db, FIRESTORE_COLLECTIONS.orders), docData);
  return ref.id;
}

export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<void> {
  const db = requireDb();
  await updateDoc(doc(db, FIRESTORE_COLLECTIONS.orders, orderId), {
    status,
    updatedAt: serverTimestamp(),
  });
}

export async function listProducts(maxRows = 50): Promise<FirestoreProduct[]> {
  const db = requireDb();
  const q = query(
    collection(db, FIRESTORE_COLLECTIONS.products),
    orderBy("updatedAt", "desc"),
    limit(maxRows)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<FirestoreProduct, "id">),
  }));
}

export async function upsertProduct(
  productId: string,
  payload: Omit<FirestoreProduct, "id" | "updatedAt">
): Promise<void> {
  const db = requireDb();
  const docData: Record<string, unknown> = {
    title: payload.title,
    slug: payload.slug,
    price: payload.price,
    published: payload.published,
    stockStatus: payload.stockStatus,
    updatedAt: serverTimestamp(),
  };
  if (typeof payload.compareAtPrice === "number") {
    docData.compareAtPrice = payload.compareAtPrice;
  }
  if (payload.badge !== undefined) {
    docData.badge = payload.badge;
  }
  await setDoc(
    doc(db, FIRESTORE_COLLECTIONS.products, productId),
    docData,
    { merge: true }
  );
}

export async function deleteProduct(productId: string): Promise<void> {
  const db = requireDb();
  await deleteDoc(doc(db, FIRESTORE_COLLECTIONS.products, productId));
}

export interface FirestoreNewsletterSubscriber {
  id: string;
  email: string;
  createdAt?: Timestamp;
}

export async function sha256Hex(value: string): Promise<string> {
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const encoded = new TextEncoder().encode(value);
    const hashBuffer = await crypto.subtle.digest("SHA-256", encoded);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  throw new Error("Web Crypto API unavailable for email hashing.");
}

export async function subscribeToNewsletter(
  rawEmail: string
): Promise<"subscribed" | "already_subscribed"> {
  const normalized = rawEmail.trim().toLowerCase();
  const storageKey = "mpz_newsletter_emails";

  let localEmails: string[] = [];
  if (typeof window !== "undefined") {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(storageKey) || "[]");
      if (Array.isArray(parsed)) {
        localEmails = parsed.map((e) => String(e).toLowerCase());
      }
    } catch {
      localEmails = [];
    }
    if (localEmails.includes(normalized)) {
      return "already_subscribed";
    }
  }

  const db = getFirebaseDb();
  if (db) {
    const emailHash = await sha256Hex(normalized);
    try {
      await setDoc(doc(db, FIRESTORE_COLLECTIONS.newsletterSubscribers, emailHash), {
        email: normalized,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code?: unknown }).code)
          : "";
      if (code.includes("permission-denied") || code.includes("already-exists")) {
        if (typeof window !== "undefined") {
          window.localStorage.setItem(
            storageKey,
            JSON.stringify([...new Set([...localEmails, normalized])])
          );
        }
        return "already_subscribed";
      }
      throw err;
    }
  }

  if (typeof window !== "undefined") {
    window.localStorage.setItem(
      storageKey,
      JSON.stringify([...new Set([...localEmails, normalized])])
    );
  }
  return "subscribed";
}

export async function listNewsletterSubscribers(
  maxRows = 100
): Promise<FirestoreNewsletterSubscriber[]> {
  const db = requireDb();
  const q = query(
    collection(db, FIRESTORE_COLLECTIONS.newsletterSubscribers),
    orderBy("createdAt", "desc"),
    limit(maxRows)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<FirestoreNewsletterSubscriber, "id">),
  }));
}

export async function listInquiries(maxRows = 50): Promise<FirestoreInquiry[]> {
  const db = requireDb();
  const q = query(
    collection(db, FIRESTORE_COLLECTIONS.inquiries),
    orderBy("createdAt", "desc"),
    limit(maxRows)
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<FirestoreInquiry, "id">),
  }));
}

export async function getSiteConfigDoc<T extends Record<string, unknown>>(
  docId: string
): Promise<T | null> {
  const db = requireDb();
  const snap = await getDoc(doc(db, FIRESTORE_COLLECTIONS.siteConfig, docId));
  return snap.exists() ? (snap.data() as T) : null;
}

export async function saveSiteConfigDoc<T extends Record<string, unknown>>(
  docId: string,
  payload: T
): Promise<void> {
  const db = requireDb();
  await setDoc(
    doc(db, FIRESTORE_COLLECTIONS.siteConfig, docId),
    {
      ...payload,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function fetchDashboardSummary(): Promise<DashboardSummary> {
  const [orders, products, inquiries, subscribers] = await Promise.all([
    listOrders(100),
    listProducts(100),
    listInquiries(100),
    listNewsletterSubscribers(100),
  ]);

  return {
    totalOrders: orders.length,
    pendingOrders: orders.filter((o) => o.status === "pending").length,
    totalRevenue: orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + (Number(o.amount) || 0), 0),
    totalProducts: products.length,
    totalInquiries: inquiries.length + subscribers.length,
  };
}

export async function logAdminAction(
  actorUid: string,
  action: string,
  targetId: string
): Promise<void> {
  const db = requireDb();
  await addDoc(collection(db, FIRESTORE_COLLECTIONS.auditLogs), {
    actorUid,
    action,
    targetId,
    createdAt: serverTimestamp(),
  });
}
