import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type Unsubscribe,
  type User,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { getFirebaseAuth, getFirebaseDb } from "./app";
import { isFirebaseConfigured } from "./config";

export interface AdminProfile {
  uid: string;
  email: string;
  displayName: string;
  role: "super_admin" | "admin";
  active: boolean;
}

export type AdminAuthStatus =
  | "loading"
  | "unconfigured"
  | "unauthenticated"
  | "unauthorized"
  | "authenticated";

export interface AdminAuthState {
  status: AdminAuthStatus;
  user: User | null;
  adminProfile: AdminProfile | null;
  error?: string;
}

export async function verifyAdminAccess(user: User): Promise<AdminProfile | null> {
  const tokenResult = await user.getIdTokenResult();
  const hasAdminClaim = tokenResult.claims.admin === true;

  const db = getFirebaseDb();
  if (db) {
    try {
      const adminSnap = await getDoc(doc(db, "admins", user.uid));
      if (adminSnap.exists()) {
        const data = adminSnap.data();
        if (data.active === true) {
          return {
            uid: user.uid,
            email: String(data.email || user.email || ""),
            displayName: String(data.displayName || user.displayName || user.email || "Admin"),
            role: data.role === "super_admin" ? "super_admin" : "admin",
            active: true,
          };
        }
      }
    } catch {
      // Fall through to custom claim check if Firestore doc read fails
    }
  }

  if (hasAdminClaim) {
    return {
      uid: user.uid,
      email: user.email || "",
      displayName: user.displayName || user.email || "Admin",
      role: "admin",
      active: true,
    };
  }

  return null;
}

export async function signInAdminWithEmail(email: string, password: string): Promise<AdminProfile> {
  const auth = getFirebaseAuth();
  if (!auth) {
    throw new Error("Firebase is not configured. Check NEXT_PUBLIC_FIREBASE_* environment variables.");
  }
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
  const profile = await verifyAdminAccess(credential.user);
  if (!profile) {
    await signOut(auth);
    throw new Error("This account does not have active admin permissions in Firestore (admins/{uid}).");
  }
  return profile;
}

export async function signInAdminWithGoogle(): Promise<AdminProfile> {
  const auth = getFirebaseAuth();
  if (!auth) {
    throw new Error("Firebase is not configured. Check NEXT_PUBLIC_FIREBASE_* environment variables.");
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const credential = await signInWithPopup(auth, provider);
  const profile = await verifyAdminAccess(credential.user);
  if (!profile) {
    await signOut(auth);
    throw new Error("This Google account does not have active admin permissions.");
  }
  return profile;
}

export async function signOutAdmin(): Promise<void> {
  const auth = getFirebaseAuth();
  if (auth) {
    await signOut(auth);
  }
}

export function subscribeToAdminAuth(callback: (state: AdminAuthState) => void): Unsubscribe {
  if (!isFirebaseConfigured()) {
    callback({
      status: "unconfigured",
      user: null,
      adminProfile: null,
    });
    return () => {};
  }

  const auth = getFirebaseAuth();
  if (!auth) {
    callback({
      status: "unconfigured",
      user: null,
      adminProfile: null,
    });
    return () => {};
  }

  return onAuthStateChanged(auth, async (user) => {
    if (!user) {
      callback({
        status: "unauthenticated",
        user: null,
        adminProfile: null,
      });
      return;
    }

    try {
      const profile = await verifyAdminAccess(user);
      if (!profile) {
        callback({
          status: "unauthorized",
          user,
          adminProfile: null,
          error: "Authenticated account is not registered as an active admin.",
        });
        return;
      }

      callback({
        status: "authenticated",
        user,
        adminProfile: profile,
      });
    } catch (err) {
      callback({
        status: "unauthorized",
        user,
        adminProfile: null,
        error: err instanceof Error ? err.message : "Failed to verify admin permissions.",
      });
    }
  });
}
