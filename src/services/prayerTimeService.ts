import { Coordinates, CalculationMethod, PrayerTimes, Madhab, HighLatitudeRule } from 'adhan';
import { PrayerTime, PrayerName, DailyPrayers } from '../types';

export const CALCULATION_METHODS = {
  MWL: 'Muslim World League',
  ISNA: 'Islamic Society of North America',
  Egypt: 'Egyptian General Authority',
  Makkah: 'Umm Al-Qura University, Makkah',
  Karachi: 'University of Islamic Sciences, Karachi',
  Tehran: 'Institute of Geophysics, University of Tehran',
  Turkey: 'Diyanet İşleri Başkanlığı, Turkey',
  Singapore: 'Majlis Ugama Islam Singapura',
  NorthAmerica: 'Islamic Society of North America',
};

function getCalculationParams(method: string) {
  switch (method) {
    case 'ISNA': return CalculationMethod.NorthAmerica();
    case 'Egypt': return CalculationMethod.Egyptian();
    case 'Makkah': return CalculationMethod.UmmAlQura();
    case 'Karachi': return CalculationMethod.Karachi();
    case 'Turkey': return CalculationMethod.Turkey();
    case 'Singapore': return CalculationMethod.Singapore();
    case 'Tehran': return CalculationMethod.Tehran();
    default: return CalculationMethod.MuslimWorldLeague();
  }
}

export function formatTime(date: Date): string {
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const h = hours % 12 || 12;
  const m = minutes.toString().padStart(2, '0');
  return `${h}:${m} ${ampm}`;
}

export function calculatePrayerTimes(
  latitude: number,
  longitude: number,
  date: Date,
  method: string,
  madhab: string
): DailyPrayers {
  const coordinates = new Coordinates(latitude, longitude);
  const params = getCalculationParams(method);

  if (madhab === 'Hanafi') {
    params.madhab = Madhab.Hanafi;
  } else {
    params.madhab = Madhab.Shafi;
  }

  params.highLatitudeRule = HighLatitudeRule.MiddleOfTheNight;

  const prayerTimes = new PrayerTimes(coordinates, date, params);

  return {
    date: date.toISOString().split('T')[0],
    fajr: prayerTimes.fajr,
    dhuhr: prayerTimes.dhuhr,
    asr: prayerTimes.asr,
    maghrib: prayerTimes.maghrib,
    isha: prayerTimes.isha,
  };
}

export function getPrayerTimesList(dailyPrayers: DailyPrayers): PrayerTime[] {
  return [
    {
      name: 'Fajr',
      nameAr: 'الفجر',
      time: dailyPrayers.fajr,
      timeString: formatTime(dailyPrayers.fajr),
      icon: '🌅',
    },
    {
      name: 'Dhuhr',
      nameAr: 'الظهر',
      time: dailyPrayers.dhuhr,
      timeString: formatTime(dailyPrayers.dhuhr),
      icon: '☀️',
    },
    {
      name: 'Asr',
      nameAr: 'العصر',
      time: dailyPrayers.asr,
      timeString: formatTime(dailyPrayers.asr),
      icon: '🌤️',
    },
    {
      name: 'Maghrib',
      nameAr: 'المغرب',
      time: dailyPrayers.maghrib,
      timeString: formatTime(dailyPrayers.maghrib),
      icon: '🌇',
    },
    {
      name: 'Isha',
      nameAr: 'العشاء',
      time: dailyPrayers.isha,
      timeString: formatTime(dailyPrayers.isha),
      icon: '🌙',
    },
  ];
}

export function getNextPrayer(prayers: PrayerTime[]): { prayer: PrayerTime; timeLeft: string } | null {
  const now = new Date();

  for (const prayer of prayers) {
    if (prayer.time > now) {
      const diff = prayer.time.getTime() - now.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      const timeLeft = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      return { prayer, timeLeft };
    }
  }

  return null;
}
