# UI 規格說明書 (UI Specification)

本文件定義自駕車叫車系統的 UI 元件架構、頁面結構與設計規範。

---

## 1. 頁面結構 (Page Structure)

本應用為單頁應用 (SPA)，主要由一個全螢幕地圖頁面組成，透過狀態切換不同的 Bottom Sheet 內容。

```
src/
├── pages/
│   └── RidePage.tsx              # 主頁面（唯一頁面）
├── components/
│   ├── ui/                       # 基礎 UI 元件
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── GlassCard.tsx
│   │   ├── ProgressBar.tsx
│   │   └── LoadingSpinner.tsx
│   ├── map/                      # 地圖相關元件
│   │   ├── MapContainer.tsx
│   │   └── VehicleMarker.tsx
│   ├── sheets/                   # Bottom Sheet 各階段內容
│   │   ├── BottomSheet.tsx       # Sheet 容器（含滑動動畫）
│   │   ├── BookingSheet.tsx      # 階段一：叫車預約
│   │   ├── DispatchedSheet.tsx   # 階段二：派車中
│   │   ├── ArrivedSheet.tsx      # 階段三：車輛抵達
│   │   ├── InTripSheet.tsx       # 階段四：行程中
│   │   └── CompletedSheet.tsx    # 階段五：行程結束
│   └── common/
│       ├── VehicleInfoCard.tsx   # 車輛資訊卡
│       └── TripSummary.tsx       # 行程摘要
├── hooks/
│   └── useMockRideState.ts       # 模擬行程狀態 Hook
├── types/
│   └── ride.ts                   # 型別定義
└── constants/
    └── map.ts                    # 地圖相關常數
```

---

## 2. 設計 Token (Design Tokens)

### 2.1 色彩

```typescript
// constants/theme.ts
export const colors = {
  // 主要漸層
  gradient: {
    start: '#7FFFD4', // Aquamarine
    end: '#87CEEB', // Sky Blue
  },
  // 毛玻璃背景
  glass: {
    background: 'rgba(255, 255, 255, 0.7)',
    border: 'rgba(255, 255, 255, 0.5)',
    shadow: 'rgba(0, 0, 0, 0.1)',
  },
  // 文字
  text: {
    primary: '#1a1a1a',
    secondary: '#666666',
    muted: '#999999',
  },
};
```

### 2.2 毛玻璃樣式 (Glassmorphism)

```css
/* Tailwind 自訂 class 或直接使用 */
.glass {
  @apply border-t border-white/50 bg-white/70 backdrop-blur-xl;
  box-shadow: 0 -4px 30px rgba(0, 0, 0, 0.1);
}
```

### 2.3 漸層按鈕

```css
.btn-gradient {
  background: linear-gradient(135deg, #7fffd4 0%, #87ceeb 100%);
}
```

---

## 3. 基礎 UI 元件 (Base Components)

### 3.1 Button

```typescript
interface ButtonProps {
  children: React.ReactNode;
  variant: 'primary' | 'secondary' | 'danger';
  isLoading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
}
```

