import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <div
      className={twMerge(
        'rounded-2xl border border-white/50 bg-white/70 p-4 shadow-lg backdrop-blur-xl',
        className
      )}
      style={{
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
      }}
    >
      {children}
    </div>
  );
}
