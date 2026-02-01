import { useState } from 'react';
import type { BookingData, RideStatus } from '../types/ride';
import { MapView } from '../components/map';
import { BookingSheet } from '../components/sheets';

export function RidePage() {
  const [status, setStatus] = useState<RideStatus>('booking');
  const [isLoading, setIsLoading] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(true);

  const handleToggleSheet = () => {
    setIsSheetOpen(prev => !prev);
  };

  const handleBookingSubmit = (booking: BookingData) => {
    setIsLoading(true);
    console.log('Booking submitted:', booking);

    // 模擬 API 呼叫延遲
    setTimeout(() => {
      setIsLoading(false);
      setStatus('dispatched');
    }, 2000);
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

      {/* 其他狀態的 Sheet 將在 Phase 4 實作 */}
      {status === 'dispatched' && (
        <div className="fixed right-0 bottom-0 left-0 z-50 rounded-t-3xl border-t border-white/50 bg-white/70 p-6 backdrop-blur-xl">
          <p className="text-center text-gray-600">派車中... (Phase 4 將實作完整 UI)</p>
        </div>
      )}
    </div>
  );
}
