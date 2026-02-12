export const MAP_CONFIG = {
  defaultCenter: [25.033, 121.5654] as [number, number],
  defaultZoom: 15,
  tileUrl: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
};

export const MOCK_DATA = {
  vehicle: {
    id: 'v-001',
    plate: 'ABC-9527',
    model: 'Tesla Model Y',
    color: '珍珠白',
    currentLocation: { lat: 25.038, lng: 121.56 },
  },
  trip: {
    pickup: { lat: 25.033, lng: 121.5654, address: '台北101' },
    dropoff: { lat: 25.0478, lng: 121.517, address: '台北車站' },
  },
};
