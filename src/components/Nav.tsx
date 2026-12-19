import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  BatteryCharging,
  ChevronDown,
  Cpu,
  Droplets,
  HeartHandshake,
  HelpCircle,
  Layers,
  Milestone,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { cn, type RoutePath } from '@/src/lib/utils';
import { GlassButton } from '@/src/components/ui/GlassButton';
import { LiquidGlassCard } from '@/src/components/ui/LiquidGlassCard';

interface NavProps {
  route: RoutePath;
  onNavigate: (path: RoutePath, hash?: string) => void;
  onOpenCheckout: () => void;
}

interface MenuLink {
  title: string;
  description: string;
  path: RoutePath;
  hash?: string;
  icon: typeof Cpu;
}

interface MenuGroup {
  id: 'technology' | 'about' | 'subscription';
  label: string;
  path: RoutePath;
  items: MenuLink[];
}

const MENU_GROUPS: MenuGroup[] = [
  {
    id: 'technology',
    label: 'Technology',
    path: '/technology',
    items: [
      {
        title: 'Nano-Optical Chip',
        description: '4mm custom silicon sensor array engineered for finger-artery accuracy.',
        path: '/technology',
        hash: '#chip',
        icon: Cpu,
      },
      {
        title: 'Biometric Sensors',
        description: 'Dual infrared PPG, negative temperature diode, and 3D accelerometer.',
        path: '/technology',
        hash: '#sensors',
        icon: Activity,
      },
      {
        title: '7-Day Battery',
        description: 'Ultra-dense curved cell charges to full in under 60 minutes.',
        path: '/technology',
        hash: '#battery',
        icon: BatteryCharging,
      },
      {
        title: '100m Durability',
        description: 'Grade 5 aerospace titanium tested for cold water and alpine wear.',
        path: '/technology',
        hash: '#materials',
        icon: Droplets,
      },
    ],
  },
  {
    id: 'about',
    label: 'About',
    path: '/about',
    items: [
      {
        title: 'Our Story',
        description: 'Why we built a calm alternative to loud wrist computers.',
        path: '/about',
        hash: '#story',
        icon: HeartHandshake,
      },
      {
        title: 'Five-Year Timeline',
        description: 'From our first brass lab prototype to Gen 2 titanium.',
        path: '/about',
        hash: '#timeline',
        icon: Milestone,
      },
      {
        title: 'Design Values',
        description: 'Quiet presence, material honesty, and zero notification clutter.',
        path: '/about',
        hash: '#values',
        icon: Layers,
      },
      {
        title: 'Worn By',
        description: 'Stories from athletes, surgeons, and founders worldwide.',
        path: '/',
        hash: '#testimonials',
        icon: Users,
      },
    ],
  },
  {
    id: 'subscription',
    label: 'Subscription',
    path: '/subscription',
    items: [
      {
        title: 'Membership Tiers',
        description: 'Compare Basic, Pro, and Lifetime insight plans side by side.',
        path: '/subscription',
        hash: '#plans',
        icon: Sparkles,
      },
      {
        title: 'No Hidden Fees',
        description: 'Core sleep, readiness, and HRV remain free on every ring.',
        path: '/subscription',
        hash: '#plans',
        icon: Wallet,
      },
      {
        title: '2-Year Warranty',
        description: 'Comprehensive coverage with complimentary sizing exchange.',
        path: '/subscription',
        hash: '#faq',
        icon: ShieldCheck,
      },
      {
        title: 'Common Questions',
        description: 'Sizing kits, HSA eligibility, shipping, and privacy details.',
        path: '/subscription',
        hash: '#faq',
        icon: HelpCircle,
      },
    ],
  },
];

/** Geometric AURA emblem: outer radiance arc, inner ring, signature gold sensor pip */
export function AuraLogoMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn('shrink-0', className)}
    >
      <path
        d="M5.5 16A10.5 10.5 0 0 1 24.1 9.4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.48"
      />
      <circle cx="16" cy="16" r="6.8" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16" cy="22.8" r="1.75" fill="#F0A858" />
    </svg>
  );
}

export function Nav({ route, onNavigate, onOpenCheckout }: NavProps) {
  const [openMenu, setOpenMenu] = useState<MenuGroup['id'] | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLinkClick = (path: RoutePath, hash?: string) => {
    setOpenMenu(null);
    onNavigate(path, hash);
  };

  return (
    <div ref={navRef} className="fixed inset-x-0 top-9 z-50 px-3 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <LiquidGlassCard
          borderRadius="9999px"
          shadowIntensity="sm"
          glowIntensity="xs"
          tone="light"
          className="px-4 py-2 sm:px-6"
        >
          <header className="flex items-center justify-between gap-8">
            {/* Zone 1: Single-line Brand Wordmark */}
            <button
              type="button"
              onClick={() => handleLinkClick('/')}
              className="flex cursor-pointer items-center gap-2.5 text-[#0E1014] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C8FA8] rounded-md"
            >
              <AuraLogoMark className="h-5 w-5" />
              <span className="font-display text-xl font-medium tracking-[0.14em] leading-none">
                HUSSAYNE
              </span>
            </button>

            {/* Zone 2: Clean single-line navigation dropdown triggers */}
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#3D4654]"
            >
              {MENU_GROUPS.map((group) => {
                const isActive = route === group.path;
                const isOpen = openMenu === group.id;
                return (
                  <div key={group.id} className="relative">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenMenu(isOpen ? null : group.id)}
                      className={cn(
                        'flex cursor-pointer items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0E1014] focus-visible:outline-none focus-visible:underline',
                        isActive && 'text-[#0E1014]'
                      )}
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={cn(
                          'h-3.5 w-3.5 transition-transform duration-200',
                          isOpen && 'rotate-180'
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="flex items-center shrink-0">
              <GlassButton size="sm" variant="ink" onClick={onOpenCheckout}>
                Buy Hussayne
              </GlassButton>
            </div>
          </header>
        </LiquidGlassCard>

        {/* Glass Dropdown Viewport */}
        {openMenu && (
          <div className="mx-auto mt-2.5 max-w-[780px] animate-appear-zoom">
            <LiquidGlassCard
              borderRadius="22px"
              shadowIntensity="lg"
              glowIntensity="sm"
              tone="light"
              className="p-4 sm:p-5"
            >
              {(() => {
                const group = MENU_GROUPS.find((g) => g.id === openMenu)!;
                return (
                  <div>
                    <div className="mb-3 flex items-center justify-between border-b border-[#0E1014]/8 pb-2.5 px-2">
                      <span className="eyebrow-label">{group.label}</span>
                      <button
                        type="button"
                        onClick={() => handleLinkClick(group.path)}
                        className="cursor-pointer text-xs font-medium text-[#0E1014] hover:underline whitespace-nowrap shrink-0"
                      >
                        View overview
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.title}
                            type="button"
                            onClick={() => handleLinkClick(item.path, item.hash)}
                            className="flex cursor-pointer items-start gap-3.5 rounded-xl p-3 text-left transition-colors hover:bg-[#F4E4DC]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C8FA8]"
                          >
                            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E8C5B8]/60 bg-white/80 text-[#3D4654]">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-medium text-[#0E1014]">
                                {item.title}
                              </div>
                              <p className="mt-0.5 text-xs leading-relaxed text-[#5E6B7E]">
                                {item.description}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}
            </LiquidGlassCard>
          </div>
        )}
      </div>
    </div>
  );
}
