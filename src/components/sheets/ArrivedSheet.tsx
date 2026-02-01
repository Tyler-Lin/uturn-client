import type { Vehicle, Location } from '../../types/ride';
import { Button } from '../ui';
import { VehicleInfoCard } from '../common/VehicleInfoCard';
import { BottomSheet } from './BottomSheet';

interface ArrivedSheetProps {
  vehicle: Vehicle;
  pickup: Location;
  onBoardConfirm: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

function LocationIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path
        fillRule="evenodd"
        d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-8 w-8"
    >
      <path
        fillRule="evenodd"
        d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function ArrivedSheet({
  vehicle,
  pickup,
  onBoardConfirm,
  isOpen,
  onToggle,
}: ArrivedSheetProps) {
  return (
    <BottomSheet isOpen={isOpen} onToggle={onToggle} title="車輛已抵達">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-center gap-2 text-center">
          <span className="text-green-500">
            <CheckCircleIcon />
          </span>
          <h2 className="text-xl font-semibold text-gray-900">車輛已抵達</h2>
        </div>

        {/* Vehicle Info */}
        <VehicleInfoCard vehicle={vehicle} compact />

        {/* Pickup Location */}
        <div className="rounded-xl bg-gray-50 p-4">
          <p className="mb-2 text-sm text-gray-500">請至上車地點搭乘</p>
          <div className="flex items-center gap-2 font-medium text-gray-900">
            <LocationIcon />
            <span>{pickup.address}</span>
          </div>
        </div>

        {/* Confirm Button */}
        <div className="pt-2">
          <Button fullWidth onClick={onBoardConfirm}>
            <span className="flex items-center justify-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path
                  fillRule="evenodd"
                  d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z"
                  clipRule="evenodd"
                />
              </svg>
              <span>我已上車</span>
            </span>
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
