import { useState, useCallback, useRef, useEffect } from 'react';
import type { RideState, Vehicle, Location, BookingData } from '../types/ride';
import { MOCK_DATA } from '../constants/map';

const INITIAL_VEHICLE: Vehicle = {
  ...MOCK_DATA.vehicle,
  currentLocation: { ...MOCK_DATA.vehicle.currentLocation },
};

const MOCK_PICKUP: Location = MOCK_DATA.trip.pickup;
const MOCK_DROPOFF: Location = MOCK_DATA.trip.dropoff;

interface UseMockRideStateReturn {
  state: RideState;
  vehiclePosition: [number, number];
  submitBooking: (booking: BookingData) => void;
  cancelDispatch: () => void;
  confirmBoarding: () => void;
  confirmComplete: () => void;
}

function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

export function useMockRideState(): UseMockRideStateReturn {
  const [state, setState] = useState<RideState>({
    status: 'booking',
    vehicle: null,
    pickup: null,
    dropoff: null,
    progress: 0,
    eta: 0,
    distanceLeft: 0,
  });

  const [vehiclePosition, setVehiclePosition] = useState<[number, number]>([
    INITIAL_VEHICLE.currentLocation.lat,
    INITIAL_VEHICLE.currentLocation.lng,
  ]);

  const animationRef = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // 清理動畫
  const cleanup = useCallback(() => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return cleanup;
  }, [cleanup]);

  // 車輛移動動畫
  const animateVehicle = useCallback(
    (
      from: [number, number],
      to: [number, number],
      duration: number,
      onComplete?: () => void,
      onProgress?: (progress: number) => void
    ) => {
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const newLat = lerp(from[0], to[0], progress);
        const newLng = lerp(from[1], to[1], progress);
        setVehiclePosition([newLat, newLng]);

        onProgress?.(progress);

        if (progress < 1) {
          animationRef.current = requestAnimationFrame(animate);
        } else {
          onComplete?.();
        }
      };

      animationRef.current = requestAnimationFrame(animate);
    },
    []
  );

  // 提交訂單
  const submitBooking = useCallback(
    (booking: BookingData) => {
      cleanup();

      // 設置派車中狀態
      setState(prev => ({
        ...prev,
        status: 'dispatched',
        vehicle: INITIAL_VEHICLE,
        pickup: { ...MOCK_PICKUP, address: booking.pickup },
        dropoff: { ...MOCK_DROPOFF, address: booking.dropoff },
      }));

      // 重置車輛位置到初始位置
      const startPos: [number, number] = [
        INITIAL_VEHICLE.currentLocation.lat,
        INITIAL_VEHICLE.currentLocation.lng,
      ];
      setVehiclePosition(startPos);

      // 車輛移動到起點（3秒）
      const pickupPos: [number, number] = [MOCK_PICKUP.lat, MOCK_PICKUP.lng];

      animateVehicle(startPos, pickupPos, 3000, () => {
        // 車輛抵達
        setState(prev => ({ ...prev, status: 'arrived' }));
      });
    },
    [animateVehicle, cleanup]
  );

  // 取消派車
  const cancelDispatch = useCallback(() => {
    cleanup();
    setState({
      status: 'booking',
      vehicle: null,
      pickup: null,
      dropoff: null,
      progress: 0,
      eta: 0,
      distanceLeft: 0,
    });
    setVehiclePosition([INITIAL_VEHICLE.currentLocation.lat, INITIAL_VEHICLE.currentLocation.lng]);
  }, [cleanup]);

  // 確認上車
  const confirmBoarding = useCallback(() => {
    cleanup();

    const pickupPos: [number, number] = [MOCK_PICKUP.lat, MOCK_PICKUP.lng];
    const dropoffPos: [number, number] = [MOCK_DROPOFF.lat, MOCK_DROPOFF.lng];

    // 計算總距離（簡化版）
    const totalDistance =
      Math.sqrt(
        Math.pow(dropoffPos[0] - pickupPos[0], 2) + Math.pow(dropoffPos[1] - pickupPos[1], 2)
      ) * 111; // 粗略換算成公里

    setState(prev => ({
      ...prev,
      status: 'in_trip',
      progress: 0,
      eta: 12,
      distanceLeft: totalDistance,
    }));

    // 車輛移動到終點（10秒）
    animateVehicle(
      pickupPos,
      dropoffPos,
      10000,
      () => {
        // 行程結束
        setState(prev => ({
          ...prev,
          status: 'completed',
          progress: 1,
          eta: 0,
          distanceLeft: 0,
          summary: { totalDistance: 5.2, totalDuration: 18 },
          fare: { baseFare: 50, distanceFare: 78, total: 128 },
        }));
      },
      progress => {
        // 更新進度
        setState(prev => ({
          ...prev,
          progress,
          eta: Math.max(0, Math.round(12 * (1 - progress))),
          distanceLeft: Math.max(0, totalDistance * (1 - progress)),
        }));
      }
    );
  }, [animateVehicle, cleanup]);

  // 確認完成
  const confirmComplete = useCallback(() => {
    cleanup();
    setState({
      status: 'booking',
      vehicle: null,
      pickup: null,
      dropoff: null,
      progress: 0,
      eta: 0,
      distanceLeft: 0,
    });
    setVehiclePosition([INITIAL_VEHICLE.currentLocation.lat, INITIAL_VEHICLE.currentLocation.lng]);
  }, [cleanup]);

  return {
    state,
    vehiclePosition,
    submitBooking,
    cancelDispatch,
    confirmBoarding,
    confirmComplete,
  };
}
