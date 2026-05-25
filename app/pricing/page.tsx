"use client";

import { useState } from "react";
import Link from "next/link";
import AnimatedSection from "../components/AnimatedSection";

function CheckIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#D1FAE5" />
      <path
        className="check-animated"
        stroke="#1D9E75"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        d="M6 10l3 3 5-5"
        strokeDasharray="24"
      />
    </svg>
  );
}

const pricingFeatures = [
  "Both office and resident portals",
  "Unlimited cases",
  "Unlimited residents",
  "Full GDPR compliance suite",
  "Email integration via your domain",
  "Field reporting",
  "Analytics and PDF reports",
  "Calendar and surgery management",
  "Priority email support",
  "UK data residency guaranteed",
  "No setup fee",
  "Cancel anytime",
];

const faqs = [
  {
    q: "Is there a free trial?",
    a: "We offer a free 30-minute demo where we set up your full office portal and resident portal so you can see exactly how it works with your ward data. No credit card required.",
  },
  {
    q: "What are the infrastructure costs?",
    a: "We pass through the actual hosting costs at cost — no markup. This is approximately £45-55/month and covers your cloud hosting, email service, and database. You'll be billed directly by the infrastructure provider.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. There's no long-term contract. Cancel with 30 days' notice and your data will be exported and handed to you.",
  },
  {
    q: "Is my data safe?",
    a: "Yes. All data is stored in UK-based servers (London region). We are fully UK GDPR compliant, with encryption at rest and in transit, regular backups, and a comprehensive audit trail.",
  },
  {
    q: "Do I need technical knowledge to set up?",
    a: "None at all. During the demo call, we configure everything for you — ward details, case categories, resident portal link, and email integration. If you can use email, you can use ClearMyCase.",
  },
  {
    q: "How long does setup take?",
    a: "We set up your complete office portal and resident portal during your free demo call — same day. Most councillors are live within 2-3 hours of our first conversation.",
  },
  {
    q: "Can my staff access the system?",
    a: "Yes. You can add caseworkers and office staff with role-based permissions. Staff only see what they need to see.",
  },
  {
    q: "What happens to my data if I cancel?",
    a: "We export all your case data, resident data, and email history to a standard format (CSV/JSON) and hand it to you. We then securely delete all copies within 30 days.",
  },
];

