import { useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  BASE_PRICE,
  RING_FINISHES,
  RING_SIZES,
  type FinishId,
} from '@/src/lib/finishes';
import { cn } from '@/src/lib/utils';
import { GlassButton } from '@/src/components/ui/GlassButton';
import { LiquidGlassCard } from '@/src/components/ui/LiquidGlassCard';

interface CheckoutModalProps {
  open: boolean;
  finishId: FinishId;
  onSelectFinish: (id: FinishId) => void;
  onClose: () => void;
}

export function CheckoutModal({
  open,
  finishId,
  onSelectFinish,
  onClose,
}: CheckoutModalProps) {
  const [size, setSize] = useState<number | 'kit'>('kit');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const activeFinish = RING_FINISHES.find((f) => f.id === finishId) ?? RING_FINISHES[0];
  const subtotal = BASE_PRICE + activeFinish.priceDelta;
  const discount = appliedPromo === 'HUSSAYNE15' ? Math.round(subtotal * 0.15) : 0;
  const total = subtotal - discount;

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (code === 'HUSSAYNE15') {
      setAppliedPromo('HUSSAYNE15');
      setPromoError('');
    } else if (code === '') {
      setPromoError('Enter code HUSSAYNE15 for 15% launch savings.');
    } else {
      setAppliedPromo(null);
      setPromoError('Code not recognized. Try HUSSAYNE15.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setPromoError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0E1014]/55 p-4 backdrop-blur-[6px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="w-full max-w-[540px] animate-appear-zoom">
        <LiquidGlassCard
          borderRadius="28px"
          shadowIntensity="xl"
          glowIntensity="sm"
          tone="tinted"
          className="p-6 sm:p-8"
        >
          <div className="flex items-start justify-between gap-4 border-b border-[#0E1014]/10 pb-5">
            <div>
              <div className="eyebrow-label">Pre-order reservation</div>
              <h2 id="checkout-title" className="font-display mt-1 text-3xl text-[#0E1014]">
                Hussayne Ring 2
              </h2>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close reservation dialog"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#0E1014]/12 bg-white/80 text-[#0E1014] transition-colors hover:bg-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {submitted ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#0E1014] text-[#FFEFD5]">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display mt-5 text-3xl text-[#0E1014]">
                Reservation confirmed
              </h3>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#3D4654]">
                We saved your {activeFinish.name} Hussayne Ring 2 (
                {size === 'kit' ? 'free sizing kit first' : `Size ${size}`}) for{' '}
                <span className="font-medium text-[#0E1014]">{email}</span>. Total at dispatch:{' '}
                <span className="font-mono tabular-nums">${total}</span>.
              </p>
              <GlassButton size="md" variant="ink" onClick={resetAndClose} className="mt-8">
                Return to Hussayne
              </GlassButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              {/* Finish Picker */}
              <div>
                <div className="mb-2.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#0E1014]">Finish</span>
                  <span className="text-[#5E6B7E]">
                    {activeFinish.name}
                    {activeFinish.priceDelta > 0 ? ` (+$${activeFinish.priceDelta})` : ''}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2.5">
                  {RING_FINISHES.map((f) => {
                    const selected = f.id === finishId;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => onSelectFinish(f.id)}
                        className={cn(
                          'flex cursor-pointer flex-col items-center gap-2 rounded-2xl border p-2.5 text-[11px] transition-colors',
                          selected
                            ? 'border-[#0E1014] bg-white text-[#0E1014]'
                            : 'border-[#0E1014]/10 bg-white/55 text-[#5E6B7E] hover:bg-white'
                        )}
                      >
                        <span
                          className="h-6 w-6 rounded-full border border-[#0E1014]/15"
                          style={{ background: f.swatchGradient }}
                        />
                        <span className="whitespace-nowrap">{f.shortName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ring Size Picker */}
              <div>
                <div className="mb-2.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#0E1014]">Size</span>
                  <button
                    type="button"
                    onClick={() => setSize('kit')}
                    className={cn(
                      'cursor-pointer text-[11px] underline-offset-4',
                      size === 'kit' ? 'font-semibold text-[#0E1014] underline' : 'text-[#5E6B7E] hover:text-[#0E1014]'
                    )}
                  >
                    Send free sizing kit first
                  </button>
                </div>
                <div className="grid grid-cols-8 gap-1.5">
                  {RING_SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={cn(
                        'h-9 cursor-pointer rounded-xl border font-mono text-xs tabular-nums transition-colors',
                        size === s
                          ? 'border-[#0E1014] bg-[#0E1014] text-[#FBF5F1]'
                          : 'border-[#0E1014]/12 bg-white/70 text-[#3D4654] hover:bg-white'
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Promo Code */}
              <div>
                <label htmlFor="promo-code" className="mb-1.5 block text-xs font-medium text-[#0E1014]">
                  Launch offer code
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="HUSSAYNE15"
                    className="flex-1 rounded-xl border border-[#0E1014]/15 bg-white/85 px-3.5 py-2 text-xs text-[#0E1014] uppercase placeholder:normal-case placeholder:text-[#7C8FA8] focus:border-[#0E1014] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={applyPromo}
                    className="cursor-pointer rounded-xl border border-[#0E1014]/15 bg-white px-4 py-2 text-xs font-medium text-[#0E1014] hover:bg-[#F4E4DC]/60"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="mt-1.5 text-[11px] text-[#9A4E4E]">{promoError}</p>}
                {appliedPromo && (
                  <p className="mt-1.5 text-[11px] text-[#2F6A52]">
                    {appliedPromo} applied: saving ${discount}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="reservation-email" className="mb-1.5 block text-xs font-medium text-[#0E1014]">
                  Email for dispatch &amp; sizing link
                </label>
                <input
                  id="reservation-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#0E1014]/15 bg-white/85 px-3.5 py-2.5 text-sm text-[#0E1014] placeholder:text-[#7C8FA8] focus:border-[#0E1014] focus:outline-none"
                />
              </div>

              {/* Summary & CTA */}
              <div className="flex items-center justify-between border-t border-[#0E1014]/10 pt-4">
                <div>
                  <div className="text-[11px] text-[#5E6B7E]">
                    Free shipping · 30-day trial
                  </div>
                  <div className="font-display text-3xl text-[#0E1014] tabular-nums">
                    ${total}
                    {discount > 0 && (
                      <span className="ml-2 font-mono text-xs text-[#7C8FA8] line-through">
                        ${subtotal}
                      </span>
                    )}
                  </div>
                </div>
                <GlassButton type="submit" size="lg" variant="ink">
                  Reserve now
                </GlassButton>
              </div>
            </form>
          )}
        </LiquidGlassCard>
      </div>
    </div>
  );
}
