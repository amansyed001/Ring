const PUBLICATIONS = [
  { name: 'Bloomberg', style: 'font-sans text-[28px] sm:text-[36px] font-bold tracking-[-0.04em]' },
  { name: 'CNBC', style: 'font-sans text-[28px] sm:text-[34px] font-semibold tracking-[0.06em]' },
  { name: 'BBC', style: 'font-sans text-[28px] sm:text-[34px] font-bold tracking-[0.14em]' },
  { name: 'CNN', style: 'font-sans text-[30px] sm:text-[38px] font-extrabold tracking-[-0.06em] italic' },
  { name: 'WIRED', style: 'font-mono text-[24px] sm:text-[30px] font-medium tracking-[0.22em]' },
  { name: 'Fox News', style: 'font-display text-[32px] sm:text-[42px] font-semibold tracking-[-0.02em]' },
];

/**
 * Intentionally no z-index on PressStrip so the pinned 3D ring canvas
 * drifts smoothly over the typographic wordmarks during scroll.
 */
export function PressStrip() {
  const doubled = [...PUBLICATIONS, ...PUBLICATIONS];

  return (
    <section
      id="press"
      aria-label="Featured publications"
      className="relative flex h-[28vh] min-h-[190px] w-full flex-col items-center justify-center overflow-hidden border-y border-[#0E1014]/8 bg-gradient-to-b from-[#F4E4DC]/55 via-[#E8DCD0]/45 to-[#FBF5F1]"
    >
      <div className="mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-[#5E6B7E]">
        As featured in
      </div>

      <div className="marquee-mask w-full overflow-hidden">
        <div className="marquee-track flex w-max items-center animate-marquee">
          {doubled.map((pub, idx) => (
            <div
              key={`${pub.name}-${idx}`}
              className="flex h-[52px] items-center px-10 sm:px-14 text-[#2A2F38]/55 select-none whitespace-nowrap"
            >
              <span className={pub.style}>{pub.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
