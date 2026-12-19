import { LiquidGlassCard } from '@/src/components/ui/LiquidGlassCard';

interface SignalRow {
  eyebrow: string;
  headline: string;
  description: string;
  metricValue: string;
  metricUnit: string;
  metricLabel: string;
  stroke: string;
  dotColor: string;
  path: string;
}

const SIGNALS: SignalRow[] = [
  {
    eyebrow: 'HRV',
    headline: 'Hear strain before you feel it.',
    description:
      'Optical arterial pulse reading at the finger captures beat-to-beat variability with clinical calm, revealing early nervous system load while you rest.',
    metricValue: '68',
    metricUnit: 'ms',
    metricLabel: 'Nightly baseline',
    stroke: '#5E6B7E',
    dotColor: '#7DD3FC',
    path: 'M 4 44 C 38 40, 56 18, 92 24 C 128 30, 148 12, 186 16 C 218 20, 236 8, 266 14',
  },
  {
    eyebrow: 'SLEEP',
    headline: 'Rest measured without screens.',
    description:
      'Infrared PPG, skin temperature, and quiet micro-motion classify deep, REM, and light cycles automatically without glowing straps or midnight notifications.',
    metricValue: '94',
    metricUnit: '/100',
    metricLabel: 'Sleep efficiency',
    stroke: '#B88B82',
    dotColor: '#F0A858',
    path: 'M 4 22 C 36 8, 62 46, 98 42 C 132 38, 154 12, 192 20 C 224 28, 240 16, 266 18',
  },
  {
    eyebrow: 'RECOVERY',
    headline: 'One clear readiness cue each morning.',
    description:
      'Overnight thermal shifts, resting heart rate, and seven-day strain balance distill into a single grounded recommendation so you know when to push or restore.',
    metricValue: '89',
    metricUnit: '%',
    metricLabel: 'Readiness index',
    stroke: '#3D4654',
    dotColor: '#34D399',
    path: 'M 4 38 C 44 36, 74 30, 108 24 C 142 18, 174 22, 206 14 C 232 8, 248 10, 266 6',
  },
];

export function Benefits() {
  return (
    <section
      id="benefits"
      className="relative min-h-[96vh] w-full border-t border-[#0E1014]/8 bg-gradient-to-b from-[#FBF5F1] via-[#F4E4DC]/40 to-[#FBF5F1] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-12 px-6 lg:grid-cols-12">
        {/* Left flank (col-span-4): Reserved negative space for choreographed 3D ring */}
        <div className="hidden lg:block lg:col-span-4" aria-hidden="true">
          <div className="h-[520px] w-full" />
        </div>

        {/* Right Editorial Content (col-span-8) */}
        <div className="lg:col-span-8">
          <div className="mb-12">
            <div className="eyebrow-label">Signals that matter</div>
            <h2 className="display-2 mt-3 text-[#0E1014]">
              Quiet accuracy across every hour.
            </h2>
          </div>

          <div className="divide-y divide-[#0E1014]/12 border-y border-[#0E1014]/12">
            {SIGNALS.map((signal) => (
              <div
                key={signal.eyebrow}
                className="grid grid-cols-1 items-center gap-6 py-9 md:grid-cols-12"
              >
                <div className="md:col-span-5">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7C8FA8]">
                    {signal.eyebrow}
                  </div>
                  <h3 className="font-display mt-2 text-2xl sm:text-[28px] leading-tight text-[#0E1014]">
                    {signal.headline}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3D4654]">
                    {signal.description}
                  </p>
                </div>

                {/* Inline SVG sparkline with animateMotion moving dot */}
                <div className="md:col-span-4 flex items-center justify-center">
                  <svg
                    viewBox="0 0 272 54"
                    className="h-14 w-full max-w-[240px] overflow-visible"
                    aria-hidden="true"
                  >
                    <line
                      x1="0"
                      y1="48"
                      x2="272"
                      y2="48"
                      stroke="#0E1014"
                      strokeOpacity="0.08"
                      strokeWidth="1"
                    />
                    <path
                      id={`spark-${signal.eyebrow}`}
                      d={signal.path}
                      fill="none"
                      stroke={signal.stroke}
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                    <circle r="4" fill={signal.dotColor}>
                      <animateMotion
                        dur="5.5s"
                        repeatCount="indefinite"
                        path={signal.path}
                      />
                    </circle>
                    <circle r="8" fill={signal.dotColor} opacity="0.22">
                      <animateMotion
                        dur="5.5s"
                        repeatCount="indefinite"
                        path={signal.path}
                      />
                    </circle>
                  </svg>
                </div>

                {/* Single liquid glass metric readout */}
                <div className="md:col-span-3 flex md:justify-end">
                  <LiquidGlassCard
                    borderRadius="20px"
                    shadowIntensity="xs"
                    glowIntensity="xs"
                    className="px-5 py-3.5 text-right min-w-[138px]"
                  >
                    <div className="font-mono text-2xl font-medium tracking-tight text-[#0E1014] tabular-nums">
                      {signal.metricValue}
                      <span className="ml-0.5 text-xs font-normal text-[#5E6B7E]">
                        {signal.metricUnit}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#5E6B7E]">
                      {signal.metricLabel}
                    </div>
                  </LiquidGlassCard>
                </div>
              </div>
            ))}
          </div>

          {/* Closing pull-quote */}
          <figure className="mt-14 max-w-2xl">
            <blockquote className="font-display text-3xl sm:text-[36px] italic leading-[1.2] text-[#0E1014]">
              &ldquo;Three numbers do more for daily decisions than thirty.&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-[11px] font-medium uppercase tracking-[0.26em] text-[#5E6B7E]">
              Hussayne Research, 2025
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
