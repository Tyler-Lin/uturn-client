import type { ReactNode } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import { MAP_CONFIG } from '../../constants/map';
import 'leaflet/dist/leaflet.css';
import './map.css';

interface MapViewProps {
  center?: [number, number];
  zoom?: number;
  children?: ReactNode;
}

export function MapView({
  center = MAP_CONFIG.defaultCenter,
  zoom = MAP_CONFIG.defaultZoom,
  children,
}: MapViewProps) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      className="h-full w-full"
      zoomControl={false}
      attributionControl={false}
    >
      <TileLayer url={MAP_CONFIG.tileUrl} attribution={MAP_CONFIG.attribution} />
      {children}
    </MapContainer>
  );
}
