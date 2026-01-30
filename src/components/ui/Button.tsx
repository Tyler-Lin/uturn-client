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
    'relative px-6 py-3 rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary: 'text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]',
    secondary:
      'bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-50 active:bg-gray-100',
    danger: 'bg-transparent text-red-500 hover:bg-red-50 active:bg-red-100',
  };

  const gradientStyle =
    variant === 'primary'
      ? { background: 'linear-gradient(135deg, #7FFFD4 0%, #87CEEB 100%)' }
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
          <span>載入中...</span>
        </span>
      ) : (
        children
      )}
    </button>
  );
}
