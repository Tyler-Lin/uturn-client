import { useState } from 'react';
import type { BookingData } from '../types/ride';
import { MapView, VehicleMarker } from '../components/map';
import {
  BookingSheet,
  DispatchedSheet,
  ArrivedSheet,
  InTripSheet,
  CompletedSheet,
} from '../components/sheets';
import { useMockRideState } from '../hooks';

export function RidePage() {
  const {
    state,
    vehiclePosition,
    submitBooking,
    cancelDispatch,
    confirmBoarding,
    confirmComplete,
  } = useMockRideState();

  const [isSheetOpen, setIsSheetOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleSheet = () => {
    setIsSheetOpen(prev => !prev);
  };

  const handleBookingSubmit = (booking: BookingData) => {
    setIsLoading(true);

    // 模擬短暫延遲後開始派車
    setTimeout(() => {
      setIsLoading(false);
      submitBooking(booking);
    }, 1000);
  };

  const { status, vehicle, pickup, dropoff, progress, eta, distanceLeft, summary, fare } = state;

  // 決定是否顯示車輛 marker
  const showVehicle = status !== 'booking' && status !== 'idle';

  // 決定是否跟隨車輛
  const followVehicle = status === 'in_trip';

  return (
    <div className="relative h-screen w-full">
      {/* 全螢幕地圖 */}
      <MapView>
        {showVehicle && <VehicleMarker position={vehiclePosition} followVehicle={followVehicle} />}
      </MapView>

      {/* Bottom Sheet - 根據狀態顯示不同內容 */}
      {status === 'booking' && (
        <BookingSheet
          onSubmit={handleBookingSubmit}
          isLoading={isLoading}
          isOpen={isSheetOpen}
          onToggle={handleToggleSheet}
        />
      )}

      {status === 'dispatched' && vehicle && pickup && dropoff && (
        <DispatchedSheet
          vehicle={vehicle}
          pickup={pickup}
          dropoff={dropoff}
          onCancel={cancelDispatch}
          isOpen={isSheetOpen}
          onToggle={handleToggleSheet}
        />
      )}

      {status === 'arrived' && vehicle && pickup && (
        <ArrivedSheet
          vehicle={vehicle}
          pickup={pickup}
          onBoardConfirm={confirmBoarding}
          isOpen={isSheetOpen}
          onToggle={handleToggleSheet}
        />
      )}

      {status === 'in_trip' && dropoff && (
        <InTripSheet
          progress={progress}
          eta={eta}
          distanceLeft={distanceLeft}
          dropoff={dropoff}
          isOpen={isSheetOpen}
          onToggle={handleToggleSheet}
        />
      )}

      {status === 'completed' && summary && fare && (
        <CompletedSheet
          summary={summary}
          fare={fare}
          onConfirm={confirmComplete}
          isOpen={isSheetOpen}
          onToggle={handleToggleSheet}
        />
      )}
    </div>
  );
}
