export type PrayerName = 'Fajr' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';

export interface PrayerTime {
  name: PrayerName;
  nameAr: string;
  time: Date;
  timeString: string;
  icon: string;
}

export interface DailyPrayers {
  date: string;
  fajr: Date;
  dhuhr: Date;
  asr: Date;
  maghrib: Date;
  isha: Date;
}

export interface AzkarCategory {
  id: string;
  title: string;
  titleAr: string;
  icon: string;
  azkar: Zikr[];
}

export interface Zikr {
  id: string;
  arabic: string;
  transliteration: string;
  translation: string;
  count: number;
  source?: string;
}

export interface Dua {
  id: string;
  title: string;
  titleAr: string;
  arabic: string;
  transliteration: string;
  translation: string;
  source?: string;
}

export interface DuaCategory {
  id: string;
  title: string;
  titleAr: string;
  icon: string;
  duas: Dua[];
}

export interface QuranSurah {
  number: number;
  name: string;
  nameAr: string;
  englishName: string;
  verses: number;
  revelationType: 'Meccan' | 'Medinan';
  audioUrl: string;
}

export interface HajjStep {
  id: number;
  title: string;
  titleAr: string;
  description: string;
  duas: string[];
  icon: string;
}

export interface UmrahStep {
  id: number;
  title: string;
  titleAr: string;
  description: string;
  duas: string[];
  icon: string;
}

export interface TrackerEntry {
  date: string;
  fajr: boolean;
  dhuhr: boolean;
  asr: boolean;
  maghrib: boolean;
  isha: boolean;
  morningAzkar: boolean;
  eveningAzkar: boolean;
  quranMinutes: number;
}

export interface AppSettings {
  calculationMethod: string;
  madhab: string;
  notificationsEnabled: boolean;
  adhanSound: boolean;
  location: {
    latitude: number;
    longitude: number;
    city: string;
  } | null;
  language: 'ar' | 'en';
}

export type RootStackParamList = {
  Main: undefined;
  AzkarDetail: { category: AzkarCategory };
  Duas: undefined;
  DuaDetail: { category: DuaCategory };
  QuranPlayer: { surah: QuranSurah };
  HajjGuide: undefined;
  Settings: undefined;
};

export type TabParamList = {
  Home: undefined;
  PrayerTimes: undefined;
  Azkar: undefined;
  Quran: undefined;
  Tracker: undefined;
  More: undefined;
};
