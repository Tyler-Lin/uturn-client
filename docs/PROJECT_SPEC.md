專案規格說明書：自駕車叫車系統 (Autonomous Ride-Hailing App)
文件版本： v1.0 (UI Prototype Phase) 專案性質： 行動裝置網頁應用 (Mobile-Only Web App) 目標裝置： 僅針對手機尺寸優化 (不需 RWD 響應式設計)

1. 專案概述 (Overview)
   本專案為一個運行於手機瀏覽器上的 自駕車叫車客戶端。 開發策略採用 「UI 先行 (UI-First)」，首要目標是建立高保真的前端互動介面與動畫體驗。初期開發將使用前端 Mock Data (假資料) 模擬 WebSocket 通訊，暫不涉及真實後端串接。

2. 視覺設計規範 (Design System)
   2.1 核心風格：毛玻璃擬態 (Glassmorphism)
   設計語言： 強調通透感、層次感與現代化科技氛圍。

介面材質： 所有浮動於地圖上的 UI 面板（輸入框、底部資訊卡）皆需使用 背景模糊 (Backdrop Blur) 效果。

CSS 參考：

CSS

background: rgba(255, 255, 255, 0.7); /_ 半透明白底 _/
backdrop-filter: blur(12px); /_ 關鍵：毛玻璃模糊 _/
border-top: 1px solid rgba(255, 255, 255, 0.5); /_ 邊緣高光 _/
box-shadow: 0 -4px 30px rgba(0, 0, 0, 0.1);
2.2 色彩計畫 (Color Palette)
主要漸層色 (Primary Gradient)： 用於主要行動按鈕 (CTA)、進度條、強調圖示。

起始色： #7FFFD4 (Aquamarine / 寶石綠)

結束色： #87CEEB (Sky Blue / 天空藍)

方向： 水平漸層 (Left to Right) 或 左上至右下。

2.3 版面架構 (Layout)
底層 (Z-Index 0)： 全螢幕地圖 (Full-screen Map)。

上層 (Z-Index 100)： 底部滑動面板 (Bottom Slide-up Sheet)，承載主要操作流程，可隨內容高度變化。

3. 技術架構與地圖規格 (Technical Stack)
   3.1 前端核心
   框架： React (建議使用 Vite 或 Create React App)。

語言： JavaScript / TypeScript。

樣式處理： Styled-components 或 Tailwind CSS (需支援 Backdrop Filter)。

3.2 地圖整合 (Map Integration)
地圖圖資來源： OpenStreetMap (OSM)。

實作套件： React Leaflet (基於 Leaflet.js)。

圖磚伺服器 (Tile Server)： 使用 OSM 標準伺服器 (https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png)。

客製化需求： 建議對 TileLayer 使用 CSS Filter (如 filter: grayscale(0.5) contrast(0.9)) 稍微降低地圖飽和度，以突顯上方的彩色 UI 與漸層按鈕。

3.3 動畫與通訊
平滑移動 (Smooth Animation)： 使用 React Spring 或自訂的 Linear Interpolation (Lerp) 邏輯，讓車輛 Marker 在地圖上移動時呈現平滑滑行效果，而非跳躍式更新。

資料通訊： WebSocket (開發階段使用 useMockRideState Hook 模擬資料流)。

4. 使用者流程與功能需求 (Functional Requirements)
   系統依據訂單狀態分為 5 個階段，UI 需根據狀態動態切換：

階段一：叫車預約 (Booking)
畫面元件：

[起點輸入框] (毛玻璃樣式)

[終點輸入框] (毛玻璃樣式)

[備註欄位] (毛玻璃樣式)

[呼叫自駕車] 按鈕 (漸層色)

模擬行為： 點擊按鈕後，顯示 Loading 動畫，隨後切換至「階段二」。

階段二：派車中 (Dispatched)
畫面元件：

標題：「為您派車中...」

車輛資訊卡：顯示 [車號]、[車型]、[顏色]、[車輛 Icon]。

行程資訊：唯讀顯示起點與終點。

[取消派車] 按鈕。

地圖行為：

地圖上顯示車輛 Marker。

動畫： 車輛開始從遠處平滑移動至「起點」。

階段三：車輛抵達 (Arrived)
畫面元件：

標題更新：「車輛已抵達」。

按鈕變更：[我已上車] (漸層色主按鈕)。

模擬行為： 點擊按鈕後，切換至「階段四」。

階段四：行程中 (In Trip)
畫面元件：

行程進度條 (Loading Bar)： 使用主漸層色，顯示行程完成度。

即時資訊：顯示 [剩餘公里數] 與 [預計抵達時間 (min)]。

地圖行為：

視角 (Viewport) 鎖定跟隨車輛。

動畫： 車輛從「起點」平滑移動至「終點」。

階段五：行程結束與結算 (Completed)
畫面元件：

標題：「抵達目的地」。

行程摘要：[總里程]、[總耗時]。

費用明細：[總金額]、[細項列表]。

[確認] 按鈕：點擊後重置回「階段一」。

5. 資料結構參考 (Mock Data Schema)
   開發者請參考此結構建立 Mock Data：

JSON

// 模擬車輛物件
{
"vehicle": {
"id": "v-001",
"plate": "ABC-9527",
"model": "Tesla Model Y",
"color": "Pearl White",
"currentLocation": { "lat": 25.0330, "lng": 121.5654 } // 初始位置
},
"trip": {
"pickup": { "lat": 25.0330, "lng": 121.5654, "address": "台北101" },
"dropoff": { "lat": 25.0478, "lng": 121.5170, "address": "台北車站" },
"progress": 0.45, // 45% (用於進度條)
"eta": 12, // 12分鐘
"distanceLeft": 3.5 // 3.5公里
}
}
