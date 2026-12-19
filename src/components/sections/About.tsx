import { ArrowRight } from 'lucide-react';
import { ASSETS } from '@/src/lib/assets';
import type { RoutePath } from '@/src/lib/utils';

interface AboutProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function About({ onNavigate }: AboutProps) {
  return (
    <section
      id="about"
      className="relative min-h-[92vh] w-full bg-[#FBF5F1] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left & Center-Left: Founder Portrait + Story copy */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 items-stretch gap-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="h-full overflow-hidden rounded-[22px] border border-[#0E1014]/8 bg-[#E8DCD0]">
                <img
                  src={ASSETS.aboutFounder}
                  alt="Founder seated in a calm Scandinavian design workshop beside linen notebooks"
                  referrerPolicy="no-referrer"
                  className="h-full min-h-[360px] w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center md:col-span-6">
              <div className="eyebrow-label">Our story</div>
              <h2 className="display-2 mt-4 text-[#0E1014]">
                Built for the body you actually live in.
              </h2>
              <p className="mt-6 text-[15px] leading-[1.7] text-[#3D4654]">
                We started Hussayne because the wearables industry kept selling noise.
                Pings, badges, streaks. We wanted the opposite: a single ring on
                your finger that quietly notices the things your body tells you,
                and only speaks when it matters.
              </p>

              <div className="mt-8 border-t border-[#0E1014]/10 pt-5 text-xs text-[#5E6B7E]">
                <div className="font-medium text-[#0E1014]">Anders Lindholm</div>
                <div className="mt-0.5">Founder · Stockholm &amp; Zurich</div>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#0E1014] border-b border-[#0E1014]/35 pb-0.5 transition-colors hover:border-[#0E1014]"
                >
                  <span>Read our story</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right flank (col-span-5): Intentionally airy negative space for the choreographed 3D ring */}
        <div className="hidden lg:block lg:col-span-5" aria-hidden="true">
          <div className="h-[460px] w-full" />
        </div>
      </div>
    </section>
  );
}
