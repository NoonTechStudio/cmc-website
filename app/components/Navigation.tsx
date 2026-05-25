"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Features",     href: "/features" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Pricing",      href: "/pricing" },
  { label: "About",        href: "/about" },
  { label: "Contact",      href: "/contact" },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen]  = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      {/* ── HEADER ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-card border-b border-[#E2E0D8]"
            : "bg-transparent"
        }`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px]">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-0.5 shrink-0 group" aria-label="ClearMyCase home">
              <span
                className="text-xl font-bold text-[#1A1A2E] group-hover:text-[#0C447C] transition-colors duration-200"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                Clear
              </span>
              <span
                className="text-xl font-bold text-[#185FA5] relative"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                MyCase
                {/* Animated underline */}
                <span
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#185FA5] to-[#22C896] rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  aria-hidden="true"
                />
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1" role="navigation" aria-label="Main navigation">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex flex-col items-center ${
                      isActive
                        ? "text-[#185FA5] bg-[#EEF5FD] nav-active-dot"
                        : "text-[#1A1A2E] hover:text-[#185FA5] hover:bg-[#EEF5FD]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/contact"
                className="btn-shimmer px-5 py-2.5 bg-gradient-hero text-white text-sm font-semibold rounded-xl hover:opacity-90 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 shadow-card"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                Book a Demo
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className={`lg:hidden flex flex-col items-center justify-center w-10 h-10 rounded-xl transition-colors ${
                mobileOpen ? "bg-[#EEF5FD]" : "hover:bg-[#EEF5FD]"
              }`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <span className={`block w-5 h-0.5 bg-[#1A1A2E] transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-1.5"  : ""}`} />
              <span className={`block w-5 h-0.5 bg-[#1A1A2E] my-1 transition-all duration-300 ${mobileOpen ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`block w-5 h-0.5 bg-[#1A1A2E] transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE MENU — full-screen overlay ── */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-label="Mobile navigation"
        aria-modal="true"
        className={`lg:hidden fixed inset-0 z-40 transition-all duration-300 ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-[#061E38]/60 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />

        {/* Slide-in panel */}
        <div
          className={`absolute top-0 right-0 bottom-0 w-80 max-w-full bg-white shadow-2xl flex flex-col transition-all duration-300 ${
            mobileOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
          }`}
        >
          {/* Panel header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#E2E0D8]">
            <Link href="/" className="flex items-center gap-0.5" onClick={() => setMobileOpen(false)}>
              <span className="text-lg font-bold text-[#1A1A2E]" style={{ fontFamily: "var(--font-jakarta)" }}>Clear</span>
              <span className="text-lg font-bold text-[#185FA5]"  style={{ fontFamily: "var(--font-jakarta)" }}>MyCase</span>
            </Link>
            <button
              onClick={() => setMobileOpen(false)}
              className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-[#EEF5FD] text-[#6B6B6B] hover:text-[#185FA5] transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Nav links — staggered */}
          <nav className="flex-1 overflow-y-auto px-4 py-6" aria-label="Mobile navigation">
            {navLinks.map((link, i) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`mobile-link-stagger flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-semibold mb-1.5 transition-all ${
                    isActive
                      ? "text-[#185FA5] bg-[#EEF5FD]"
                      : "text-[#1A1A2E] hover:text-[#185FA5] hover:bg-[#EEF5FD]"
                  }`}
                  style={{ animationDelay: `${mobileOpen ? i * 60 : 0}ms` }}
                >
                  {link.label}
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-[#185FA5]" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="px-4 pb-8 pt-4 border-t border-[#E2E0D8]">
            <Link
              href="/contact"
              className="btn-shimmer block w-full text-center px-5 py-3.5 bg-gradient-hero text-white text-base font-bold rounded-xl shadow-card hover:opacity-90 transition-all"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className="h-16 lg:h-[72px]" aria-hidden="true" />
    </>
  );
}
