import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "./components/AnimatedSection";
import HeroDashboard from "./components/HeroDashboard";
import MarqueeStrip from "./components/MarqueeStrip";

export const metadata: Metadata = {
  title: "ClearMyCase — The smarter way to serve your ward",
  description:
    "ClearMyCase gives newly elected UK ward councillors a professional case management platform — with a resident portal, GDPR compliance, and mobile field reporting built in from day one.",
  alternates: { canonical: "/" },
};

const painPoints = [
  {
    icon: "📥",
    title: "Everything lives in your inbox",
    desc: "Resident emails mixed with everything else. No tracking, no follow-up system. Cases get forgotten.",
  },
  {
    icon: "📋",
    title: "Paper notes from surgery",
    desc: "Every ward surgery, you take notes on paper or rely on memory. Nothing is ever recorded properly.",
  },
  {
    icon: "⏰",
    title: "Chasing council departments manually",
    desc: "No reminder system. No case log. You spend hours every week following up on things that should take minutes.",
  },
];

const features = [
  {
    icon: "📋",
    title: "Case Management",
    desc: "Track every case from open to resolved. Full timeline, notes, file attachments, and automated reminders.",
    gradient: "from-[#061E38] to-[#185FA5]",
  },
  {
    icon: "📱",
    title: "Resident Portal (PWA)",
    desc: "Residents submit complaints and track their case from their phone — no app download needed.",
    gradient: "from-[#0C447C] to-[#185FA5]",
  },
  {
    icon: "📬",
    title: "Unified Inbox",
    desc: "All resident emails in one place. Reply, link to cases, and send from your own @clearmycase domain.",
    gradient: "from-[#185FA5] to-[#22C896]",
  },
  {
    icon: "🗺️",
    title: "Field Reporting",
    desc: "Log issues during ward walkabouts from your phone — photo, GPS location, instant case creation.",
    gradient: "from-[#1D9E75] to-[#22C896]",
  },
  {
    icon: "🔒",
    title: "GDPR Built-in",
    desc: "Consent management, Subject Access Requests, data retention, and audit logs — your legal obligations handled.",
    gradient: "from-[#0C447C] to-[#1D9E75]",
  },
  {
    icon: "📊",
    title: "Analytics & Insights",
    desc: "See your ward's top issues, resolution times, and staff workload at a glance. Monthly PDF reports included.",
    gradient: "from-[#185FA5] to-[#0C447C]",
  },
];

const howItWorksSteps = [
  {
    num: "01",
    title: "Set up your office",
    desc: "Configure your ward details, add your team, and customise case categories for your specific area.",
  },
  {
    num: "02",
    title: "Share your resident portal",
    desc: "Give residents the link — they register, submit complaints, and track their case without calling your office.",
  },
  {
    num: "03",
    title: "Manage everything in one place",
    desc: "Cases, emails, field reports, and analytics — all in your office portal. Never miss a case again.",
  },
];

const comparisonRows = [
  { feature: "Built for ward councillors",    us: { val: "Yes",            ok: true  }, them: { val: "Built for MPs",      ok: false } },
  { feature: "Resident self-service portal",  us: { val: "Included",       ok: true  }, them: { val: "Not available",      ok: false } },
  { feature: "Mobile PWA — no app needed",    us: { val: "Yes",            ok: true  }, them: { val: "No",                 ok: false } },
  { feature: "GDPR tools built in",           us: { val: "Full suite",     ok: true  }, them: { val: "Not mentioned",      ok: false } },
  { feature: "Field reporting from mobile",   us: { val: "Yes",            ok: true  }, them: { val: "No",                 ok: false } },
  { feature: "Ward-level workflows",          us: { val: "Yes",            ok: true  }, them: { val: "Generic",            ok: false } },
  { feature: "UK data residency guaranteed",  us: { val: "London servers", ok: true  }, them: { val: "Not guaranteed",     ok: null  } },
  { feature: "Monthly cost after year 1",     us: { val: "~£50/mo infra", ok: true  }, them: { val: "£106.25/month",      ok: false } },
  { feature: "Setup fee",                     us: { val: "None",           ok: true  }, them: { val: "£550",               ok: false } },
  { feature: "Data ownership",                us: { val: "You own it",     ok: true  }, them: { val: "Their servers",      ok: false } },
];

