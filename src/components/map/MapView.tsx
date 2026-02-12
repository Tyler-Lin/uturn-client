import type { ReactNode } from 'react';
import { Map } from '@vis.gl/react-google-maps';
import { MAP_CONFIG } from '../../constants/map';
import './map.css';

interface MapViewProps {
  center?: { lat: number; lng: number };
  zoom?: number;
  children?: ReactNode;
}

export function MapView({
  center = MAP_CONFIG.defaultCenter,
  zoom = MAP_CONFIG.defaultZoom,
  children,
}: MapViewProps) {
  return (
    <Map
      defaultCenter={center}
      defaultZoom={zoom}
      mapId={MAP_CONFIG.mapId}
      colorScheme="DARK"
      className="h-full w-full"
      disableDefaultUI
      gestureHandling="greedy"
    >
      {children}
    </Map>
  );
}
