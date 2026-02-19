import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Alert, RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';
import {
  getTrackerEntry, saveTrackerEntry, getTrackerHistory, emptyTrackerEntry,
} from '../services/storageService';
import { TrackerEntry } from '../types';

const COLORS = { primary: '#1a5276', accent: '#d4ac0d', green: '#27ae60' };
const TODAY = new Date().toISOString().split('T')[0];

type PrayerKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
const PRAYERS: { key: PrayerKey; name: string; icon: string }[] = [
  { key: 'fajr', name: 'Fajr', icon: '🌅' },
  { key: 'dhuhr', name: 'Dhuhr', icon: '☀️' },
  { key: 'asr', name: 'Asr', icon: '🌤️' },
  { key: 'maghrib', name: 'Maghrib', icon: '🌇' },
  { key: 'isha', name: 'Isha', icon: '🌙' },
];

function PrayerToggle({ icon, name, done, onToggle }: { icon: string; name: string; done: boolean; onToggle: () => void }) {
  return (
    <TouchableOpacity onPress={onToggle} style={[styles.prayerToggle, done && styles.prayerToggleDone]} activeOpacity={0.8}>
      <Text style={styles.prayerIcon}>{icon}</Text>
      <Text style={[styles.prayerName, done && styles.prayerNameDone]}>{name}</Text>
      <View style={[styles.checkbox, done && styles.checkboxDone]}>
        {done && <Text style={styles.checkmark}>✓</Text>}
      </View>
    </TouchableOpacity>
  );
}

