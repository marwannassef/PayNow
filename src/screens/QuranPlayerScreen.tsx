import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { Audio } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';
import { RootStackParamList, QuranSurah } from '../types';
import { quranSurahs } from '../data/quranSurahs';

type Route = RouteProp<RootStackParamList, 'QuranPlayer'>;
const COLORS = { primary: '#1a5276', secondary: '#154360', accent: '#d4ac0d' };

export default function QuranPlayerScreen() {
  const route = useRoute<Route>();
  const nav = useNavigation();
  const [surah, setSurah] = useState<QuranSurah>(route.params.surah);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const positionTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    Audio.setAudioModeAsync({ playsInSilentModeIOS: true, staysActiveInBackground: true });
    return () => { cleanup(); };
  }, []);

  useEffect(() => {
    cleanup();
    setIsPlaying(false);
    setPosition(0);
    setDuration(0);
  }, [surah]);

  async function cleanup() {
    if (positionTimer.current) clearInterval(positionTimer.current);
    if (sound) {
      await sound.unloadAsync();
      setSound(null);
    }
  }

  async function togglePlay() {
    if (isLoading) return;

    if (sound) {
      const status = await sound.getStatusAsync();
      if (status.isLoaded) {
        if (status.isPlaying) {
          await sound.pauseAsync();
          setIsPlaying(false);
        } else {
          await sound.playAsync();
          setIsPlaying(true);
        }
      }
      return;
    }

    setIsLoading(true);
    try {
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: surah.audioUrl },
        { shouldPlay: true },
        (status) => {
          if (status.isLoaded) {
            setPosition(status.positionMillis || 0);
            setDuration(status.durationMillis || 0);
            setIsPlaying(status.isPlaying);
            if (status.didJustFinish) {
              setIsPlaying(false);
              setPosition(0);
            }
          }
        }
      );
      setSound(newSound);
      setIsPlaying(true);
    } catch (err) {
      Alert.alert('Playback Error', 'Could not load audio. Please check your internet connection.');
    } finally {
      setIsLoading(false);
    }
  }

  async function stop() {
    if (sound) {
      await sound.stopAsync();
      await sound.setPositionAsync(0);
      setIsPlaying(false);
      setPosition(0);
    }
  }

  function formatMs(ms: number): string {
    const totalSec = Math.floor(ms / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  }

  const progress = duration > 0 ? position / duration : 0;

  function navigateSurah(delta: number) {
    const newNum = surah.number + delta;
    if (newNum >= 1 && newNum <= 114) {
      cleanup();
      setSurah(quranSurahs[newNum - 1]);
    }
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.playerBg}>
        {/* Surah info */}
        <View style={styles.surahBox}>
          <Text style={styles.bismillah}>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Text>
          <Text style={styles.surahNameAr}>{surah.nameAr}</Text>
          <Text style={styles.surahName}>{surah.name}</Text>
          <Text style={styles.surahMeta}>{surah.englishName} • {surah.verses} Verses • {surah.revelationType}</Text>
          <Text style={styles.surahNum}>Surah {surah.number}</Text>
        </View>

        {/* Progress */}
        <View style={styles.progressSection}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
            <View style={[styles.progressThumb, { left: `${progress * 100}%` }]} />
          </View>
          <View style={styles.timeRow}>
            <Text style={styles.timeText}>{formatMs(position)}</Text>
            <Text style={styles.timeText}>{duration > 0 ? formatMs(duration) : '--:--'}</Text>
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <TouchableOpacity onPress={() => navigateSurah(-1)} disabled={surah.number <= 1} style={styles.skipBtn}>
            <Text style={[styles.skipIcon, surah.number <= 1 && styles.disabled]}>⏮</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={stop} style={styles.stopBtn}>
            <Text style={styles.stopIcon}>⏹</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={togglePlay} style={styles.playBtn} disabled={isLoading}>
            {isLoading
              ? <ActivityIndicator size="large" color="#fff" />
              : <Text style={styles.playIcon}>{isPlaying ? '⏸' : '▶'}</Text>
            }
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigateSurah(1)} disabled={surah.number >= 114} style={styles.skipBtn}>
            <Text style={[styles.skipIcon, surah.number >= 114 && styles.disabled]}>⏭</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.recitertText}>Reciter: Sheikh Mishary Rashid Alafasy</Text>
      </LinearGradient>

      {/* Quick surah list */}
      <View style={styles.infoBox}>
        <View style={styles.navRow}>
          {surah.number > 1 && (
            <TouchableOpacity onPress={() => navigateSurah(-1)} style={styles.prevNextBtn}>
              <Text style={styles.prevNextIcon}>‹</Text>
              <Text style={styles.prevNextText}>{quranSurahs[surah.number - 2].name}</Text>
            </TouchableOpacity>
          )}
          <View style={{ flex: 1 }} />
          {surah.number < 114 && (
            <TouchableOpacity onPress={() => navigateSurah(1)} style={[styles.prevNextBtn, styles.nextBtn]}>
              <Text style={styles.prevNextText}>{quranSurahs[surah.number].name}</Text>
              <Text style={styles.prevNextIcon}>›</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  playerBg: { flex: 1, padding: 24, justifyContent: 'space-between' },
  surahBox: { alignItems: 'center', paddingTop: 20 },
  bismillah: { color: 'rgba(255,255,255,0.7)', fontSize: 14, marginBottom: 16, textAlign: 'center' },
  surahNameAr: { color: '#fff', fontSize: 52, fontWeight: '700', marginBottom: 8 },
  surahName: { color: '#fff', fontSize: 24, fontWeight: '600', marginBottom: 4 },
  surahMeta: { color: 'rgba(255,255,255,0.7)', fontSize: 13 },
  surahNum: { color: '#d4ac0d', fontSize: 13, fontWeight: '600', marginTop: 4 },
  progressSection: { paddingHorizontal: 8 },
  progressBar: { height: 4, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 2, marginBottom: 8, position: 'relative' },
  progressFill: { height: '100%', backgroundColor: '#d4ac0d', borderRadius: 2 },
  progressThumb: { position: 'absolute', top: -6, width: 16, height: 16, borderRadius: 8, backgroundColor: '#d4ac0d', marginLeft: -8 },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between' },
  timeText: { color: 'rgba(255,255,255,0.7)', fontSize: 12 },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 8 },
  skipBtn: { padding: 12 },
  skipIcon: { color: '#fff', fontSize: 28 },
  disabled: { opacity: 0.3 },
  stopBtn: { padding: 12 },
  stopIcon: { color: '#fff', fontSize: 28 },
  playBtn: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: '#d4ac0d', alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 10, elevation: 8,
  },
  playIcon: { color: '#1a5276', fontSize: 32, fontWeight: '700' },
  recitertText: { color: 'rgba(255,255,255,0.6)', fontSize: 12, textAlign: 'center' },
  infoBox: { backgroundColor: '#fff', padding: 16 },
  navRow: { flexDirection: 'row', alignItems: 'center' },
  prevNextBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, padding: 8 },
  nextBtn: {},
  prevNextIcon: { fontSize: 22, color: '#1a5276', fontWeight: '700' },
  prevNextText: { fontSize: 14, color: '#1a5276', fontWeight: '600' },
});
