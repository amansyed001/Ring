import { ArrowRight, BatteryCharging, Cpu, Droplets, ShieldCheck, Thermometer } from 'lucide-react';
import { ASSETS } from '@/src/lib/assets';
import { GlassButton } from '@/src/components/ui/GlassButton';
import { LiquidGlassCard } from '@/src/components/ui/LiquidGlassCard';
import type { RoutePath } from '@/src/lib/utils';

interface TechnologyPageProps {
  onOpenCheckout: () => void;
  onNavigate: (path: RoutePath) => void;
}

const SENSORS = [
  {
    icon: Cpu,
    title: 'Dual Infrared PPG',
    spec: '250 Hz arterial sampling',
    description:
      'Reads blood volume pulses directly from the palmar arteries along the underside of the finger, delivering higher signal clarity than wrist-worn sensors.',
  },
  {
    icon: Thermometer,
    title: 'Thermal Probe Diode',
    spec: '0.01 °C resolution',
    description:
      'Samples skin temperature variations every minute overnight to spot subtle recovery dips, travel fatigue, and natural cycle phases.',
  },
  {
    icon: BatteryCharging,
    title: 'Low-Loss Silicon Core',
    spec: '7 days continuous wear',
    description:
      'Custom 4mm ultra-low-power controller manages optical bursts intelligently and recharges to full capacity inside 55 minutes.',
  },
  {
    icon: Droplets,
    title: 'Sealed Sapphire Bridge',
    spec: '100m water resistance',
    description:
      'Hermetically potted optical array sits flush behind medical-grade molding rated for cold plunges, open-water swims, and steam saunas.',
  },
];

const BATTERY_DAYS = [
  { day: 'Day 1', pct: 100 },
  { day: 'Day 2', pct: 86 },
  { day: 'Day 3', pct: 72 },
  { day: 'Day 4', pct: 58 },
  { day: 'Day 5', pct: 43 },
  { day: 'Day 6', pct: 29 },
  { day: 'Day 7', pct: 15 },
];

const MATERIALS = [
  { layer: '01', name: 'Outer Shell', spec: 'Grade 5 Ti-6Al-4V Titanium', note: '2.55 mm thin profile with circumferential satin brushing.' },
  { layer: '02', name: 'Surface Finish', spec: 'PVD / DLC Hard Coating', note: 'Scratch-resistant finish tuned across four natural tones.' },
  { layer: '03', name: 'Structural Core', spec: 'Curved Lithium-Polymer Cell', note: 'Custom arc geometry weighing under 3.1 grams total.' },
  { layer: '04', name: 'Inner Wall', spec: 'Hypoallergenic Non-Metallic PVD', note: 'Smooth low-friction inner crown engineered for 24-hour wear.' },
];

const CERTS = ['CE Medical Class', 'FCC Part 15', 'Bluetooth LE 5.3', 'ISO 22810 (100m)', 'RoHS 3 Compliant', 'GDPR Encrypted'];

