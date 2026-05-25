import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "ClearMyCase Terms of Service — the terms and conditions for using the ClearMyCase platform.",
};

const sections = [
  { id: "acceptance-of-terms", label: "Acceptance of terms" },
  { id: "the-service", label: "The service" },
  { id: "account-registration", label: "Account registration" },
  { id: "subscription-and-payment", label: "Subscription and payment" },
  { id: "data-ownership", label: "Data ownership" },
  { id: "acceptable-use", label: "Acceptable use" },
  { id: "service-availability", label: "Service availability" },
  { id: "intellectual-property", label: "Intellectual property" },
  { id: "limitation-of-liability", label: "Limitation of liability" },
  { id: "termination", label: "Termination" },
  { id: "governing-law", label: "Governing law" },
  { id: "contact", label: "Contact" },
];

export default function TermsPage() {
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
              Terms of Service
            </h1>
            <p className="text-lg text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
              These terms govern your use of ClearMyCase. By using our platform,
              you agree to these terms.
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
              {/* 1. Acceptance of terms */}
              <section
                id="acceptance-of-terms"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  1. Acceptance of terms
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <p>
                    By creating an account on ClearMyCase, you confirm that you
                    have read, understood, and agree to be bound by these Terms
                    of Service and our{" "}
                    <a
                      href="/privacy"
                      className="text-[#185FA5] hover:text-[#0C447C] underline underline-offset-2"
                    >
                      Privacy Policy
                    </a>
                    .
                  </p>
                  <p>
                    If you do not agree to these terms, you must not use the
                    ClearMyCase platform.
                  </p>
                </div>
              </section>

              {/* 2. The service */}
              <section id="the-service" className="px-8 py-10 scroll-mt-24">
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  2. The service
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <ul className="space-y-2">
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5 shrink-0">—</span>
                      <span>
                        ClearMyCase provides a cloud-based case management
                        platform designed for UK ward councillors
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5 shrink-0">—</span>
                      <span>
                        Access is provided via subscription on a monthly or
                        annual basis
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5 shrink-0">—</span>
                      <span>
                        We reserve the right to update, modify, or improve the
                        platform at any time. We will communicate significant
                        changes in advance
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* 3. Account registration */}
              <section
                id="account-registration"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  3. Account registration
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <ul className="space-y-2">
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5 shrink-0">—</span>
                      <span>
                        You must provide accurate, complete information when
                        registering your account
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5 shrink-0">—</span>
                      <span>
                        You are responsible for maintaining the security of your
                        account credentials and for all activity that occurs
                        under your account
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5 shrink-0">—</span>
                      <span>
                        One account is provided per councillor office. Additional
                        staff members may be invited to access the account by the
                        account holder
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* 4. Subscription and payment */}
              <section
                id="subscription-and-payment"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  4. Subscription and payment
                </h2>
                <div className="space-y-5 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-[#F8F7F3] rounded-xl p-5 border border-[#E2E0D8]">
                      <p className="font-semibold text-[#1A1A2E] mb-1">
                        Monthly plan
                      </p>
                      <p className="text-2xl font-bold font-[family-name:var(--font-jakarta)] text-[#185FA5] mb-2">
                        £99
                        <span className="text-sm font-normal text-[#6B6B6B] ml-1">
                          / month
                        </span>
                      </p>
                      <p className="text-sm">Billed monthly. Cancel with 30 days' notice.</p>
                    </div>
                    <div className="bg-[#E6F1FB] rounded-xl p-5 border border-[#185FA5]/20">
                      <p className="font-semibold text-[#1A1A2E] mb-1">
                        Annual plan
                      </p>
                      <p className="text-2xl font-bold font-[family-name:var(--font-jakarta)] text-[#185FA5] mb-2">
                        £79
                        <span className="text-sm font-normal text-[#6B6B6B] ml-1">
                          / month
                        </span>
                      </p>
                      <p className="text-sm">
                        Billed annually at £948. Best value.
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-2 mt-2">
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5 shrink-0">—</span>
                      <span>
                        Infrastructure costs (e.g. additional storage or
                        processing) are billed separately at cost, with advance
                        notice
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5 shrink-0">—</span>
                      <span>
                        Payments are processed securely by Stripe. VAT invoices
                        are provided for each payment
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5 shrink-0">—</span>
                      <span>
                        A minimum of 30 days' cancellation notice is required
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* 5. Data ownership */}
              <section
                id="data-ownership"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  5. Data ownership
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <ul className="space-y-2">
                    <li className="flex gap-2">
                      <span className="text-[#1D9E75] font-bold mt-0.5 shrink-0">
                        ✓
                      </span>
                      <span>
                        <strong className="text-[#1A1A2E]">
                          You own all data
                        </strong>{" "}
                        you enter into ClearMyCase — case records, resident
                        information, notes, and files
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#1D9E75] font-bold mt-0.5 shrink-0">
                        ✓
                      </span>
                      <span>
                        We act as a data processor on your behalf. You remain
                        the data controller for all resident data
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#1D9E75] font-bold mt-0.5 shrink-0">
                        ✓
                      </span>
                      <span>
                        On cancellation, we will provide a full export of your
                        data in a portable format before deletion
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* 6. Acceptable use */}
              <section
                id="acceptable-use"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  6. Acceptable use
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <p>You agree that you will:</p>
                  <ul className="space-y-2 mt-2">
                    <li className="flex gap-2">
                      <span className="text-[#1D9E75] font-bold mt-0.5 shrink-0">
                        ✓
                      </span>
                      <span>
                        Use ClearMyCase only in your capacity as a UK ward
                        councillor or authorised member of a councillor's office
                      </span>
                    </li>
                  </ul>
                  <p className="mt-3">You agree that you will not:</p>
                  <ul className="space-y-2 mt-2">
                    {[
                      "Use the platform for commercial purposes unrelated to your ward duties",
                      "Attempt to access another councillor's account or data",
                      "Use the platform for any unlawful purpose",
                      "Upload malicious code, attempt to disrupt the service, or circumvent security controls",
                    ].map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-red-400 font-bold mt-0.5 shrink-0">
                          ✕
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3">
                    Breach of these rules may result in immediate account
                    suspension.
                  </p>
                </div>
              </section>

              {/* 7. Service availability */}
              <section
                id="service-availability"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  7. Service availability
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <ul className="space-y-2">
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5 shrink-0">—</span>
                      <span>
                        We target{" "}
                        <strong className="text-[#1A1A2E]">99.5% uptime</strong>{" "}
                        and publish our status at{" "}
                        <span className="text-[#185FA5]">
                          status.clearmycase.co.uk
                        </span>
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5 shrink-0">—</span>
                      <span>
                        Scheduled maintenance windows will be communicated by
                        email in advance
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5 shrink-0">—</span>
                      <span>
                        We are not liable for any losses arising from unplanned
                        downtime or service interruptions beyond our reasonable
                        control
                      </span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* 8. Intellectual property */}
              <section
                id="intellectual-property"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  8. Intellectual property
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <p>
                    The ClearMyCase platform, including all software, design,
                    branding, and documentation, is owned by{" "}
                    <strong className="text-[#1A1A2E]">
                      NoonTechStudio Ltd
                    </strong>{" "}
                    and protected by intellectual property law.
                  </p>
                  <p>
                    Your data — everything you enter into the platform — remains
                    yours. We claim no intellectual property rights over your
                    case records, notes, or resident data.
                  </p>
                </div>
              </section>

              {/* 9. Limitation of liability */}
              <section
                id="limitation-of-liability"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  9. Limitation of liability
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <p>
                    To the fullest extent permitted by law:
                  </p>
                  <ul className="space-y-2 mt-2">
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5 shrink-0">—</span>
                      <span>
                        We are not liable for any indirect, incidental, special,
                        or consequential losses arising from your use of
                        ClearMyCase
                      </span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-[#185FA5] mt-0.5 shrink-0">—</span>
                      <span>
                        Our total liability to you in any 12-month period is
                        limited to the subscription fees you paid to us during
                        that period
                      </span>
                    </li>
                  </ul>
                  <p className="mt-3 text-sm">
                    Nothing in these terms limits our liability for death or
                    personal injury caused by our negligence, fraud, or any
                    other liability that cannot be excluded by law.
                  </p>
                </div>
              </section>

              {/* 10. Termination */}
              <section id="termination" className="px-8 py-10 scroll-mt-24">
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  10. Termination
                </h2>
                <div className="space-y-4 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="bg-[#F8F7F3] rounded-xl p-4 border border-[#E2E0D8]">
                      <p className="font-semibold text-[#1A1A2E] text-sm mb-2">
                        Cancellation by you
                      </p>
                      <p className="text-sm">
                        You may cancel your subscription at any time by giving 30
                        days' written notice to{" "}
                        <a
                          href="mailto:legal@clearmycase.co.uk"
                          className="text-[#185FA5] hover:text-[#0C447C] underline underline-offset-2"
                        >
                          legal@clearmycase.co.uk
                        </a>
                        .
                      </p>
                    </div>
                    <div className="bg-[#F8F7F3] rounded-xl p-4 border border-[#E2E0D8]">
                      <p className="font-semibold text-[#1A1A2E] text-sm mb-2">
                        Termination by us
                      </p>
                      <p className="text-sm">
                        We may terminate your account for material breach of
                        these terms, with 7 days' written notice where
                        practicable.
                      </p>
                    </div>
                  </div>
                  <p className="text-sm">
                    On termination for any reason: we will provide a full data
                    export within 7 days, and all data will be permanently
                    deleted within 30 days of the termination date.
                  </p>
                </div>
              </section>

              {/* 11. Governing law */}
              <section
                id="governing-law"
                className="px-8 py-10 scroll-mt-24"
              >
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  11. Governing law
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <p>
                    These Terms of Service are governed by and construed in
                    accordance with the laws of{" "}
                    <strong className="text-[#1A1A2E]">England and Wales</strong>
                    .
                  </p>
                  <p>
                    Any disputes arising from or relating to these terms shall be
                    subject to the exclusive jurisdiction of the courts of England
                    and Wales.
                  </p>
                </div>
              </section>

              {/* 12. Contact */}
              <section id="contact" className="px-8 py-10 scroll-mt-24">
                <h2 className="text-xl font-bold font-[family-name:var(--font-jakarta)] text-[#1A1A2E] mb-4">
                  12. Contact
                </h2>
                <div className="space-y-3 text-[#6B6B6B] font-[family-name:var(--font-inter)] leading-relaxed">
                  <p>
                    For any legal queries or notices under these Terms of Service:
                  </p>
                  <div className="mt-4 bg-[#E6F1FB] rounded-xl px-6 py-5 border border-[#185FA5]/20 space-y-1">
                    <p className="font-semibold text-[#1A1A2E]">
                      NoonTechStudio Ltd
                    </p>
                    <p className="text-sm">Registered in England and Wales</p>
                    <a
                      href="mailto:legal@clearmycase.co.uk"
                      className="inline-block mt-2 text-[#185FA5] hover:text-[#0C447C] font-medium underline underline-offset-2 text-sm"
                    >
                      legal@clearmycase.co.uk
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
