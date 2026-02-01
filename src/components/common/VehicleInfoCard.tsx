import type { Vehicle } from '../../types/ride';
import { GlassCard } from '../ui';

interface VehicleInfoCardProps {
  vehicle: Vehicle;
  compact?: boolean;
}

function CarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-8 w-8"
    >
      <path d="M3.375 4.5C2.339 4.5 1.5 5.34 1.5 6.375V13.5h12V6.375c0-1.036-.84-1.875-1.875-1.875h-8.25zM13.5 15h-12v2.625c0 1.035.84 1.875 1.875 1.875h.375a3 3 0 116 0h3a.75.75 0 00.75-.75V15z" />
      <path d="M8.25 19.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0zM15.75 6.75a.75.75 0 00-.75.75v11.25c0 .087.015.17.042.248a3 3 0 015.958.464c.853-.175 1.5-.935 1.5-1.838V13.5a.75.75 0 00-.75-.75H18v-5.25a.75.75 0 00-.75-.75h-1.5z" />
      <path d="M19.5 19.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" />
    </svg>
  );
}

export function VehicleInfoCard({ vehicle, compact = false }: VehicleInfoCardProps) {
  return (
    <GlassCard className="flex items-center gap-4">
      <span
        className="flex h-12 w-12 items-center justify-center rounded-full text-white"
        style={{ background: 'linear-gradient(135deg, #7FFFD4 0%, #87CEEB 100%)' }}
      >
        <CarIcon />
      </span>
      <div className="flex-1">
        <p className="text-lg font-semibold text-gray-900">{vehicle.plate}</p>
        <p className="text-sm text-gray-600">{vehicle.model}</p>
        {!compact && <p className="text-sm text-gray-500">{vehicle.color}</p>}
      </div>
    </GlassCard>
  );
}
