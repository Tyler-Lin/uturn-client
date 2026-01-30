import { twMerge } from 'tailwind-merge';

interface ProgressBarProps {
  progress: number; // 0-1
  showLabel?: boolean;
  className?: string;
}

export function ProgressBar({ progress, showLabel = false, className }: ProgressBarProps) {
  const percentage = Math.min(Math.max(progress, 0), 1) * 100;

  return (
    <div className={twMerge('w-full', className)}>
      <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${percentage}%`,
            background: 'linear-gradient(90deg, #7FFFD4 0%, #87CEEB 100%)',
          }}
        />
      </div>
      {showLabel && (
        <p className="mt-1 text-right text-sm text-gray-600">{Math.round(percentage)}%</p>
      )}
    </div>
  );
}
