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
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-6 w-6"
    >
      <path d="M3.375 4.5C2.339 4.5 1.5 5.34 1.5 6.375V13.5h12V6.375c0-1.036-.84-1.875-1.875-1.875h-8.25zM13.5 15h-12v2.625c0 1.035.84 1.875 1.875 1.875h.375a3 3 0 116 0h3a.75.75 0 00.75-.75V15z" />
      <path d="M8.25 19.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0zM15.75 6.75a.75.75 0 00-.75.75v11.25c0 .087.015.17.042.248a3 3 0 015.958.464c.853-.175 1.5-.935 1.5-1.838V13.5a.75.75 0 00-.75-.75H18v-5.25a.75.75 0 00-.75-.75h-1.5z" />
      <path d="M19.5 19.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path
        fillRule="evenodd"
        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function RulerIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path
        fillRule="evenodd"
        d="M3 6a3 3 0 013-3h12a3 3 0 013 3v12a3 3 0 01-3 3H6a3 3 0 01-3-3V6zm4.5 7.5a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0v-2.25a.75.75 0 01.75-.75zm3.75-1.5a.75.75 0 00-1.5 0v4.5a.75.75 0 001.5 0V12zm2.25-3a.75.75 0 01.75.75v6.75a.75.75 0 01-1.5 0V9.75A.75.75 0 0113.5 9zm3.75-1.5a.75.75 0 00-1.5 0v9a.75.75 0 001.5 0v-9z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path
        fillRule="evenodd"
        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm0 8.625a1.125 1.125 0 100 2.25 1.125 1.125 0 000-2.25zM15.375 12a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM12 7.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z"
        clipRule="evenodd"
      />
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
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-center gap-2">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full text-white"
            style={{ background: 'linear-gradient(135deg, #7FFFD4 0%, #87CEEB 100%)' }}
          >
            <CarIcon />
          </span>
          <h2 className="text-xl font-semibold text-gray-900">行程進行中</h2>
        </div>

        {/* Progress Bar */}
        <ProgressBar progress={progress} showLabel />

        {/* Trip Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 rounded-xl bg-gray-50 p-3">
            <ClockIcon />
            <div>
              <p className="text-xs text-gray-500">預計抵達</p>
              <p className="font-semibold text-gray-900">{eta} 分鐘</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-gray-50 p-3">
            <RulerIcon />
            <div>
              <p className="text-xs text-gray-500">剩餘距離</p>
              <p className="font-semibold text-gray-900">{distanceLeft.toFixed(1)} 公里</p>
            </div>
          </div>
        </div>

        {/* Destination */}
        <div className="flex items-center gap-2 text-gray-700">
          <TargetIcon />
          <span>
            目的地：<span className="font-medium">{dropoff.address}</span>
          </span>
        </div>
      </div>
    </BottomSheet>
  );
}
