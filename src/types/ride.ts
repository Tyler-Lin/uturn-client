export type RideStatus = 'idle' | 'booking' | 'dispatched' | 'arrived' | 'in_trip' | 'completed';

export interface Location {
  lat: number;
  lng: number;
  address: string;
  placeId?: string;
}

export interface Vehicle {
  id: string;
  plate: string;
  model: string;
  color: string;
  currentLocation: {
    lat: number;
    lng: number;
  };
}

export interface BookingData {
  pickup: Location;
  dropoff: Location;
  note?: string;
}

export interface TripSummary {
  totalDistance: number;
  totalDuration: number;
}

export interface FareBreakdown {
  baseFare: number;
  distanceFare: number;
  total: number;
}

export interface RideState {
  status: RideStatus;
  vehicle: Vehicle | null;
  pickup: Location | null;
  dropoff: Location | null;
  progress: number;
  eta: number;
  distanceLeft: number;
  summary?: TripSummary;
  fare?: FareBreakdown;
}
