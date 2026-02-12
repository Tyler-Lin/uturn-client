import { twMerge } from 'tailwind-merge';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeStyles = {
  sm: 'w-4 h-4 border-2',
  md: 'w-8 h-8 border-[2.5px]',
  lg: 'w-12 h-12 border-[3px]',
};

export function LoadingSpinner({ size = 'md', className }: LoadingSpinnerProps) {
  return (
    <div
      className={twMerge('animate-spin rounded-full', sizeStyles[size], className)}
      style={{
        borderColor: 'rgba(127, 255, 212, 0.15)',
        borderTopColor: '#7FFFD4',
        borderRightColor: '#87CEEB',
      }}
    />
  );
}
