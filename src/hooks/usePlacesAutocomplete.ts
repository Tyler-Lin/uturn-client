import { useState, useRef, useCallback } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import type { Location } from '../types/ride';

interface Prediction {
  placeId: string;
  mainText: string;
  secondaryText: string;
}

interface UsePlacesAutocompleteReturn {
  inputValue: string;
  setInputValue: (value: string) => void;
  setDisplayValue: (value: string) => void;
  predictions: Prediction[];
  isLoading: boolean;
  selectPlace: (placeId: string) => Promise<Location | null>;
  clearPredictions: () => void;
}

export function usePlacesAutocomplete(): UsePlacesAutocompleteReturn {
  const placesLib = useMapsLibrary('places');

  const [inputValue, setInputValue] = useState('');
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const serviceRef = useRef<google.maps.places.AutocompleteService | null>(null);
  const detailsServiceRef = useRef<google.maps.places.PlacesService | null>(null);
  const sessionTokenRef = useRef<google.maps.places.AutocompleteSessionToken | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ensureService = useCallback(() => {
    if (!placesLib) return false;
    if (!serviceRef.current) {
      serviceRef.current = new placesLib.AutocompleteService();
    }
    if (!detailsServiceRef.current) {
      // PlacesService needs an HTMLDivElement for attributions
      detailsServiceRef.current = new placesLib.PlacesService(document.createElement('div'));
    }
    if (!sessionTokenRef.current) {
      sessionTokenRef.current = new placesLib.AutocompleteSessionToken();
    }
    return true;
  }, [placesLib]);

  const handleInputChange = useCallback(
    (value: string) => {
      setInputValue(value);

      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      if (!value.trim() || !ensureService()) {
        setPredictions([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      debounceRef.current = setTimeout(() => {
        serviceRef.current!.getPlacePredictions(
          {
            input: value,
            componentRestrictions: { country: 'tw' },
            sessionToken: sessionTokenRef.current!,
          },
          (results, status) => {
            setIsLoading(false);
            if (status === google.maps.places.PlacesServiceStatus.OK && results) {
              setPredictions(
                results.map(r => ({
                  placeId: r.place_id,
                  mainText: r.structured_formatting.main_text,
                  secondaryText: r.structured_formatting.secondary_text,
                }))
              );
            } else {
              setPredictions([]);
            }
          }
        );
      }, 300);
    },
    [ensureService]
  );

  const selectPlace = useCallback(
    (placeId: string): Promise<Location | null> => {
      if (!placesLib || !ensureService()) return Promise.resolve(null);

      return new Promise(resolve => {
        detailsServiceRef.current!.getDetails(
          {
            placeId,
            fields: ['name', 'formatted_address', 'geometry'],
            sessionToken: sessionTokenRef.current!,
          },
          (place, status) => {
            // Reset session token after selection
            sessionTokenRef.current = new placesLib.AutocompleteSessionToken();

            if (
              status !== google.maps.places.PlacesServiceStatus.OK ||
              !place?.geometry?.location
            ) {
              resolve(null);
              return;
            }

            resolve({
              lat: place.geometry.location.lat(),
              lng: place.geometry.location.lng(),
              address: place.name || place.formatted_address || '',
              placeId,
            });
          }
        );
      });
    },
    [placesLib, ensureService]
  );

  const clearPredictions = useCallback(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    setPredictions([]);
  }, []);

  // Set display value without triggering search (used after place selection)
  const setDisplayValue = useCallback((value: string) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    setInputValue(value);
    setPredictions([]);
  }, []);

  return {
    inputValue,
    setInputValue: handleInputChange,
    setDisplayValue,
    predictions,
    isLoading,
    selectPlace,
    clearPredictions,
  };
}
