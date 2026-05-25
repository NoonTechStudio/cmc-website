export default function HeroDashboard() {
  return (
    <div className="relative w-full max-w-2xl mx-auto animate-float" aria-hidden="true">
      {/* Outer glow halo */}
      <div
        className="absolute -inset-4 rounded-3xl"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, rgba(24,95,165,0.22) 0%, rgba(29,158,117,0.10) 60%, transparent 80%)",
          filter: "blur(24px)",
          zIndex: -1,
        }}
      />

      {/* Dashboard frame */}
      <div className="grid grid-cols-5 gap-3 bg-[#F0EEE8] rounded-2xl p-4 shadow-2xl border border-white/60 shadow-[0_32px_64px_rgba(6,30,56,0.35)]">

        {/* ── LEFT PANEL — Councillor Office Portal ── */}
        <div className="col-span-3 bg-white rounded-xl overflow-hidden shadow-card border border-[#E2E0D8]">

          {/* Header bar */}
          <div
            className="px-3 py-2 flex items-center justify-between"
            style={{ background: "linear-gradient(90deg, #0C447C 0%, #185FA5 100%)" }}
          >
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-white/50" />
              <div className="w-2 h-2 rounded-full bg-white/30" />
              <div className="w-2 h-2 rounded-full bg-white/30" />
              <span
                className="text-white text-xs font-semibold ml-1"
                style={{ fontFamily: "var(--font-jakarta)" }}
              >
                Office Portal
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          <div className="flex h-56">
            {/* Sidebar */}
            <div className="w-14 bg-[#F8F7F3] border-r border-[#E2E0D8] py-3 flex flex-col items-center gap-2.5">
              {[
                { active: true },
                { active: false },
                { active: false },
                { active: false },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                    item.active
                      ? "bg-[#185FA5] shadow-sm"
                      : "hover:bg-[#EEF5FD]"
                  }`}
                >
                  <div
                    className={`w-3.5 h-3.5 rounded-sm ${
                      item.active ? "bg-white" : "bg-[#6B6B6B]"
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* Main content */}
            <div className="flex-1 p-3 overflow-hidden">
              {/* Stats row */}
              <div className="grid grid-cols-3 gap-1.5 mb-3">
                {[
                  { label: "Open",     value: "12", color: "text-[#185FA5]", bg: "bg-[#EEF5FD]" },
                  { label: "Pending",  value: "5",  color: "text-amber-600", bg: "bg-amber-50"   },
                  { label: "Resolved", value: "47", color: "text-[#1D9E75]", bg: "bg-emerald-50" },
                ].map((stat) => (
                  <div key={stat.label} className={`${stat.bg} rounded-lg p-1.5 text-center`}>
                    <div className={`text-base font-bold ${stat.color}`} style={{ fontFamily: "var(--font-jakarta)" }}>
                      {stat.value}
                    </div>
                    <div className="text-[8px] text-[#6B6B6B]">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Case list */}
              <div className="space-y-1.5">
                {[
                  { id: "#142", title: "Pothole on Mill Road",  badge: "Open",       badgeColor: "bg-[#EEF5FD] text-[#185FA5]"   },
                  { id: "#141", title: "Street light outage",   badge: "In Progress", badgeColor: "bg-amber-50 text-amber-600"     },
                  { id: "#140", title: "Planning objection",    badge: "Pending",     badgeColor: "bg-purple-50 text-purple-600"   },
                  { id: "#139", title: "Noise complaint",       badge: "Resolved",    badgeColor: "bg-emerald-50 text-[#1D9E75]"  },
                ].map((c) => (
                  <div
                    key={c.id}
                    className="flex items-center gap-2 bg-[#F8F7F3] hover:bg-[#EEF5FD] rounded-lg px-2 py-1.5 cursor-pointer transition-colors group"
                  >
                    <span className="text-[9px] text-[#6B6B6B] font-mono w-6 shrink-0">{c.id}</span>
                    <span className="text-[9px] text-[#1A1A2E] flex-1 truncate">{c.title}</span>
                    <span className={`text-[7px] px-1.5 py-0.5 rounded-full font-medium shrink-0 ${c.badgeColor}`}>
                      {c.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT PANEL — Resident Mobile Portal ── */}
        <div className="col-span-2 flex items-start justify-center pt-2">
          {/* Phone frame */}
          <div
            className="w-full max-w-[130px] rounded-2xl p-1 shadow-xl"
            style={{ background: "linear-gradient(135deg, #061E38 0%, #1A1A2E 100%)" }}
          >
            <div className="bg-white rounded-xl overflow-hidden">
              {/* Status bar */}
              <div
                className="px-2 py-1.5 flex items-center justify-between"
                style={{ background: "linear-gradient(90deg, #0C447C 0%, #185FA5 100%)" }}
              >
                <span className="text-white text-[7px] font-medium">9:41</span>
                <div className="flex gap-0.5">
                  <div className="w-1 h-1 rounded-full bg-white/80" />
                  <div className="w-1 h-1 rounded-full bg-white/80" />
                  <div className="w-1 h-1 rounded-full bg-white/80" />
                </div>
              </div>

              {/* App content */}
              <div className="p-2 bg-[#F8F7F3]">
                <div className="mb-2">
                  <p className="text-[7px] text-[#6B6B6B]">Your ward portal</p>
                  <p className="text-[9px] font-bold text-[#1A1A2E]" style={{ fontFamily: "var(--font-jakarta)" }}>
                    Report an Issue
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="bg-white rounded-lg px-2 py-1.5 border border-[#E2E0D8] shadow-sm">
                    <p className="text-[6px] text-[#6B6B6B] mb-0.5">Issue type</p>
                    <p className="text-[8px] text-[#1A1A2E] font-medium">🛣️ Roads & Pavements</p>
                  </div>

                  <div className="bg-white rounded-lg px-2 py-1.5 border border-[#E2E0D8] shadow-sm">
                    <p className="text-[6px] text-[#6B6B6B] mb-0.5">Description</p>
                    <p className="text-[7px] text-[#1A1A2E]">Large pothole on the corner...</p>
                  </div>

                  {/* Photo attach */}
                  <div className="bg-[#EEF5FD] rounded-lg px-2 py-2 border border-[#185FA5]/20 flex items-center gap-1.5">
                    <div className="w-8 h-6 bg-[#185FA5]/20 rounded flex items-center justify-center">
                      <svg className="w-3 h-3 text-[#185FA5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <span className="text-[7px] text-[#185FA5] font-medium">Photo attached</span>
                  </div>

                  {/* Location */}
                  <div className="bg-white rounded-lg px-2 py-1.5 border border-[#E2E0D8] flex items-center gap-1">
                    <svg className="w-2.5 h-2.5 text-[#1D9E75]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-[7px] text-[#1A1A2E]">Mill Road, Ward 4</span>
                  </div>

                  {/* Submit */}
                  <button
                    className="w-full text-white text-[8px] font-semibold rounded-lg py-1.5 text-center"
                    style={{ background: "linear-gradient(90deg, #0C447C 0%, #185FA5 100%)", fontFamily: "var(--font-jakarta)" }}
                  >
                    Submit Report →
                  </button>
                </div>

                {/* Tab bar */}
                <div className="mt-2 pt-1.5 border-t border-[#E2E0D8] flex justify-around">
                  {["🏠", "📋", "📍", "👤"].map((icon, i) => (
                    <span key={i} className={`text-[10px] ${i === 2 ? "text-[#185FA5]" : "text-[#6B6B6B]"}`}>
                      {icon}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Floating badges ── */}
      <div className="absolute -bottom-4 left-4 bg-white rounded-xl shadow-hover border border-[#E2E0D8] px-3 py-2 flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-[#EEF5FD] flex items-center justify-center text-sm">🔒</div>
        <div>
          <div className="text-[9px] font-bold text-[#1A1A2E]" style={{ fontFamily: "var(--font-jakarta)" }}>UK GDPR</div>
          <div className="text-[8px] text-[#1D9E75] font-medium">Compliant</div>
        </div>
      </div>

      <div
        className="absolute -top-3 right-6 rounded-xl shadow-lg px-3 py-2 flex items-center gap-2"
        style={{ background: "linear-gradient(135deg, #0C447C 0%, #185FA5 100%)" }}
      >
        <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-sm">📱</div>
        <div>
          <div className="text-[9px] font-bold text-white" style={{ fontFamily: "var(--font-jakarta)" }}>Mobile-first</div>
          <div className="text-[8px] text-white/70">No app download</div>
        </div>
      </div>
    </div>
  );
}
