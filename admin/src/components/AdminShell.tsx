"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOutAdmin } from "@/lib/firebase";
import { SITE_CONFIG } from "@/lib/content";
import { ADMIN_MODULES } from "@admin/config/modules";
import { useAdminAuth } from "@admin/components/AdminAuthProvider";

function isActiveRoute(pathname: string, href: string): boolean {
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  const cleanHref = href.replace(/\/+$/, "") || "/";
  if (cleanHref === "/") return cleanPath === "/";
  return cleanPath === cleanHref || cleanPath.startsWith(`${cleanHref}/`);
}

export function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { status, adminProfile } = useAdminAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (
      status === "unauthenticated" ||
      status === "unauthorized" ||
      status === "unconfigured"
    ) {
      router.replace("/login/");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-8 h-8 rounded-full border-2 border-[#fe7c01] border-t-transparent animate-spin" />
          <p className="font-label-caps-mono text-[11px] uppercase tracking-widest text-[#9ca3af]">
            Verifying Admin Session...
          </p>
        </div>
      </div>
    );
  }

  if (status !== "authenticated" || !adminProfile) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6">
        <p className="font-label-caps-mono text-[11px] uppercase tracking-widest text-[#9ca3af]">
          Redirecting to Admin Login...
        </p>
      </div>
    );
  }

  const handleSignOut = async () => {
    await signOutAdmin();
    router.replace("/login/");
  };

  const sidebarNav = (
    <div className="flex flex-col justify-between h-full py-6 px-4">
      <div className="space-y-6">
        <div className="px-2 pb-4 border-b border-white/[0.08] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/brand-logo.png"
              alt="MY PAIN ZONE Admin"
              className="h-9 w-auto object-contain"
            />
            <div>
              <div className="font-label-caps-mono text-[11px] font-bold tracking-widest text-[#f4f4f5] uppercase">
                MY PAIN ZONE®
              </div>
              <div className="font-label-caps-mono text-[10px] tracking-widest text-[#fe7c01] uppercase">
                ADMIN PORTAL
              </div>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 text-[#9ca3af] hover:text-[#fe7c01]"
          >
            ✕
          </button>
        </div>

        <nav aria-label="Admin Modules" className="space-y-1.5">
          {ADMIN_MODULES.map((mod) => {
            const active = isActiveRoute(pathname, mod.href);
            return (
              <Link
                key={mod.id}
                href={mod.href}
                className={`block rounded-lg px-3.5 py-2.5 transition-all border ${
                  active
                    ? "bg-[#fe7c01]/15 border-[#fe7c01]/50 text-[#fe7c01]"
                    : "bg-transparent border-transparent text-[#9ca3af] hover:text-[#f4f4f5] hover:bg-[#111114]"
                }`}
              >
                <div className="font-label-caps-mono text-[11px] font-bold uppercase tracking-widest">
                  {mod.label}
                </div>
                <div className="text-[11px] text-[#71717a] mt-0.5 line-clamp-1">
                  {mod.description}
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-white/[0.08] space-y-3 px-2">
        <div className="rounded-lg bg-[#0e0e11] border border-white/[0.06] p-3">
          <div className="text-xs font-semibold text-[#f4f4f5] truncate">
            {adminProfile.displayName}
          </div>
          <div className="text-[11px] text-[#71717a] truncate">{adminProfile.email}</div>
          <span className="inline-block mt-1.5 px-2 py-0.5 rounded bg-[#fe7c01]/15 text-[#fe7c01] font-label-caps-mono text-[9px] uppercase tracking-widest">
            {adminProfile.role}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <a
            href={SITE_CONFIG.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2 px-3 rounded bg-[#111114] border border-white/[0.08] hover:border-[#fe7c01]/40 text-center font-label-caps-mono text-[10px] uppercase tracking-widest text-[#9ca3af] hover:text-[#f4f4f5] transition-colors"
          >
            View Public Storefront ↗
          </a>
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full py-2 px-3 rounded bg-[#18181b] border border-white/[0.08] hover:border-red-500/50 text-center font-label-caps-mono text-[10px] uppercase tracking-widest text-[#f4f4f5] hover:text-red-400 transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-[#f4f4f5] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 bg-[#08080a] border-r border-white/[0.08] sticky top-0 h-screen overflow-y-auto">
        {sidebarNav}
      </aside>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden flex transition-visibility duration-300 ${
          sidebarOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
        }`}
      >
        <div
          className={`fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${
            sidebarOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setSidebarOpen(false)}
        />
        <aside
          className={`relative z-10 w-72 max-w-[85vw] h-full bg-[#08080a] border-r border-white/[0.08] overflow-y-auto transition-transform duration-300 ease-out ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {sidebarNav}
        </aside>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-8 bg-[#050505]/90 backdrop-blur-md border-b border-white/[0.06] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin sidebar"
              className="lg:hidden p-2 rounded bg-[#111114] border border-white/[0.08] text-[#f4f4f5] hover:text-[#fe7c01]"
            >
              ☰
            </button>
            <div className="min-w-0">
              <h1 className="font-anton text-xl sm:text-2xl uppercase tracking-wide text-[#f4f4f5] truncate">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs text-[#9ca3af] truncate hidden sm:block">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0e0e11] border border-white/[0.08] font-label-caps-mono text-[10px] uppercase tracking-widest text-[#25D366]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
              Firebase Connected
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
