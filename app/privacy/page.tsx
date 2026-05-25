import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "ClearMyCase Privacy Policy — how we collect, use, and protect your data in compliance with UK GDPR.",
};

const sections = [
  { id: "who-we-are", label: "Who we are" },
  { id: "what-data-we-collect", label: "What data we collect" },
  { id: "how-we-use-your-data", label: "How we use your data" },
  { id: "legal-basis", label: "Legal basis for processing" },
  { id: "data-storage-and-security", label: "Data storage and security" },
  { id: "data-retention", label: "Data retention" },
  { id: "your-rights", label: "Your rights" },
  { id: "cookies", label: "Cookies" },
  { id: "third-party-processors", label: "Third-party processors" },
  { id: "changes-to-policy", label: "Changes to this policy" },
  { id: "contact-us", label: "Contact us" },
];

export default function PrivacyPage() {
  return (
    <div className="bg-[#F8F7F3] min-h-screen">
      {/* Hero */}
      <div className="bg-white border-b border-[#E2E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="max-w-3xl">
            <span className="inline-block bg-[#E6F1FB] text-[#185FA5] text-xs font-medium font-[family-name:var(--font-inter)] tracking-wide px-3 py-1 rounded-full mb-5">
              Last updated: 1 January 2026
            </span>
            <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] leading-tight mb-4">
              Privacy Policy
            </h1>
            <p className="text-lg text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
              We take your privacy seriously. This policy explains how
              ClearMyCase collects, uses, and protects your personal data in
              compliance with UK GDPR.
            </p>
          </div>
        </div>
      </div>

      {/* Body: sidebar + content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-12 xl:gap-16">
          {/* Sidebar ToC — hidden on mobile, sticky on desktop */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-xs font-semibold font-[family-name:var(--font-inter)] text-[#6B6B6B] uppercase tracking-wider mb-4">
                On this page
              </p>
              <nav aria-label="Table of contents">
                <ul className="space-y-1">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="block text-sm font-[family-name:var(--font-inter)] text-[#6B6B6B] hover:text-[#185FA5] py-1.5 px-3 rounded-md hover:bg-[#E6F1FB] transition-colors duration-150"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <main className="min-w-0">
            <div className="bg-white rounded-2xl border border-[#E2E0D8] shadow-sm divide-y divide-[#E2E0D8]">
              {/* 1. Who we are */}
              <section id="who-we-are" className="px-8 py-10 scroll-mt-24">
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  1. Who we are
                </h2>
                <div className="prose-content space-y-3 text-[#1A1A2E] font-[family-name:var(--font-inter)] leading-relaxed">
                  <p>
                    ClearMyCase is operated by{" "}
                    <strong>NoonTechStudio Ltd</strong>, a company registered in
                    England and Wales.
                  </p>
                  <p>
                    NoonTechStudio Ltd acts as the data controller for personal
                    data processed through the ClearMyCase platform. For all
                    data-related enquiries, contact us at{" "}
                    <a
                      href="mailto:privacy@clearmycase.co.uk"
                      className="text-[#185FA5] hover:text-[#0C447C] underline underline-offset-2"
                    >
                      privacy@clearmycase.co.uk
                    </a>
                    .
                  </p>
                </div>
              </section>

              {/* 2. What data we collect */}
              <section
                id="what-data-we-collect"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  2. What data we collect
                </h2>
                <div className="space-y-5 text-[#1A1A2E] font-[family-name:var(--font-inter)] leading-relaxed">
                  <div>
                    <h3 className="font-semibold text-[#1A1A2E] mb-2">
                      Councillor account data
                    </h3>
                    <p className="text-[#6B6B6B]">
                      Name, email address, ward and council details, and your
                      password (stored as a one-way hash — we never store your
                      password in plain text).
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1A1A2E] mb-2">
                      Resident data
                    </h3>
                    <p className="text-[#6B6B6B]">
                      Name, email address, postal address, complaint details,
                      and any photos uploaded. This data is collected via the
                      resident portal on behalf of the councillor.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1A1A2E] mb-2">
                      Usage data
                    </h3>
                    <p className="text-[#6B6B6B]">
                      Login times, case actions taken within the platform, and
                      IP addresses. This data is collected for security
                      monitoring and audit purposes.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1A1A2E] mb-2">
                      Payment data
                    </h3>
                    <p className="text-[#6B6B6B]">
                      Payments are processed by Stripe. We never store card
                      details on our servers. Stripe's own privacy policy
                      governs the handling of payment data.
                    </p>
                  </div>
                </div>
              </section>

              {/* 3. How we use your data */}
              <section
                id="how-we-use-your-data"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  3. How we use your data
                </h2>
                <div className="space-y-3 text-[#1A1A2E] font-[family-name:var(--font-inter)] leading-relaxed">
                  <ul className="space-y-2 text-[#6B6B6B]">
                    <li className="flex gap-2">
                      <span className="text-[#1D9E75] font-bold mt-0.5">✓</span>
                      <span>To provide and operate the ClearMyCase platform</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#1D9E75] font-bold mt-0.5">✓</span>
                      <span>
                        To send case notifications and status updates to
                        councillors and residents
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#1D9E75] font-bold mt-0.5">✓</span>
                      <span>To comply with our legal obligations</span>
                    </li>
                  </ul>
                  <div className="mt-5 bg-[#E6F1FB] border border-[#185FA5]/20 rounded-xl px-5 py-4">
                    <p className="text-[#0C447C] font-semibold text-sm">
                      We do NOT sell your data to third parties. Ever.
                    </p>
                  </div>
                </div>
              </section>

              {/* 4. Legal basis */}
              <section
                id="legal-basis"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  4. Legal basis for processing (UK GDPR)
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <p>We process personal data under the following legal bases:</p>
                  <ul className="space-y-2 mt-2">
                    <li className="flex gap-3">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#E6F1FB] text-[#185FA5] text-xs font-bold shrink-0 mt-0.5">
                        1
                      </span>
                      <span>
                        <strong className="text-[#1A1A2E]">
                          Legitimate interests
                        </strong>{" "}
                        — providing and improving the ClearMyCase service
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#E6F1FB] text-[#185FA5] text-xs font-bold shrink-0 mt-0.5">
                        2
                      </span>
                      <span>
                        <strong className="text-[#1A1A2E]">
                          Contract performance
                        </strong>{" "}
                        — fulfilling the subscription agreement with you
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#E6F1FB] text-[#185FA5] text-xs font-bold shrink-0 mt-0.5">
                        3
                      </span>
                      <span>
                        <strong className="text-[#1A1A2E]">
                          Legal obligation
                        </strong>{" "}
                        — compliance with applicable law
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#E6F1FB] text-[#185FA5] text-xs font-bold shrink-0 mt-0.5">
                        4
                      </span>
                      <span>
                        <strong className="text-[#1A1A2E]">Consent</strong> —
                        where data is collected from residents via the portal,
                        consent is obtained at the point of submission
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* 5. Data storage and security */}
              <section
                id="data-storage-and-security"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  5. Data storage and security
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <ul className="space-y-2">
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5">—</span>
                      <span>
                        All data is stored on UK-based servers (AWS eu-west-2,
                        London region)
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5">—</span>
                      <span>
                        Data is encrypted at rest and in transit (TLS 1.3
                        minimum)
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5">—</span>
                      <span>
                        We conduct regular security audits and penetration tests
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5">—</span>
                      <span>
                        Staff access to data is controlled by role-based
                        permissions — only those who need access have it
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* 6. Data retention */}
              <section
                id="data-retention"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  6. Data retention
                </h2>
                <div className="space-y-4 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="bg-[#F8F7F3] rounded-xl p-4 border border-[#E2E0D8]">
                      <p className="font-semibold text-[#1A1A2E] text-sm mb-1">
                        Active accounts
                      </p>
                      <p className="text-sm">
                        Data is retained for the lifetime of the account
                      </p>
                    </div>
                    <div className="bg-[#F8F7F3] rounded-xl p-4 border border-[#E2E0D8]">
                      <p className="font-semibold text-[#1A1A2E] text-sm mb-1">
                        Cancelled accounts
                      </p>
                      <p className="text-sm">
                        Data deleted within 30 days of cancellation, or exported
                        on request
                      </p>
                    </div>
                    <div className="bg-[#F8F7F3] rounded-xl p-4 border border-[#E2E0D8]">
                      <p className="font-semibold text-[#1A1A2E] text-sm mb-1">
                        Resident complaint data
                      </p>
                      <p className="text-sm">
                        Retained as long as the councillor's account is active
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 7. Your rights */}
              <section id="your-rights" className="px-8 py-10 scroll-mt-24">
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  7. Your rights (UK GDPR)
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <p>
                    Under UK GDPR you have the following rights over your
                    personal data:
                  </p>
                  <ul className="space-y-2 mt-2">
                    {[
                      [
                        "Right to access",
                        "Request a copy of the personal data we hold about you (Subject Access Request)",
                      ],
                      [
                        "Right to rectification",
                        "Ask us to correct inaccurate or incomplete data",
                      ],
                      [
                        "Right to erasure",
                        "Request that we delete your personal data (right to be forgotten)",
                      ],
                      [
                        "Right to data portability",
                        "Receive your data in a structured, machine-readable format",
                      ],
                      [
                        "Right to object",
                        "Object to processing based on legitimate interests",
                      ],
                    ].map(([right, desc]) => (
                      <li key={right} className="flex gap-3">
                        <span className="text-[#1D9E75] font-bold mt-0.5 shrink-0">
                          ✓
                        </span>
                        <span>
                          <strong className="text-[#1A1A2E]">{right}</strong> —{" "}
                          {desc}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4">
                    To exercise any of these rights, email us at{" "}
                    <a
                      href="mailto:privacy@clearmycase.co.uk"
                      className="text-[#185FA5] hover:text-[#0C447C] underline underline-offset-2"
                    >
                      privacy@clearmycase.co.uk
                    </a>
                    . We will respond within 30 days.
                  </p>
                </div>
              </section>

              {/* 8. Cookies */}
              <section id="cookies" className="px-8 py-10 scroll-mt-24">
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  8. Cookies
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-[#E2E0D8]">
                          <th className="text-left py-2 pr-4 font-semibold text-[#1A1A2E]">
                            Cookie type
                          </th>
                          <th className="text-left py-2 pr-4 font-semibold text-[#1A1A2E]">
                            Purpose
                          </th>
                          <th className="text-left py-2 font-semibold text-[#1A1A2E]">
                            Required
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E0D8]">
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#1A1A2E]">
                            Session cookies
                          </td>
                          <td className="py-3 pr-4">Required to keep you logged in</td>
                          <td className="py-3">
                            <span className="inline-block bg-[#E6F1FB] text-[#185FA5] text-xs font-medium px-2 py-0.5 rounded-full">
                              Required
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#1A1A2E]">
                            Analytics cookies
                          </td>
                          <td className="py-3 pr-4">
                            Anonymised usage analytics — opt-out available in your
                            account settings
                          </td>
                          <td className="py-3">
                            <span className="inline-block bg-[#F8F7F3] text-[#6B6B6B] text-xs font-medium px-2 py-0.5 rounded-full border border-[#E2E0D8]">
                              Optional
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-medium text-[#1A1A2E]">
                            Advertising cookies
                          </td>
                          <td className="py-3 pr-4">
                            We do not use advertising cookies
                          </td>
                          <td className="py-3">
                            <span className="inline-block bg-[#F8F7F3] text-[#6B6B6B] text-xs font-medium px-2 py-0.5 rounded-full border border-[#E2E0D8]">
                              None
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* 9. Third-party processors */}
              <section
                id="third-party-processors"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  9. Third-party processors
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <p>
                    We use a small number of trusted third-party processors. All
                    processors are bound by appropriate data processing agreements.
                  </p>
                  <div className="mt-4 grid sm:grid-cols-3 gap-4">
                    {[
                      {
                        name: "AWS",
                        role: "Cloud hosting",
                        detail: "UK region (eu-west-2, London)",
                      },
                      {
                        name: "Stripe",
                        role: "Payment processing",
                        detail: "PCI DSS Level 1 compliant",
                      },
                      {
                        name: "Postmark",
                        role: "Transactional email",
                        detail: "Case notifications and account emails",
                      },
                    ].map((p) => (
                      <div
                        key={p.name}
                        className="bg-[#F8F7F3] rounded-xl p-4 border border-[#E2E0D8]"
                      >
                        <p className="font-semibold text-[#1A1A2E] text-sm mb-0.5">
                          {p.name}
                        </p>
                        <p className="text-xs text-[#185FA5] font-medium mb-1">
                          {p.role}
                        </p>
                        <p className="text-sm">{p.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* 10. Changes */}
              <section
                id="changes-to-policy"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  10. Changes to this policy
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <p>
                    We may update this Privacy Policy from time to time. Where
                    changes are material, we will notify councillors by email at
                    least <strong className="text-[#1A1A2E]">14 days</strong>{" "}
                    before the changes take effect. Continued use of the platform
                    after that date constitutes acceptance of the updated policy.
                  </p>
                </div>
              </section>

              {/* 11. Contact */}
              <section id="contact-us" className="px-8 py-10 scroll-mt-24">
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  11. Contact us
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <p>
                    For any questions about this Privacy Policy, or to exercise
                    your data rights:
                  </p>
                  <div className="mt-4 bg-[#E6F1FB] rounded-xl px-6 py-5 border border-[#185FA5]/20 space-y-1">
                    <p className="font-semibold text-[#1A1A2E]">
                      NoonTechStudio Ltd
                    </p>
                    <p className="text-sm">Registered in England and Wales</p>
                    <a
                      href="mailto:privacy@clearmycase.co.uk"
                      className="inline-block mt-2 text-[#185FA5] hover:text-[#0C447C] font-medium underline underline-offset-2 text-sm"
                    >
                      privacy@clearmycase.co.uk
                    </a>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
