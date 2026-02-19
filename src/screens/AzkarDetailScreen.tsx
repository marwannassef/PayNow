import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated, Vibration, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList, Zikr } from '../types';
import { getAzkarProgress, saveAzkarProgress } from '../services/storageService';

type Route = RouteProp<RootStackParamList, 'AzkarDetail'>;
const COLORS = { primary: '#1a5276', accent: '#d4ac0d', bg: '#f0f4f8' };
const TODAY = new Date().toISOString().split('T')[0];

function ZikrCard({ zikr, index }: { zikr: Zikr; index: number }) {
  const [count, setCount] = useState(0);
  const [saved, setSaved] = useState(0);
  const [done, setDone] = useState(false);
  const scale = useRef(new Animated.Value(1)).current;
  const [showTranslit, setShowTranslit] = useState(false);

  useEffect(() => {
    getAzkarProgress(TODAY, zikr.id).then(c => {
      setCount(c);
      setSaved(c);
      setDone(c >= zikr.count);
    });
  }, [zikr.id]);

  const handlePress = async () => {
    if (done) return;
    const newCount = count + 1;
    setCount(newCount);
    Vibration.vibrate(30);

    // Bounce animation
    Animated.sequence([
      Animated.spring(scale, { toValue: 0.94, useNativeDriver: true, speed: 50 }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 50 }),
    ]).start();

    await saveAzkarProgress(TODAY, zikr.id, newCount);

    if (newCount >= zikr.count) {
      setDone(true);
      Vibration.vibrate([0, 60, 60, 60]);
    }
  };

  const handleReset = () => {
    Alert.alert('Reset', 'Reset this dhikr counter?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset', style: 'destructive', onPress: async () => {
          setCount(0); setDone(false);
          await saveAzkarProgress(TODAY, zikr.id, 0);
        }
      },
    ]);
  };

  const progress = Math.min(count / zikr.count, 1);

  return (
    <View style={[styles.zikrCard, done && styles.zikrCardDone]}>
      {/* Index badge */}
      <View style={styles.indexBadge}>
        <Text style={styles.indexText}>{index + 1}</Text>
      </View>

      {/* Arabic text */}
      <Text style={styles.arabicText}>{zikr.arabic}</Text>

      {/* Transliteration toggle */}
      <TouchableOpacity onPress={() => setShowTranslit(v => !v)} style={styles.translitToggle}>
        <Text style={styles.translitToggleText}>{showTranslit ? 'Hide' : 'Show'} transliteration & translation</Text>
      </TouchableOpacity>

      {showTranslit && (
        <View style={styles.translitBox}>
          <Text style={styles.translitText}>{zikr.transliteration}</Text>
          <Text style={styles.translationText}>{zikr.translation}</Text>
          {zikr.source && <Text style={styles.sourceText}>— {zikr.source}</Text>}
        </View>
      )}

      {/* Progress bar */}
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }, done && styles.progressDone]} />
      </View>

      {/* Counter */}
      <View style={styles.counterRow}>
        <TouchableOpacity onPress={handleReset} style={styles.resetBtn}>
          <Text style={styles.resetText}>↺</Text>
        </TouchableOpacity>

        <Animated.View style={{ transform: [{ scale }] }}>
          <TouchableOpacity
            onPress={handlePress}
            style={[styles.counterBtn, done && styles.counterBtnDone]}
            activeOpacity={0.85}
          >
            {done ? (
              <Text style={styles.doneText}>✓ Done</Text>
            ) : (
              <>
                <Text style={styles.counterCount}>{count}</Text>
                <Text style={styles.counterOf}>/ {zikr.count}</Text>
              </>
            )}
          </TouchableOpacity>
        </Animated.View>

        <View style={{ width: 44 }} />
      </View>
    </View>
  );
}

export default function AzkarDetailScreen() {
  const route = useRoute<Route>();
  const { category } = route.params;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.headerBox}>
          <Text style={styles.headerIcon}>{category.icon}</Text>
          <Text style={styles.headerTitle}>{category.titleAr}</Text>
          <Text style={styles.headerSub}>{category.title}</Text>
          <Text style={styles.headerCount}>{category.azkar.length} adhkar</Text>
        </View>

        {category.azkar.map((zikr, i) => (
          <ZikrCard key={zikr.id} zikr={zikr} index={i} />
        ))}

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  headerBox: {
    alignItems: 'center', padding: 20, backgroundColor: COLORS.primary, marginBottom: 12,
  },
  headerIcon: { fontSize: 40, marginBottom: 8 },
  headerTitle: { color: '#fff', fontSize: 28, fontWeight: '700' },
  headerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 15, marginTop: 4 },
  headerCount: { color: 'rgba(255,255,255,0.6)', fontSize: 12, marginTop: 4 },
  zikrCard: {
    backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 14,
    borderRadius: 18, padding: 18,
    shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 8, elevation: 3,
  },
  zikrCardDone: { borderWidth: 2, borderColor: '#27ae60', opacity: 0.85 },
  indexBadge: {
    position: 'absolute', top: 12, left: 14,
    backgroundColor: COLORS.primary, borderRadius: 12,
    width: 26, height: 26, alignItems: 'center', justifyContent: 'center',
  },
  indexText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  arabicText: {
    fontSize: 20, color: '#1a1a1a', textAlign: 'right', lineHeight: 36,
    marginTop: 16, marginBottom: 12, fontWeight: '500',
  },
  translitToggle: { alignSelf: 'center', marginBottom: 8 },
  translitToggleText: { color: COLORS.primary, fontSize: 12, fontWeight: '600', textDecorationLine: 'underline' },
  translitBox: { backgroundColor: '#f8f9fa', borderRadius: 10, padding: 12, marginBottom: 10 },
  translitText: { color: '#555', fontSize: 13, fontStyle: 'italic', marginBottom: 6, lineHeight: 20 },
  translationText: { color: '#333', fontSize: 13, lineHeight: 20, marginBottom: 4 },
  sourceText: { color: '#999', fontSize: 11, textAlign: 'right' },
  progressBar: { height: 6, backgroundColor: '#e0e0e0', borderRadius: 3, marginVertical: 12, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 3 },
  progressDone: { backgroundColor: '#27ae60' },
  counterRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  resetBtn: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: '#f0f4f8',
    alignItems: 'center', justifyContent: 'center',
  },
  resetText: { fontSize: 22, color: '#999' },
  counterBtn: {
    backgroundColor: COLORS.primary, borderRadius: 50, paddingHorizontal: 28,
    paddingVertical: 14, flexDirection: 'row', alignItems: 'center', gap: 4,
    shadowColor: COLORS.primary, shadowOpacity: 0.4, shadowRadius: 8, elevation: 4,
  },
  counterBtnDone: { backgroundColor: '#27ae60' },
  counterCount: { color: '#fff', fontSize: 26, fontWeight: '800' },
  counterOf: { color: 'rgba(255,255,255,0.7)', fontSize: 16, fontWeight: '500', marginTop: 4 },
  doneText: { color: '#fff', fontSize: 18, fontWeight: '700' },
});
