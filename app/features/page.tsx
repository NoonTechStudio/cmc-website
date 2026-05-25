import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "../components/AnimatedSection";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Every feature your ward office needs — built specifically for UK ward councillors. Case management, resident portal, GDPR compliance, field reporting, and more.",
  alternates: { canonical: "/features" },
};

/* ─────────────────────────────────────────────────────────────
   Shared primitives
───────────────────────────────────────────────────────────── */

function CheckIcon() {
  return (
    <svg
      className="w-4 h-4 shrink-0 mt-0.5"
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

/* ─────────────────────────────────────────────────────────────
   SVG Illustrations (unchanged content, enhanced styling)
───────────────────────────────────────────────────────────── */

function IllustrationCaseManagement() {
  return (
    <div className="bg-[#EEF5FD] rounded-2xl p-5 shadow-card w-full max-w-sm mx-auto border border-[#D6E8FA]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#185FA5]/30" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#185FA5]/20" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#185FA5]/10" />
        </div>
        <div className="text-xs font-semibold text-[#185FA5]">Case #1042</div>
      </div>
      {[
        { label: "Opened",              date: "12 May", color: "bg-[#185FA5]", done: true  },
        { label: "Referred to Highways",date: "14 May", color: "bg-[#185FA5]", done: true  },
        { label: "Follow-up sent",      date: "18 May", color: "bg-[#1D9E75]", done: true  },
        { label: "Awaiting response",   date: "—",      color: "bg-[#E2E0D8]", done: false },
      ].map((item, i) => (
        <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
          <div className="flex flex-col items-center">
            <div className={`w-3 h-3 rounded-full ${item.color} mt-0.5 shadow-sm`} />
            {i < 3 && <div className="w-px h-6 bg-[#185FA5]/15 mt-1" />}
          </div>
          <div className="flex-1">
            <div className={`text-xs font-semibold ${item.done ? "text-[#1A1A2E]" : "text-[#6B6B6B]"}`}>
              {item.label}
            </div>
            <div className="text-xs text-[#6B6B6B]">{item.date}</div>
          </div>
        </div>
      ))}
      <div className="mt-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 text-xs font-semibold">
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
        </svg>
        Follow-up due in 2 days
      </div>
    </div>
  );
}

function IllustrationResidentPortal() {
  return (
    <div className="bg-white rounded-2xl shadow-card border border-[#E2E0D8] p-5 w-full max-w-sm mx-auto">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#185FA5] to-[#0C447C] flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <div>
          <div className="text-xs font-bold text-[#1A1A2E]">Resident Portal</div>
          <div className="text-xs text-[#6B6B6B]">your-ward.clearmycase.co.uk</div>
        </div>
      </div>
      <div className="bg-[#EEF5FD] rounded-xl p-3 mb-3 border border-[#D6E8FA]">
        <div className="text-xs text-[#6B6B6B] mb-1">Case #289 — Pavement Damage</div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#1D9E75] animate-dot-pulse" />
            <span className="text-xs font-semibold text-[#1D9E75]">In Progress</span>
          </div>
          <span className="text-xs text-[#6B6B6B]">Updated today</span>
        </div>
      </div>
      <div className="border border-dashed border-[#185FA5]/40 rounded-xl p-3 flex flex-col items-center justify-center text-center bg-[#F8F7F3]">
        <svg className="w-6 h-6 text-[#185FA5]/60 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <div className="text-xs text-[#6B6B6B]">Attach photo evidence</div>
      </div>
    </div>
  );
}

function IllustrationUnifiedInbox() {
  const emails = [
    { from: "M. Patel",        subject: "Re: Bin collection missed again", time: "09:14", linked: true  },
    { from: "A. Johnson",      subject: "Pothole on Station Road",          time: "08:52", linked: false },
    { from: "Council Housing", subject: "Case #1041 updated",               time: "08:30", linked: true  },
  ];
  return (
    <div className="bg-white rounded-2xl border border-[#E2E0D8] shadow-card overflow-hidden w-full max-w-sm mx-auto">
      <div className="px-4 py-2.5 flex items-center gap-2" style={{ background: "linear-gradient(90deg, #0C447C 0%, #185FA5 100%)" }}>
        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <span className="text-white text-xs font-semibold">councillor@clearmycase.co.uk</span>
      </div>
      {emails.map((email, i) => (
        <div key={i} className={`flex items-start gap-3 px-4 py-3 border-b border-[#E2E0D8] last:border-0 ${i === 0 ? "bg-[#EEF5FD]/50" : ""}`}>
          <div className="w-7 h-7 rounded-full bg-[#185FA5]/10 flex items-center justify-center shrink-0">
            <span className="text-xs font-bold text-[#185FA5]">{email.from[0]}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className={`text-xs font-semibold truncate ${i === 0 ? "text-[#1A1A2E]" : "text-[#6B6B6B]"}`}>{email.from}</span>
              <span className="text-xs text-[#6B6B6B] shrink-0">{email.time}</span>
            </div>
            <div className="text-xs text-[#6B6B6B] truncate">{email.subject}</div>
            {email.linked && (
              <div className="mt-1 inline-flex items-center gap-1 text-xs text-[#185FA5]">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                </svg>
                Linked to case
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function IllustrationFieldReporting() {
  return (
    <div className="rounded-2xl p-5 w-full max-w-sm mx-auto shadow-xl border border-white/10" style={{ background: "linear-gradient(135deg, #061E38 0%, #1A1A2E 100%)" }}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-white/60 text-xs">9:41</span>
        <div className="flex gap-1.5">
          <div className="w-3 h-1.5 rounded bg-white/40" />
          <div className="w-3 h-1.5 rounded bg-white/40" />
          <div className="w-4 h-1.5 rounded bg-[#1D9E75]" />
        </div>
      </div>
      <div className="bg-[#0C447C]/60 rounded-xl h-24 mb-3 relative overflow-hidden border border-white/10">
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 200 80" aria-hidden="true">
          <path d="M0 40 Q50 20 100 40 T200 40" stroke="#185FA5" strokeWidth="1" fill="none" />
          <path d="M0 55 Q50 35 100 55 T200 55" stroke="#185FA5" strokeWidth="1" fill="none" />
          <path d="M60 0 L60 80" stroke="#185FA5" strokeWidth="1" />
          <path d="M120 0 L120 80" stroke="#185FA5" strokeWidth="1" />
        </svg>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
          <div className="w-6 h-6 bg-[#185FA5] rounded-full border-2 border-white flex items-center justify-center shadow-lg">
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
          <div className="w-2 h-2 bg-[#185FA5] mx-auto -mt-0.5 rotate-45" />
        </div>
        <div className="absolute bottom-2 right-2 bg-white/10 backdrop-blur-sm rounded px-1.5 py-0.5">
          <span className="text-white text-xs">📍 GPS attached</span>
        </div>
      </div>
      <div className="space-y-2">
        <div className="bg-white/10 rounded-lg px-3 py-2 border border-white/10">
          <div className="text-white/40 text-xs mb-0.5">Issue type</div>
          <div className="text-white text-xs font-semibold">Pavement Damage</div>
        </div>
        <div className="bg-white/10 rounded-lg px-3 py-2 border border-white/10">
          <div className="text-white/40 text-xs mb-0.5">Description</div>
          <div className="text-white text-xs">Raised kerb outside No.14, trip hazard</div>
        </div>
      </div>
      <button className="mt-3 w-full text-white text-xs font-semibold rounded-xl py-2.5" style={{ background: "linear-gradient(90deg, #1D9E75 0%, #22C896 100%)" }}>
        Submit to office portal →
      </button>
    </div>
  );
}

function IllustrationGDPR() {
  const items = [
    { label: "Consent log",     status: "Verified", ok: true },
    { label: "Data retention",  status: "24 months", ok: true },
    { label: "SAR requests",    status: "0 pending", ok: true },
    { label: "Audit trail",     status: "Active",    ok: true },
  ];
  return (
    <div className="bg-white rounded-2xl border border-[#E2E0D8] shadow-card p-5 w-full max-w-sm mx-auto">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-full bg-[#EEF5FD] flex items-center justify-center">
          <svg className="w-4 h-4 text-[#185FA5]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <div>
          <div className="text-xs font-bold text-[#1A1A2E]">GDPR Compliance</div>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-[#1D9E75] animate-dot-pulse" />
            <span className="text-xs text-[#1D9E75] font-medium">All systems compliant</span>
          </div>
        </div>
      </div>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between bg-[#F8F7F3] rounded-lg px-3 py-2 border border-[#E2E0D8]">
            <span className="text-xs text-[#1A1A2E]">{item.label}</span>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-[#1D9E75]">{item.status}</span>
              <svg className="w-3.5 h-3.5 text-[#1D9E75]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function IllustrationAnalytics() {
  const bars = [42, 67, 55, 78, 91, 63, 84];
  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <div className="bg-white rounded-2xl border border-[#E2E0D8] shadow-card p-5 w-full max-w-sm mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="text-xs font-bold text-[#1A1A2E]">Cases this week</div>
          <div className="text-2xl font-extrabold text-[#185FA5]" style={{ fontFamily: "var(--font-jakarta)" }}>84</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-[#6B6B6B]">Avg resolution</div>
          <div className="text-sm font-bold text-[#1D9E75]">3.2 days</div>
        </div>
      </div>
      <div className="flex items-end gap-1.5 h-20">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div
              className="w-full rounded-t-md transition-all duration-500"
              style={{
                height: `${h}%`,
                background: i === 6
                  ? "linear-gradient(180deg, #185FA5 0%, #0C447C 100%)"
                  : "#EEF5FD",
              }}
            />
            <span className="text-xs text-[#6B6B6B]">{labels[i]}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {[
          { label: "Roads",   pct: "34%", color: "bg-[#185FA5]" },
          { label: "Housing", pct: "28%", color: "bg-[#1D9E75]" },
          { label: "Environ.",pct: "18%", color: "bg-[#0C447C]" },
        ].map((c) => (
          <div key={c.label} className="flex items-center gap-1 bg-[#F8F7F3] rounded-full px-2 py-1 border border-[#E2E0D8]">
            <div className={`w-2 h-2 rounded-full ${c.color}`} />
            <span className="text-xs text-[#1A1A2E]">{c.label}</span>
            <span className="text-xs font-semibold text-[#185FA5]">{c.pct}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function IllustrationCalendar() {
  const days  = ["M","T","W","T","F","S","S"];
  const dates = [
    {d:19,ev:false},{d:20,ev:false},{d:21,ev:true},
    {d:22,ev:false},{d:23,ev:true}, {d:24,ev:false},{d:25,ev:false},
    {d:26,ev:false},{d:27,ev:true}, {d:28,ev:false},
    {d:29,ev:false},{d:30,ev:true}, {d:31,ev:false},{d:1, ev:false},
  ];
  return (
    <div className="bg-white rounded-2xl border border-[#E2E0D8] shadow-card p-5 w-full max-w-sm mx-auto">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm font-bold text-[#1A1A2E]" style={{ fontFamily: "var(--font-jakarta)" }}>May 2026</div>
        <div className="flex gap-1">
          {["M","M"].map((_, i) => (
            <div key={i} className="w-6 h-6 rounded-lg bg-[#F8F7F3] flex items-center justify-center cursor-pointer hover:bg-[#EEF5FD] transition-colors">
              <svg className="w-3 h-3 text-[#6B6B6B]" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={i === 0 ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"} />
              </svg>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-1">
        {days.map((d,i) => (
          <div key={i} className="text-center text-xs font-semibold text-[#6B6B6B] py-1">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {dates.map(({d,ev},i) => (
          <div
            key={i}
            className={`relative text-center text-xs py-1.5 rounded-lg cursor-pointer transition-colors ${
              d===23
                ? "text-white font-bold shadow-sm"
                : "text-[#1A1A2E] hover:bg-[#EEF5FD]"
            }`}
            style={d===23 ? { background: "linear-gradient(135deg, #185FA5 0%, #0C447C 100%)" } : undefined}
          >
            {d}
            {ev && d!==23 && (
              <div className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#1D9E75]" />
            )}
          </div>
        ))}
      </div>
      <div className="mt-3 bg-[#EEF5FD] rounded-xl px-3 py-2 flex items-center gap-2 border border-[#D6E8FA]">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg, #185FA5 0%, #0C447C 100%)" }}>
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <div>
          <div className="text-xs font-bold text-[#1A1A2E]">Ward Surgery</div>
          <div className="text-xs text-[#6B6B6B]">Fri 23 May · 10:00am</div>
        </div>
      </div>
    </div>
  );
}

function IllustrationTeamManagement() {
  const members = [
    { name: "Sarah Ahmed", role: "Admin",      gradient: "from-[#185FA5] to-[#0C447C]", cases: 12 },
    { name: "Tom Clarke",  role: "Caseworker", gradient: "from-[#1D9E75] to-[#0F6E56]", cases: 8  },
    { name: "Priya Nair",  role: "Caseworker", gradient: "from-[#0C447C] to-[#185FA5]", cases: 6  },
  ];
  return (
    <div className="bg-white rounded-2xl border border-[#E2E0D8] shadow-card p-5 w-full max-w-sm mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div className="text-xs font-bold text-[#1A1A2E]">Team overview</div>
        <div className="text-xs text-[#185FA5] font-semibold cursor-pointer hover:text-[#0C447C] transition-colors">+ Invite</div>
      </div>
      <div className="space-y-3">
        {members.map((m) => (
          <div key={m.name} className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${m.gradient} flex items-center justify-center shrink-0`}>
              <span className="text-xs font-bold text-white">{m.name[0]}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-[#1A1A2E]">{m.name}</div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-[#6B6B6B]">{m.role}</span>
                <span className="text-xs text-[#6B6B6B]">·</span>
                <span className="text-xs text-[#185FA5] font-medium">{m.cases} cases</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2 flex-wrap">
        {[
          { label: "Admin",      color: "bg-[#185FA5]" },
          { label: "Caseworker", color: "bg-[#1D9E75]" },
          { label: "Read-only",  color: "bg-[#6B6B6B]" },
        ].map((r) => (
          <div key={r.label} className="flex items-center gap-1 bg-[#EEF5FD] rounded-full px-2 py-1">
            <div className={`w-1.5 h-1.5 rounded-full ${r.color}`} />
            <span className="text-xs text-[#185FA5] font-medium">{r.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Feature data
───────────────────────────────────────────────────────────── */

const features = [
  {
    id: "case-management",
    name: "Case Management System",
    tagline: "Track cases from open to resolved.",
    bullets: [
      "Full case timeline with notes and file attachments",
      "Automated follow-up reminders",
      "Assign cases to staff members",
      "Case categories customised to your ward",
    ],
    illustration: <IllustrationCaseManagement />,
    gradient: "from-[#061E38] to-[#185FA5]",
  },
  {
    id: "resident-portal",
    name: "Resident Portal & PWA",
    tagline: "Residents submit and track complaints.",
    bullets: [
      "No app download required — works in any browser",
      "Residents register with GDPR consent",
      "Real-time case status updates",
      "Photo upload support for evidence",
    ],
    illustration: <IllustrationResidentPortal />,
    gradient: "from-[#0C447C] to-[#185FA5]",
  },
  {
    id: "unified-inbox",
    name: "Unified Inbox & Email",
    tagline: "All resident communications in one place.",
    bullets: [
      "Your own @clearmycase domain email",
      "Link emails directly to cases",
      "Reply from the portal",
      "Full email history per case",
    ],
    illustration: <IllustrationUnifiedInbox />,
    gradient: "from-[#185FA5] to-[#22C896]",
  },
  {
    id: "field-reporting",
    name: "Field Reporting",
    tagline: "Log issues during walkabouts.",
    bullets: [
      "Submit from any mobile browser",
      "GPS location automatically attached",
      "Photo evidence capture",
      "Instant case creation in the office portal",
    ],
    illustration: <IllustrationFieldReporting />,
    gradient: "from-[#1D9E75] to-[#22C896]",
  },
  {
    id: "gdpr",
    name: "GDPR & Compliance",
    tagline: "Built-in legal compliance.",
    bullets: [
      "Consent management and audit logs",
      "Subject Access Request handling",
      "Configurable data retention periods",
      "ICO-aligned data processing records",
    ],
    illustration: <IllustrationGDPR />,
    gradient: "from-[#0C447C] to-[#1D9E75]",
  },
  {
    id: "analytics",
    name: "Analytics & Reporting",
    tagline: "Insight into your ward's performance.",
    bullets: [
      "Case volume by category and status",
      "Resolution time tracking",
      "Ward hotspot mapping",
      "Monthly PDF report generation",
    ],
    illustration: <IllustrationAnalytics />,
    gradient: "from-[#185FA5] to-[#0C447C]",
  },
  {
    id: "calendar",
    name: "Calendar & Surgery Management",
    tagline: "Manage your schedule.",
    bullets: [
      "Ward surgery scheduling",
      "Case follow-up reminders",
      "Public holiday awareness",
      "Export to Google Calendar or Outlook",
    ],
    illustration: <IllustrationCalendar />,
    gradient: "from-[#061E38] to-[#0C447C]",
  },
  {
    id: "team",
    name: "Team Management",
    tagline: "Manage your office staff.",
    bullets: [
      "Role-based access control",
      "Staff activity logs",
      "Case assignment and escalation",
      "Email notifications per team member",
    ],
    illustration: <IllustrationTeamManagement />,
    gradient: "from-[#1D9E75] to-[#0F6E56]",
  },
];

/* ─────────────────────────────────────────────────────────────
   Page
───────────────────────────────────────────────────────────── */

export default function FeaturesPage() {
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
              <span className="text-sm text-white font-medium">Platform features</span>
            </div>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-5"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Every feature your ward office needs
            </h1>
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              Built specifically for UK ward councillors — not adapted from something else.
            </p>
          </AnimatedSection>

          {/* Feature jump links */}
          <AnimatedSection delay={200}>
            <div className="mt-8 flex flex-wrap gap-2 justify-center">
              {features.map((f) => (
                <a
                  key={f.id}
                  href={`#${f.id}`}
                  className="text-xs font-medium text-white/80 glass rounded-full px-3 py-1.5 hover:bg-white/20 transition-colors"
                >
                  {f.name}
                </a>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ============================================================
          ALTERNATING FEATURE SECTIONS
      ============================================================ */}
      <div>
        {features.map((feature, index) => {
          const isEven = index % 2 === 0;
          const bg = isEven ? "bg-white" : "bg-[#F8F7F3]";

          return (
            <section
              key={feature.id}
              id={feature.id}
              className={`${bg} py-20 lg:py-28 scroll-mt-20`}
              aria-labelledby={`heading-${feature.id}`}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                    isEven ? "" : "lg:[&>*:first-child]:order-last"
                  }`}
                >
                  {/* Text content */}
                  <AnimatedSection delay={0}>
                    <div>
                      {/* Feature number + gradient icon */}
                      <div className="inline-flex items-center gap-3 mb-5">
                        <div
                          className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${feature.gradient} icon-glow-hover transition-all duration-200`}
                        >
                          <span className="text-base font-extrabold text-white" style={{ fontFamily: "var(--font-jakarta)" }}>
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <span className="text-xs text-[#6B6B6B] font-medium uppercase tracking-wider">
                          Feature
                        </span>
                      </div>

                      <h2
                        id={`heading-${feature.id}`}
                        className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A2E] mb-3 leading-tight"
                        style={{ fontFamily: "var(--font-jakarta)" }}
                      >
                        {feature.name}
                      </h2>
                      <p className="text-[#6B6B6B] text-lg mb-6 leading-relaxed">
                        {feature.tagline}
                      </p>

                      <ul className="space-y-3" aria-label={`${feature.name} features`}>
                        {feature.bullets.map((bullet, bi) => (
                          <li key={bullet} className="flex items-start gap-3" style={{ animationDelay: `${bi * 80}ms` }}>
                            <CheckIcon />
                            <span className="text-[#1A1A2E] text-sm leading-relaxed">
                              {bullet}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </AnimatedSection>

                  {/* Illustration — with drop shadow + float */}
                  <AnimatedSection delay={150}>
                    <div className="flex justify-center lg:justify-end animate-float">
                      {feature.illustration}
                    </div>
                  </AnimatedSection>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ============================================================
          CTA
      ============================================================ */}
      <section
        className="py-20 lg:py-28 bg-gradient-hero relative overflow-hidden"
        aria-labelledby="features-cta-heading"
      >
        <div className="cta-particles" aria-hidden="true">
          <div className="cta-particle" /><div className="cta-particle" />
          <div className="cta-particle" /><div className="cta-particle" />
          <div className="cta-particle" /><div className="cta-particle" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-tight"
              id="features-cta-heading"
              style={{ fontFamily: "var(--font-jakarta)" }}
            >
              Ready to get started?
            </h2>
            <p className="text-white/70 text-lg mb-8">
              See every feature in action with a free 30-minute demo. We&apos;ll
              have your office set up the same day.
            </p>
            <Link
              href="/contact"
              className="btn-shimmer inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#185FA5] font-bold rounded-xl hover:bg-[#EEF5FD] hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 shadow-glow text-base"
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