function WeekBar({ history }: { history: TrackerEntry[] }) {
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const today = new Date();
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - 6 + i);
    return d.toISOString().split('T')[0];
  });

  return (
    <View style={styles.weekBar}>
      {last7.map((dateStr, i) => {
        const entry = history.find(e => e.date === dateStr);
        const prayedCount = entry
          ? [entry.fajr, entry.dhuhr, entry.asr, entry.maghrib, entry.isha].filter(Boolean).length
          : 0;
        const pct = prayedCount / 5;
        const date = new Date(dateStr + 'T00:00:00');
        const isToday = dateStr === TODAY;
        return (
          <View key={i} style={styles.weekDay}>
            <View style={styles.barContainer}>
              <View style={[styles.barFill, { height: `${pct * 100}%` }]} />
            </View>
            <Text style={[styles.weekDayLabel, isToday && styles.weekDayToday]}>
              {days[date.getDay()]}
            </Text>
            <Text style={[styles.weekDayNum, isToday && styles.weekDayToday]}>
              {date.getDate()}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

export default function TrackerScreen() {
  const [todayEntry, setTodayEntry] = useState<TrackerEntry>(emptyTrackerEntry(TODAY));
  const [history, setHistory] = useState<TrackerEntry[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    const entry = await getTrackerEntry(TODAY);
    const hist = await getTrackerHistory(30);
    setTodayEntry(entry);
    setHistory(hist);
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  const togglePrayer = async (key: PrayerKey) => {
    const updated = { ...todayEntry, [key]: !todayEntry[key] };
    setTodayEntry(updated);
    await saveTrackerEntry(updated);
  };

  const toggleAzkar = async (key: 'morningAzkar' | 'eveningAzkar') => {
    const updated = { ...todayEntry, [key]: !todayEntry[key] };
    setTodayEntry(updated);
    await saveTrackerEntry(updated);
  };

  const addQuranMinutes = async (mins: number) => {
    const updated = { ...todayEntry, quranMinutes: (todayEntry.quranMinutes || 0) + mins };
    setTodayEntry(updated);
    await saveTrackerEntry(updated);
  };

  const prayedCount = PRAYERS.filter(p => todayEntry[p.key]).length;
  const last30 = history;
  const avgPrayers = last30.length ? last30.reduce((sum, e) =>
    sum + [e.fajr, e.dhuhr, e.asr, e.maghrib, e.isha].filter(Boolean).length, 0) / last30.length : 0;

  const onRefresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient colors={[COLORS.primary, '#154360']} style={styles.header}>
        <Text style={styles.title}>Prayer Tracker</Text>
        <Text style={styles.subtitle}>Today's Progress</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{prayedCount}/5</Text>
            <Text style={styles.statLabel}>Prayers Today</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{todayEntry.quranMinutes || 0}m</Text>
            <Text style={styles.statLabel}>Quran Today</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{avgPrayers.toFixed(1)}</Text>
            <Text style={styles.statLabel}>Avg / Day</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Week chart */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Last 7 Days</Text>
          <WeekBar history={history} />
        </View>

        {/* Today's prayers */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Prayers</Text>
          <View style={styles.prayersGrid}>
            {PRAYERS.map(p => (
              <PrayerToggle
                key={p.key}
                icon={p.icon}
                name={p.name}
                done={todayEntry[p.key]}
                onToggle={() => togglePrayer(p.key)}
              />
            ))}
          </View>
          {prayedCount === 5 && (
            <View style={styles.allDoneBanner}>
              <Text style={styles.allDoneText}>🌟 All 5 prayers complete! الحمد لله</Text>
            </View>
          )}
        </View>

        {/* Azkar tracker */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Azkar</Text>
          <View style={styles.azkarRow}>
            <TouchableOpacity
              style={[styles.azkarBtn, todayEntry.morningAzkar && styles.azkarBtnDone]}
              onPress={() => toggleAzkar('morningAzkar')}
            >
              <Text style={styles.azkarIcon}>🌅</Text>
              <Text style={[styles.azkarLabel, todayEntry.morningAzkar && styles.azkarLabelDone]}>Morning Azkar</Text>
              {todayEntry.morningAzkar && <Text style={styles.doneCheck}>✓</Text>}
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.azkarBtn, todayEntry.eveningAzkar && styles.azkarBtnDone]}
              onPress={() => toggleAzkar('eveningAzkar')}
            >
              <Text style={styles.azkarIcon}>🌙</Text>
              <Text style={[styles.azkarLabel, todayEntry.eveningAzkar && styles.azkarLabelDone]}>Evening Azkar</Text>
              {todayEntry.eveningAzkar && <Text style={styles.doneCheck}>✓</Text>}
            </TouchableOpacity>
          </View>
        </View>

        {/* Quran tracker */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quran Reading</Text>
          <View style={styles.quranBox}>
            <Text style={styles.quranMinutes}>{todayEntry.quranMinutes || 0} minutes today</Text>
            <View style={styles.quranBtns}>
              {[5, 10, 15, 30].map(m => (
                <TouchableOpacity key={m} style={styles.addBtn} onPress={() => addQuranMinutes(m)}>
                  <Text style={styles.addBtnText}>+{m}m</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 },
  title: { color: '#fff', fontSize: 24, fontWeight: '700', textAlign: 'center' },
  subtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 13, textAlign: 'center', marginTop: 4, marginBottom: 16 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 16, padding: 14 },
  statBox: { alignItems: 'center' },
  statNum: { color: '#d4ac0d', fontSize: 24, fontWeight: '800' },
  statLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 11, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.2)' },
  section: { marginHorizontal: 16, marginTop: 16 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#1a5276', marginBottom: 12 },
  weekBar: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#fff', borderRadius: 16, padding: 16, height: 120 },
  weekDay: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  barContainer: { flex: 1, width: '60%', backgroundColor: '#e0e0e0', borderRadius: 4, overflow: 'hidden', justifyContent: 'flex-end', marginBottom: 4 },
  barFill: { backgroundColor: COLORS.primary, borderRadius: 4, width: '100%' },
  weekDayLabel: { fontSize: 11, color: '#999', fontWeight: '600' },
  weekDayNum: { fontSize: 11, color: '#999' },
  weekDayToday: { color: COLORS.primary, fontWeight: '700' },
  prayersGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  prayerToggle: {
    width: '18%', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14,
    padding: 10, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  prayerToggleDone: { backgroundColor: COLORS.green },
  prayerIcon: { fontSize: 20, marginBottom: 4 },
  prayerName: { fontSize: 11, fontWeight: '600', color: '#333', marginBottom: 6 },
  prayerNameDone: { color: '#fff' },
  checkbox: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#ccc', alignItems: 'center', justifyContent: 'center' },
  checkboxDone: { backgroundColor: '#fff', borderColor: '#fff' },
  checkmark: { color: COLORS.green, fontSize: 12, fontWeight: '800' },
  allDoneBanner: { marginTop: 12, backgroundColor: COLORS.green, borderRadius: 12, padding: 12, alignItems: 'center' },
  allDoneText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  azkarRow: { flexDirection: 'row', gap: 10 },
  azkarBtn: {
    flex: 1, backgroundColor: '#fff', borderRadius: 14, padding: 16, alignItems: 'center',
    shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  azkarBtnDone: { backgroundColor: COLORS.green },
  azkarIcon: { fontSize: 26, marginBottom: 6 },
  azkarLabel: { fontSize: 13, fontWeight: '600', color: '#333' },
  azkarLabelDone: { color: '#fff' },
  doneCheck: { color: '#fff', fontSize: 16, marginTop: 4 },
  quranBox: { backgroundColor: '#fff', borderRadius: 16, padding: 16, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 },
  quranMinutes: { fontSize: 18, fontWeight: '700', color: '#1a5276', marginBottom: 12 },
  quranBtns: { flexDirection: 'row', gap: 10 },
  addBtn: { backgroundColor: '#1a5276', borderRadius: 10, paddingHorizontal: 16, paddingVertical: 8 },
  addBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },
});
