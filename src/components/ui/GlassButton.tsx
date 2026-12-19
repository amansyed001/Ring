import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/src/lib/utils';

export interface GlassButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ink' | 'glass' | 'light';
  children: ReactNode;
}

// Inline base64 SVG micro-lens specular sheen texture so button refraction never relies on external files
const INLINE_REFRACTION_SVG =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iNjAiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IndoaXRlIiBzdG9wLW9wYWNpdHk9IjAuMzYiLz48c3RvcCBvZmZzZXQ9IjQ4JSIgc3RvcC1jb2xvcj0id2hpdGUiIHN0b3Atb3BhY2l0eT0iMC4wNCIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzdkZDNmYyIgc3RvcC1vcGFjaXR5PSIwLjE2Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSI2MCIgZmlsbD0idXJsKCNnKSIvPjwvc3ZnPg==';

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'px-4 py-2 text-xs tracking-[0.02em]',
  md: 'px-6 py-2.5 text-sm tracking-[0.01em]',
  lg: 'px-8 py-3.5 text-sm font-medium tracking-[0.02em]',
};

const VARIANT_CLASSES: Record<'ink' | 'glass' | 'light', string> = {
  ink: 'bg-[#0E1014] text-[#FBF5F1] border-[#2A2F38] hover:bg-[#1A1D24]',
  glass: 'bg-white/80 text-[#0E1014] border-white/90 hover:bg-white/95',
  light: 'bg-[#FBF5F1] text-[#0E1014] border-[#E8C5B8] hover:bg-white',
};

export function GlassButton({
  size = 'md',
  variant = 'ink',
  className,
  children,
  ...props
}: GlassButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        'group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full border font-medium whitespace-nowrap shrink-0 transition-all duration-200 ease-out hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C8FA8] focus-visible:ring-offset-2',
        SIZE_CLASSES[size],
        VARIANT_CLASSES[variant],
        className
      )}
      style={{
        boxShadow:
          variant === 'ink'
            ? '0 14px 32px -12px rgba(14,16,20,0.48), inset 0 1px 0 0 rgba(255,255,255,0.28), inset 0 -1px 0 0 rgba(125,211,252,0.16)'
            : '0 14px 30px -14px rgba(14,16,20,0.2), inset 0 1px 0 0 rgba(255,255,255,0.95)',
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          backgroundImage: `url("${INLINE_REFRACTION_SVG}")`,
          backgroundSize: 'cover',
        }}
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
