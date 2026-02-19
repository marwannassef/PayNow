import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  ActivityIndicator, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocation } from '../hooks/useLocation';
import { usePrayerTimes } from '../hooks/usePrayerTimes';
import { calculatePrayerTimes, getPrayerTimesList } from '../services/prayerTimeService';
import { getSettings } from '../services/storageService';
import { PrayerTime } from '../types';

const COLORS = { primary: '#1a5276', secondary: '#154360', accent: '#d4ac0d' };

function WeekDay({ date, active, onPress }: { date: Date; active: boolean; onPress: () => void }) {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const day = date.getDate();
  const dow = days[date.getDay()];
  const isFriday = date.getDay() === 5;
  return (
    <TouchableOpacity onPress={onPress} style={[styles.dayBtn, active && styles.dayBtnActive, isFriday && styles.dayFriday]}>
      <Text style={[styles.dayDow, active && styles.dayTextActive]}>{dow}</Text>
      <Text style={[styles.dayNum, active && styles.dayTextActive]}>{day}</Text>
    </TouchableOpacity>
  );
}

function PrayerCard({ prayer, isNext, isPast }: { prayer: PrayerTime; isNext: boolean; isPast: boolean }) {
  return (
    <View style={[styles.prayerCard, isNext && styles.prayerCardActive, isPast && styles.prayerCardPast]}>
      <View style={styles.prayerLeft}>
        <Text style={styles.prayerIcon}>{prayer.icon}</Text>
        <View>
          <Text style={[styles.prayerName, isNext && styles.prayerTextActive]}>{prayer.name}</Text>
          <Text style={[styles.prayerNameAr, isNext && styles.prayerTextActive]}>{prayer.nameAr}</Text>
        </View>
      </View>
      <View style={styles.prayerRight}>
        <Text style={[styles.prayerTime, isNext && styles.prayerTextActive]}>{prayer.timeString}</Text>
        {isNext && <View style={styles.nextBadge}><Text style={styles.nextBadgeText}>Next</Text></View>}
        {isPast && !isNext && <Text style={styles.pastText}>✓ Done</Text>}
      </View>
    </View>
  );
}

export default function PrayerTimesScreen() {
  const loc = useLocation();
  const { prayerList, nextPrayer, loading, refresh } = usePrayerTimes(loc.latitude, loc.longitude);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedPrayers, setSelectedPrayers] = useState<PrayerTime[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const now = new Date();
  const isToday = selectedDate.toDateString() === now.toDateString();

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - 3 + i);
    return d;
  });

  const onSelectDate = async (date: Date) => {
    setSelectedDate(date);
    if (date.toDateString() === now.toDateString()) {
      setSelectedPrayers([]);
      return;
    }
    const settings = await getSettings();
    if (loc.latitude && loc.longitude) {
      const daily = calculatePrayerTimes(loc.latitude, loc.longitude, date, settings.calculationMethod, settings.madhab);
      setSelectedPrayers(getPrayerTimesList(daily));
    }
  };

  const displayPrayers = selectedPrayers.length ? selectedPrayers : prayerList;

  const onRefresh = async () => {
    setRefreshing(true);
    await loc.refresh();
    await refresh();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.header}>
        <Text style={styles.headerTitle}>Prayer Times</Text>
        {loc.city ? <Text style={styles.headerSub}>📍 {loc.city}</Text> : null}

        {/* Week strip */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.weekStrip}>
          {weekDays.map((d, i) => (
            <WeekDay
              key={i}
              date={d}
              active={d.toDateString() === selectedDate.toDateString()}
              onPress={() => onSelectDate(d)}
            />
          ))}
        </ScrollView>
      </LinearGradient>

      {loading ? (
        <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 40 }} />
      ) : (
        <ScrollView
          style={styles.scroll}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
          {/* Countdown banner */}
          {isToday && nextPrayer && (
            <View style={styles.countdownBanner}>
              <Text style={styles.countdownLabel}>Next: {nextPrayer.prayer.name}</Text>
              <Text style={styles.countdownTime}>{nextPrayer.timeLeft}</Text>
            </View>
          )}

          <View style={styles.cardsContainer}>
            {displayPrayers.map(p => (
              <PrayerCard
                key={p.name}
                prayer={p}
                isNext={isToday && nextPrayer?.prayer.name === p.name}
                isPast={isToday && p.time < now}
              />
            ))}
          </View>

          {/* Jumu'ah info */}
          {selectedDate.getDay() === 5 && (
            <View style={styles.jumuahCard}>
              <Text style={styles.jumuahTitle}>🕌 Friday (Jumu'ah)</Text>
              <Text style={styles.jumuahText}>
                The Friday prayer (Salat al-Jumu'ah) replaces Dhuhr prayer. It is performed in congregation after the Khutbah (sermon). Remember to read Surah Al-Kahf today.
              </Text>
            </View>
          )}

          <View style={{ height: 20 }} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 16 },
  headerTitle: { color: '#fff', fontSize: 24, fontWeight: '700', textAlign: 'center' },
  headerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 13, textAlign: 'center', marginTop: 4 },
  weekStrip: { marginTop: 16 },
  dayBtn: { alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, marginHorizontal: 4, backgroundColor: 'rgba(255,255,255,0.15)' },
  dayBtnActive: { backgroundColor: '#d4ac0d' },
  dayFriday: { borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)' },
  dayDow: { color: 'rgba(255,255,255,0.8)', fontSize: 11, fontWeight: '600' },
  dayNum: { color: '#fff', fontSize: 17, fontWeight: '700' },
  dayTextActive: { color: '#1a5276' },
  scroll: { flex: 1 },
  countdownBanner: {
    marginHorizontal: 16, marginTop: 16, backgroundColor: '#1a5276',
    borderRadius: 14, padding: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  countdownLabel: { color: '#fff', fontSize: 15, fontWeight: '600' },
  countdownTime: { color: '#d4ac0d', fontSize: 18, fontWeight: '800', fontVariant: ['tabular-nums'] },
  cardsContainer: { paddingHorizontal: 16, paddingTop: 12 },
  prayerCard: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 10,
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2,
  },
  prayerCardActive: { backgroundColor: '#1a5276' },
  prayerCardPast: { opacity: 0.6 },
  prayerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  prayerIcon: { fontSize: 24 },
  prayerName: { fontSize: 17, fontWeight: '700', color: '#1a5276' },
  prayerNameAr: { fontSize: 14, color: '#666', marginTop: 2 },
  prayerTextActive: { color: '#fff' },
  prayerRight: { alignItems: 'flex-end' },
  prayerTime: { fontSize: 18, fontWeight: '700', color: '#333' },
  nextBadge: { backgroundColor: '#d4ac0d', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2, marginTop: 4 },
  nextBadgeText: { color: '#1a5276', fontSize: 11, fontWeight: '700' },
  pastText: { color: 'rgba(255,255,255,0.6)', fontSize: 12, marginTop: 2 },
  jumuahCard: {
    marginHorizontal: 16, marginTop: 8, backgroundColor: '#fff',
    borderRadius: 16, padding: 16, borderLeftWidth: 4, borderLeftColor: '#d4ac0d',
  },
  jumuahTitle: { fontSize: 16, fontWeight: '700', color: '#1a5276', marginBottom: 8 },
  jumuahText: { fontSize: 14, color: '#555', lineHeight: 22 },
});
