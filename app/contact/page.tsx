"use client";

import { useState } from "react";
import AnimatedSection from "../components/AnimatedSection";

interface FormFields {
  name: string;
  email: string;
  ward: string;
  council: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  ward?: string;
  council?: string;
}

const EMPTY_FIELDS: FormFields = { name: "", email: "", ward: "", council: "", phone: "", message: "" };

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateFields(fields: FormFields): FormErrors {
  const errors: FormErrors = {};
  if (!fields.name.trim() || fields.name.trim().length < 2)
    errors.name = "Please enter your full name (at least 2 characters).";
  if (!fields.email.trim() || !isValidEmail(fields.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!fields.ward.trim())
    errors.ward = "Please enter your ward name.";
  if (!fields.council.trim())
    errors.council = "Please enter your council name.";
  return errors;
}

const demoSteps = [
  "We walk you through the office portal with real case examples",
  "We configure your ward details and case categories live",
  "We set up your resident portal with your ward's branding",
  "We show you how residents submit and track complaints",
  "You leave with a fully working system, same day",
];

const trustBadges = [
  { icon: "🔒", label: "UK GDPR Compliant" },
  { icon: "🇬🇧", label: "Data stored in UK" },
  { icon: "✅", label: "No commitment needed" },
  { icon: "⚡", label: "Same-day setup" },
];

/* Input field component with blue glow focus state */
interface FieldProps {
  id: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  placeholder?: string;
  error?: string;
  label: string;
  hint?: string;
  rows?: number;
}

function Field({
  id, name, type = "text", autoComplete, required, value, onChange,
  placeholder, error, label, hint, rows,
}: FieldProps) {
  const baseInputClass =
    "w-full rounded-xl border px-4 py-3 text-sm text-[#1A1A2E] placeholder:text-[#6B6B6B]/50 bg-white transition-all duration-200 focus:outline-none";
  const normalBorder = "border-[#E2E0D8] hover:border-[#185FA5]/40 focus:border-[#185FA5] focus:shadow-glow";
  const errorBorder  = "border-red-400 focus:border-red-400";

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-[#1A1A2E] mb-1.5">
        {label}{" "}
        {required && <span className="text-[#185FA5]" aria-hidden="true">*</span>}
        {hint && <span className="text-[#6B6B6B] font-normal text-xs"> ({hint})</span>}
      </label>
      {rows ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? `error-${name}` : undefined}
          className={`${baseInputClass} ${error ? errorBorder : normalBorder} resize-none`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          required={required}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `error-${name}` : undefined}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${baseInputClass} ${error ? errorBorder : normalBorder}`}
        />
      )}
      {error && (
        <p id={`error-${name}`} role="alert" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
          <svg className="w-3 h-3 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactPage() {
  const [fields,    setFields]    = useState<FormFields>(EMPTY_FIELDS);
  const [errors,    setErrors]    = useState<FormErrors>({});
  const [loading,   setLoading]   = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validateFields(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <>
      {/* ============================================================
          HERO
      ============================================================ */}
      <section className="relative overflow-hidden bg-gradient-hero pt-14 pb-16 lg:pt-20 lg:pb-20">
        <div className="hero-blob-blue" aria-hidden="true" />
        <div className="hero-blob-green" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-6">
              <span className="w-2 h-2 rounded-full bg-[#22C896] animate-dot-pulse" aria-hidden="true" />
              <span className="text-sm text-white font-medium">Free 30-minute demo</span>
            </div>
            <h1
              className="text-4xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight mb-4"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Book your{" "}
              <span className="text-gradient-blue-green">free demo</span>
            </h1>
            <p className="text-lg text-white/70 max-w-xl mx-auto">
              We&apos;ll set up your complete office portal and resident portal
              the same day. No commitment, no credit card.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          TWO-COLUMN LAYOUT
      ============================================================ */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

            {/* ── LEFT COLUMN ── */}
            <AnimatedSection>
              <div>
                <h2
                  className="text-xl font-bold text-[#1A1A2E] mb-6"
                  style={{ fontFamily: "var(--font-jakarta)" }}
                >
                  What happens in the demo
                </h2>

                <ol className="space-y-4 mb-8">
                  {demoSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-4">
                      <span
                        className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-xl text-white text-sm font-bold"
                        style={{
                          background: "linear-gradient(135deg, #185FA5 0%, #0C447C 100%)",
                          fontFamily: "var(--font-jakarta)",
                        }}
                        aria-hidden="true"
                      >
                        {i + 1}
                      </span>
                      <span className="text-sm text-[#6B6B6B] leading-relaxed pt-1">{step}</span>
                    </li>
                  ))}
                </ol>

                {/* Testimonial */}
                <figure className="bg-[#F8F7F3] rounded-2xl border border-[#E2E0D8] shadow-card p-6 mb-8 relative overflow-hidden">
                  <div
                    className="absolute top-0 left-0 bottom-0 w-1.5 rounded-l-2xl"
                    style={{ background: "linear-gradient(180deg, #185FA5 0%, #22C896 100%)" }}
                    aria-hidden="true"
                  />
                  <div className="flex gap-0.5 mb-3" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="text-sm text-[#1A1A2E] leading-relaxed mb-4 italic">
                    &ldquo;The demo took 30 minutes and we were live the same
                    afternoon. Genuinely impressive.&rdquo;
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: "linear-gradient(135deg, #185FA5 0%, #0C447C 100%)" }}
                      aria-hidden="true"
                    >
                      <span className="text-xs font-bold text-white">TO</span>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#1A1A2E]" style={{ fontFamily: "var(--font-jakarta)" }}>
                        Councillor T. Osei
                      </div>
                      <div className="text-xs text-[#6B6B6B]">Ward councillor, UK</div>
                    </div>
                  </figcaption>
                </figure>

                {/* Trust badges — gradient card bg */}
                <div className="bg-gradient-card rounded-2xl border border-[#E2E0D8] p-5 shadow-card">
                  <div className="flex flex-wrap gap-2" role="list" aria-label="Trust indicators">
                    {trustBadges.map((badge) => (
                      <div
                        key={badge.label}
                        role="listitem"
                        className="flex items-center gap-1.5 text-xs text-[#6B6B6B] bg-white border border-[#E2E0D8] rounded-full px-3 py-1.5 shadow-sm"
                      >
                        <span aria-hidden="true">{badge.icon}</span>
                        <span>{badge.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* ── RIGHT COLUMN — FORM ── */}
            <AnimatedSection delay={150}>
              {submitted ? (
                /* Success state */
                <div
                  className="bg-emerald-50 border-2 border-[#1D9E75]/30 rounded-2xl p-8 sm:p-10 text-center shadow-card"
                  role="alert"
                  aria-live="polite"
                >
                  <div
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#1D9E75] to-[#22C896] text-white text-3xl mb-5 shadow-green"
                    aria-hidden="true"
                  >
                    ✓
                  </div>
                  <h2
                    className="text-xl font-bold text-[#1A1A2E] mb-3"
                    style={{ fontFamily: "var(--font-jakarta)" }}
                  >
                    Request received!
                  </h2>
                  <p className="text-[#6B6B6B] leading-relaxed mb-2">
                    We&apos;ll be in touch within 1 business day to schedule your demo.
                  </p>
                  <p className="text-sm text-[#6B6B6B]">
                    Check your inbox at{" "}
                    <strong className="text-[#1A1A2E]">{fields.email}</strong>.
                  </p>
                </div>
              ) : (
                /* Form */
                <div className="bg-[#F8F7F3] rounded-2xl border border-[#E2E0D8] shadow-card p-6 sm:p-8">
                  <h2
                    className="text-lg font-bold text-[#1A1A2E] mb-6"
                    style={{ fontFamily: "var(--font-jakarta)" }}
                  >
                    Tell us about you
                  </h2>

                  <form onSubmit={handleSubmit} noValidate aria-label="Book a demo">
                    <div className="space-y-4">
                      <Field
                        id="field-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={fields.name}
                        onChange={handleChange}
                        placeholder="Councillor Jane Smith"
                        error={errors.name}
                        label="Full name"
                      />
                      <Field
                        id="field-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={fields.email}
                        onChange={handleChange}
                        placeholder="jane@yourcouncil.gov.uk"
                        error={errors.email}
                        label="Email address"
                      />
                      <Field
                        id="field-ward"
                        name="ward"
                        required
                        value={fields.ward}
                        onChange={handleChange}
                        placeholder="e.g. Northgate Ward"
                        error={errors.ward}
                        label="Ward name"
                      />
                      <Field
                        id="field-council"
                        name="council"
                        required
                        value={fields.council}
                        onChange={handleChange}
                        placeholder="e.g. Birmingham City Council"
                        error={errors.council}
                        label="Council name"
                      />
                      <Field
                        id="field-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={fields.phone}
                        onChange={handleChange}
                        placeholder="+44 7700 000000"
                        label="Phone number"
                        hint="optional"
                      />
                      <Field
                        id="field-message"
                        name="message"
                        rows={4}
                        value={fields.message}
                        onChange={handleChange}
                        placeholder="Any particular features you want to see, questions about pricing, or anything else..."
                        label="Specific questions or context"
                        hint="optional"
                      />
                    </div>

                    {/* Submit — full-width gradient, shimmer */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-shimmer mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-4 text-white font-bold rounded-xl disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-card text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#185FA5] focus-visible:ring-offset-2"
                      style={{ background: "linear-gradient(135deg, #061E38 0%, #0C447C 50%, #185FA5 100%)", fontFamily: "var(--font-jakarta)" }}
                      aria-busy={loading}
                    >
                      {loading ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                          </svg>
                          Sending…
                        </>
                      ) : (
                        <>
                          Book my free demo
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </>
                      )}
                    </button>

                    <p className="mt-3 text-xs text-[#6B6B6B] text-center">
                      Fields marked <span className="text-[#185FA5]" aria-hidden="true">*</span> are required.
                      We&apos;ll never share your details.
                    </p>
                  </form>
                </div>
              )}
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
