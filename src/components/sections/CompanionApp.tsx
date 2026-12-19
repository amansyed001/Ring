const APP_METRICS = [
  {
    label: 'Readiness',
    value: '89',
    detail: 'Balanced autonomic recovery after 7h 48m sleep.',
  },
  {
    label: 'Sleep Quality',
    value: '94',
    detail: '1h 52m deep sleep with minimal wake transitions.',
  },
  {
    label: 'HRV Balance',
    value: '68 ms',
    detail: 'Up 6 ms above your trailing 30-day baseline.',
  },
  {
    label: 'Stress Check',
    value: 'Restored',
    detail: 'Calm daytime sympathetic tone across the morning.',
  },
];

const HRV_BARS = [
  { day: 'M', h: 58, current: false },
  { day: 'T', h: 66, current: false },
  { day: 'W', h: 52, current: false },
  { day: 'T', h: 74, current: false },
  { day: 'F', h: 64, current: false },
  { day: 'S', h: 82, current: false },
  { day: 'S', h: 90, current: true },
];

export function CompanionApp() {
  return (
    <section
      id="app"
      className="relative min-h-[96vh] w-full bg-[#FBF5F1] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12">
        {/* Left Column: Headline + 2x2 hairline-divided metric grid (no glass cards) */}
        <div className="lg:col-span-5">
          <div className="eyebrow-label">Companion App</div>
          <h2 className="display-2 mt-3 text-[#0E1014]">
            Your day, at a glance.
          </h2>
          <p className="mt-5 text-[15px] leading-[1.7] text-[#3D4654]">
            Three numbers, every morning. Readiness, sleep quality, and the one
            thing your body would change today.
          </p>

          <div className="mt-10 grid grid-cols-2 border-t border-l border-[#0E1014]/12">
            {APP_METRICS.map((m) => (
              <div
                key={m.label}
                className="border-r border-b border-[#0E1014]/12 p-5 sm:p-6"
              >
                <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#7C8FA8]">
                  {m.label}
                </div>
                <div className="font-display mt-2 text-3xl text-[#0E1014] tabular-nums">
                  {m.value}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#5E6B7E]">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Center: Clean 280x590 Phone Dashboard Mockup */}
        <div className="lg:col-span-4 flex justify-center">
          <div
            className="relative h-[590px] w-[280px] overflow-hidden rounded-[42px] border-[7px] border-[#1A1D24] bg-[#0E1014] p-5 text-[#FBF5F1]"
            style={{
              boxShadow:
                '0 34px 80px -24px rgba(14,16,20,0.42), inset 0 1px 0 rgba(255,255,255,0.2)',
            }}
          >
            {/* Subtle speaker notch */}
            <div className="mx-auto mb-5 h-5 w-24 rounded-full bg-[#1A1D24]" aria-hidden="true" />

            <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#A8B5C7]">
              <span>Today</span>
              <span>Oct 18</span>
            </div>

            <div className="mt-4 flex flex-col items-center">
              {/* Gradient Circular Sleep Ring at 94 */}
              <div className="relative flex h-44 w-44 items-center justify-center">
                <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90" aria-hidden="true">
                  <defs>
                    <linearGradient id="auraSleepGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#E8C5B8" />
                      <stop offset="50%" stopColor="#7DD3FC" />
                      <stop offset="100%" stopColor="#FFEFD5" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="80"
                    cy="80"
                    r="66"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="9"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="66"
                    fill="none"
                    stroke="url(#auraSleepGrad)"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray="414.69"
                    strokeDashoffset="24.88"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-5xl font-light tracking-tight tabular-nums">
                    94
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#A8B5C7]">
                    Sleep
                  </span>
                </div>
              </div>
            </div>

            {/* Readiness Gauge Bar */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#D9DCE2]">Readiness</span>
                <span className="font-mono text-[#FFEFD5] tabular-nums">89%</span>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#E8C5B8] via-[#FFEFD5] to-[#7DD3FC]"
                  style={{ width: '89%' }}
                />
              </div>
            </div>

            {/* 7-Day HRV Bar Chart */}
            <div className="mt-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#D9DCE2]">7-day HRV</span>
                <span className="font-mono text-[#7DD3FC] tabular-nums">68 ms</span>
              </div>
              <div className="mt-3 flex h-20 items-end justify-between gap-2">
                {HRV_BARS.map((bar, idx) => (
                  <div key={`${bar.day}-${idx}`} className="flex flex-1 flex-col items-center gap-1.5">
                    <div
                      className={
                        bar.current
                          ? 'w-full rounded-t-md bg-gradient-to-t from-[#7C8FA8] to-[#7DD3FC]'
                          : 'w-full rounded-t-md bg-white/20'
                      }
                      style={{ height: `${bar.h}%` }}
                    />
                    <span className="text-[9px] text-[#7C8FA8]">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stress indicator row */}
            <div className="mt-3.5 flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#34D399] shadow-[0_0_10px_#34D399]" />
                <span className="text-xs text-[#D9DCE2]">Daytime stress</span>
              </div>
              <span className="text-xs font-medium text-[#34D399]">Restored</span>
            </div>
          </div>
        </div>

        {/* Right Flank (col-span-3): Airy breathing room clearing the 3D ring */}
        <div className="hidden lg:block lg:col-span-3" aria-hidden="true">
          <div className="h-[460px] w-full" />
        </div>
      </div>
    </section>
  );
}
