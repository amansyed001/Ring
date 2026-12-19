import type { ReactNode } from 'react';
import { cn } from '@/src/lib/utils';

type Intensity = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface LiquidGlassCardProps {
  blurIntensity?: Intensity;
  shadowIntensity?: Intensity;
  glowIntensity?: 'none' | 'xs' | 'sm' | 'md';
  borderRadius?: string;
  tone?: 'light' | 'dark' | 'tinted';
  className?: string;
  children: ReactNode;
}

const SHADOW_MAP: Record<Intensity, string> = {
  xs: '0 8px 24px -12px rgba(14, 16, 20, 0.12)',
  sm: '0 14px 36px -14px rgba(14, 16, 20, 0.16)',
  md: '0 22px 52px -18px rgba(14, 16, 20, 0.2)',
  lg: '0 28px 68px -20px rgba(14, 16, 20, 0.24)',
  xl: '0 36px 84px -22px rgba(14, 16, 20, 0.28)',
};

const BG_MAP: Record<'light' | 'dark' | 'tinted', string> = {
  light: 'rgba(255, 255, 255, 0.78)',
  tinted: 'rgba(251, 245, 241, 0.84)',
  dark: 'rgba(14, 16, 20, 0.72)',
};

const BORDER_MAP: Record<'light' | 'dark' | 'tinted', string> = {
  light: 'rgba(255, 255, 255, 0.82)',
  tinted: 'rgba(232, 197, 184, 0.55)',
  dark: 'rgba(255, 255, 255, 0.16)',
};

const INSET_MAP: Record<'light' | 'dark' | 'tinted', string> = {
  light: 'inset 0 1px 0 0 rgba(255,255,255,0.95), inset 0 -1px 0 0 rgba(184,139,130,0.16)',
  tinted: 'inset 0 1px 0 0 rgba(255,255,255,0.88), inset 0 -1px 0 0 rgba(184,139,130,0.22)',
  dark: 'inset 0 1px 0 0 rgba(255,255,255,0.22), inset 0 -1px 0 0 rgba(125,211,252,0.12)',
};

const GLOW_MAP: Record<'none' | 'xs' | 'sm' | 'md', string> = {
  none: 'transparent',
  xs: 'radial-gradient(circle at 20% 0%, rgba(255,239,213,0.28), transparent 60%)',
  sm: 'radial-gradient(circle at 18% 0%, rgba(255,239,213,0.42), transparent 62%), radial-gradient(circle at 90% 100%, rgba(125,211,252,0.22), transparent 60%)',
  md: 'radial-gradient(circle at 15% 0%, rgba(232,197,184,0.48), transparent 58%), radial-gradient(circle at 85% 95%, rgba(125,211,252,0.32), transparent 58%)',
};

/**
 * Shared LiquidGlassCard primitive inspired by Apple Tahoe liquid glass.
 * Uses crisp translucent specular highlights and multi-layer inset borders
 * without stalling software WebGL compositing.
 */
export function LiquidGlassCard({
  shadowIntensity = 'md',
  glowIntensity = 'xs',
  borderRadius = '24px',
  tone = 'light',
  className,
  children,
}: LiquidGlassCardProps) {
  return (
    <div
      className={cn('relative overflow-hidden border transition-shadow duration-200', className)}
      style={{
        borderRadius,
        backgroundColor: BG_MAP[tone],
        borderColor: BORDER_MAP[tone],
        boxShadow: `${SHADOW_MAP[shadowIntensity]}, ${INSET_MAP[tone]}`,
      }}
    >
      {glowIntensity !== 'none' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: GLOW_MAP[glowIntensity] }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Invisible global SVG filter definitions for liquid-glass refraction
 * rendered once inside the app root.
 */
export function LiquidGlassDefs() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      className="pointer-events-none fixed -top-full left-0 opacity-0"
    >
      <defs>
        <filter id="aura-liquid-turbulence" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015 0.025"
            numOctaves="2"
            seed="3"
            result="noise"
          />
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.06 0"
            in="noise"
            result="softNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="softNoise"
            scale="2.5"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
