import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "../components/AnimatedSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "NoonTechStudio built ClearMyCase to make UK local democracy more effective — giving ward councillors the professional tools they deserve.",
};

const values = [
  {
    icon: "🔒",
    title: "Privacy First",
    desc: "We treat resident data with the seriousness it deserves. GDPR isn't a checkbox — it's a commitment to the people who trust their councillor with sensitive information.",
    gradient: "from-[#185FA5] to-[#0C447C]",
  },
  {
    icon: "🏛️",
    title: "Transparency",
    desc: "Honest pricing. No hidden fees. No long contracts. We publish what we charge and why.",
    gradient: "from-[#0C447C] to-[#1D9E75]",
  },
  {
    icon: "⚖️",
    title: "Accountability",
    desc: "We're accountable to the councillors who use us. If something isn't working, we fix it — fast.",
    gradient: "from-[#1D9E75] to-[#22C896]",
  },
];

export default function AboutPage() {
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
              <span className="text-sm text-white font-medium">NoonTechStudio</span>
            </div>
            <h1
              className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight mb-6"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Built by developers,{" "}
              <span className="text-gradient-blue-green">for democracy.</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
              We believe local democracy works better when councillors have the
              right tools. ClearMyCase exists to make that happen.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          OUR STORY
      ============================================================ */}
      <section className="py-16 lg:py-24 bg-white" aria-labelledby="story-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            <AnimatedSection>
              <div>
                <h2
                  id="story-heading"
                  className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] mb-4"
                  style={{ fontFamily: "var(--font-jakarta)" }}
                >
                  We saw a gap. We built the solution.
                </h2>
                <p className="text-[#6B6B6B] leading-relaxed mb-4">
                  When a friend stood as a ward councillor in the 2024 local
                  elections, we watched them struggle with the same problems every
                  new councillor faces — emails everywhere, no case tracking,
                  residents calling the mobile at all hours, and no clear way to
                  demonstrate the work being done.
                </p>
                <p className="text-[#6B6B6B] leading-relaxed">
                  We spent six months building the solution we wished existed.
                  ClearMyCase is the result: a purpose-built platform for UK ward
                  councillors that handles the administration so you can focus on
                  representing your residents.
                </p>
              </div>
            </AnimatedSection>

            {/* Stat card */}
            <AnimatedSection delay={150}>
              <div className="bg-[#F8F7F3] rounded-2xl border border-[#E2E0D8] shadow-card p-8">
                <div className="grid grid-cols-2 gap-6 mb-6">
                  {[
                    { stat: "6 months",  label: "in development"       },
                    { stat: "2024",      label: "founding year"         },
                    { stat: "100%",      label: "UK data residency"     },
                    { stat: "Same day",  label: "average setup time"    },
                  ].map((item) => (
                    <div key={item.label} className="text-center">
                      <div
                        className="text-2xl font-extrabold mb-1 step-number-gradient"
                        style={{ fontFamily: "var(--font-jakarta)" }}
                      >
                        {item.stat}
                      </div>
                      <div className="text-xs text-[#6B6B6B]">{item.label}</div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#E2E0D8] pt-5">
                  <blockquote className="text-sm text-[#1A1A2E] leading-relaxed italic border-l-4 border-[#185FA5] pl-4">
                    &ldquo;We couldn&apos;t find a platform built for the realities
                    of ward councillor work. So we built one.&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 text-xs text-[#6B6B6B] pl-4">
                    — NoonTechStudio, founders of ClearMyCase
                  </figcaption>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ============================================================
          MISSION STATEMENT
      ============================================================ */}
      <section className="py-16 lg:py-24 bg-[#F8F7F3]" aria-labelledby="mission-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative bg-white rounded-2xl shadow-card px-8 py-10 sm:px-12 sm:py-14 overflow-hidden border border-[#E2E0D8]">
              {/* Blue left border accent */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1.5 rounded-l-2xl"
                style={{ background: "linear-gradient(180deg, #185FA5 0%, #22C896 100%)" }}
                aria-hidden="true"
              />
              <span className="block text-6xl text-[#185FA5]/15 font-serif leading-none mb-4 select-none" aria-hidden="true">
                &ldquo;
              </span>
              <h2
                id="mission-heading"
                className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#1A1A2E] leading-snug"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                Our mission is to make local democracy more effective. When ward
                councillors can manage their caseload professionally, residents get
                better outcomes, councils become more responsive, and local
                government earns trust.
              </h2>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          VALUES
      ============================================================ */}
      <section className="py-16 lg:py-24 bg-white" aria-labelledby="values-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2
                id="values-heading"
                className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] mb-3"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                What we stand for
              </h2>
              <p className="text-[#6B6B6B] max-w-xl mx-auto">
                Three principles that guide every decision we make.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 100}>
                <div className="bg-gradient-card rounded-2xl border border-[#E2E0D8] p-6 card-hover shadow-card h-full">
                  {/* Gradient icon wrapper */}
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${value.gradient} mb-5 icon-glow-hover transition-all duration-200`}
                  >
                    <span className="text-2xl" aria-hidden="true">{value.icon}</span>
                  </div>
                  <h3
                    className="text-lg font-bold text-[#1A1A2E] mb-3"
                    style={{ fontFamily: "var(--font-jakarta)" }}
                  >
                    {value.title}
                  </h3>
                  <p className="text-sm text-[#6B6B6B] leading-relaxed">{value.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          TEAM / STUDIO
      ============================================================ */}
      <section className="py-16 lg:py-24 bg-[#F8F7F3]" aria-labelledby="team-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="bg-white rounded-2xl border border-[#E2E0D8] shadow-card p-8 sm:p-10">
              <h2
                id="team-heading"
                className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] mb-2"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                NoonTechStudio
              </h2>
              <p className="text-sm font-semibold mb-5 step-number-gradient">
                The company behind ClearMyCase
              </p>
              <p className="text-[#6B6B6B] leading-relaxed mb-5">
                We&apos;re a small UK-based software studio focused on tools that
                make a real difference. ClearMyCase is our flagship product for
                local government. We believe technology should serve democracy, not
                complicate it.
              </p>
              <p className="text-[#6B6B6B] leading-relaxed">
                We work closely with the councillors who use our platform — their
                feedback shapes every feature. If you have a suggestion or a
                problem, you talk directly to the people who build it.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          UK-BASED
      ============================================================ */}
      <section className="py-16 lg:py-24 bg-white" aria-labelledby="uk-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row gap-8 items-start bg-[#F8F7F3] rounded-2xl border border-[#E2E0D8] shadow-card p-8">
              <div className="shrink-0 flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#185FA5] to-[#0C447C] text-3xl">
                🇬🇧
              </div>
              <div>
                <h2
                  id="uk-heading"
                  className="text-2xl sm:text-3xl font-bold text-[#1A1A2E] mb-5"
                  style={{ fontFamily: "var(--font-jakarta)" }}
                >
                  Built and hosted in the UK
                </h2>
                <ul className="space-y-3">
                  {[
                    "Development team based in the UK",
                    "All data stored in UK data centres (London region)",
                    "Subject to UK law and UK GDPR",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-[#1D9E75] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-[#6B6B6B] text-sm leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedSection>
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
              Want to see it in action?
            </h2>
            <p className="text-white/70 mb-8 text-lg">
              Book a free 30-minute demo and we&apos;ll set up your office portal
              the same day. No commitment required.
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
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
