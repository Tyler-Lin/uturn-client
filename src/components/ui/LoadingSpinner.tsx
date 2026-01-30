import { twMerge } from 'tailwind-merge';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeStyles = {
  sm: 'w-4 h-4 border-2',
  md: 'w-8 h-8 border-3',
  lg: 'w-12 h-12 border-4',
};

export function LoadingSpinner({ size = 'md', className }: LoadingSpinnerProps) {
  return (
    <div
      className={twMerge(
        'animate-spin rounded-full border-transparent',
        sizeStyles[size],
        className
      )}
      style={{
        borderTopColor: '#7FFFD4',
        borderRightColor: '#87CEEB',
        borderBottomColor: '#7FFFD4',
        borderLeftColor: 'transparent',
      }}
    />
  );
}
