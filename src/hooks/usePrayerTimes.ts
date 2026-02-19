import { useState, useEffect, useCallback } from 'react';
import { DailyPrayers, PrayerTime } from '../types';
import { calculatePrayerTimes, getPrayerTimesList, getNextPrayer } from '../services/prayerTimeService';
import { getSettings } from '../services/storageService';

interface PrayerTimesState {
  dailyPrayers: DailyPrayers | null;
  prayerList: PrayerTime[];
  nextPrayer: { prayer: PrayerTime; timeLeft: string } | null;
  loading: boolean;
}

export function usePrayerTimes(latitude: number | null, longitude: number | null) {
  const [state, setState] = useState<PrayerTimesState>({
    dailyPrayers: null,
    prayerList: [],
    nextPrayer: null,
    loading: true,
  });

  const calculate = useCallback(async () => {
    if (!latitude || !longitude) return;

    const settings = await getSettings();
    const today = new Date();
    const daily = calculatePrayerTimes(
      latitude,
      longitude,
      today,
      settings.calculationMethod,
      settings.madhab
    );
    const list = getPrayerTimesList(daily);
    const next = getNextPrayer(list);

    setState({
      dailyPrayers: daily,
      prayerList: list,
      nextPrayer: next,
      loading: false,
    });
  }, [latitude, longitude]);

  useEffect(() => {
    calculate();

    // Update every minute to keep countdown current
    const interval = setInterval(() => {
      setState(prev => {
        if (!prev.prayerList.length) return prev;
        const next = getNextPrayer(prev.prayerList);
        return { ...prev, nextPrayer: next };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [calculate]);

  return { ...state, refresh: calculate };
}