export default function PricingPage() {
  const [isAnnual, setIsAnnual]  = useState(false);
  const [openFaq, setOpenFaq]    = useState<number | null>(null);

  const monthlyPrice = 99;
  const annualPrice  = 79;
  const displayPrice = isAnnual ? annualPrice : monthlyPrice;

  return (
    <>
      {/* ============================================================
          HERO
      ============================================================ */}
      <section className="relative overflow-hidden bg-gradient-hero pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="hero-blob-blue" aria-hidden="true" />
        <div className="hero-blob-green" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-6">
              <span className="w-2 h-2 rounded-full bg-[#22C896] animate-dot-pulse" aria-hidden="true" />
              <span className="text-sm text-white font-medium">Simple, honest pricing</span>
            </div>
            <h1
              className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight mb-4"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              One plan.{" "}
              <span className="text-gradient-blue-green">Everything included.</span>
            </h1>
            <p className="text-lg text-white/70 max-w-xl mx-auto">
              No tiers, no add-ons, no surprises. Everything your councillor office
              needs from day one.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          TOGGLE + PRICING CARD
      ============================================================ */}
      <section className="py-16 lg:py-20 bg-white" aria-labelledby="pricing-heading">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Toggle */}
          <AnimatedSection>
            <div className="flex items-center justify-center gap-4 mb-10">
              <span
                className={`text-sm font-semibold transition-colors duration-200 ${!isAnnual ? "text-[#1A1A2E]" : "text-[#6B6B6B]"}`}
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                Monthly
              </span>

              {/* Pill toggle */}
              <button
                type="button"
                role="switch"
                aria-checked={isAnnual}
                aria-label="Toggle annual billing"
                onClick={() => setIsAnnual((prev) => !prev)}
                className="relative inline-flex h-8 w-16 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185FA5] focus-visible:ring-offset-2"
                style={{
                  background: isAnnual
                    ? "linear-gradient(90deg, #185FA5 0%, #1D9E75 100%)"
                    : "#E2E0D8",
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none inline-block h-7 w-7 rounded-full bg-white shadow-md ring-0 transition-transform duration-300"
                  style={{ transform: isAnnual ? "translateX(32px)" : "translateX(0)" }}
                />
              </button>

              <span
                className={`text-sm font-semibold transition-colors duration-200 flex items-center gap-2 ${isAnnual ? "text-[#1A1A2E]" : "text-[#6B6B6B]"}`}
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                Annual
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#1D9E75]/10 text-[#1D9E75] text-xs font-bold">
                  Save £240/yr
                </span>
              </span>
            </div>
          </AnimatedSection>

          {/* Pricing card — gradient hero bg */}
          <AnimatedSection delay={100}>
            <div
              className="rounded-2xl overflow-hidden shadow-[0_32px_64px_rgba(6,30,56,0.25)] relative"
              style={{ background: "linear-gradient(135deg, #061E38 0%, #0C447C 50%, #185FA5 100%)" }}
            >
              {/* Green blob accent */}
              <div
                className="absolute bottom-0 right-0 w-64 h-64 rounded-full opacity-20 pointer-events-none"
                style={{ background: "radial-gradient(circle, #22C896 0%, transparent 70%)", filter: "blur(40px)" }}
                aria-hidden="true"
              />

              {/* Badge */}
              <div className="relative z-10 text-white text-sm font-bold px-4 py-2.5 text-center" style={{ background: "linear-gradient(90deg, #1D9E75 0%, #22C896 100%)", fontFamily: "var(--font-jakarta)" }}>
                ✨ Everything Included
              </div>

              <div className="relative z-10 p-8 sm:p-10">
                <h2
                  id="pricing-heading"
                  className="text-xl font-bold text-white mb-6"
                  style={{ fontFamily: "var(--font-jakarta)" }}
                >
                  Professional Plan
                </h2>

                {/* Price display */}
                <div className="flex items-end gap-2 mb-1">
                  <span
                    className="text-6xl font-extrabold text-white tabular-nums transition-all duration-300"
                    style={{ fontFamily: "var(--font-jakarta)" }}
                    aria-live="polite"
                    aria-label={`£${displayPrice} per month`}
                  >
                    £{displayPrice}
                  </span>
                  <span className="text-white/50 mb-2 text-lg">/month</span>
                </div>

                <p className="text-sm text-white/50 mb-8">
                  {isAnnual ? (
                    <>Billed annually — <strong className="text-[#22C896]">save £240/year</strong></>
                  ) : (
                    <>
                      or{" "}
                      <button
                        type="button"
                        onClick={() => setIsAnnual(true)}
                        className="text-[#22C896] font-semibold underline underline-offset-2 hover:text-[#1D9E75] transition-colors"
                      >
                        £79/month billed annually
                      </button>{" "}
                      — save £240/year
                    </>
                  )}
                </p>

                {/* Feature list */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {pricingFeatures.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <CheckIcon />
                      <span className="text-sm text-white/90">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA — white button with blue text */}
                <Link
                  href="/contact"
                  className="btn-shimmer flex items-center justify-center gap-2 w-full px-6 py-4 bg-white text-[#185FA5] font-bold rounded-xl hover:bg-[#EEF5FD] hover:text-[#0C447C] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-glow text-base"
                  style={{ fontFamily: "var(--font-jakarta)" }}
                >
                  Book a free demo
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>

                <p className="mt-4 text-xs text-white/30 text-center">
                  Infrastructure costs (~£50/month) billed at cost directly — no markup.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          INFRASTRUCTURE BREAKDOWN
      ============================================================ */}
      <section className="py-16 lg:py-20 bg-[#F8F7F3]" aria-labelledby="infra-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2
              id="infra-heading"
              className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] mb-3"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              What infrastructure costs cover
            </h2>
            <p className="text-[#6B6B6B] mb-8">
              We pass through real hosting costs at cost — no markup, ever. Here is
              what that covers:
            </p>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <div className="bg-white rounded-2xl border border-[#E2E0D8] overflow-hidden shadow-card">
              {[
                { label: "Cloud hosting", range: "~£20–25/month" },
                { label: "Email service", range: "~£10–15/month" },
                { label: "Database",      range: "~£10–15/month" },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className={`flex items-center justify-between px-6 py-4 border-b border-[#E2E0D8] last:border-0 ${i % 2 === 0 ? "bg-white" : "bg-[#F8F7F3]/60"}`}
                >
                  <span className="text-sm text-[#1A1A2E] font-medium">{item.label}</span>
                  <span className="text-sm text-[#6B6B6B] font-mono">{item.range}</span>
                </div>
              ))}
              <div className="flex items-center justify-between px-6 py-4 bg-[#EEF5FD] border-t-2 border-[#185FA5]/20">
                <span className="text-sm font-bold text-[#185FA5]" style={{ fontFamily: "var(--font-jakarta)" }}>Total</span>
                <div className="text-right">
                  <span className="text-sm font-bold text-[#185FA5] font-mono">~£45–55/month</span>
                  <p className="text-xs text-[#6B6B6B] mt-0.5">Billed at cost · no markup</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          3-YEAR COST COMPARISON
      ============================================================ */}
      <section className="py-16 lg:py-20 bg-white" aria-labelledby="comparison-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2
              id="comparison-heading"
              className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] mb-3"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              3-year cost comparison
            </h2>
            <p className="text-[#6B6B6B] mb-8">
              An honest look at what each platform actually costs over three years.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <div className="bg-white rounded-2xl border border-[#E2E0D8] overflow-hidden shadow-card">
              <div className="grid grid-cols-3 border-b border-[#E2E0D8]">
                <div className="p-4 text-sm font-semibold text-[#6B6B6B] bg-[#F8F7F3]" style={{ fontFamily: "var(--font-jakarta)" }}>Period</div>
                <div className="p-4 text-center bg-gradient-hero">
                  <div className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-jakarta)" }}>ClearMyCase</div>
                  <div className="text-xs text-white/60 mt-0.5">Ward-native</div>
                </div>
                <div className="p-4 text-center bg-[#F8F7F3]">
                  <div className="text-sm font-semibold text-[#6B6B6B]" style={{ fontFamily: "var(--font-jakarta)" }}>CaseworkerMP</div>
                  <div className="text-xs text-[#6B6B6B] mt-0.5">Generic</div>
                </div>
              </div>
              {[
                { period: "Year 1", us: "£99×12 + ~£600 infra = £1,788", them: "£550 setup + £106.25×12 = £1,825" },
                { period: "Year 2", us: "£99×12 + ~£600 infra = £1,788", them: "£106.25×12 = £1,275"               },
                { period: "Year 3", us: "£99×12 + ~£600 infra = £1,788", them: "£106.25×12 = £1,275"               },
              ].map((row, i) => (
                <div key={row.period} className={`grid grid-cols-3 border-b border-[#E2E0D8] hover:bg-[#EEF5FD]/20 transition-colors ${i % 2 === 0 ? "bg-white" : "bg-[#F8F7F3]/50"}`}>
                  <div className="p-4 text-sm font-semibold text-[#1A1A2E]">{row.period}</div>
                  <div className="p-4 text-center text-sm text-[#1D9E75] font-medium bg-[#EEF5FD]/30">{row.us}</div>
                  <div className="p-4 text-center text-sm text-[#6B6B6B]">{row.them}</div>
                </div>
              ))}
              <div className="grid grid-cols-3 bg-[#F8F7F3] border-t-2 border-[#E2E0D8]">
                <div className="p-4 text-sm font-bold text-[#1A1A2E]" style={{ fontFamily: "var(--font-jakarta)" }}>3-Year Total</div>
                <div className="p-4 text-center text-sm font-bold text-[#185FA5] bg-[#EEF5FD]/40" style={{ fontFamily: "var(--font-jakarta)" }}>~£5,364</div>
                <div className="p-4 text-center text-sm font-bold text-[#6B6B6B]" style={{ fontFamily: "var(--font-jakarta)" }}>~£4,375</div>
              </div>
            </div>
            <p className="mt-4 text-xs text-[#6B6B6B] leading-relaxed">
              CaseworkerMP&apos;s lower total does not include a resident portal,
              mobile PWA, field reporting, or GDPR compliance tools — features that
              are all included in ClearMyCase at no extra charge.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          FAQ ACCORDION — smooth CSS grid expand
      ============================================================ */}
      <section className="py-16 lg:py-20 bg-[#F8F7F3]" aria-labelledby="faq-heading">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2
              id="faq-heading"
              className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] mb-8"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Frequently asked questions
            </h2>
          </AnimatedSection>

          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <AnimatedSection key={faq.q} delay={i * 50}>
                  <div
                    className={`bg-white rounded-xl border overflow-hidden transition-all duration-200 ${
                      isOpen
                        ? "border-[#185FA5]/40 shadow-card"
                        : "border-[#E2E0D8] hover:border-[#185FA5]/30"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${i}`}
                      id={`faq-question-${i}`}
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group"
                    >
                      <span
                        className={`text-sm font-semibold transition-colors ${isOpen ? "text-[#185FA5]" : "text-[#1A1A2E] group-hover:text-[#185FA5]"}`}
                        style={{ fontFamily: "var(--font-jakarta)" }}
                      >
                        {faq.q}
                      </span>
                      {/* Rotating chevron */}
                      <svg
                        className={`w-4 h-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#185FA5]" : "rotate-0 text-[#6B6B6B]"}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Smooth grid expand */}
                    <div
                      id={`faq-answer-${i}`}
                      role="region"
                      aria-labelledby={`faq-question-${i}`}
                      className={`faq-content ${isOpen ? "open" : ""}`}
                    >
                      <div>
                        <div className="px-6 pb-5 pt-0">
                          <div className="h-px bg-[#E2E0D8] mb-4" aria-hidden="true" />
                          <p className="text-sm text-[#6B6B6B] leading-relaxed">{faq.a}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          BOTTOM CTA
      ============================================================ */}
      <section className="py-16 lg:py-20 bg-gradient-hero relative overflow-hidden">
        <div className="cta-particles" aria-hidden="true">
          <div className="cta-particle" /><div className="cta-particle" />
          <div className="cta-particle" /><div className="cta-particle" />
          <div className="cta-particle" /><div className="cta-particle" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-white mb-4"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Ready to get started?
            </h2>
            <p className="text-white/70 mb-8 text-lg">
              Book a free demo and we&apos;ll have your portal live the same day.
            </p>
            <Link
              href="/contact"
              className="btn-shimmer inline-flex items-center gap-2 px-8 py-4 bg-white text-[#185FA5] font-bold rounded-xl hover:bg-[#EEF5FD] hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 shadow-glow text-base"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Book a free demo
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <p className="mt-4 text-sm text-white/40">
              No commitment. No credit card. Just a conversation.
            </p>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
