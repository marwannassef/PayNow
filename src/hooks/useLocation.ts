import { useState, useEffect } from 'react';
import * as Location from 'expo-location';

interface LocationState {
  latitude: number | null;
  longitude: number | null;
  city: string;
  loading: boolean;
  error: string | null;
}

export function useLocation() {
  const [state, setState] = useState<LocationState>({
    latitude: null,
    longitude: null,
    city: '',
    loading: true,
    error: null,
  });

  useEffect(() => {
    getLocation();
  }, []);

  async function getLocation() {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setState(prev => ({
          ...prev,
          loading: false,
          error: 'Location permission denied. Using default location (Makkah).',
          latitude: 21.3891,
          longitude: 39.8579,
          city: 'Makkah',
        }));
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const { latitude, longitude } = location.coords;

      // Reverse geocode to get city name
      const [place] = await Location.reverseGeocodeAsync({ latitude, longitude });
      const city = place?.city || place?.district || place?.subregion || 'Unknown';

      setState({
        latitude,
        longitude,
        city,
        loading: false,
        error: null,
      });
    } catch (err) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: 'Could not determine location.',
        latitude: 21.3891,
        longitude: 39.8579,
        city: 'Makkah',
      }));
    }
  }

  return { ...state, refresh: getLocation };
}
