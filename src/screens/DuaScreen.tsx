import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { duaCategories } from '../data/duas';
import { RootStackParamList } from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
const COLORS = { primary: '#1a5276', secondary: '#154360' };

export default function DuaScreen() {
  const nav = useNavigation<Nav>();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.header}>
        <Text style={styles.title}>الأدعية</Text>
        <Text style={styles.subtitle}>Islamic Supplications</Text>
      </LinearGradient>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionLabel}>Categories</Text>

        {duaCategories.map(cat => (
          <TouchableOpacity
            key={cat.id}
            style={styles.card}
            onPress={() => nav.navigate('DuaDetail', { category: cat })}
            activeOpacity={0.85}
          >
            <View style={styles.cardLeft}>
              <Text style={styles.cardIcon}>{cat.icon}</Text>
              <View>
                <Text style={styles.cardTitle}>{cat.titleAr}</Text>
                <Text style={styles.cardSub}>{cat.title}</Text>
                <Text style={styles.cardCount}>{cat.duas.length} duas</Text>
              </View>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.quoteCard}>
          <Text style={styles.quoteTitle}>🤲 The Power of Dua</Text>
          <Text style={styles.quoteAr}>«وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ»</Text>
          <Text style={styles.quoteEn}>"And your Lord said: Call on Me, I will answer you."</Text>
          <Text style={styles.quoteSource}>— Quran 40:60</Text>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24, alignItems: 'center' },
  title: { color: '#fff', fontSize: 32, fontWeight: '700' },
  subtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 16, marginTop: 4 },
  scroll: { flex: 1 },
  sectionLabel: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 8, fontSize: 14, fontWeight: '700', color: '#999', textTransform: 'uppercase', letterSpacing: 1 },
  card: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 10,
    borderRadius: 16, padding: 16,
    shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, elevation: 3,
  },
  cardLeft: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  cardIcon: { fontSize: 32 },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#1a5276' },
  cardSub: { fontSize: 13, color: '#666', marginTop: 2 },
  cardCount: { fontSize: 12, color: '#999', marginTop: 2 },
  arrow: { fontSize: 24, color: '#ccc', fontWeight: '300' },
  quoteCard: {
    marginHorizontal: 16, marginTop: 8, backgroundColor: '#fff',
    borderRadius: 16, padding: 20, alignItems: 'center',
    borderTopWidth: 4, borderTopColor: '#d4ac0d',
    shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, elevation: 3,
  },
  quoteTitle: { fontSize: 15, fontWeight: '700', color: '#1a5276', marginBottom: 12 },
  quoteAr: { fontSize: 17, color: '#333', textAlign: 'center', lineHeight: 30, marginBottom: 8 },
  quoteEn: { fontSize: 13, color: '#555', fontStyle: 'italic', textAlign: 'center', lineHeight: 20, marginBottom: 6 },
  quoteSource: { fontSize: 12, color: '#1a5276', fontWeight: '600' },
});
