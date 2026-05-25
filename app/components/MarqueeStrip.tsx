const items = [
  "Purpose-built for UK ward councillors",
  "GDPR compliant from day one",
  "Resident portal included",
  "Mobile field reporting",
  "No long-term contract",
  "UK data residency guaranteed",
  "Automated reminders",
  "No per-user pricing",
  "Priority email support",
  "Same-day setup",
];

export default function MarqueeStrip() {
  const doubled = [...items, ...items];

  return (
    <div
      className="bg-[#185FA5] py-3.5 overflow-hidden marquee-container"
      aria-hidden="true"
      role="presentation"
    >
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 px-6"
            style={{ fontFamily: "var(--font-jakarta)" }}
          >
            {/* Separator dot */}
            <span className="w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" aria-hidden="true" />

            {/* Pill item */}
            <span className="inline-flex items-center text-white/90 text-sm font-medium tracking-wide">
              {item}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
