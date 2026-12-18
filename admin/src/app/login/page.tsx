"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  isFirebaseConfigured,
  signInAdminWithEmail,
  signInAdminWithGoogle,
} from "@/lib/firebase";
import { useAdminAuth } from "@admin/components/AdminAuthProvider";

export default function AdminLoginPage() {
  const router = useRouter();
  const { status, error: authError } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const configured = isFirebaseConfigured();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/");
    }
  }, [status, router]);

  const handleEmailLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await signInAdminWithEmail(email, password);
      router.replace("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to sign in.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError(null);
    setSubmitting(true);
    try {
      await signInAdminWithGoogle();
      router.replace("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google sign-in failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-[#0e0e11] border border-white/[0.08] rounded-xl p-6 sm:p-8 space-y-6 shadow-[0_20px_60px_rgba(0,0,0,0.9)]">
        <div className="flex flex-col items-center text-center space-y-3">
          <img
            src="/brand-logo.png"
            alt="MY PAIN ZONE®"
            className="h-12 w-auto object-contain"
          />
          <div className="space-y-1">
            <span className="font-label-caps-mono text-[10px] uppercase tracking-widest text-[#fe7c01]">
              RESTRICTED SUBDOMAIN PORTAL
            </span>
            <h1 className="font-anton text-3xl uppercase tracking-tight text-[#f4f4f5]">
              Admin Sign In
            </h1>
            <p className="text-xs text-[#9ca3af]">
              Authenticate with an authorized MY PAIN ZONE® admin account.
            </p>
          </div>
        </div>

        {!configured && (
          <div className="p-3.5 rounded-lg bg-[#fe7c01]/10 border border-[#fe7c01]/40 text-xs text-[#ffb689] space-y-1">
            <div className="font-bold uppercase tracking-wider text-[#fe7c01]">
              Firebase Config Missing
            </div>
            <p>
              Set <code className="text-white">NEXT_PUBLIC_FIREBASE_*</code> in{" "}
              <code className="text-white">.env.local</code> or Render/Hosting build environment variables.
            </p>
          </div>
        )}

        {(error || authError) && (
          <div className="p-3.5 rounded-lg bg-red-950/50 border border-red-500/40 text-xs text-red-200">
            {error || authError}
          </div>
        )}

        <form onSubmit={handleEmailLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="admin-email"
              className="block font-label-caps-mono text-[10px] uppercase tracking-widest text-[#9ca3af]"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@mypainzone.com"
              className="w-full px-3.5 py-2.5 rounded bg-[#141417] border border-white/[0.1] text-sm text-[#f4f4f5] placeholder:text-[#52525b] focus:border-[#fe7c01] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="admin-password"
              className="block font-label-caps-mono text-[10px] uppercase tracking-widest text-[#9ca3af]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-3.5 py-2.5 rounded bg-[#141417] border border-white/[0.1] text-sm text-[#f4f4f5] placeholder:text-[#52525b] focus:border-[#fe7c01] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={!configured || submitting}
            className="w-full py-3 px-4 rounded bg-[#fe7c01] hover:bg-[#ff8f24] disabled:opacity-50 text-black font-label-caps-mono text-xs font-bold uppercase tracking-widest transition-colors"
          >
            {submitting ? "Signing In..." : "Sign In with Email"}
          </button>
        </form>

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-white/[0.08]" />
          <span className="shrink mx-3 font-label-caps-mono text-[10px] uppercase tracking-widest text-[#71717a]">
            OR
          </span>
          <div className="flex-grow border-t border-white/[0.08]" />
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={!configured || submitting}
          className="w-full py-2.5 px-4 rounded bg-[#141417] hover:bg-[#1f1f23] disabled:opacity-50 border border-white/[0.12] hover:border-[#fe7c01]/40 text-xs font-label-caps-mono uppercase tracking-widest text-[#f4f4f5] transition-colors"
        >
          Continue with Google
        </button>
      </div>
    </div>
  );
}
