"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  subscribeToAdminAuth,
  type AdminAuthState,
} from "@/lib/firebase";

const AdminAuthContext = createContext<AdminAuthState>({
  status: "loading",
  user: null,
  adminProfile: null,
});

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<AdminAuthState>({
    status: "loading",
    user: null,
    adminProfile: null,
  });

  useEffect(() => {
    const unsubscribe = subscribeToAdminAuth((nextState) => {
      setAuthState(nextState);
    });
    return () => unsubscribe();
  }, []);

  return (
    <AdminAuthContext.Provider value={authState}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthState {
  return useContext(AdminAuthContext);
}
