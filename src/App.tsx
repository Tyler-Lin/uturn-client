import { APIProvider } from '@vis.gl/react-google-maps';
import { RidePage } from './pages';

function App() {
  return (
    <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
      <RidePage />
    </APIProvider>
  );
}

export default App;
