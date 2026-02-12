import type { Vehicle } from '../../types/ride';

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
      className="h-6 w-6"
    >
      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z" />
    </svg>
  );
}

export function VehicleInfoCard({ vehicle, compact = false }: VehicleInfoCardProps) {
  return (
    <div className="dark-glass-surface flex items-center gap-4 rounded-2xl p-4">
      <span
        className="text-deep flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
        style={{
          background: 'linear-gradient(135deg, #7FFFD4 0%, #87CEEB 100%)',
          boxShadow: '0 0 16px rgba(127, 255, 212, 0.2)',
        }}
      >
        <CarIcon />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-display text-text-primary text-lg font-bold tracking-wide">
          {vehicle.plate}
        </p>
        <p className="text-text-secondary text-sm">{vehicle.model}</p>
        {!compact && <p className="text-text-muted text-xs">{vehicle.color}</p>}
      </div>
    </div>
  );
}
