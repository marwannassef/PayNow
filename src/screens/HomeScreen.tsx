import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, ActivityIndicator, RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useLocation } from '../hooks/useLocation';
import { usePrayerTimes } from '../hooks/usePrayerTimes';
import { schedulePrayerNotifications, requestNotificationPermissions } from '../services/notificationService';
import { getSettings } from '../services/storageService';
import { RootStackParamList } from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const COLORS = { primary: '#1a5276', secondary: '#154360', accent: '#d4ac0d', light: '#eaf2ff', white: '#fff' };

function getIslamicDate(): string {
  const now = new Date();
  try {
    return now.toLocaleDateString('en-US-u-ca-islamic', {
      day: 'numeric', month: 'long', year: 'numeric',
    });
  } catch {
    return '';
  }
}

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'صباح الخير';
  if (h < 17) return 'مساء الخير';
  return 'مساء النور';
}

export default function HomeScreen() {
  const nav = useNavigation<Nav>();
  const loc = useLocation();
  const { prayerList, nextPrayer, loading, refresh } = usePrayerTimes(loc.latitude, loc.longitude);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    (async () => {
      const settings = await getSettings();
      const hasPermission = await requestNotificationPermissions();
      if (hasPermission && settings.notificationsEnabled && prayerList.length) {
        const daily = { date: new Date().toISOString().split('T')[0], fajr: prayerList[0].time, dhuhr: prayerList[1].time, asr: prayerList[2].time, maghrib: prayerList[3].time, isha: prayerList[4].time };
        await schedulePrayerNotifications(daily, true);
      }
    })();
  }, [prayerList]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loc.refresh();
    await refresh();
    setRefreshing(false);
  };

  const quickActions = [
    { icon: '📿', label: 'Morning\nAzkar', screen: 'Azkar' },
    { icon: '🤲', label: 'Daily\nDua', screen: 'More' },
    { icon: '📖', label: 'Quran\nRecitation', screen: 'Quran' },
    { icon: '📊', label: 'Prayer\nTracker', screen: 'Tracker' },
    { icon: '🕌', label: 'Hajj &\nUmrah', screen: 'HajjGuide' },
    { icon: '⚙️', label: 'Settings', screen: 'Settings' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.white} />}
      >
        {/* Header gradient */}
        <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.header}>
          <Text style={styles.greeting}>{getGreeting()}</Text>
          <Text style={styles.islamicDate}>{getIslamicDate()}</Text>
          {loc.city ? <Text style={styles.city}>📍 {loc.city}</Text> : null}

          {/* Next Prayer Card */}
          {loading ? (
            <ActivityIndicator size="large" color={COLORS.white} style={{ marginTop: 24 }} />
          ) : nextPrayer ? (
            <View style={styles.nextPrayerCard}>
              <Text style={styles.nextLabel}>Next Prayer</Text>
              <Text style={styles.nextName}>{nextPrayer.prayer.icon} {nextPrayer.prayer.name}</Text>
              <Text style={styles.nextNameAr}>{nextPrayer.prayer.nameAr}</Text>
              <Text style={styles.countdown}>{nextPrayer.timeLeft}</Text>
              <Text style={styles.nextTime}>at {nextPrayer.prayer.timeString}</Text>
            </View>
          ) : (
            <View style={styles.nextPrayerCard}>
              <Text style={styles.nextLabel}>All prayers complete</Text>
              <Text style={styles.nextName}>الحمد لله</Text>
              <Text style={styles.nextNameAr}>Alhamdulillah</Text>
            </View>
          )}
        </LinearGradient>

        {/* Today's Prayers quick view */}
        {prayerList.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Today's Prayers</Text>
            <View style={styles.prayerRow}>
              {prayerList.map(p => {
                const isPast = p.time < new Date();
                const isNext = nextPrayer?.prayer.name === p.name;
                return (
                  <View key={p.name} style={[styles.prayerMini, isNext && styles.prayerMiniActive, isPast && styles.prayerMiniPast]}>
                    <Text style={styles.prayerMiniIcon}>{p.icon}</Text>
                    <Text style={[styles.prayerMiniName, isNext && styles.prayerMiniNameActive]}>{p.name}</Text>
                    <Text style={[styles.prayerMiniTime, isNext && styles.prayerMiniNameActive]}>{p.timeString}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.quickGrid}>
            {quickActions.map((a, i) => (
              <TouchableOpacity
                key={i}
                style={styles.quickCard}
                onPress={() => nav.navigate(a.screen as any)}
                activeOpacity={0.8}
              >
                <Text style={styles.quickIcon}>{a.icon}</Text>
                <Text style={styles.quickLabel}>{a.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Hadith of the day */}
        <View style={styles.hadithCard}>
          <Text style={styles.hadithTitle}>Hadith of the Day</Text>
          <Text style={styles.hadithAr}>
            «مَنْ قَالَ حِينَ يُصْبِحُ وَحِينَ يُمْسِي: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ مِئَةَ مَرَّةٍ، لَمْ يَأْتِ أَحَدٌ يَوْمَ الْقِيَامَةِ بِأَفْضَلَ مِمَّا جَاءَ بِهِ»
          </Text>
          <Text style={styles.hadithEn}>
            "Whoever says in the morning and evening: 'Subhan Allah wa bihamdihi' (Glory be to Allah and His is the praise) one hundred times, no one will come on the Day of Resurrection with anything better."
          </Text>
          <Text style={styles.hadithSource}>— Sahih Muslim</Text>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 30 },
  greeting: { color: '#fff', fontSize: 28, fontWeight: '700', textAlign: 'center', marginBottom: 4 },
  islamicDate: { color: 'rgba(255,255,255,0.85)', fontSize: 14, textAlign: 'center', marginBottom: 4 },
  city: { color: 'rgba(255,255,255,0.75)', fontSize: 13, textAlign: 'center', marginBottom: 16 },
  nextPrayerCard: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginTop: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  nextLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginBottom: 4, fontWeight: '500' },
  nextName: { color: '#fff', fontSize: 28, fontWeight: '700', marginBottom: 2 },
  nextNameAr: { color: 'rgba(255,255,255,0.85)', fontSize: 18, marginBottom: 10 },
  countdown: { color: '#d4ac0d', fontSize: 36, fontWeight: '800', letterSpacing: 2, fontVariant: ['tabular-nums'] },
  nextTime: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginTop: 4 },
  section: { marginTop: 20, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#1a5276', marginBottom: 12 },
  prayerRow: { flexDirection: 'row', justifyContent: 'space-between' },
  prayerMini: {
    flex: 1, alignItems: 'center', backgroundColor: '#fff',
    borderRadius: 12, padding: 8, marginHorizontal: 3,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  prayerMiniActive: { backgroundColor: '#1a5276' },
  prayerMiniPast: { backgroundColor: '#f0f4f8', opacity: 0.6 },
  prayerMiniIcon: { fontSize: 16, marginBottom: 2 },
  prayerMiniName: { fontSize: 10, fontWeight: '600', color: '#333', marginBottom: 2 },
  prayerMiniNameActive: { color: '#fff' },
  prayerMiniTime: { fontSize: 9, color: '#666' },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  quickCard: {
    width: '30%', backgroundColor: '#fff', borderRadius: 14,
    padding: 14, alignItems: 'center', marginBottom: 12,
    shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, elevation: 3,
  },
  quickIcon: { fontSize: 26, marginBottom: 6 },
  quickLabel: { fontSize: 11, fontWeight: '600', color: '#1a5276', textAlign: 'center' },
  hadithCard: {
    marginHorizontal: 16, marginTop: 8, backgroundColor: '#fff',
    borderRadius: 16, padding: 20,
    shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, elevation: 3,
    borderLeftWidth: 4, borderLeftColor: '#d4ac0d',
  },
  hadithTitle: { fontSize: 15, fontWeight: '700', color: '#1a5276', marginBottom: 10 },
  hadithAr: { fontSize: 15, color: '#333', textAlign: 'right', lineHeight: 26, marginBottom: 10, fontFamily: undefined },
  hadithEn: { fontSize: 13, color: '#555', lineHeight: 20, fontStyle: 'italic', marginBottom: 8 },
  hadithSource: { fontSize: 12, color: '#1a5276', fontWeight: '600' },
});
