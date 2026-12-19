import { ArrowRight, Star } from 'lucide-react';
import { ASSETS } from '@/src/lib/assets';
import { RING_FINISHES, type FinishId } from '@/src/lib/finishes';
import { cn, type RoutePath } from '@/src/lib/utils';
import { DotPattern } from '@/src/components/ui/DotPattern';
import { GlassButton } from '@/src/components/ui/GlassButton';
import { LiquidGlassCard } from '@/src/components/ui/LiquidGlassCard';

interface HeroProps {
  finishId: FinishId;
  onSelectFinish: (id: FinishId) => void;
  onOpenCheckout: () => void;
  onNavigate: (path: RoutePath, hash?: string) => void;
}

const MINI_FEED = [
  {
    src: ASSETS.nanoChip,
    alt: 'Hussayne Ring 2 4mm nano-optical sensor chip macro',
    label: 'Chip',
    action: '/technology' as RoutePath,
  },
  {
    src: ASSETS.unboxingBox,
    alt: 'Warm dawn linen-wrapped presentation box',
    label: 'Box',
    hash: '#unboxing',
  },
  {
    src: ASSETS.heroDusk,
    alt: 'High-altitude alpine ridge at dusk',
    label: 'Dusk',
    hash: '#premium-banner',
  },
];

