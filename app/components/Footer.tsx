import Link from "next/link";

const footerLinks = {
  product: [
    { label: "Features",      href: "/features"      },
    { label: "How it works",  href: "/how-it-works"  },
    { label: "Pricing",       href: "/pricing"       },
  ],
  company: [
    { label: "About",   href: "/about"   },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy",  href: "/privacy" },
    { label: "Terms of Service",href: "/terms"   },
  ],
};

export default function Footer() {
  return (
    <footer
      className="bg-[#1A1A2E] text-white"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Main grid ── */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-0.5 mb-4 group"
              aria-label="ClearMyCase home"
            >
              <span className="text-2xl font-bold text-white group-hover:text-white/80 transition-colors" style={{ fontFamily: "var(--font-jakarta)" }}>
                Clear
              </span>
              <span className="text-2xl font-bold text-[#185FA5] group-hover:text-[#22C896] transition-colors" style={{ fontFamily: "var(--font-jakarta)" }}>
                MyCase
              </span>
            </Link>

            <p
              className="text-white/40 text-sm leading-relaxed max-w-xs mb-2 italic"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Your voice. Resolved.
            </p>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mt-3">
              The professional case management platform built specifically for
              UK ward councillors.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3 mt-6">
              {[
                {
                  href: "https://linkedin.com/company/clearmycase",
                  label: "ClearMyCase on LinkedIn",
                  icon: (
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  ),
                },
                {
                  href: "https://twitter.com/clearmycase",
                  label: "ClearMyCase on X (Twitter)",
                  icon: (
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  ),
                },
              ].map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-[#185FA5] hover:scale-110 transition-all duration-200"
                  aria-label={social.label}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h3
              className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-5"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Product
            </h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3
              className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-5"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3
              className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-5"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm text-center sm:text-left">
            © 2026 ClearMyCase. A NoonTechStudio product. Registered in England and Wales.
          </p>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/40">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1D9E75] inline-block animate-dot-pulse" aria-hidden="true" />
              UK Data Residency
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/40">
              <span className="w-1.5 h-1.5 rounded-full bg-[#185FA5] inline-block" aria-hidden="true" />
              GDPR Compliant
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
