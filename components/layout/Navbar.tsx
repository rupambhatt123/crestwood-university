"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import type { CommonData, UniHeader1Data } from "@/types";

interface NavbarProps {
  common: CommonData;
  data: UniHeader1Data;
}

export default function Navbar({ common, data }: NavbarProps) {
  const logoSrc = data.logo || common.logo;
  const contactHref = data.ctaButton.href || "#contact";
  const homeHref = data.homeHref || "#home";

  const [activeHref, setActiveHref] = useState<string>(homeHref);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = useCallback(
    (href: string) => {
      if (href === homeHref || href === "#home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (href.startsWith("#")) {
        const target = document.getElementById(href.slice(1));
        if (target) {
          const headerHeight = 76;
          const y =
            target.getBoundingClientRect().top + window.scrollY - headerHeight;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        }
      }
    },
    [homeHref]
  );

  useEffect(() => {
    const syncFromHash = () => {
      const currentHash = window.location.hash || homeHref;
      setActiveHref(currentHash);
      scrollToSection(currentHash);
    };

    if (window.location.hash) {
      setActiveHref(window.location.hash);
    }

    window.addEventListener("popstate", syncFromHash);
    return () => window.removeEventListener("popstate", syncFromHash);
  }, [homeHref, scrollToSection]);

  useEffect(() => {
    const trackedHrefs = [
      ...data.navLinks.map((item) => item.href),
      contactHref,
    ];

    const handleScroll = () => {
      if (window.scrollY < 80) {
        setActiveHref(homeHref);
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveHref(contactHref);
        return;
      }

      const headerLine = 110;
      let currentHref = homeHref;

      for (const href of trackedHrefs) {
        if (!href.startsWith("#") || href === homeHref) continue;
        const target = document.getElementById(href.slice(1));
        if (!target) continue;
        const top = target.getBoundingClientRect().top;
        if (top <= headerLine) {
          currentHref = href;
        }
      }

      setActiveHref(currentHref);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [data.navLinks, homeHref, contactHref]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setActiveHref(href);

    if (href.startsWith("#")) {
      window.history.pushState(null, "", href);
    }

    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
      setTimeout(() => {
        scrollToSection(href);
      }, 190);
    } else {
      scrollToSection(href);
    }
  };

  const isContactActive = activeHref === contactHref;

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.04)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href={homeHref}
          aria-label={data.homeAriaLabel}
          onClick={(e) => handleLinkClick(e, homeHref)}
          className="flex items-center shrink-0 focus:outline-none"
        >
          <img
            src={logoSrc}
            alt={`${common.siteNamePrimary} ${common.siteNameAccent} logo`}
            className="h-14 sm:h-16 md:h-[68px] w-auto object-contain"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {data.navLinks.map((item) => {
            const isActive = item.href === activeHref;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`relative py-2 text-[15px] xl:text-base tracking-tight transition-colors duration-200 ${
                  isActive
                    ? "text-[#D92D20] font-bold"
                    : "text-slate-900 font-semibold hover:text-[#0B2A8A]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute inset-x-0 -bottom-0.5 h-[3px] rounded-full bg-[#D92D20]"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={contactHref}
            onClick={(e) => handleLinkClick(e, contactHref)}
            className={`hidden sm:inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 active:scale-[0.98] ${
              isContactActive
                ? "bg-[#D92D20] ring-2 ring-[#D92D20]/30 shadow-md"
                : "bg-[#092782] hover:bg-[#071e66]"
            }`}
          >
            <span>{data.ctaButton.label}</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={data.menuAriaLabel}
            aria-expanded={mobileMenuOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 p-2.5 text-slate-900 hover:bg-slate-100 active:scale-95 transition-transform duration-150"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav-drawer"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="lg:hidden border-t border-slate-100 bg-white shadow-lg"
          >
            <nav className="flex flex-col px-4 py-3.5 space-y-1">
              {data.navLinks.map((item) => {
                const isActive = item.href === activeHref;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-base transition-colors duration-150 ${
                      isActive
                        ? "bg-red-50 text-[#D92D20] font-bold"
                        : "text-slate-900 font-semibold hover:bg-slate-50"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#D92D20]" />
                    )}
                  </a>
                );
              })}

              <div className="pt-2">
                <a
                  href={contactHref}
                  onClick={(e) => handleLinkClick(e, contactHref)}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white transition-colors duration-150 ${
                    isContactActive
                      ? "bg-[#D92D20]"
                      : "bg-[#092782] hover:bg-[#071e66]"
                  }`}
                >
                  <span>{data.ctaButton.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}