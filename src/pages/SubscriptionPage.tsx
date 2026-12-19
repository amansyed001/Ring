import { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { GlassButton } from '@/src/components/ui/GlassButton';
import { LiquidGlassCard } from '@/src/components/ui/LiquidGlassCard';

interface SubscriptionPageProps {
  onOpenCheckout: () => void;
}

const FAQS = [
  {
    q: 'Do I need a subscription to use Hussayne Ring 2?',
    a: 'No. Every ring includes Basic membership at $0 forever, giving you daily Sleep, Readiness, and HRV scores along with automatic daytime stress tracking.',
  },
  {
    q: 'How does the complimentary sizing kit work?',
    a: 'When you reserve Hussayne Ring 2, we ship a physical sizing kit at no cost before building your ring. Wear your preferred sizer for 24 hours, confirm your fit in the link provided, and we dispatch your titanium ring.',
  },
  {
    q: 'Is my biometric data ever sold or shared?',
    a: 'Never. All physiological signals are encrypted in transit and at rest under strict GDPR safeguards. You can export or permanently delete your entire archive from the companion app in seconds.',
  },
  {
    q: 'What does the 2-year warranty cover?',
    a: 'Full protection against battery degradation, optical sensor faults, seal failure, and manufacturing defects. If your finger size shifts during the first 30 days, we exchange your ring free of charge.',
  },
];

export function SubscriptionPage({ onOpenCheckout }: SubscriptionPageProps) {
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const proPrice = annual ? '$4.99' : '$5.99';
  const proNote = annual ? 'Billed $59.88 yearly (save 17%)' : 'Billed monthly, cancel anytime';

  return (
    <div className="min-h-screen w-full bg-[#FBF5F1] pt-36 pb-24">
      <section id="plans" className="mx-auto max-w-[1220px] px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="eyebrow-label">Membership</div>
          <h1 className="display-1 mt-4 text-[#0E1014]">
            Your core signals stay yours.
          </h1>
          <p className="mt-5 text-[15px] leading-[1.7] text-[#3D4654]">
            Every Hussayne Ring 2 unlocks essential daily scores with zero monthly
            fee. Upgrade only if you want longitudinal coaching and clinical
            export reports.
          </p>

          {/* Interactive Monthly / Annual segmented control */}
          <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-[#0E1014]/12 bg-white/75 p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={cn(
                'cursor-pointer rounded-full px-5 py-2 text-xs font-medium transition-colors',
                !annual ? 'bg-[#0E1014] text-[#FBF5F1]' : 'text-[#3D4654] hover:text-[#0E1014]'
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={cn(
                'cursor-pointer rounded-full px-5 py-2 text-xs font-medium transition-colors',
                annual ? 'bg-[#0E1014] text-[#FBF5F1]' : 'text-[#3D4654] hover:text-[#0E1014]'
              )}
            >
              Annual · Save 17%
            </button>
          </div>
        </div>

        {/* 3 Membership Tier Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Basic */}
          <LiquidGlassCard borderRadius="26px" shadowIntensity="xs" className="flex flex-col p-8">
            <div className="eyebrow-label">Basic</div>
            <div className="font-display mt-4 text-5xl text-[#0E1014] tabular-nums">
              $0
            </div>
            <div className="mt-1 text-xs text-[#5E6B7E]">Included with every ring</div>
            <ul className="mt-8 flex-1 space-y-3.5 text-sm text-[#3D4654]">
              {[
                'Daily Sleep, Readiness & HRV scores',
                'Automatic daytime stress check',
                'Skin temperature trend shifts',
                '7-day rolling metric history',
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5E6B7E]" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <GlassButton size="md" variant="glass" onClick={onOpenCheckout} className="mt-9 w-full">
              Reserve ring
            </GlassButton>
          </LiquidGlassCard>

          {/* Pro */}
          <LiquidGlassCard
            borderRadius="26px"
            shadowIntensity="lg"
            glowIntensity="sm"
            tone="dark"
            className="flex flex-col p-8 text-[#FBF5F1]"
          >
            <div className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#FFEFD5]">
              Pro · Most chosen
            </div>
            <div className="font-display mt-4 text-5xl tabular-nums">
              {proPrice}
              <span className="font-sans text-sm text-[#A8B5C7]"> / mo</span>
            </div>
            <div className="mt-1 text-xs text-[#A8B5C7]">{proNote}</div>
            <ul className="mt-8 flex-1 space-y-3.5 text-sm text-[#D9DCE2]">
              {[
                'Everything in Basic membership',
                'Full multi-year biometric archive',
                'Cycle & thermal recovery guidance',
                'Nightly SpO2 & respiratory dips',
                'PDF clinician export summaries',
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3FC]" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <GlassButton size="md" variant="light" onClick={onOpenCheckout} className="mt-9 w-full">
              <span>Start with Pro</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </GlassButton>
          </LiquidGlassCard>

          {/* Lifetime */}
          <LiquidGlassCard borderRadius="26px" shadowIntensity="xs" className="flex flex-col p-8">
            <div className="eyebrow-label">Lifetime</div>
            <div className="font-display mt-4 text-5xl text-[#0E1014] tabular-nums">
              $199
            </div>
            <div className="mt-1 text-xs text-[#5E6B7E]">One-time payment, never renews</div>
            <ul className="mt-8 flex-1 space-y-3.5 text-sm text-[#3D4654]">
              {[
                'Every Pro capability forever',
                'Transfers seamlessly to future rings',
                'Priority hardware warranty lane',
                'Early access to firmware features',
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B88B82]" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <GlassButton size="md" variant="ink" onClick={onOpenCheckout} className="mt-9 w-full">
              Choose Lifetime
            </GlassButton>
          </LiquidGlassCard>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="mx-auto mt-28 max-w-[820px] px-6">
        <div className="mb-10 text-center">
          <div className="eyebrow-label">Questions</div>
          <h2 className="display-2 mt-3 text-[#0E1014]">
            Clear answers, no fine print.
          </h2>
        </div>

        <div className="divide-y divide-[#0E1014]/12 border-y border-[#0E1014]/12">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left focus-visible:outline-none focus-visible:underline"
                >
                  <span className="font-display text-2xl text-[#0E1014]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 shrink-0 text-[#5E6B7E] transition-transform duration-200',
                      isOpen && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pb-6 pr-8 text-sm leading-[1.7] text-[#3D4654]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
