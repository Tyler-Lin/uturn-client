import { useEffect, useMemo } from 'react';
import { Marker, useMap } from 'react-leaflet';
import L from 'leaflet';

interface VehicleMarkerProps {
  position: [number, number];
  followVehicle?: boolean;
}

const vehicleIcon = L.divIcon({
  className: 'vehicle-marker',
  html: `
    <div style="position: relative; width: 44px; height: 44px;">
      <div class="vehicle-pulse-ring"></div>
      <div class="vehicle-pulse-ring" style="animation-delay: 0.7s;"></div>
      <div style="
        position: relative;
        width: 44px;
        height: 44px;
        background: linear-gradient(135deg, #7FFFD4 0%, #87CEEB 100%);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 20px rgba(127, 255, 212, 0.4), 0 4px 12px rgba(0, 0, 0, 0.4);
        border: 2px solid rgba(255, 255, 255, 0.25);
      ">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="white" style="filter: drop-shadow(0 1px 2px rgba(0,0,0,0.3));">
          <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
        </svg>
      </div>
    </div>
  `,
  iconSize: [44, 44],
  iconAnchor: [22, 22],
});

function MapFollower({ position }: { position: [number, number] }) {
  const map = useMap();

  useEffect(() => {
    map.setView(position, map.getZoom(), { animate: true });
  }, [map, position]);

  return null;
}

export function VehicleMarker({ position, followVehicle = false }: VehicleMarkerProps) {
  const markerPosition = useMemo(() => position, [position]);

  return (
    <>
      <Marker position={markerPosition} icon={vehicleIcon} />
      {followVehicle && <MapFollower position={markerPosition} />}
    </>
  );
}
