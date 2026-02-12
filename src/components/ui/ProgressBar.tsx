import { twMerge } from 'tailwind-merge';

interface ProgressBarProps {
  progress: number;
  showLabel?: boolean;
  className?: string;
}

export function ProgressBar({ progress, showLabel = false, className }: ProgressBarProps) {
  const percentage = Math.min(Math.max(progress, 0), 1) * 100;

  return (
    <div className={twMerge('w-full', className)}>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className="h-full rounded-full"
          style={{
            width: `${percentage}%`,
            background: 'linear-gradient(90deg, #7FFFD4 0%, #87CEEB 100%)',
            boxShadow: '0 0 12px rgba(127, 255, 212, 0.4)',
          }}
        />
      </div>
      {showLabel && (
        <p className="gradient-text font-display mt-1.5 text-right text-sm font-semibold">
          {Math.round(percentage)}%
        </p>
      )}
    </div>
  );
}
