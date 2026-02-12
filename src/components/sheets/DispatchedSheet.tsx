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
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="3" />
      <circle cx="12" cy="12" r="8" strokeDasharray="4 3" />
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

function PulseRadar() {
  return (
    <div className="relative flex h-16 w-16 items-center justify-center">
      {/* Concentric pulse rings */}
      {[0, 0.6, 1.2].map((delay, i) => (
        <div
          key={i}
          className="animate-pulse-ring absolute inset-0 rounded-full"
          style={{
            border: '2px solid rgba(127, 255, 212, 0.3)',
            animationDelay: `${delay}s`,
          }}
        />
      ))}
      {/* Center dot */}
      <div
        className="relative z-10 h-5 w-5 rounded-full"
        style={{
          background: 'linear-gradient(135deg, #7FFFD4 0%, #87CEEB 100%)',
          boxShadow: '0 0 20px rgba(127, 255, 212, 0.5)',
        }}
      />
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
      <div className="space-y-5">
        {/* Radar pulse header */}
        <div className="animate-fade-up flex flex-col items-center gap-3">
          <PulseRadar />
          <h2 className="font-display text-text-primary text-xl font-bold">為您派車中...</h2>
        </div>

        {/* Vehicle Info */}
        <div className="animate-fade-up stagger-1">
          <VehicleInfoCard vehicle={vehicle} />
        </div>

        {/* Route Info */}
        <div className="animate-fade-up stagger-2 dark-glass-surface space-y-3 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <span className="text-aquamarine">
              <LocationIcon />
            </span>
            <div>
              <p className="text-text-muted text-xs">上車地點</p>
              <p className="text-text-primary text-sm font-medium">{pickup.address}</p>
            </div>
          </div>

          {/* Connector */}
          <div className="from-aquamarine/30 to-skyblue/30 ml-[7px] h-4 w-[2px] rounded-full bg-gradient-to-b" />

          <div className="flex items-center gap-3">
            <span className="text-skyblue">
              <TargetIcon />
            </span>
            <div>
              <p className="text-text-muted text-xs">目的地</p>
              <p className="text-text-primary text-sm font-medium">{dropoff.address}</p>
            </div>
          </div>
        </div>

        {/* Cancel Button */}
        <div className="animate-fade-up stagger-3 pt-1">
          <Button variant="danger" fullWidth onClick={onCancel}>
            取消派車
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
