import { ArrowRight } from 'lucide-react';
import { ASSETS } from '@/src/lib/assets';
import { GlassButton } from '@/src/components/ui/GlassButton';
import type { RoutePath } from '@/src/lib/utils';

interface AboutPageProps {
  onOpenCheckout: () => void;
  onNavigate: (path: RoutePath) => void;
}

const TIMELINE = [
  {
    year: '2021',
    title: 'First brass bench prototype',
    detail:
      'Born in a Stockholm workshop with a single goal: read arterial pulse variability cleanly without adding another screen to daily life.',
  },
  {
    year: '2022',
    title: 'Palmar optical validation',
    detail:
      'Completed multi-center sleep lab comparisons across 420 nights, confirming strong alignment between finger-artery PPG and clinical ECG baselines.',
  },
  {
    year: '2023',
    title: 'Hussayne Ring 1 release',
    detail:
      'Shipped our inaugural titanium band to early runners, physicians, and designers across 28 countries with zero paid social advertising.',
  },
  {
    year: '2024',
    title: 'Custom 4mm nano-chip program',
    detail:
      'Brought optical sensing and thermal compensation in-house in Zurich, cutting idle power draw by 41 percent.',
  },
  {
    year: '2026',
    title: 'Hussayne Ring 2',
    detail:
      'Thinner comfort crown, seven-day battery density, 100m sapphire seal, and four finishes tuned to natural light.',
  },
];

const VALUES = [
  {
    num: '01',
    title: 'Quiet presence',
    body: 'Technology belongs in the background of your day. Hussayne never buzzes, glows, or asks for your attention at dinner.',
  },
  {
    num: '02',
    title: 'Material honesty',
    body: 'Aerospace titanium, medical sapphire, unbleached linen packaging. Every millimeter is chosen for touch and longevity.',
  },
  {
    num: '03',
    title: 'Calm interpretation',
    body: 'We do not flood you with 40 raw graphs. Three clear morning cues replace anxiety with grounded awareness.',
  },
];

export function AboutPage({ onOpenCheckout, onNavigate }: AboutPageProps) {
  return (
    <div className="min-h-screen w-full bg-[#FBF5F1] pt-36 pb-24">
      {/* Founder Editorial Section */}
      <section id="story" className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[26px] border border-[#0E1014]/8 bg-[#E8DCD0]">
            <img
              src={ASSETS.aboutFounder}
              alt="Anders Lindholm seated in his Scandinavian design workshop"
              referrerPolicy="no-referrer"
              className="aspect-[3/4] max-h-[620px] w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="eyebrow-label">About Hussayne</div>
          <h1 className="display-1 mt-4 text-[#0E1014]">
            Built for the body you actually live in.
          </h1>
          <p className="mt-6 text-[15px] leading-[1.75] text-[#3D4654]">
            We started Hussayne because the wearables industry kept selling noise.
            Pings, badges, streaks. We wanted the opposite: a single ring on
            your finger that quietly notices the things your body tells you, and
            only speaks when it matters.
          </p>
          <p className="mt-4 text-[15px] leading-[1.75] text-[#3D4654]">
            Today our small team of industrial designers, photonics engineers,
            and sleep researchers works between Stockholm and Zurich with one
            filter for every decision: does this make the wearer calmer and more
            attuned?
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <GlassButton size="lg" variant="ink" onClick={onOpenCheckout}>
              <span>Order Hussayne Ring 2</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </GlassButton>
            <button
              type="button"
              onClick={() => onNavigate('/technology')}
              className="cursor-pointer border-b border-[#0E1014]/35 pb-0.5 text-sm font-medium text-[#0E1014] hover:border-[#0E1014]"
            >
              Read the engineering spec
            </button>
          </div>
        </div>
      </section>

      {/* Five-Year Timeline */}
      <section id="timeline" className="mx-auto mt-28 max-w-[1100px] px-6">
        <div className="mb-12">
          <div className="eyebrow-label">Five-year timeline</div>
          <h2 className="display-2 mt-3 text-[#0E1014]">
            Measured progress, never rushed.
          </h2>
        </div>

        <div className="divide-y divide-[#0E1014]/12 border-y border-[#0E1014]/12">
          {TIMELINE.map((item) => (
            <div key={item.year} className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline">
              <div className="font-mono text-sm font-medium text-[#B88B82] tabular-nums md:col-span-2">
                {item.year}
              </div>
              <div className="font-display text-2xl sm:text-3xl text-[#0E1014] md:col-span-4">
                {item.title}
              </div>
              <p className="text-sm leading-relaxed text-[#3D4654] md:col-span-6">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Design Values */}
      <section id="values" className="mx-auto mt-28 max-w-[1240px] px-6">
        <div className="grid grid-cols-1 gap-10 border-t border-[#0E1014]/12 pt-16 md:grid-cols-3">
          {VALUES.map((val) => (
            <div key={val.num}>
              <div className="font-mono text-xs text-[#7C8FA8]">{val.num}</div>
              <h3 className="font-display mt-3 text-3xl text-[#0E1014]">
                {val.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-[#3D4654]">
                {val.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
