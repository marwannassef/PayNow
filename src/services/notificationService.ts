import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';
import { DailyPrayers } from '../types';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function requestNotificationPermissions(): Promise<boolean> {
  if (!Device.isDevice) {
    return false;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    return false;
  }

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('prayer-times', {
      name: 'Prayer Times',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#1a5276',
      sound: 'default',
    });

    await Notifications.setNotificationChannelAsync('azkar-reminders', {
      name: 'Azkar Reminders',
      importance: Notifications.AndroidImportance.DEFAULT,
      sound: 'default',
    });
  }

  return true;
}

export async function schedulePrayerNotifications(
  prayers: DailyPrayers,
  enabled: boolean
): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();

  if (!enabled) return;

  const prayerSchedule = [
    { name: 'Fajr', nameAr: 'الفجر', time: prayers.fajr },
    { name: 'Dhuhr', nameAr: 'الظهر', time: prayers.dhuhr },
    { name: 'Asr', nameAr: 'العصر', time: prayers.asr },
    { name: 'Maghrib', nameAr: 'المغرب', time: prayers.maghrib },
    { name: 'Isha', nameAr: 'العشاء', time: prayers.isha },
  ];

  const now = new Date();

  for (const prayer of prayerSchedule) {
    if (prayer.time > now) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: `🕌 ${prayer.name} Time`,
          body: `It's time for ${prayer.name} prayer (${prayer.nameAr})`,
          data: { type: 'prayer', name: prayer.name },
          sound: 'default',
        },
        trigger: {
          date: prayer.time,
        },
      });
    }
  }
}

export async function scheduleMorningAzkarReminder(): Promise<void> {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '🌅 Morning Azkar',
      body: 'Start your day with the morning remembrance of Allah',
      data: { type: 'azkar', category: 'morning' },
    },
    trigger: {
      hour: 6,
      minute: 30,
      repeats: true,
    },
  });
}

export async function scheduleEveningAzkarReminder(): Promise<void> {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '🌙 Evening Azkar',
      body: 'Don\'t forget your evening remembrance of Allah',
      data: { type: 'azkar', category: 'evening' },
    },
    trigger: {
      hour: 17,
      minute: 0,
      repeats: true,
    },
  });
}

export async function scheduleQuranReminder(): Promise<void> {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '📖 Daily Quran',
      body: 'Have you read your daily portion of the Quran?',
      data: { type: 'quran' },
    },
    trigger: {
      hour: 20,
      minute: 0,
      repeats: true,
    },
  });
}
