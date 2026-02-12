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

function CheckIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      width="18"
      height="18"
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

export function ArrivedSheet({
  vehicle,
  pickup,
  onBoardConfirm,
  isOpen,
  onToggle,
}: ArrivedSheetProps) {
  return (
    <BottomSheet isOpen={isOpen} onToggle={onToggle} title="車輛已抵達">
      <div className="space-y-5">
        {/* Arrived header with green glow */}
        <div className="animate-scale-in flex flex-col items-center gap-3">
          <div
            className="flex h-16 w-16 items-center justify-center rounded-full"
            style={{
              background: 'rgba(74, 222, 128, 0.12)',
              border: '2px solid rgba(74, 222, 128, 0.3)',
              boxShadow: '0 0 24px rgba(74, 222, 128, 0.15)',
            }}
          >
            <span className="text-green-400">
              <CheckIcon />
            </span>
          </div>
          <h2 className="font-display text-text-primary text-xl font-bold">車輛已抵達</h2>
        </div>

        {/* Vehicle Info */}
        <div className="animate-fade-up stagger-1">
          <VehicleInfoCard vehicle={vehicle} compact />
        </div>

        {/* Pickup Location */}
        <div className="animate-fade-up stagger-2 dark-glass-surface rounded-2xl p-4">
          <p className="text-text-muted mb-2 text-xs font-medium tracking-wider uppercase">
            請前往上車地點
          </p>
          <div className="flex items-center gap-3">
            <span className="text-aquamarine">
              <LocationIcon />
            </span>
            <span className="font-display text-text-primary font-semibold">{pickup.address}</span>
          </div>
        </div>

        {/* Confirm Button */}
        <div className="animate-fade-up stagger-3 pt-1">
          <Button fullWidth onClick={onBoardConfirm}>
            <span className="flex items-center justify-center gap-2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.916 4.626a.75.75 0 01.208 1.04l-9 13.5a.75.75 0 01-1.154.114l-6-6a.75.75 0 011.06-1.06l5.353 5.353 8.493-12.739a.75.75 0 011.04-.208z" />
              </svg>
              <span>我已上車</span>
            </span>
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
