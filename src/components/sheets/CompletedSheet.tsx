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

function PartyIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-8 w-8"
    >
      <path
        fillRule="evenodd"
        d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 01.75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 019.75 22.5a.75.75 0 01-.75-.75v-4.131A15.838 15.838 0 016.382 15H2.25a.75.75 0 01-.75-.75 6.75 6.75 0 017.815-6.666zM15 6.75a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z"
        clipRule="evenodd"
      />
      <path d="M5.26 17.242a.75.75 0 10-.897-1.203 5.243 5.243 0 00-2.05 5.022.75.75 0 00.625.627 5.243 5.243 0 005.022-2.051.75.75 0 10-1.202-.897 3.744 3.744 0 01-3.008 1.51c0-1.23.592-2.323 1.51-3.008z" />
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
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-center gap-2">
          <span
            className="flex h-12 w-12 items-center justify-center rounded-full text-white"
            style={{ background: 'linear-gradient(135deg, #7FFFD4 0%, #87CEEB 100%)' }}
          >
            <PartyIcon />
          </span>
          <h2 className="text-xl font-semibold text-gray-900">抵達目的地！</h2>
        </div>

        {/* Trip Summary */}
        <div className="rounded-xl bg-gray-50 p-4">
          <h3 className="mb-3 text-center text-sm font-medium text-gray-500">行程摘要</h3>
          <div className="flex justify-between">
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{summary.totalDistance.toFixed(1)}</p>
              <p className="text-xs text-gray-500">公里</p>
            </div>
            <div className="flex items-center text-gray-300">|</div>
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-900">{summary.totalDuration}</p>
              <p className="text-xs text-gray-500">分鐘</p>
            </div>
          </div>
        </div>

        {/* Fare Breakdown */}
        <div className="rounded-xl bg-gray-50 p-4">
          <h3 className="mb-3 text-center text-sm font-medium text-gray-500">費用明細</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-gray-700">
              <span>基本車資</span>
              <span>${fare.baseFare}</span>
            </div>
            <div className="flex justify-between text-gray-700">
              <span>里程費</span>
              <span>${fare.distanceFare}</span>
            </div>
            <div className="my-2 border-t border-gray-200" />
            <div className="flex justify-between text-lg font-bold text-gray-900">
              <span>總計</span>
              <span className="bg-gradient-to-r from-[#7FFFD4] to-[#87CEEB] bg-clip-text text-transparent">
                ${fare.total}
              </span>
            </div>
          </div>
        </div>

        {/* Confirm Button */}
        <div className="pt-2">
          <Button fullWidth onClick={onConfirm}>
            確認完成
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
