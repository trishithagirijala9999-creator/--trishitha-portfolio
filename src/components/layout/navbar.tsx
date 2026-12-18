"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, FileText } from "lucide-react";
import { mainNavItems } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    if (pathname === "/projects") {
      setActiveSection("projects");
      return;
    }
    if (pathname === "/certifications") {
      setActiveSection("certifications");
      return;
    }
    if (pathname === "/skills") {
      setActiveSection("skills");
      return;
    }
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const sectionIds = mainNavItems.map((item) => item.href.replace("#", ""));
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const targetId = href.replace("#", "");
    if (pathname === "/" && href.startsWith("#")) {
      e.preventDefault();
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
      setActiveSection(targetId);
    }
    setMobileMenuOpen(false);
  };

  const getHref = (href: string) => (pathname === "/" ? href : `/${href}`);

  const leftItems = mainNavItems.slice(0, 4);
  const rightItems = mainNavItems.slice(4);

  return (
    <header className="sticky top-0 left-0 right-0 z-50 pt-3 px-3 sm:px-6 bg-white/80 backdrop-blur-md border-b border-transparent">
      {/* Rounded Dark Pill Navigation Bar */}
      <div className="max-w-6xl mx-auto rounded-full bg-[#171717] text-white px-3 sm:px-5 h-14 sm:h-16 flex items-center justify-between shadow-lg border border-white/10">
        {/* Desktop Left Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Primary Navigation Left"
        >
          {leftItems.map((item) => {
            const targetId = item.href.replace("#", "");
            const isActive = activeSection === targetId;
            return (
              <Link
                key={item.href}
                href={getHref(item.href)}
                onClick={(e) => handleNavClick(e, item.href)}
                className={cn(
                  "px-3.5 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap",
                  isActive
                    ? "bg-[#F97316] text-white shadow-xs"
                    : "text-neutral-300 hover:text-white hover:bg-white/10"
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        {/* Center Brand Emblem */}
        <Link
          href={getHref("#home")}
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center gap-2.5 text-white hover:opacity-90 transition-opacity focus:outline-none shrink-0"
          aria-label="Trishitha Girijala Home"
        >
          <div className="w-8 h-8 rounded-full bg-[#F97316] text-white font-bold text-xs flex items-center justify-center shadow-xs">
            TG
          </div>
          <span className="font-bold text-sm sm:text-base tracking-wide uppercase">
            TRISHITHA
          </span>
        </Link>

        {/* Desktop Right Navigation Links + Resume CTA */}
        <div className="hidden lg:flex items-center gap-1">
          <nav
            className="flex items-center gap-1"
            aria-label="Primary Navigation Right"
          >
            {rightItems.map((item) => {
              const targetId = item.href.replace("#", "");
              const isActive = activeSection === targetId;
              return (
                <Link
                  key={item.href}
                  href={getHref(item.href)}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "px-3.5 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap",
                    isActive
                      ? "bg-[#F97316] text-white shadow-xs"
                      : "text-neutral-300 hover:text-white hover:bg-white/10"
                  )}
                >
                  {item.title}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/resume"
            className={cn(
              "ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-white text-xs font-semibold transition-colors border",
              pathname === "/resume"
                ? "bg-[#F97316] border-[#F97316]"
                : "bg-white/10 hover:bg-[#F97316] border-white/15"
            )}
            aria-label="View Resume"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            href="/resume"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F97316] text-white text-xs font-semibold"
          >
            <span>Resume</span>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full text-neutral-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 max-w-6xl mx-auto rounded-2xl border border-white/10 bg-[#171717] text-white p-4 space-y-1 shadow-2xl">
          {mainNavItems.map((item) => {
            const targetId = item.href.replace("#", "");
            const isActive = activeSection === targetId;
            return (
              <Link
                key={item.href}
                href={getHref(item.href)}
                onClick={(e) => handleNavClick(e, item.href)}
                className={cn(
                  "block px-4 py-2.5 text-sm font-semibold rounded-full transition-colors",
                  isActive
                    ? "bg-[#F97316] text-white"
                    : "text-neutral-300 hover:bg-white/10 hover:text-white"
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
