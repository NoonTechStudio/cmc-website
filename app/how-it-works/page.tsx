import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "../components/AnimatedSection";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "ClearMyCase is simple to set up and powerful to use. Up and running the same day — no technical knowledge required. Learn how it works for councillors and residents.",
  alternates: { canonical: "/how-it-works" },
};

/* ─────────────────────────────────────────────────────────────
   Data
───────────────────────────────────────────────────────────── */

const councillorSteps = [
  {
    num: "01",
    title: "Create your office",
    body: "Sign up, add your ward name and council details. Takes 5 minutes.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Invite your team",
    body: "Add caseworkers and staff with role-based permissions.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Set up case categories",
    body: "Customise issue types for your ward (roads, planning, environment, etc.)",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Share your resident portal",
    body: "One link for residents to submit complaints and track cases.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Start managing cases",
    body: "Cases flow in automatically. Assign, update, resolve. Never miss a deadline.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
];

const residentSteps = [
  {
    num: "01",
    title: "Visit the resident portal",
    body: "Access via any browser, mobile or desktop. No app download.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Register with GDPR consent",
    body: "Simple registration with clear data use consent.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Submit complaint with photo",
    body: "Describe the issue, attach a photo, and confirm the location.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Track case in real time",
    body: "See exactly what stage their case is at.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    num: "05",
    title: "Receive updates by email",
    body: "Automatic email notifications when the case is updated.",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const faqs = [
  {
    question: "How long does setup take?",
    answer: "Same day. We configure everything during the demo call — your office portal, resident portal, case categories, and email inbox are all ready before the call ends.",
  },
  {
    question: "Do I need technical knowledge?",
    answer: "No. If you can use email, you can use ClearMyCase. The interface is built to be intuitive for councillors and caseworkers, not developers.",
  },
  {
    question: "Can residents use it on their phone?",
    answer: "Yes. The resident portal is a mobile-first Progressive Web App (PWA). It loads instantly in any browser — no app store download required.",
  },
];

/* ─────────────────────────────────────────────────────────────
   Step list
───────────────────────────────────────────────────────────── */

interface StepListProps {
  steps: typeof councillorSteps;
  accentColor: string;
  accentBg: string;
}

function StepList({ steps, accentColor, accentBg }: StepListProps) {
  return (
    <ol className="relative" aria-label="Steps">
      {steps.map((step, i) => (
        <AnimatedSection key={step.num} delay={i * 100}>
          <li className="flex gap-6">
            {/* Indicator */}
            <div className="flex flex-col items-center shrink-0">
              {/* Numbered badge — gradient */}
              <div
                className="relative z-10 flex items-center justify-center w-14 h-14 rounded-2xl shadow-card border border-white"
                style={{ background: `linear-gradient(135deg, ${accentColor}22 0%, ${accentColor}08 100%)` }}
              >
                <span
                  className="text-xl font-extrabold leading-none"
                  style={{
                    fontFamily: "var(--font-jakarta)",
                    background: `linear-gradient(135deg, ${accentColor} 0%, #22C896 100%)`,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {step.num}
                </span>
              </div>
              {/* Dashed vertical connector */}
              {i < steps.length - 1 && (
                <div
                  className="w-px flex-1 mt-2 mb-2 min-h-[2rem]"
                  style={{
                    backgroundImage: `repeating-linear-gradient(180deg, ${accentColor}40 0, ${accentColor}40 6px, transparent 6px, transparent 14px)`,
                  }}
                  aria-hidden="true"
                />
              )}
            </div>

            {/* Content */}
            <div className={`pb-8 ${i === steps.length - 1 ? "pb-0" : ""}`}>
              <div
                className="inline-flex items-center gap-1.5 mb-2 px-2.5 py-1 rounded-full text-xs font-semibold"
                style={{ backgroundColor: `${accentColor}18`, color: accentColor }}
              >
                <span style={{ color: accentColor }}>{step.icon}</span>
                Step {step.num}
              </div>
              <h3
                className="text-lg font-bold text-[#1A1A2E] mb-1.5 leading-snug"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                {step.title}
              </h3>
              <p className="text-[#6B6B6B] text-sm leading-relaxed max-w-md">{step.body}</p>
            </div>
          </li>
        </AnimatedSection>
      ))}
    </ol>
  );
}

/* ─────────────────────────────────────────────────────────────
   Section heading
───────────────────────────────────────────────────────────── */

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  body?: string;
  accentColor: string;
}

function SectionHeading({ eyebrow, title, body, accentColor }: SectionHeadingProps) {
  return (
    <div className="mb-10">
      <div
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
        style={{ backgroundColor: `${accentColor}18`, color: accentColor }}
      >
        <div className="w-1.5 h-1.5 rounded-full animate-dot-pulse" style={{ backgroundColor: accentColor }} aria-hidden="true" />
        {eyebrow}
      </div>
      <h2
        className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A2E] mb-3 leading-tight"
        style={{ fontFamily: "var(--font-jakarta)" }}
      >
        {title}
      </h2>
      {body && <p className="text-[#6B6B6B] text-lg leading-relaxed max-w-lg">{body}</p>}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mockups
───────────────────────────────────────────────────────────── */

function CouncillorDashboardPreview() {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E0D8] shadow-hover overflow-hidden w-full max-w-md mx-auto animate-float">
      <div className="px-4 py-3 flex items-center justify-between" style={{ background: "linear-gradient(90deg, #061E38 0%, #185FA5 100%)" }}>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-white/20 flex items-center justify-center">
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <span className="text-white text-xs font-semibold">Office Portal</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
            <span className="text-white text-xs font-bold">SA</span>
          </div>
          <span className="text-white/80 text-xs">Councillor Ahmed</span>
        </div>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            { label: "Open",       value: "12", color: "text-amber-600",  bg: "bg-amber-50"   },
            { label: "In Progress",value: "8",  color: "text-[#185FA5]",  bg: "bg-[#EEF5FD]"  },
            { label: "Resolved",   value: "47", color: "text-[#1D9E75]",  bg: "bg-emerald-50" },
          ].map((s) => (
            <div key={s.label} className={`${s.bg} rounded-xl p-2.5 text-center border border-[#E2E0D8]`}>
              <div className={`text-xl font-extrabold ${s.color}`} style={{ fontFamily: "var(--font-jakarta)" }}>{s.value}</div>
              <div className="text-xs text-[#6B6B6B]">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          {[
            { id: "#1044", title: "Broken street light, High St",  status: "Open",        statusColor: "text-amber-600 bg-amber-50"   },
            { id: "#1043", title: "Pavement repair request",        status: "In Progress", statusColor: "text-[#185FA5] bg-[#EEF5FD]"  },
            { id: "#1042", title: "Fly-tipping — Park Lane",        status: "Resolved",    statusColor: "text-[#1D9E75] bg-emerald-50" },
          ].map((c) => (
            <div key={c.id} className="flex items-center justify-between bg-[#F8F7F3] rounded-xl px-3 py-2.5 border border-[#E2E0D8] hover:bg-[#EEF5FD] transition-colors">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xs text-[#6B6B6B] shrink-0">{c.id}</span>
                <span className="text-xs font-medium text-[#1A1A2E] truncate">{c.title}</span>
              </div>
              <span className={`text-xs font-semibold rounded-full px-2 py-0.5 shrink-0 ml-2 ${c.statusColor}`}>{c.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResidentPortalPreview() {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E0D8] shadow-hover overflow-hidden w-full max-w-md mx-auto animate-float" style={{ animationDelay: "-2s" }}>
      <div className="px-4 py-3 flex items-center justify-between" style={{ background: "linear-gradient(90deg, #0F6E56 0%, #1D9E75 100%)" }}>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-white/20 flex items-center justify-center">
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <span className="text-white text-xs font-semibold">Resident Portal</span>
        </div>
        <div className="text-white/70 text-xs">northward.clearmycase.co.uk</div>
      </div>
      <div className="p-4">
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-4 flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1D9E75] to-[#0F6E56] flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <div className="text-xs font-bold text-[#1A1A2E]">Case #289 update received</div>
            <div className="text-xs text-[#6B6B6B]">Your report has been forwarded to Highways. Expected response: 5 days.</div>
          </div>
        </div>
        <div className="text-xs font-semibold text-[#1A1A2E] mb-2">Report a new issue</div>
        <div className="space-y-2">
          {["Issue type", "Description"].map((label) => (
            <div key={label} className="bg-[#F8F7F3] border border-[#E2E0D8] rounded-xl px-3 py-2.5">
              <div className="text-xs text-[#6B6B6B]">{label}</div>
              <div className="text-xs text-[#6B6B6B] mt-0.5">{label === "Issue type" ? "Select…" : "What's the problem?"}</div>
            </div>
          ))}
          <div className="border border-dashed border-[#1D9E75]/40 rounded-xl px-3 py-3 flex items-center gap-2 bg-emerald-50/50">
            <svg className="w-4 h-4 text-[#1D9E75]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-xs text-[#1D9E75] font-medium">Add a photo</span>
          </div>
        </div>
        <button className="mt-3 w-full text-white text-xs font-bold rounded-xl py-2.5" style={{ background: "linear-gradient(90deg, #1D9E75 0%, #22C896 100%)" }}>
          Submit complaint →
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────────── */

export default function HowItWorksPage() {
  return (
    <>
      {/* ============================================================
          HERO
      ============================================================ */}
      <section className="relative overflow-hidden bg-gradient-hero pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="hero-blob-blue" aria-hidden="true" />
        <div className="hero-blob-green" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-6">
              <span className="w-2 h-2 rounded-full bg-[#22C896] animate-dot-pulse" aria-hidden="true" />
              <span className="text-sm text-white font-medium">How it works</span>
            </div>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-5"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Simple to set up.{" "}
              <span className="text-gradient-blue-green">Powerful to use.</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              Up and running the same day — no technical knowledge required.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              {[
                { href: "#councillor", label: "For the councillor", color: "text-[#AED0F5]" },
                { href: "#resident",   label: "For residents",      color: "text-[#22C896]"  },
                { href: "#faq",        label: "FAQs",               color: "text-white/70"   },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-semibold hover:bg-white/20 transition-colors"
                  style={{ color: "white", fontFamily: "var(--font-jakarta)" }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          SECTION 1 — FOR THE COUNCILLOR
      ============================================================ */}
      <section id="councillor" className="py-20 lg:py-28 bg-white scroll-mt-20" aria-labelledby="councillor-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
            <div>
              <AnimatedSection>
                <SectionHeading
                  eyebrow="For the councillor"
                  title="Your office, set up in minutes"
                  body="From sign-up to managing live cases — same day, no technical help needed."
                  accentColor="#185FA5"
                />
              </AnimatedSection>
              <StepList steps={councillorSteps} accentColor="#185FA5" accentBg="#EEF5FD" />
            </div>
            <AnimatedSection delay={200}>
              <div className="lg:sticky lg:top-28 flex justify-center">
                <CouncillorDashboardPreview />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2 — FOR RESIDENTS
      ============================================================ */}
      <section id="resident" className="py-20 lg:py-28 bg-[#F8F7F3] scroll-mt-20" aria-labelledby="resident-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
            <AnimatedSection delay={200}>
              <div className="order-last lg:order-first lg:sticky lg:top-28 flex justify-center">
                <ResidentPortalPreview />
              </div>
            </AnimatedSection>
            <div>
              <AnimatedSection>
                <SectionHeading
                  eyebrow="For residents"
                  title="Easy for anyone to use"
                  body="Residents can report issues and stay informed — all from their phone, no app required."
                  accentColor="#1D9E75"
                />
              </AnimatedSection>
              <StepList steps={residentSteps} accentColor="#1D9E75" accentBg="#D1FAE5" />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3 — FAQ
      ============================================================ */}
      <section id="faq" className="py-20 lg:py-28 bg-white scroll-mt-20" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EEF5FD] border border-[#185FA5]/20 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#185FA5]" aria-hidden="true" />
                <span className="text-sm text-[#185FA5] font-medium">Quick answers</span>
              </div>
              <h2
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A2E] leading-tight"
                id="faq-heading"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                Common questions
              </h2>
            </div>
          </AnimatedSection>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <AnimatedSection key={faq.question} delay={i * 100}>
                <div className="bg-[#F8F7F3] rounded-2xl border border-[#E2E0D8] p-6 hover:border-[#185FA5]/30 hover:shadow-card transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5" style={{ background: "linear-gradient(135deg, #185FA5 0%, #0C447C 100%)" }}>
                      <span className="text-white text-xs font-bold" style={{ fontFamily: "var(--font-jakarta)" }}>Q</span>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#1A1A2E] mb-2 leading-snug" style={{ fontFamily: "var(--font-jakarta)" }}>
                        {faq.question}
                      </h3>
                      <p className="text-[#6B6B6B] text-sm leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          CTA
      ============================================================ */}
      <section className="py-20 lg:py-28 bg-gradient-hero relative overflow-hidden" aria-labelledby="hiw-cta-heading">
        <div className="cta-particles" aria-hidden="true">
          <div className="cta-particle" /><div className="cta-particle" />
          <div className="cta-particle" /><div className="cta-particle" />
          <div className="cta-particle" /><div className="cta-particle" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight"
              id="hiw-cta-heading"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              See it live in 30 minutes
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
              Book a free demo and we&apos;ll walk through every step with you —
              and set up your office the same day.
            </p>
            <Link
              href="/contact"
              className="btn-shimmer inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#185FA5] font-bold rounded-xl hover:bg-[#EEF5FD] hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 shadow-glow text-base"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Book your free demo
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
