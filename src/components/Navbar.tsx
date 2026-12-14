"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleEntries[0]) {
          setActiveSection(`#${visibleEntries[0].target.id}`);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace("#", "");
    window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        const headerOffset = 76;
        const top = Math.max(
          0,
          target.getBoundingClientRect().top + window.scrollY - headerOffset
        );
        window.scrollTo({ top, behavior: "smooth" });
        window.history.replaceState(null, "", href);
      }
    }, 60);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#06060b]/85 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          : "border-b border-transparent bg-[#06060b]/55 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl 2xl:max-w-[1440px] items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-3.5 lg:px-8"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="group flex min-w-0 items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-violet-500/45 bg-[#0d0d16] shadow-[0_0_20px_rgba(139,92,246,0.28)] transition-transform duration-200 group-hover:scale-105">
            <Image
              src={PROFILE.photoPath}
              alt={PROFILE.name}
              fill
              sizes="36px"
              className="object-cover object-top"
            />
          </span>
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-sm font-semibold tracking-tight text-white">
              {PROFILE.name}
            </span>
            <span className="hidden text-[11px] text-slate-400 sm:block">
              Full-Stack &amp; Cloud
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                  isActive
                    ? "text-white bg-violet-600/25 border border-violet-500/35"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.05] border border-transparent"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Desktop Download Resume CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.38)] transition-all duration-200 hover:from-violet-500 hover:to-purple-500 hover:shadow-[0_0_30px_rgba(139,92,246,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <Download className="h-3.5 w-3.5" />
            Download Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:border-violet-500/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="absolute top-full inset-x-0 overflow-hidden border-t border-b border-white/10 bg-[#080810]/95 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-4 sm:px-6 max-h-[calc(100dvh-4.5rem)] overflow-y-auto">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleMobileNavClick(e, item.href)}
                    className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-violet-600/20 text-white border border-violet-500/30"
                        : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                onClick={handleLinkClick}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(124,58,237,0.35)]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
