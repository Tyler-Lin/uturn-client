export const MAP_CONFIG = {
  defaultCenter: { lat: 25.033, lng: 121.5654 },
  defaultZoom: 15,
  mapId: import.meta.env.VITE_GOOGLE_MAPS_MAP_ID,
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