export function TechnologyPage({ onOpenCheckout, onNavigate }: TechnologyPageProps) {
  return (
    <div className="min-h-screen w-full bg-[#FBF5F1]">
      {/* Dark Engineering Hero showcasing the Nano-Chip Macro */}
      <section id="chip" className="relative overflow-hidden bg-[#0E1014] pt-36 pb-24 text-[#FBF5F1]">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#7DD3FC]">
              Engineering
            </div>
            <h1 className="display-1 mt-4 text-[#FBF5F1]">
              A laboratory inside four millimeters.
            </h1>
            <p className="mt-6 max-w-[46ch] text-[15px] leading-[1.7] text-[#A8B5C7]">
              Every Hussayne Ring 2 houses a custom-fabricated silicon sensor module
              mated to a precision titanium band. No screens to illuminate your
              room. No bulky watch casing pressing against your wrist.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <GlassButton size="lg" variant="light" onClick={onOpenCheckout}>
                <span>Pre-order Ring 2</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </GlassButton>
              <button
                type="button"
                onClick={() => onNavigate('/subscription')}
                className="cursor-pointer border-b border-white/40 pb-0.5 text-sm text-[#D9DCE2] transition-colors hover:border-white"
              >
                Compare plans
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[26px] border border-white/12 bg-[#1A1D24]">
              <img
                src={ASSETS.nanoChip}
                alt="Macro photograph of the 4mm square Hussayne Ring 2 silicon optical sensor nano-chip"
                referrerPolicy="no-referrer"
                className="aspect-square w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/12 bg-[#0E1014]/78 px-4 py-3 text-xs">
                <span className="font-mono text-[#7DD3FC]">4.0 × 4.0 mm</span>
                <span className="text-[#D9DCE2]">Gold-pad optical substrate</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sensor Architecture Grid */}
      <section id="sensors" className="mx-auto max-w-[1260px] px-6 py-24">
        <div className="max-w-2xl">
          <div className="eyebrow-label">Sensor array</div>
          <h2 className="display-2 mt-3 text-[#0E1014]">
            Measured where the pulse is clearest.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SENSORS.map((sensor) => {
            const Icon = sensor.icon;
            return (
              <LiquidGlassCard
                key={sensor.title}
                borderRadius="22px"
                shadowIntensity="xs"
                glowIntensity="xs"
                className="p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8C5B8]/60 bg-[#F4E4DC]/60 text-[#0E1014]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-[#5E6B7E] tabular-nums">
                    {sensor.spec}
                  </span>
                </div>
                <h3 className="font-display mt-5 text-2xl text-[#0E1014]">
                  {sensor.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#3D4654]">
                  {sensor.description}
                </p>
              </LiquidGlassCard>
            );
          })}
        </div>
      </section>

      {/* 7-Day Battery Engineering */}
      <section id="battery" className="border-y border-[#0E1014]/8 bg-[#F4E4DC]/38 py-24">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="eyebrow-label">Battery architecture</div>
            <h2 className="display-2 mt-3 text-[#0E1014]">
              Charge once a week, not every evening.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#3D4654]">
              Our curved lithium-polymer cell adapts to your ring size for
              maximum density. Fifty-five minutes on the brushed aluminum puck
              restores seven full nights of continuous sensing.
            </p>
          </div>
          <div className="lg:col-span-7">
            <LiquidGlassCard borderRadius="24px" shadowIntensity="sm" className="p-7 sm:p-9">
              <div className="flex items-end justify-between gap-3 h-52">
                {BATTERY_DAYS.map((item) => (
                  <div key={item.day} className="flex flex-1 flex-col items-center gap-2.5">
                    <span className="font-mono text-[11px] text-[#3D4654] tabular-nums">
                      {item.pct}%
                    </span>
                    <div className="relative h-36 w-full max-w-[44px] overflow-hidden rounded-t-lg bg-[#0E1014]/6">
                      <div
                        className="absolute inset-x-0 bottom-0 rounded-t-lg bg-gradient-to-t from-[#3D4654] via-[#7C8FA8] to-[#7DD3FC]"
                        style={{ height: `${item.pct}%` }}
                      />
                    </div>
                    <span className="text-[11px] text-[#5E6B7E]">{item.day}</span>
                  </div>
                ))}
              </div>
            </LiquidGlassCard>
          </div>
        </div>
      </section>

      {/* Materials & Durability Table */}
      <section id="materials" className="mx-auto max-w-[1260px] px-6 py-24">
        <div className="max-w-2xl">
          <div className="eyebrow-label">Materials</div>
          <h2 className="display-2 mt-3 text-[#0E1014]">
            Four layers built to endure decades.
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[#0E1014]/12 border-y border-[#0E1014]/12">
          {MATERIALS.map((row) => (
            <div key={row.layer} className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-center">
              <div className="font-mono text-xs text-[#7C8FA8] md:col-span-1">{row.layer}</div>
              <div className="font-display text-2xl text-[#0E1014] md:col-span-3">{row.name}</div>
              <div className="text-sm font-medium text-[#1A1D24] md:col-span-4">{row.spec}</div>
              <div className="text-sm text-[#5E6B7E] md:col-span-4">{row.note}</div>
            </div>
          ))}
        </div>

        {/* Certifications Strip */}
        <div id="certs" className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-[#0E1014]/10 pt-10 text-xs uppercase tracking-[0.2em] text-[#5E6B7E]">
          <span className="flex items-center gap-2 font-semibold text-[#0E1014]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Certified
          </span>
          {CERTS.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </section>
    </div>
  );
}
