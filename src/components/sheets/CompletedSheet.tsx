import type { TripSummary, FareBreakdown } from '../../types/ride';
import { Button } from '../ui';
import { BottomSheet } from './BottomSheet';

interface CompletedSheetProps {
  summary: TripSummary;
  fare: FareBreakdown;
  onConfirm: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

function FlagIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  );
}

export function CompletedSheet({
  summary,
  fare,
  onConfirm,
  isOpen,
  onToggle,
}: CompletedSheetProps) {
  return (
    <BottomSheet isOpen={isOpen} onToggle={onToggle} title="行程結束">
      <div className="space-y-5">
        {/* Celebration header */}
        <div className="animate-scale-in flex flex-col items-center gap-3">
          <div
            className="text-deep flex h-16 w-16 items-center justify-center rounded-full"
            style={{
              background: 'linear-gradient(135deg, #7FFFD4 0%, #87CEEB 100%)',
              boxShadow: '0 0 32px rgba(127, 255, 212, 0.3)',
            }}
          >
            <FlagIcon />
          </div>
          <h2 className="font-display text-text-primary text-xl font-bold">抵達目的地！</h2>
        </div>

        {/* Trip Summary - Large stat cards */}
        <div className="animate-fade-up stagger-1 grid grid-cols-2 gap-3">
          <div className="dark-glass-surface rounded-2xl p-4 text-center">
            <p className="text-text-muted text-xs font-medium tracking-wider uppercase">總里程</p>
            <p className="gradient-text font-display mt-1 text-3xl font-extrabold">
              {summary.totalDistance.toFixed(1)}
            </p>
            <p className="text-text-muted text-xs">公里</p>
          </div>
          <div className="dark-glass-surface rounded-2xl p-4 text-center">
            <p className="text-text-muted text-xs font-medium tracking-wider uppercase">總耗時</p>
            <p className="gradient-text font-display mt-1 text-3xl font-extrabold">
              {summary.totalDuration}
            </p>
            <p className="text-text-muted text-xs">分鐘</p>
          </div>
        </div>

        {/* Fare Breakdown */}
        <div className="animate-fade-up stagger-2 dark-glass-surface rounded-2xl p-5">
          <p className="text-text-muted mb-4 text-xs font-medium tracking-wider uppercase">
            費用明細
          </p>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">基本車資</span>
              <span className="text-text-primary font-medium">${fare.baseFare}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">里程費</span>
              <span className="text-text-primary font-medium">${fare.distanceFare}</span>
            </div>
            <div className="my-1 h-px bg-white/[0.06]" />
            <div className="flex items-center justify-between">
              <span className="font-display text-text-primary font-semibold">總計</span>
              <span className="gradient-text font-display text-2xl font-extrabold">
                ${fare.total}
              </span>
            </div>
          </div>
        </div>

        {/* Confirm Button */}
        <div className="animate-fade-up stagger-3 pt-1">
          <Button fullWidth onClick={onConfirm}>
            確認完成
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
