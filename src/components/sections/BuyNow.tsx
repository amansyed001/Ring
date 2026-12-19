import { ArrowRight } from 'lucide-react';
import { BASE_PRICE, RING_FINISHES, type FinishId } from '@/src/lib/finishes';
import { cn } from '@/src/lib/utils';
import { GlassButton } from '@/src/components/ui/GlassButton';
import { LiquidGlassCard } from '@/src/components/ui/LiquidGlassCard';

interface BuyNowProps {
  finishId: FinishId;
  onSelectFinish: (id: FinishId) => void;
  onOpenCheckout: () => void;
}

export function BuyNow({
  finishId,
  onSelectFinish,
  onOpenCheckout,
}: BuyNowProps) {
  const activeFinish = RING_FINISHES.find((f) => f.id === finishId) ?? RING_FINISHES[0];
  const price = BASE_PRICE + activeFinish.priceDelta;

  return (
    <section
      id="buy"
      className="relative flex h-screen min-h-[700px] w-full flex-col items-center justify-between overflow-hidden bg-[radial-gradient(circle_at_50%_46%,#FFFFFF_0%,#F4E4DC_58%,#E8DCD0_100%)] px-6 pt-28 pb-16"
    >
      {/* Top Centered Headline */}
      <div className="relative z-30 max-w-2xl text-center">
        <div className="eyebrow-label">Pre-order Gen 2</div>
        <h2 className="display-2 mt-3 text-[#0E1014]">
          Quietly extraordinary.
        </h2>
        <p className="mx-auto mt-3 max-w-[46ch] text-[15px] leading-relaxed text-[#3D4654]">
          One ring. Seven days of battery. A lifetime of insight into the body
          you carry every day.
        </p>
      </div>

      {/* Center Pocket reserved for the static, draggable 3D WebGL Ring */}
      <div className="flex flex-1 flex-col items-center justify-end pb-4" aria-hidden="true">
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#5E6B7E]/80">
          Drag to inspect every angle
        </span>
      </div>

      {/* Bottom Price Pill + CTA inside a single LiquidGlass surface */}
      <div className="relative z-30 flex w-full flex-col items-center gap-5">
        <LiquidGlassCard
          borderRadius="9999px"
          shadowIntensity="lg"
          glowIntensity="sm"
          tone="light"
          className="w-full max-w-[560px] px-4 py-2.5 sm:px-6 sm:py-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex flex-col leading-none">
                <span className="font-display text-3xl text-[#0E1014] tabular-nums">
                  ${price}
                </span>
                <span className="mt-0.5 text-[11px] text-[#5E6B7E]">
                  {activeFinish.name}
                </span>
              </div>

              <div className="h-7 w-px bg-[#0E1014]/12 hidden sm:block" aria-hidden="true" />

              <div className="flex items-center gap-2" role="radiogroup" aria-label="Ring finish">
                {RING_FINISHES.map((finish) => {
                  const selected = finish.id === finishId;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-label={finish.name}
                      onClick={() => onSelectFinish(finish.id)}
                      className={cn(
                        'h-5 w-5 cursor-pointer rounded-full border transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E1014]',
                        selected
                          ? 'scale-115 border-[#0E1014] ring-2 ring-[#E8C5B8]'
                          : 'border-[#0E1014]/20 hover:scale-105'
                      )}
                      style={{ background: finish.swatchGradient }}
                    />
                  );
                })}
              </div>
            </div>

            <GlassButton size="md" variant="ink" onClick={onOpenCheckout}>
              <span>Buy Hussayne</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </GlassButton>
          </div>
        </LiquidGlassCard>

        <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5E6B7E]">
          Free shipping · 30-day trial · 2-year warranty
        </div>
      </div>
    </section>
  );
}
