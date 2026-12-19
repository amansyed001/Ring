import { ArrowRight } from 'lucide-react';
import { ASSETS } from '@/src/lib/assets';
import { GlassButton } from '@/src/components/ui/GlassButton';
import type { RoutePath } from '@/src/lib/utils';

interface PremiumBannerProps {
  onOpenCheckout: () => void;
  onNavigate: (path: RoutePath) => void;
}

export function PremiumBanner({ onOpenCheckout, onNavigate }: PremiumBannerProps) {
  return (
    <section
      id="premium-banner"
      className="relative flex min-h-[78vh] w-full flex-col justify-between overflow-hidden bg-[#1A1D24] px-6 py-24 text-[#FBF5F1]"
    >
      <img
        src={ASSETS.heroDusk}
        alt="Alpine granite outcrop at dusk under a deep violet and indigo sky"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Measured dusk gradient scrim ensuring WCAG AA readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1014]/88 via-[#0E1014]/38 to-[#0E1014]/45"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1260px]">
        <div className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#FFEFD5]/90">
          Second Generation
        </div>
        <h2 className="display-1 mt-4 max-w-2xl text-[#FBF5F1]">
          Designed to fade into the day.
        </h2>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <GlassButton size="lg" variant="light" onClick={onOpenCheckout}>
            <span>Reserve Hussayne Ring 2</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </GlassButton>
          <button
            type="button"
            onClick={() => onNavigate('/technology')}
            className="cursor-pointer border-b border-white/45 pb-0.5 text-sm font-medium text-[#FBF5F1] transition-colors hover:border-white"
          >
            Explore the technology
          </button>
        </div>
      </div>

      {/* Full-width bottom editorial brand signature */}
      <div className="relative z-10 mx-auto mt-20 w-full max-w-[1260px] border-t border-white/20 pt-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div
          className="font-display font-light leading-none tracking-[0.22em] text-[#FBF5F1]/90"
          style={{ fontSize: 'clamp(3.2rem, 11vw, 9rem)' }}
        >
          HUSSAYNE
        </div>
        <div className="pb-2 text-xs uppercase tracking-[0.24em] text-[#D9DCE2]/80">
          Ring 2 · Grade 5 Titanium · 100m
        </div>
      </div>
    </section>
  );
}