export function Hero({
  finishId,
  onSelectFinish,
  onOpenCheckout,
  onNavigate,
}: HeroProps) {
  const activeFinish = RING_FINISHES.find((f) => f.id === finishId) ?? RING_FINISHES[0];

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20 flex flex-col justify-between"
    >
      {/* Full-bleed dawn granite peak plate with high-contrast CSS filter */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#2A2F38]">
        <img
          src={ASSETS.heroDawn}
          alt="Moss-covered alpine granite peak rising above a cloud bank at dawn"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center hero-plate-filter animate-hero-drift"
        />
        {/* Subtle volumetric dawn sun warmth along upper-left horizon */}
        <div
          aria-hidden="true"
          className="absolute -left-24 top-1/4 h-[52vh] w-[52vw] rounded-full bg-[radial-gradient(circle,rgba(255,222,186,0.45)_0%,rgba(255,176,138,0.16)_45%,transparent_75%)] animate-sun-breathe"
        />
      </div>

      {/* Main 12-column editorial layout */}
      <div className="relative z-30 mx-auto grid w-full max-w-[1320px] flex-1 grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left column (col-span-5): Editorial proposition */}
        <div className="lg:col-span-5">
          <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.26em] text-[#0E1014]/85">
            Introducing Hussayne Ring 2
          </div>

          <h1 className="display-1 text-[#0E1014]">
            Wellness inspired by nature
          </h1>

          <p className="mt-5 max-w-[44ch] text-[15px] leading-[1.65] text-[#1A1D24]/90">
            A smart ring engineered with nano-precision sensors for sleep, stress,
            and recovery. Worn so quietly you forget it is there.
          </p>

          {/* Staggered mini-feed editorial gallery strip */}
          <div className="mt-7 flex items-center gap-0">
            {MINI_FEED.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() =>
                  item.action
                    ? onNavigate(item.action)
                    : onNavigate('/', item.hash)
                }
                className={cn(
                  'group relative cursor-pointer transition-transform duration-200 hover:-translate-y-1.5 hover:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E1014]',
                  idx > 0 && '-ml-3'
                )}
                style={{
                  transform: `rotate(${idx === 0 ? -4 : idx === 1 ? 1.5 : 4.5}deg) translateY(${idx === 1 ? -6 : 0}px)`,
                }}
                aria-label={`Explore ${item.label}`}
              >
                <LiquidGlassCard
                  borderRadius="14px"
                  shadowIntensity="sm"
                  glowIntensity="none"
                  className="h-[88px] w-[72px] p-1"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded-[10px] object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </LiquidGlassCard>
              </button>
            ))}
            <div className="ml-5 text-xs leading-snug text-[#1A1D24]/85">
              <div className="font-medium text-[#0E1014]">Inside Gen 2</div>
              <div className="text-[#3D4654]">Chip · Box · Alpine dusk</div>
            </div>
          </div>

          {/* Primary CTA + quiet secondary link */}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <GlassButton size="lg" variant="ink" onClick={onOpenCheckout}>
              <span>Shop now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </GlassButton>
            <button
              type="button"
              onClick={() => onNavigate('/', '#about')}
              className="cursor-pointer border-b border-[#0E1014]/40 pb-0.5 text-sm font-medium text-[#0E1014] transition-colors hover:border-[#0E1014] whitespace-nowrap shrink-0"
            >
              Why Hussayne
            </button>
          </div>
        </div>

        {/* Center column (col-span-3): Open sky frame reserved for the pinned 3D WebGL ring */}
        <div className="hidden lg:flex lg:col-span-3 flex-col items-center justify-end self-stretch pb-2">
          <div className="h-64 w-full" aria-hidden="true" />
          {/* Interactive hardware finish selector directly below the ring */}
          <LiquidGlassCard
            borderRadius="9999px"
            shadowIntensity="xs"
            glowIntensity="xs"
            className="pointer-events-auto px-3 py-1.5"
          >
            <div className="flex items-center gap-2.5">
              {RING_FINISHES.map((finish) => {
                const selected = finish.id === finishId;
                return (
                  <button
                    key={finish.id}
                    type="button"
                    onClick={() => onSelectFinish(finish.id)}
                    title={finish.name}
                    aria-label={`Select ${finish.name} finish`}
                    aria-pressed={selected}
                    className={cn(
                      'h-5 w-5 cursor-pointer rounded-full border transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E1014]',
                      selected
                        ? 'scale-115 border-[#0E1014] ring-2 ring-white/80'
                        : 'border-white/80 hover:scale-110'
                    )}
                    style={{ background: finish.swatchGradient }}
                  />
                );
              })}
              <span className="ml-1 pr-1 text-[11px] font-medium text-[#1A1D24] whitespace-nowrap">
                {activeFinish.shortName}
              </span>
            </div>
          </LiquidGlassCard>
          <p className="mt-2.5 text-[11px] tracking-[0.14em] uppercase text-[#FBF5F1]/90 drop-shadow-[0_1px_6px_rgba(14,16,20,0.45)]">
            Drag ring to rotate
          </p>
        </div>

        {/* Right column (col-span-4): Lifestyle portrait glass card */}
        <div className="lg:col-span-4 lg:flex lg:justify-end">
          <LiquidGlassCard
            borderRadius="26px"
            shadowIntensity="lg"
            glowIntensity="sm"
            className="w-full max-w-[360px] p-2.5"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-[#E8D0C5]">
              <img
                src={ASSETS.heroPortrait}
                alt="Editorial portrait of a woman in soft morning light wearing cream cashmere"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
              <DotPattern className="text-white" opacity={0.14} />
              {/* Measured contrast scrim for legible bottom copy */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#0E1014]/82 via-[#0E1014]/38 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-5 text-[#FBF5F1]">
                <div className="font-display text-3xl leading-tight tracking-tight">
                  Closer to nature.
                </div>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex -space-x-2" aria-hidden="true">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/70 bg-[#D4A5A5] text-[9px] font-semibold text-[#0E1014]">
                        KT
                      </span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/70 bg-[#A8B5C7] text-[9px] font-semibold text-[#0E1014]">
                        PN
                      </span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/70 bg-[#E8C5B8] text-[9px] font-semibold text-[#0E1014]">
                        HA
                      </span>
                    </div>
                    <span className="text-xs text-[#FBF5F1]/90">
                      50k+ wearing Hussayne
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-xs tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-[#F0A858] text-[#F0A858]" aria-hidden="true" />
                    <span className="font-medium">4.9</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3 text-[11px] text-[#FBF5F1]/85">
                  <span>Ships in 14 days · Free worldwide</span>
                  <button
                    type="button"
                    onClick={onOpenCheckout}
                    className="cursor-pointer font-medium text-[#FFEFD5] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
                  >
                    Find your size
                  </button>
                </div>
              </div>
            </div>
          </LiquidGlassCard>
        </div>
      </div>

      {/* Mobile finish selector */}
      <div className="relative z-30 mt-8 flex flex-col items-center lg:hidden">
        <LiquidGlassCard borderRadius="9999px" shadowIntensity="xs" className="px-3.5 py-2">
          <div className="flex items-center gap-3">
            {RING_FINISHES.map((finish) => {
              const selected = finish.id === finishId;
              return (
                <button
                  key={finish.id}
                  type="button"
                  onClick={() => onSelectFinish(finish.id)}
                  aria-label={`Select ${finish.name} finish`}
                  className={cn(
                    'h-5 w-5 cursor-pointer rounded-full border transition-transform',
                    selected ? 'scale-110 border-[#0E1014] ring-2 ring-white' : 'border-white/80'
                  )}
                  style={{ background: finish.swatchGradient }}
                />
              );
            })}
            <span className="text-xs font-medium text-[#0E1014]">{activeFinish.name}</span>
          </div>
        </LiquidGlassCard>
      </div>
    </section>
  );
}
