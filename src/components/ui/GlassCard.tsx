import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export function GlassCard({ children, className }: GlassCardProps) {
  return <div className={twMerge('dark-glass-surface rounded-2xl p-4', className)}>{children}</div>;
}
