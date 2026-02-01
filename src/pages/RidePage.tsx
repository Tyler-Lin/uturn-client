import { useState } from 'react';
import type { BookingData, RideStatus, Vehicle, Location } from '../types/ride';
import { MapView } from '../components/map';
import {
  BookingSheet,
  DispatchedSheet,
  ArrivedSheet,
  InTripSheet,
  CompletedSheet,
} from '../components/sheets';
import { MOCK_DATA } from '../constants/map';

// 將 MOCK_DATA 轉換為正確的型別
const mockVehicle: Vehicle = {
  ...MOCK_DATA.vehicle,
  currentLocation: {
    lat: MOCK_DATA.vehicle.currentLocation.lat,
    lng: MOCK_DATA.vehicle.currentLocation.lng,
  },
};

const mockPickup: Location = MOCK_DATA.trip.pickup;
const mockDropoff: Location = MOCK_DATA.trip.dropoff;

export function RidePage() {
  const [status, setStatus] = useState<RideStatus>('booking');
  const [isLoading, setIsLoading] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(true);

  // Mock trip state
  const [progress, setProgress] = useState(0);
  const [eta, setEta] = useState(12);
  const [distanceLeft, setDistanceLeft] = useState(3.5);

  const handleToggleSheet = () => {
    setIsSheetOpen(prev => !prev);
  };

  const handleBookingSubmit = (booking: BookingData) => {
    setIsLoading(true);
    console.log('Booking submitted:', booking);

    // 模擬 API 呼叫
    setTimeout(() => {
      setIsLoading(false);
      setStatus('dispatched');

      // 模擬車輛抵達
      setTimeout(() => {
        setStatus('arrived');
      }, 3000);
    }, 2000);
  };

  const handleCancelDispatch = () => {
    setStatus('booking');
  };

  const handleBoardConfirm = () => {
    setStatus('in_trip');

    // 模擬行程進度
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + 0.1;
        if (next >= 1) {
          clearInterval(interval);
          setStatus('completed');
          return 1;
        }
        setEta(Math.max(0, Math.round(12 * (1 - next))));
        setDistanceLeft(Math.max(0, 3.5 * (1 - next)));
        return next;
      });
    }, 1000);
  };

  const handleCompleteConfirm = () => {
    // 重置所有狀態
    setStatus('booking');
    setProgress(0);
    setEta(12);
    setDistanceLeft(3.5);
  };

  return (
    <div className="relative h-screen w-full">
      {/* 全螢幕地圖 */}
      <MapView />

      {/* Bottom Sheet - 根據狀態顯示不同內容 */}
      {status === 'booking' && (
        <BookingSheet
          onSubmit={handleBookingSubmit}
          isLoading={isLoading}
          isOpen={isSheetOpen}
          onToggle={handleToggleSheet}
        />
      )}

      {status === 'dispatched' && (
        <DispatchedSheet
          vehicle={mockVehicle}
          pickup={mockPickup}
          dropoff={mockDropoff}
          onCancel={handleCancelDispatch}
          isOpen={isSheetOpen}
          onToggle={handleToggleSheet}
        />
      )}

      {status === 'arrived' && (
        <ArrivedSheet
          vehicle={mockVehicle}
          pickup={mockPickup}
          onBoardConfirm={handleBoardConfirm}
          isOpen={isSheetOpen}
          onToggle={handleToggleSheet}
        />
      )}

      {status === 'in_trip' && (
        <InTripSheet
          progress={progress}
          eta={eta}
          distanceLeft={distanceLeft}
          dropoff={mockDropoff}
          isOpen={isSheetOpen}
          onToggle={handleToggleSheet}
        />
      )}

      {status === 'completed' && (
        <CompletedSheet
          summary={{ totalDistance: 5.2, totalDuration: 18 }}
          fare={{ baseFare: 50, distanceFare: 78, total: 128 }}
          onConfirm={handleCompleteConfirm}
          isOpen={isSheetOpen}
          onToggle={handleToggleSheet}
        />
      )}
    </div>
  );
}
