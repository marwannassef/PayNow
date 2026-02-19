import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppSettings, TrackerEntry } from '../types';

const KEYS = {
  SETTINGS: '@muslim_app_settings',
  TRACKER: '@muslim_app_tracker',
  AZKAR_PROGRESS: '@muslim_app_azkar_progress',
};

export const defaultSettings: AppSettings = {
  calculationMethod: 'MWL',
  madhab: 'Shafi',
  notificationsEnabled: true,
  adhanSound: true,
  location: null,
  language: 'en',
};

// Settings
export async function getSettings(): Promise<AppSettings> {
  try {
    const json = await AsyncStorage.getItem(KEYS.SETTINGS);
    if (json) return { ...defaultSettings, ...JSON.parse(json) };
    return defaultSettings;
  } catch {
    return defaultSettings;
  }
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
}

// Tracker
export async function getTrackerEntry(date: string): Promise<TrackerEntry> {
  try {
    const json = await AsyncStorage.getItem(`${KEYS.TRACKER}_${date}`);
    if (json) return JSON.parse(json);
    return emptyTrackerEntry(date);
  } catch {
    return emptyTrackerEntry(date);
  }
}

export function emptyTrackerEntry(date: string): TrackerEntry {
  return {
    date,
    fajr: false,
    dhuhr: false,
    asr: false,
    maghrib: false,
    isha: false,
    morningAzkar: false,
    eveningAzkar: false,
    quranMinutes: 0,
  };
}

export async function saveTrackerEntry(entry: TrackerEntry): Promise<void> {
  await AsyncStorage.setItem(`${KEYS.TRACKER}_${entry.date}`, JSON.stringify(entry));
}

export async function getTrackerHistory(days: number): Promise<TrackerEntry[]> {
  const entries: TrackerEntry[] = [];
  const today = new Date();

  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    const entry = await getTrackerEntry(dateStr);
    entries.push(entry);
  }

  return entries;
}

// Azkar progress (daily counter state)
export async function getAzkarProgress(date: string, azkarId: string): Promise<number> {
  try {
    const key = `${KEYS.AZKAR_PROGRESS}_${date}_${azkarId}`;
    const val = await AsyncStorage.getItem(key);
    return val ? parseInt(val, 10) : 0;
  } catch {
    return 0;
  }
}

export async function saveAzkarProgress(date: string, azkarId: string, count: number): Promise<void> {
  const key = `${KEYS.AZKAR_PROGRESS}_${date}_${azkarId}`;
  await AsyncStorage.setItem(key, count.toString());
}