const testimonials = [
  {
    quote: "As a newly elected councillor I was overwhelmed by emails and case requests. ClearMyCase gave me a professional system from day one — and my residents love being able to track their own cases.",
    name: "Councillor Sarah Ahmed",
    role: "East Midlands Ward",
    initials: "SA",
    gradient: "from-[#185FA5] to-[#0C447C]",
  },
  {
    quote: "The GDPR compliance tools alone are worth it. I used to worry about how I was storing constituent data. Now everything is handled properly and I have an audit trail.",
    name: "Councillor James Okafor",
    role: "London Borough",
    initials: "JO",
    gradient: "from-[#1D9E75] to-[#0F6E56]",
  },
  {
    quote: "The field reporting feature is brilliant. I log issues during my Friday walkabout directly from my phone, and they go straight into the system. Game changer.",
    name: "Councillor Priya Sharma",
    role: "Yorkshire Ward",
    initials: "PS",
    gradient: "from-[#0C447C] to-[#185FA5]",
  },
];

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

/* ── Icons ─────────────────────────────────────────────────── */

function CheckIcon() {
  return (
    <svg
      className="w-4 h-4 text-[#1D9E75] shrink-0"
      fill="none"
      viewBox="0 0 20 20"
      aria-hidden="true"
    >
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

function YesIcon() {
  return (
    <span
      className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50"
      aria-label="Yes"
    >
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 20 20" aria-hidden="true">
        <path
          className="check-animated"
          stroke="#1D9E75"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          d="M5 10l4 4 6-6"
          strokeDasharray="24"
        />
      </svg>
    </span>
  );
}

function NoIcon() {
  return (
    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-50" aria-label="No">
      <svg className="w-3.5 h-3.5 text-red-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
      </svg>
    </span>
  );
}

function WarnIcon() {
  return (
    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-50 text-amber-500" aria-label="Warning">
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
      </svg>
    </span>
  );
}

/* ── Page ───────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      {/* ============================================================
          HERO — dark gradient mesh
      ============================================================ */}
      <section
        className="relative overflow-hidden bg-gradient-hero pt-10 pb-24 lg:pt-16 lg:pb-32"
        aria-labelledby="hero-heading"
      >
        {/* Animated mesh blobs */}
        <div className="hero-blob-blue" aria-hidden="true" />
        <div className="hero-blob-green" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left: copy */}
            <div>
              {/* Badge — glass + live pulse */}
              <div className="anim-hero-badge inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass mb-6">
                <span
                  className="w-2 h-2 rounded-full bg-[#22C896] animate-dot-pulse shrink-0"
                  aria-hidden="true"
                />
                <span className="text-sm text-white font-medium">
                  Built specifically for UK ward councillors
                </span>
              </div>

              {/* Headline */}
              <h1
                id="hero-heading"
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6 anim-hero-h1"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                The{" "}
                <span className="text-gradient-blue-green">smarter</span>{" "}
                way to{" "}
                <span className="text-white">serve your ward.</span>
              </h1>

              {/* Subheadline */}
              <p className="text-lg sm:text-xl text-white/70 leading-relaxed mb-8 max-w-lg anim-hero-sub">
                ClearMyCase gives newly elected UK ward councillors a
                professional case management platform — with a resident portal,
                GDPR compliance, and mobile field reporting built in from day
                one.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8 anim-hero-ctas">
                <Link
                  href="/contact"
                  className="btn-shimmer inline-flex items-center justify-center px-6 py-3.5 bg-white text-[#185FA5] font-bold rounded-xl hover:bg-[#EEF5FD] hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 shadow-glow text-base"
                  style={{ fontFamily: "var(--font-jakarta)" }}
                >
                  Book a free demo
                  <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/features"
                  className="inline-flex items-center justify-center px-6 py-3.5 glass rounded-xl text-white font-semibold hover:bg-white/20 transition-all duration-200 text-base"
                  style={{ fontFamily: "var(--font-jakarta)" }}
                >
                  See all features
                </Link>
              </div>

              {/* Trust badges — frosted glass pills */}
              <div className="flex flex-wrap gap-2.5 anim-hero-trust">
                {[
                  { icon: "🔒", label: "UK GDPR Compliant" },
                  { icon: "🇬🇧", label: "Data stored in UK" },
                  { icon: "📱", label: "Works on mobile" },
                  { icon: "✅", label: "No setup fee" },
                ].map((badge) => (
                  <div
                    key={badge.label}
                    className="flex items-center gap-1.5 text-sm text-white/80 glass rounded-full px-3 py-1.5"
                  >
                    <span aria-hidden="true">{badge.icon}</span>
                    <span>{badge.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: dashboard illustration — floats */}
            <AnimatedSection delay={200}>
              <HeroDashboard />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ============================================================
          SOCIAL PROOF MARQUEE
      ============================================================ */}
      <MarqueeStrip />

      {/* ============================================================
          PROBLEM SECTION
      ============================================================ */}
      <section className="py-20 lg:py-28 bg-[#F8F7F3]" aria-labelledby="problem-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4"
                id="problem-heading"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                Sound familiar?
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {painPoints.map((point, i) => (
              <AnimatedSection key={point.title} delay={i * 100}>
                <div className="relative bg-white rounded-2xl p-6 border-l-4 border-[#185FA5] border-t border-r border-b border-t-[#E2E0D8] border-r-[#E2E0D8] border-b-[#E2E0D8] card-hover shadow-card h-full overflow-hidden">
                  {/* Subtle top accent */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-none"
                    style={{ background: "linear-gradient(90deg, #185FA5 0%, transparent 100%)" }}
                    aria-hidden="true"
                  />
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#EEF5FD] mb-4">
                    <span className="text-xl" aria-hidden="true">{point.icon}</span>
                  </div>
                  <h3
                    className="text-lg font-bold text-[#1A1A2E] mb-3"
                    style={{ fontFamily: "var(--font-jakarta)" }}
                  >
                    {point.title}
                  </h3>
                  <p className="text-[#6B6B6B] leading-relaxed text-sm">{point.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={300}>
            <div className="mt-10">
              <div className="bg-[#185FA5] rounded-2xl p-6 text-center">
                <p className="text-white text-lg leading-relaxed max-w-2xl mx-auto">
                  ClearMyCase was built to solve every one of these —{" "}
                  <strong className="text-[#22C896]">
                    specifically for UK ward councillors.
                  </strong>
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          FEATURES OVERVIEW
      ============================================================ */}
      <section
        className="py-20 lg:py-28 bg-white"
        aria-labelledby="features-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-14">
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4"
                id="features-heading"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                Everything your office needs
              </h2>
              <p className="text-lg text-[#6B6B6B] max-w-xl mx-auto">
                One platform. Two portals. Complete constituency management.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <AnimatedSection key={feat.title} delay={i * 80}>
                <div className="bg-gradient-card rounded-2xl p-6 border border-[#E2E0D8] card-hover shadow-card h-full group">
                  {/* Gradient icon wrapper */}
                  <div
                    className={`inline-flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br ${feat.gradient} mb-4 icon-glow-hover transition-all duration-200`}
                  >
                    <span className="text-xl" aria-hidden="true">{feat.icon}</span>
                  </div>
                  <h3
                    className="text-base font-bold text-[#1A1A2E] mb-2"
                    style={{ fontFamily: "var(--font-jakarta)" }}
                  >
                    {feat.title}
                  </h3>
                  <p className="text-sm text-[#6B6B6B] leading-relaxed">{feat.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={500}>
            <div className="mt-10 text-center">
              <Link
                href="/features"
                className="inline-flex items-center gap-2 text-[#185FA5] font-semibold hover:gap-3 transition-all"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                Explore all features
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          HOW IT WORKS PREVIEW
      ============================================================ */}
      <section
        className="py-20 lg:py-28 bg-[#F8F7F3]"
        aria-labelledby="how-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-14">
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4"
                id="how-heading"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                Up and running in minutes
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connector dashes */}
            <div
              className="hidden md:block absolute top-10 left-[calc(16.66%+2rem)] right-[calc(16.66%+2rem)] h-px"
              style={{
                backgroundImage: "repeating-linear-gradient(90deg, #185FA5 0, #185FA5 8px, transparent 8px, transparent 20px)",
                opacity: 0.35,
              }}
              aria-hidden="true"
            />

            {howItWorksSteps.map((step, i) => (
              <AnimatedSection key={step.num} delay={i * 150}>
                <div className="relative text-center md:text-left">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-card mb-6 relative z-10">
                    <span className="text-2xl step-number-gradient">{step.num}</span>
                  </div>
                  <h3
                    className="text-lg font-bold text-[#1A1A2E] mb-3"
                    style={{ fontFamily: "var(--font-jakarta)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#6B6B6B] leading-relaxed">{step.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={450}>
            <div className="mt-10 text-center">
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 text-[#185FA5] font-semibold hover:gap-3 transition-all"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                See the full walkthrough
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          COMPARISON TABLE
      ============================================================ */}
      <section
        className="py-20 lg:py-28 bg-white"
        aria-labelledby="compare-heading"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4"
                id="compare-heading"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                ClearMyCase vs the alternative
              </h2>
              <p className="text-[#6B6B6B] max-w-xl mx-auto">
                See how we compare to existing solutions like CaseworkerMP.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="bg-white rounded-2xl border border-[#E2E0D8] overflow-hidden shadow-card">
              {/* Header */}
              <div className="grid grid-cols-3 border-b border-[#E2E0D8]">
                <div className="p-4 text-sm font-semibold text-[#6B6B6B] bg-[#F8F7F3]" style={{ fontFamily: "var(--font-jakarta)" }}>
                  Feature
                </div>
                <div className="p-4 text-center bg-gradient-hero">
                  <div className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-jakarta)" }}>
                    ClearMyCase
                  </div>
                  <div className="text-xs text-white/60 mt-0.5">Ward-native</div>
                </div>
                <div className="p-4 text-center bg-[#F8F7F3]">
                  <div className="text-sm font-semibold text-[#6B6B6B]" style={{ fontFamily: "var(--font-jakarta)" }}>
                    CaseworkerMP
                  </div>
                  <div className="text-xs text-[#6B6B6B] mt-0.5">Generic</div>
                </div>
              </div>

              {/* Rows */}
              {comparisonRows.map((row, i) => (
                <div
                  key={row.feature}
                  className={`grid grid-cols-3 border-b border-[#E2E0D8] last:border-0 hover:bg-[#EEF5FD]/30 transition-colors duration-150 ${
                    i % 2 === 0 ? "" : "bg-[#F8F7F3]/40"
                  }`}
                >
                  <div className="p-4 text-sm text-[#1A1A2E] flex items-center font-medium">
                    {row.feature}
                  </div>
                  <div className="p-4 bg-[#EEF5FD]/30 flex items-center justify-center gap-2">
                    <YesIcon />
                    <span className="text-xs text-[#1D9E75] font-semibold hidden sm:block">
                      {row.us.val}
                    </span>
                  </div>
                  <div className="p-4 flex items-center justify-center gap-2">
                    {row.them.ok === true  ? <YesIcon />  :
                     row.them.ok === false ? <NoIcon />   :
                                            <WarnIcon />}
                    <span className="text-xs text-[#6B6B6B] hidden sm:block">
                      {row.them.val}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          TESTIMONIALS
      ============================================================ */}
      <section
        className="py-20 lg:py-28 bg-[#F8F7F3]"
        aria-labelledby="testimonials-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2
                className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4"
                id="testimonials-heading"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                Built for people like you
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 120}>
                <figure className="bg-white rounded-2xl p-6 border border-[#E2E0D8] card-hover shadow-card h-full flex flex-col relative overflow-hidden">
                  {/* Quote mark backdrop */}
                  <div
                    className="absolute top-4 right-4 text-6xl text-[#185FA5]/8 font-serif leading-none select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </div>

                  {/* Stars */}
                  <div className="flex gap-0.5 mb-4" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <svg
                        key={j}
                        className="w-4 h-4 text-amber-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  <blockquote className="text-[#1A1A2E] text-sm leading-relaxed flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  <figcaption className="mt-4 flex items-center gap-3 pt-4 border-t border-[#E2E0D8]">
                    <div
                      className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center shrink-0`}
                      aria-hidden="true"
                    >
                      <span className="text-xs font-bold text-white">{t.initials}</span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#1A1A2E]" style={{ fontFamily: "var(--font-jakarta)" }}>
                        {t.name}
                      </div>
                      <div className="text-xs text-[#6B6B6B]">{t.role}</div>
                    </div>
                  </figcaption>
                </figure>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          PRICING PREVIEW
      ============================================================ */}
      <section
        className="py-20 lg:py-28 bg-white"
        aria-labelledby="pricing-preview-heading"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#1A1A2E] mb-4"
              id="pricing-preview-heading"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Simple, honest pricing
            </h2>
            <p className="text-[#6B6B6B] mb-10">
              One plan. Everything included. No hidden costs.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={150}>
            <div className="bg-gradient-hero rounded-2xl overflow-hidden shadow-[0_32px_64px_rgba(6,30,56,0.30)] relative">
              {/* Badge */}
              <div className="relative z-10 bg-[#22C896] text-white text-sm font-bold px-4 py-2 text-center" style={{ fontFamily: "var(--font-jakarta)" }}>
                ✨ Most Popular — Everything Included
              </div>

              {/* Background blobs for pricing card */}
              <div
                className="absolute bottom-0 right-0 w-64 h-64 rounded-full opacity-20"
                style={{ background: "radial-gradient(circle, #22C896 0%, transparent 70%)", filter: "blur(40px)" }}
                aria-hidden="true"
              />

              <div className="relative z-10 p-8">
                <div className="flex items-end justify-center gap-2 mb-2">
                  <span className="text-5xl font-extrabold text-white" style={{ fontFamily: "var(--font-jakarta)" }}>
                    £99
                  </span>
                  <span className="text-white/60 mb-2">/month</span>
                </div>
                <p className="text-sm text-white/60 mb-8">
                  or <strong className="text-[#22C896]">£79/month</strong>{" "}
                  billed annually
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-left">
                  {pricingFeatures.map((feat) => (
                    <div key={feat} className="flex items-center gap-2.5">
                      <CheckIcon />
                      <span className="text-sm text-white/90">{feat}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className="btn-shimmer block w-full text-center px-6 py-3.5 bg-white text-[#185FA5] font-bold rounded-xl hover:bg-[#EEF5FD] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-glow"
                  style={{ fontFamily: "var(--font-jakarta)" }}
                >
                  Book a free demo
                </Link>

                <p className="mt-4 text-xs text-white/40 text-center">
                  Infrastructure costs (approx. £50/month) billed directly to
                  you at cost — no markup.
                </p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={300}>
            <div className="mt-6">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 text-[#185FA5] font-semibold text-sm hover:gap-3 transition-all"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                See full pricing details & FAQ
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          CTA SECTION
      ============================================================ */}
      <section
        className="py-20 lg:py-28 bg-gradient-hero relative overflow-hidden"
        aria-labelledby="cta-heading"
      >
        {/* CSS floating particles */}
        <div className="cta-particles" aria-hidden="true">
          <div className="cta-particle" />
          <div className="cta-particle" />
          <div className="cta-particle" />
          <div className="cta-particle" />
          <div className="cta-particle" />
          <div className="cta-particle" />
        </div>

        {/* Gradient blobs */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 15% 50%, rgba(24,95,165,0.6) 0%, transparent 50%), radial-gradient(ellipse at 85% 50%, rgba(29,158,117,0.5) 0%, transparent 50%)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6"
              id="cta-heading"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Ready to serve your ward
              <br />
              the{" "}
              <span className="text-gradient-blue-green">modern way</span>?
            </h2>
            <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
              Book a free 30-minute demo and we&apos;ll set up your office portal
              and resident portal the same day.
            </p>

            <Link
              href="/contact"
              className="btn-shimmer inline-flex items-center justify-center px-8 py-4 bg-white text-[#185FA5] font-bold rounded-xl hover:bg-[#EEF5FD] hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 shadow-glow text-lg"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Book your free demo
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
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
