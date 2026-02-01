import type { Vehicle, Location } from '../../types/ride';
import { Button } from '../ui';
import { VehicleInfoCard } from '../common/VehicleInfoCard';
import { BottomSheet } from './BottomSheet';

interface DispatchedSheetProps {
  vehicle: Vehicle;
  pickup: Location;
  dropoff: Location;
  onCancel: () => void;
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

function LoadingDots() {
  return (
    <div className="flex items-center justify-center gap-1.5">
      {[0, 1, 2].map(i => (
        <span
          key={i}
          className="h-2.5 w-2.5 animate-pulse rounded-full"
          style={{
            background: 'linear-gradient(135deg, #7FFFD4 0%, #87CEEB 100%)',
            animationDelay: `${i * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
}

export function DispatchedSheet({
  vehicle,
  pickup,
  dropoff,
  onCancel,
  isOpen,
  onToggle,
}: DispatchedSheetProps) {
  return (
    <BottomSheet isOpen={isOpen} onToggle={onToggle} title="派車中">
      <div className="space-y-4">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900">為您派車中...</h2>
          <div className="mt-2">
            <LoadingDots />
          </div>
        </div>

        {/* Vehicle Info */}
        <VehicleInfoCard vehicle={vehicle} />

        {/* Trip Info */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-gray-700">
            <LocationIcon />
            <span>{pickup.address}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <TargetIcon />
            <span>{dropoff.address}</span>
          </div>
        </div>

        {/* Cancel Button */}
        <div className="pt-2">
          <Button variant="danger" fullWidth onClick={onCancel}>
            取消派車
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
