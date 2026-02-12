import type { Location } from '../../types/ride';
import { ProgressBar } from '../ui';
import { BottomSheet } from './BottomSheet';

interface InTripSheetProps {
  progress: number;
  eta: number;
  distanceLeft: number;
  dropoff: Location;
  isOpen: boolean;
  onToggle: () => void;
}

function CarIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle cx="12" cy="9" r="2.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function InTripSheet({
  progress,
  eta,
  distanceLeft,
  dropoff,
  isOpen,
  onToggle,
}: InTripSheetProps) {
  return (
    <BottomSheet isOpen={isOpen} onToggle={onToggle} title="行程中">
      <div className="space-y-5">
        {/* Header */}
        <div className="animate-fade-up flex items-center justify-center gap-3">
          <span
            className="animate-float text-deep flex h-11 w-11 items-center justify-center rounded-xl"
            style={{
              background: 'linear-gradient(135deg, #7FFFD4 0%, #87CEEB 100%)',
              boxShadow: '0 0 20px rgba(127, 255, 212, 0.3)',
            }}
          >
            <CarIcon />
          </span>
          <h2 className="font-display text-text-primary text-xl font-bold">行程進行中</h2>
        </div>

        {/* Progress */}
        <div className="animate-fade-up stagger-1">
          <ProgressBar progress={progress} showLabel />
        </div>

        {/* Stats grid */}
        <div className="animate-fade-up stagger-2 grid grid-cols-2 gap-3">
          <div className="dark-glass-surface rounded-2xl p-4 text-center">
            <p className="text-text-muted text-xs font-medium tracking-wider uppercase">預計抵達</p>
            <p className="gradient-text font-display mt-1 text-3xl font-extrabold">{eta}</p>
            <p className="text-text-muted text-xs">分鐘</p>
          </div>
          <div className="dark-glass-surface rounded-2xl p-4 text-center">
            <p className="text-text-muted text-xs font-medium tracking-wider uppercase">剩餘距離</p>
            <p className="gradient-text font-display mt-1 text-3xl font-extrabold">
              {distanceLeft.toFixed(1)}
            </p>
            <p className="text-text-muted text-xs">公里</p>
          </div>
        </div>

        {/* Destination */}
        <div className="animate-fade-up stagger-3 dark-glass-surface flex items-center gap-3 rounded-2xl p-4">
          <span className="text-skyblue">
            <TargetIcon />
          </span>
          <div>
            <p className="text-text-muted text-xs">目的地</p>
            <p className="font-display text-text-primary text-sm font-semibold">
              {dropoff.address}
            </p>
          </div>
        </div>
      </div>
    </BottomSheet>
  );
}
