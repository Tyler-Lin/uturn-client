import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';
import { LoadingSpinner } from './LoadingSpinner';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  isLoading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Button({
  children,
  variant = 'primary',
  isLoading = false,
  disabled = false,
  fullWidth = false,
  onClick,
  className,
}: ButtonProps) {
  const baseStyles =
    'relative px-6 py-3.5 rounded-2xl font-semibold text-[15px] tracking-wide transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed font-body';

  const variantStyles = {
    primary: 'text-deep shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]',
    secondary:
      'bg-transparent border border-white/10 text-text-secondary hover:bg-white/5 hover:border-white/20 active:bg-white/10',
    danger:
      'bg-transparent border border-danger/20 text-danger hover:bg-danger/10 active:bg-danger/15',
  };

  const gradientStyle =
    variant === 'primary'
      ? {
          background: 'linear-gradient(135deg, #7FFFD4 0%, #87CEEB 100%)',
          boxShadow: '0 4px 24px rgba(127, 255, 212, 0.25), 0 0 0 1px rgba(127, 255, 212, 0.1)',
        }
      : undefined;

  return (
    <button
      type="button"
      className={twMerge(baseStyles, variantStyles[variant], fullWidth && 'w-full', className)}
      style={gradientStyle}
      disabled={disabled || isLoading}
      onClick={onClick}
    >
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <LoadingSpinner size="sm" />
          <span>處理中...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}
