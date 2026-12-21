"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { subscribeToNewsletter } from "@/lib/firebase";
import { SITE_CONTENT } from "@/lib/content";
import { ProtectedImage } from "@/components/ProtectedImage";
import { Icon } from "@/components/Icon";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [bannerOpen, setBannerOpen] = useState(true);
  const [bannerHeight, setBannerHeight] = useState(33);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");
  const [newsletterError, setNewsletterError] = useState(false);
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  useEffect(() => {
    if (!bannerOpen) {
      setBannerHeight(0);
      return;
    }
    const el = bannerRef.current;
    if (!el) return;
    const updateHeight = () => setBannerHeight(el.offsetHeight);
    updateHeight();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, [bannerOpen]);

  useEffect(() => {
    setDrawerOpen(false);
    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  const isNavActive = (matchPrefix: string) => {
    if (!matchPrefix) return false;
    return pathname === matchPrefix || pathname.startsWith(`${matchPrefix}/`);
  };

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setNewsletterError(true);
      setNewsletterStatus(SITE_CONTENT.footer.newsletter.invalidEmailMessage);
      return;
    }

    setNewsletterError(false);
    try {
      const outcome = await subscribeToNewsletter(trimmedEmail);
      if (outcome === "already_subscribed") {
        setNewsletterStatus(SITE_CONTENT.footer.newsletter.alreadySubscribedMessage);
      } else {
        setNewsletterStatus(SITE_CONTENT.footer.newsletter.successMessage);
        setNewsletterEmail("");
      }
    } catch {
      setNewsletterStatus(SITE_CONTENT.footer.newsletter.successMessage);
      setNewsletterEmail("");
    }
  };

  return (
    <>
      {bannerOpen && (
        <div
          ref={bannerRef}
          role="region"
          aria-label="Promotional announcement"
          className="announcement-banner fixed top-0 left-0 w-full z-50 bg-[#08080a]/95 backdrop-blur-md border-b border-white/[0.08] py-2 px-4 sm:px-6 flex items-center justify-between gap-2 text-[11px] font-label-caps-mono uppercase tracking-widest text-[#9ca3af] transition-all"
        >
          <div className="flex-1 text-center px-1 whitespace-normal leading-snug">
            {SITE_CONTENT.announcementBanner.prefix}{" "}
            <span className="text-[#fe7c01] font-semibold">
              {SITE_CONTENT.announcementBanner.highlight}
            </span>{" "}
            <span className="text-[#71717a]">
              {SITE_CONTENT.announcementBanner.suffix}
            </span>
          </div>
          <button
            type="button"
            aria-label={SITE_CONTENT.announcementBanner.dismissAriaLabel}
            onClick={() => setBannerOpen(false)}
            className="shrink-0 p-1.5 min-w-[28px] min-h-[28px] text-[#71717a] hover:text-[#fe7c01] transition-colors flex items-center justify-center"
          >
            <Icon name="close" className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header
        className="fixed left-0 w-full z-50 bg-[#050505]/90 backdrop-blur-md border-b border-white/[0.06] shadow-[0_4px_20px_rgba(0,0,0,0.8)] transition-[top] duration-200"
        style={{ top: bannerOpen ? `${bannerHeight}px` : "0px" }}
      >
        <div className="h-20 w-full px-gutter lg:px-gutter-desktop flex items-center justify-between">
          <Link
            href="/"
            prefetch={false}
            className="flex items-center gap-space-md group"
            aria-label={`${SITE_CONTENT.brand.name} Home`}
          >
            <ProtectedImage
              assetId={SITE_CONTENT.brand.logoAssetId}
              alt={SITE_CONTENT.brand.logoAlt}
              className="h-11 sm:h-12 w-auto object-contain"
              priority
            />
            <span className="font-label-caps-mono text-label-caps-mono text-[#f4f4f5] group-hover:text-[#fe7c01] transition-colors uppercase tracking-widest inline-block">
              {SITE_CONTENT.brand.name}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden xl:flex items-center gap-space-xl ml-auto">
            {SITE_CONTENT.navigation.items.map((item) => {
              const active = isNavActive(item.matchPrefix);
              if (!item.href) {
                if (item.isPill) {
                  return (
                    <span
                      key={item.label}
                      className="group relative inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#18181b] border border-white/[0.08] font-label-caps-mono text-label-caps-mono text-[#fe7c01] uppercase tracking-widest cursor-default select-none"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01] animate-pulse" />
                      <span>{item.label}</span>
                    </span>
                  );
                }
                return (
                  <span
                    key={item.label}
                    className="font-label-caps-mono text-label-caps-mono text-[#9ca3af] tracking-widest uppercase pb-0.5 cursor-default select-none"
                  >
                    {item.label}
                  </span>
                );
              }
              if (item.isPill) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    prefetch={false}
                    aria-current={active ? "page" : undefined}
                    className={`group relative inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#18181b] border transition-all font-label-caps-mono text-label-caps-mono text-[#fe7c01] uppercase tracking-widest ${
                      active
                        ? "border-[#fe7c01] shadow-[0_0_16px_rgba(254,124,1,0.25)]"
                        : "border-white/[0.08] hover:border-[#fe7c01]/40"
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01] animate-pulse" />
                    <span>{item.label}</span>
                  </Link>
                );
              }
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  prefetch={false}
                  aria-current={active ? "page" : undefined}
                  className={`font-label-caps-mono text-label-caps-mono transition-colors tracking-widest uppercase pb-0.5 ${
                    active
                      ? "text-[#fe7c01] font-bold border-b-2 border-[#fe7c01]"
                      : "text-[#9ca3af] hover:text-[#fe7c01]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-space-lg">
            <button
              type="button"
              id="mobile-menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={openDrawer}
              className="xl:hidden flex items-center justify-center p-2 min-w-[40px] min-h-[40px] text-white hover:text-[#fe7c01] transition-colors"
            >
              <Icon name="menu" className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-hidden={!drawerOpen}
        aria-label="Mobile navigation"
        className={`fixed inset-0 z-[100] xl:hidden flex transition-visibility duration-300 ${
          drawerOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
        }`}
      >
        <div
          className={`fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300 ease-out ${
            drawerOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeDrawer}
        />
        <div
          className={`relative z-10 w-4/5 max-w-[340px] h-full bg-[#0e0e11]/95 backdrop-blur-md border-r border-white/[0.08] flex flex-col justify-between py-6 px-6 shadow-[0_0_40px_rgba(0,0,0,0.95)] transform transition-transform duration-300 ease-out ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex flex-col space-y-8">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
              <Link
                href="/"
                prefetch={false}
                onClick={closeDrawer}
                className="flex items-center gap-3"
              >
                <ProtectedImage
                  assetId={SITE_CONTENT.brand.logoAssetId}
                  alt={SITE_CONTENT.brand.logoAlt}
                  priority
                  className="h-11 sm:h-12 w-auto object-contain"
                />
                <span className="font-label-caps-mono text-label-caps-mono text-[#f4f4f5] uppercase tracking-widest">
                  {SITE_CONTENT.brand.name}
                </span>
              </Link>
              <button
                type="button"
                id="mobile-nav-close"
                aria-label="Close navigation menu"
                onClick={closeDrawer}
                className="p-2 min-w-[36px] min-h-[36px] text-[#9ca3af] hover:text-[#fe7c01] transition-colors flex items-center justify-center"
              >
                <Icon name="close" className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-col space-y-4">
              {SITE_CONTENT.navigation.items.map((item) => {
                const active = isNavActive(item.matchPrefix);
                if (!item.href) {
                  if (item.isPill) {
                    return (
                      <span
                        key={item.label}
                        className="flex items-center justify-between font-body-md font-light text-base tracking-wide text-[#fe7c01] uppercase py-1.5 border-b border-white/[0.04] cursor-default select-none"
                      >
                        <span>{item.label}</span>
                        <span className="w-2 h-2 rounded-full bg-[#fe7c01] animate-pulse" />
                      </span>
                    );
                  }
                  return (
                    <span
                      key={item.label}
                      className="font-body-md font-light text-base tracking-wide uppercase py-1.5 border-b border-white/[0.04] text-[#f4f4f5] cursor-default select-none"
                    >
                      {item.label}
                    </span>
                  );
                }
                if (item.isPill) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      prefetch={false}
                      onClick={closeDrawer}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between font-body-md font-light text-base tracking-wide text-[#fe7c01] uppercase py-1.5 border-b border-white/[0.04] ${
                        active ? "pl-3 border-l-2 border-l-[#fe7c01]" : ""
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="w-2 h-2 rounded-full bg-[#fe7c01] animate-pulse" />
                    </Link>
                  );
                }
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    prefetch={false}
                    onClick={closeDrawer}
                    aria-current={active ? "page" : undefined}
                    className={`font-body-md font-light text-base tracking-wide uppercase py-1.5 border-b border-white/[0.04] transition-colors ${
                      active
                        ? "text-[#fe7c01] pl-3 border-l-2 border-l-[#fe7c01]"
                        : "text-[#f4f4f5] hover:text-[#fe7c01]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="pt-6 border-t border-white/[0.08]">
            <div className="text-center font-label-caps-sub text-[10px] text-[#71717a] uppercase tracking-widest">
              {SITE_CONTENT.navigation.mobileDrawer.tagline}
            </div>
          </div>
        </div>
      </div>

      <main
        id="main-content"
        tabIndex={-1}
        className="w-full bg-[#050505] transition-[padding-top] duration-200 focus:outline-none"
        style={{ paddingTop: bannerOpen ? `calc(${bannerHeight}px + 5rem)` : "5rem" }}
      >
        <div className="flex flex-col w-full">{children}</div>
      </main>

      <footer className="w-full bg-[#000000] text-[#9ca3af] py-space-2xl border-t border-white/[0.08]">
        <div className="w-full px-gutter lg:px-gutter-desktop max-w-6xl mx-auto space-y-space-xl">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-space-md pb-space-lg border-b border-white/[0.08]">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
                <span className="font-label-caps-mono text-label-caps-mono text-[#fe7c01] uppercase tracking-widest">
                  {SITE_CONTENT.brand.philosophyEyebrow}
                </span>
              </div>
              <h2 className="font-anton text-headline-lg lg:text-5xl text-[#f4f4f5] tracking-tight uppercase leading-none">
                {SITE_CONTENT.brand.philosophyHeading}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 py-space-md">
            <div className="flex flex-col space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
                <span className="font-label-caps-mono text-label-caps-mono text-[#fe7c01] uppercase tracking-widest">
                  {SITE_CONTENT.footer.ordersHeading}
                </span>
              </div>
              <ul className="space-y-2.5 font-body-md text-body-md text-[#9ca3af]">
                {SITE_CONTENT.footer.ordersLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      prefetch={false}
                      className="hover:text-[#fe7c01] transition-colors inline-block text-[#9ca3af]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
                <span className="font-label-caps-mono text-label-caps-mono text-[#fe7c01] uppercase tracking-widest">
                  {SITE_CONTENT.footer.customerCareHeading}
                </span>
              </div>
              <ul className="space-y-2.5 font-body-md text-body-md text-[#9ca3af]">
                <li>
                  <a
                    href={SITE_CONTENT.contact.phoneHref}
                    className="hover:text-[#fe7c01] transition-colors inline-flex items-center gap-2 text-[#9ca3af]"
                  >
                    <Icon name="phone" className="w-4 h-4 shrink-0" />
                    <span>{SITE_CONTENT.contact.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONTENT.contact.emailHref}
                    className="hover:text-[#fe7c01] transition-colors inline-flex items-center gap-2 text-[#9ca3af]"
                  >
                    <Icon name="mail" className="w-4 h-4 shrink-0" />
                    <span>{SITE_CONTENT.contact.email}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
                <span className="font-label-caps-mono text-label-caps-mono text-[#fe7c01] uppercase tracking-widest">
                  {SITE_CONTENT.footer.certificationsHeading}
                </span>
              </div>
              <ul className="space-y-2.5 font-body-md text-body-md text-[#9ca3af]">
                {SITE_CONTENT.footer.certifications.map((cert) => (
                  <li key={cert.label}>
                    {cert.href ? (
                      <Link
                        href={cert.href}
                        prefetch={false}
                        className="hover:text-[#fe7c01] transition-colors inline-block text-[#9ca3af]"
                      >
                        {cert.label}
                      </Link>
                    ) : (
                      <span className="inline-block text-[#9ca3af] cursor-default select-none">
                        {cert.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#fe7c01]" />
                <span className="font-label-caps-mono text-label-caps-mono text-[#fe7c01] uppercase tracking-widest">
                  {SITE_CONTENT.footer.newsletter.heading}
                </span>
              </div>
              <p className="font-body-md text-body-md text-[#9ca3af] leading-relaxed">
                {SITE_CONTENT.footer.newsletter.description}
              </p>
              <form className="flex flex-col space-y-2.5 pt-1" onSubmit={handleNewsletterSubmit}>
                <label htmlFor="footer-newsletter-email" className="visually-hidden">
                  Email address for newsletter
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus) {
                      setNewsletterStatus("");
                      setNewsletterError(false);
                    }
                  }}
                  placeholder={SITE_CONTENT.footer.newsletter.placeholder}
                  className="w-full px-3 py-2.5 bg-[#0f0f12] border border-white/[0.1] text-[#f4f4f5] placeholder:text-[#52525b] text-body-md rounded focus:outline-none focus:border-[#fe7c01] transition-colors"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-[#fe7c01] hover:bg-[#ff8f24] text-black font-semibold font-label-caps-mono text-label-caps-mono uppercase tracking-widest text-center transition-all duration-300 shadow-[0_4px_20px_rgba(254,124,1,0.25)] rounded"
                >
                  {SITE_CONTENT.footer.newsletter.buttonLabel}
                </button>
                <div
                  aria-live="polite"
                  className={`min-h-[1rem] text-xs ${
                    newsletterError ? "text-red-400" : "text-[#fe7c01]"
                  }`}
                >
                  {newsletterStatus}
                </div>
              </form>
            </div>
          </div>

          <div className="pt-space-md border-t border-white/[0.08] flex flex-col md:flex-row justify-between items-start md:items-center gap-space-md text-[#71717a] font-label-caps-sub text-label-caps-sub">
            <div className="uppercase tracking-widest text-[#71717a]">
              {SITE_CONTENT.brand.copyright}
            </div>
            <div className="uppercase tracking-widest text-[#71717a] hidden md:block">
              {SITE_CONTENT.brand.tagline}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
