import type { ReactNode } from 'react';
import { cn } from '@/src/lib/utils';

interface AnimatedShinyTextProps {
  children: ReactNode;
  className?: string;
}

export function AnimatedShinyText({ children, className }: AnimatedShinyTextProps) {
  return (
    <span
      className={cn(
        'inline-block bg-gradient-to-r from-[#5E6B7E] via-[#0E1014] to-[#5E6B7E] bg-[length:220%_100%] bg-clip-text text-transparent animate-shiny-text',
        className
      )}
    >
      {children}
    </span>
  );
}
