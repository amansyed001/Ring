import { Check } from 'lucide-react';
import { ASSETS } from '@/src/lib/assets';

const BOX_ITEMS = [
  {
    name: 'Hussayne Ring 2',
    detail: 'Grade 5 titanium band with recessed optical sensor bridge.',
  },
  {
    name: 'Charging dock',
    detail: 'Machined aluminum magnetic puck matched to your ring size.',
  },
  {
    name: 'USB-C braided cable',
    detail: '1.2m woven dawn-pink cable with anodized strain relief.',
  },
  {
    name: 'Sizing kit',
    detail: 'Complimentary fit kit shipped first so every millimeter is right.',
  },
  {
    name: '2-year warranty card',
    detail: 'Full hardware coverage and accidental replacement option.',
  },
];

export function Unboxing() {
  return (
    <section
      id="unboxing"
      className="relative min-h-[88vh] w-full border-t border-[#0E1014]/8 bg-[#F4E4DC]/45 py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16">
        {/* Linen-wrapped box photography */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[26px] border border-[#0E1014]/8 bg-[#E8DCD0] shadow-[0_24px_60px_-24px_rgba(14,16,20,0.18)]">
            <img
              src={ASSETS.unboxingBox}
              alt="Half-open warm dawn pink linen-wrapped presentation box with charcoal velvet cradle"
              referrerPolicy="no-referrer"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
        </div>

        {/* Copy block listing what ships inside */}
        <div className="lg:col-span-6">
          <div className="eyebrow-label">Unboxing</div>
          <h2 className="display-2 mt-3 text-[#0E1014]">In the box.</h2>
          <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.7] text-[#3D4654]">
            Wrapped in unbleached linen and recyclable rigid board. No plastic
            trays, no glossy manuals, just the essentials shaped to live quietly
            on your bedside table.
          </p>

          <ul className="mt-9 divide-y divide-[#0E1014]/10 border-y border-[#0E1014]/10">
            {BOX_ITEMS.map((item) => (
              <li key={item.name} className="flex items-start gap-4 py-4">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#B88B82]/60 bg-white/80 text-[#0E1014]">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-sm font-medium text-[#0E1014]">
                    {item.name}
                  </div>
                  <div className="mt-0.5 text-xs text-[#5E6B7E]">
                    {item.detail}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
