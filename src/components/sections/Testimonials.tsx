import { ASSETS } from '@/src/lib/assets';
import { LiquidGlassCard } from '@/src/components/ui/LiquidGlassCard';

interface TestimonialItem {
  name: string;
  role: string;
  location: string;
  quote: string;
  photo?: string;
  photoAlt?: string;
  monogram: string;
  palette: string;
  accent: string;
  metric: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Kenji Tanaka',
    role: 'Ultra-marathoner',
    location: 'KYOTO, JAPAN',
    quote:
      'It is the only thing on me that I forget I am wearing. The recovery score has rebuilt how I plan training weeks.',
    monogram: 'KT',
    palette: 'linear-gradient(155deg, #2A2F38 0%, #4A5668 55%, #8CA0B5 100%)',
    accent: '#7DD3FC',
    metric: '160 km / week',
  },
  {
    name: 'Priya Nair',
    role: 'Chief Operating Officer',
    location: 'LONDON, UK',
    quote:
      'I sleep better now because Hussayne is honest with me in the morning. No theatrics, just a number that turns out to be right.',
    photo: ASSETS.heroPortrait,
    photoAlt: 'Portrait of Priya Nair in warm natural light',
    monogram: 'PN',
    palette: 'linear-gradient(155deg, #D4A5A5 0%, #E8C5B8 55%, #F4E4DC 100%)',
    accent: '#F0A858',
    metric: '94 avg sleep',
  },
  {
    name: 'Henrik Aalbers',
    role: 'Surgeon, retired',
    location: 'UTRECHT, NL',
    quote:
      'The stress check caught a bad week before I noticed it. That alone earned its place on my hand.',
    monogram: 'HA',
    palette: 'linear-gradient(155deg, #3D4654 0%, #687382 55%, #B8C0CA 100%)',
    accent: '#FFEFD5',
    metric: '68 ms HRV',
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative w-full border-t border-[#0E1014]/8 bg-[#FBF5F1] pt-56 pb-32"
    >
      <div className="mx-auto max-w-[1260px] px-6">
        <div className="max-w-3xl">
          <div className="eyebrow-label">Worn by</div>
          <h2
            className="font-display mt-3 tracking-tight leading-[1.05] text-[#0E1014]"
            style={{
              fontSize: 'clamp(40px, 5.5vw, 76px)',
              fontFeatureSettings: '"liga", "calt", "dlig"',
              textWrap: 'balance',
            }}
          >
            People who notice the quiet things.
          </h2>
          <p className="mt-5 max-w-[56ch] text-[15px] leading-[1.7] text-[#3D4654]">
            Real wearers, real wrists. The kind of people who know the
            difference between a number that sounds right and one that is.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <LiquidGlassCard
              key={item.name}
              borderRadius="24px"
              shadowIntensity="sm"
              glowIntensity="xs"
              tone="light"
              className="flex h-full flex-col p-3"
            >
              <figure className="flex h-full flex-col">
                {/* 4:5 Portrait Frame */}
                <div
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px]"
                  style={{ background: item.palette }}
                >
                  {item.photo ? (
                    <img
                      src={item.photo}
                      alt={item.photoAlt ?? item.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    /* Refined Kinfolk editorial portrait plate for secondary slots */
                    <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-[#FBF5F1]">
                      <svg
                        viewBox="0 0 240 280"
                        className="absolute inset-0 h-full w-full opacity-25"
                        aria-hidden="true"
                      >
                        <circle cx="120" cy="112" r="78" fill="none" stroke="white" strokeWidth="0.8" />
                        <circle cx="120" cy="112" r="112" fill="none" stroke="white" strokeWidth="0.6" strokeDasharray="3 5" />
                        <path d="M 32 250 Q 120 185 208 250" fill="none" stroke="white" strokeWidth="0.8" />
                      </svg>
                      <span className="font-display relative text-7xl font-light tracking-[0.12em] text-white/90">
                        {item.monogram}
                      </span>
                      <span
                        className="relative mt-4 font-mono text-[11px] uppercase tracking-[0.22em]"
                        style={{ color: item.accent }}
                      >
                        {item.metric}
                      </span>
                    </div>
                  )}

                  {/* Subtle top-left location tag & bottom readability gradient */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/25 to-transparent"
                  />
                  <div className="absolute left-3.5 top-3.5 text-[10px] font-medium uppercase tracking-[0.24em] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
                    {item.location}
                  </div>
                </div>

                {/* Quote Body with separated quote glyph + hairline rule */}
                <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="font-display text-3xl italic leading-none text-[#B88B82]"
                    >
                      &ldquo;
                    </span>
                    <div className="h-px flex-1 bg-[#0E1014]/12" aria-hidden="true" />
                  </div>

                  <blockquote className="font-display mt-3 text-[22px] italic leading-[1.35] text-[#0E1014]">
                    {item.quote}
                  </blockquote>

                  {/* Aligned byline using mt-auto */}
                  <figcaption className="mt-auto pt-7">
                    <div className="h-px w-full bg-[#0E1014]/10" aria-hidden="true" />
                    <div className="pt-4">
                      <div className="font-display text-xl text-[#0E1014]">
                        {item.name}
                      </div>
                      <div className="mt-1 text-[10px] font-medium uppercase tracking-[0.28em] text-[#5E6B7E]">
                        {item.role}
                      </div>
                    </div>
                  </figcaption>
                </div>
              </figure>
            </LiquidGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
