import { cn } from '@/src/lib/utils';

interface DotPatternProps {
  className?: string;
  opacity?: number;
}

export function DotPattern({ className, opacity = 0.25 }: DotPatternProps) {
  return (
    <svg
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', className)}
      style={{ opacity }}
    >
      <defs>
        <pattern
          id="aura-dot-grid"
          width="18"
          height="18"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1.5" cy="1.5" r="1" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#aura-dot-grid)" />
    </svg>
  );
}