| Variant     | 樣式                                   |
| ----------- | -------------------------------------- |
| `primary`   | 漸層背景 (#7FFFD4 → #87CEEB)，白色文字 |
| `secondary` | 透明背景，灰色邊框，深色文字           |
| `danger`    | 紅色文字，用於取消操作                 |

### 3.2 Input

```typescript
interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  icon?: React.ReactNode; // 左側圖示
  readOnly?: boolean;
}
```

- 套用毛玻璃樣式
- 圓角 `rounded-xl`
- Focus 時有漸層色 ring

### 3.3 GlassCard

```typescript
interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}
```

- 通用毛玻璃容器
- 用於包裝各種內容區塊

### 3.4 ProgressBar

```typescript
interface ProgressBarProps {
  progress: number; // 0-1
  showLabel?: boolean;
}
```

- 背景灰色，進度條使用主漸層色
- 圓角膠囊形狀

### 3.5 LoadingSpinner

- 使用漸層色的旋轉動畫
- 三種尺寸：`sm` | `md` | `lg`

---

## 4. 地圖元件 (Map Components)

### 4.1 MapContainer

```typescript
interface MapContainerProps {
  center: [number, number];
  zoom: number;
  followVehicle?: boolean; // 是否跟隨車輛
  children?: React.ReactNode;
}
```

**地圖樣式處理：**

```css
.leaflet-tile-pane {
  filter: grayscale(0.5) contrast(0.9);
}
```

### 4.2 VehicleMarker

```typescript
interface VehicleMarkerProps {
  position: [number, number];
  isAnimating?: boolean;
}
```

- 車輛圖示使用自訂 SVG 或 PNG
- 移動時使用 React Spring 實現平滑動畫

---

## 5. Bottom Sheet 元件

### 5.1 BottomSheet (容器)

```typescript
interface BottomSheetProps {
  children: React.ReactNode;
  height?: 'auto' | 'half' | 'full';
}
```

- 從底部滑入動畫
- 套用毛玻璃樣式
- 頂部有拖曳指示條 (pill indicator)

---

## 6. 各階段 Sheet 規格

### 6.1 BookingSheet (階段一：叫車預約)

**元件結構：**

```
┌─────────────────────────────┐
│  ═══  (pill indicator)      │
│                             │
│  📍 起點                     │
│  ┌─────────────────────┐    │
│  │ 請輸入上車地點        │    │
│  └─────────────────────┘    │
│                             │
│  🎯 終點                     │
│  ┌─────────────────────┐    │
│  │ 請輸入目的地          │    │
│  └─────────────────────┘    │
│                             │
│  📝 備註 (選填)              │
│  ┌─────────────────────┐    │
│  │                     │    │
│  └─────────────────────┘    │
│                             │
│  ┌─────────────────────┐    │
│  │   🚗 呼叫自駕車       │    │
│  └─────────────────────┘    │
└─────────────────────────────┘
```

**Props：**

```typescript
interface BookingSheetProps {
  onSubmit: (booking: BookingData) => void;
  isLoading: boolean;
}

interface BookingData {
  pickup: string;
  dropoff: string;
  note?: string;
}
```

### 6.2 DispatchedSheet (階段二：派車中)

**元件結構：**

```
┌─────────────────────────────┐
│  ═══                        │
│                             │
│  為您派車中...               │
│  ◉ ◉ ◉ (loading dots)       │
│                             │
│  ┌─────────────────────┐    │
│  │ 🚙  ABC-9527         │    │
│  │     Tesla Model Y    │    │
│  │     珍珠白            │    │
│  └─────────────────────┘    │
│                             │
│  📍 台北101                  │
│  🎯 台北車站                 │
│                             │
│  ┌─────────────────────┐    │
│  │     取消派車          │    │
│  └─────────────────────┘    │
└─────────────────────────────┘
```

**Props：**

```typescript
interface DispatchedSheetProps {
  vehicle: Vehicle;
  pickup: Location;
  dropoff: Location;
  onCancel: () => void;
}
```

### 6.3 ArrivedSheet (階段三：車輛抵達)

**元件結構：**

```
┌─────────────────────────────┐
│  ═══                        │
│                             │
│  ✅ 車輛已抵達               │
│                             │
│  ┌─────────────────────┐    │
│  │ 🚙  ABC-9527         │    │
│  │     Tesla Model Y    │    │
│  └─────────────────────┘    │
│                             │
│  請至上車地點搭乘            │
│  📍 台北101                  │
│                             │
│  ┌─────────────────────┐    │
│  │     ✓ 我已上車        │    │
│  └─────────────────────┘    │
└─────────────────────────────┘
```

**Props：**

```typescript
interface ArrivedSheetProps {
  vehicle: Vehicle;
  pickup: Location;
  onBoardConfirm: () => void;
}
```

### 6.4 InTripSheet (階段四：行程中)

**元件結構：**

```
┌─────────────────────────────┐
│  ═══                        │
│                             │
│  🚗 行程進行中               │
│                             │
│  ┌─────────────────────┐    │
│  │ ████████░░░░░░ 65%  │    │
│  └─────────────────────┘    │
│                             │
│  ⏱️ 預計 8 分鐘後抵達        │
│  📏 剩餘 2.3 公里            │
│                             │
│  🎯 目的地：台北車站          │
└─────────────────────────────┘
```

**Props：**

```typescript
interface InTripSheetProps {
  progress: number; // 0-1
  eta: number; // 分鐘
  distanceLeft: number; // 公里
  dropoff: Location;
}
```

### 6.5 CompletedSheet (階段五：行程結束)

**元件結構：**

```
┌─────────────────────────────┐
│  ═══                        │
│                             │
│  🎉 抵達目的地！              │
│                             │
│  ── 行程摘要 ──              │
│  總里程    5.2 公里          │
│  總耗時    18 分鐘           │
│                             │
│  ── 費用明細 ──              │
│  基本車資      $50           │
│  里程費        $78           │
│  ─────────────              │
│  總計          $128          │
│                             │
│  ┌─────────────────────┐    │
│  │      確認完成        │    │
│  └─────────────────────┘    │
└─────────────────────────────┘
```

**Props：**

```typescript
interface CompletedSheetProps {
  summary: TripSummary;
  fare: FareBreakdown;
  onConfirm: () => void;
}

interface TripSummary {
  totalDistance: number; // 公里
  totalDuration: number; // 分鐘
}

interface FareBreakdown {
  baseFare: number;
  distanceFare: number;
  total: number;
}
```

---

## 7. 型別定義 (Type Definitions)

```typescript
// types/ride.ts

export type RideStatus =
  | 'idle' // 初始狀態
  | 'booking' // 階段一
  | 'dispatched' // 階段二
  | 'arrived' // 階段三
  | 'in_trip' // 階段四
  | 'completed'; // 階段五

export interface Location {
  lat: number;
  lng: number;
  address: string;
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

export interface RideState {
  status: RideStatus;
  vehicle: Vehicle | null;
  pickup: Location | null;
  dropoff: Location | null;
  progress: number;
  eta: number;
  distanceLeft: number;
}
```

---

## 8. 動畫規格 (Animation Specs)

| 動畫              | 套件           | 參數                                                            |
| ----------------- | -------------- | --------------------------------------------------------------- |
| Bottom Sheet 滑入 | React Spring   | `from: { y: 100% }`, `to: { y: 0 }`, `config: { tension: 200 }` |
| 車輛移動          | React Spring   | 線性插值，duration 依距離計算                                   |
| 按鈕 Loading      | CSS            | 旋轉動畫 360deg, 1s linear infinite                             |
| 進度條            | CSS Transition | `transition: width 0.5s ease-out`                               |

---

## 9. 開發順序建議

1. **Phase 1：基礎元件** ✅
   - [x] Button
   - [x] Input
   - [x] GlassCard
   - [x] ProgressBar
   - [x] LoadingSpinner

2. **Phase 2：地圖整合** ✅
   - [x] MapContainer (React Leaflet)
   - [x] VehicleMarker

3. **Phase 3：Bottom Sheet** ✅
   - [x] BottomSheet 容器
   - [x] BookingSheet

4. **Phase 4：完整流程** ✅
   - [x] DispatchedSheet
   - [x] ArrivedSheet
   - [x] InTripSheet
   - [x] CompletedSheet

5. **Phase 5：狀態與動畫** ✅
   - [x] useMockRideState Hook
   - [x] 車輛移動動畫
   - [x] 狀態切換邏輯

---

_最後更新：2025 年 1 月_
