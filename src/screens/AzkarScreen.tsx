import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { azkarCategories } from '../data/azkar';
import { RootStackParamList } from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
const COLORS = { primary: '#1a5276', secondary: '#154360', accent: '#d4ac0d' };

export default function AzkarScreen() {
  const nav = useNavigation<Nav>();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.header}>
        <Text style={styles.title}>الأذكار</Text>
        <Text style={styles.subtitle}>Azkar & Dhikr</Text>
      </LinearGradient>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionLabel}>Categories</Text>
        {azkarCategories.map(category => (
          <TouchableOpacity
            key={category.id}
            style={styles.card}
            onPress={() => nav.navigate('AzkarDetail', { category })}
            activeOpacity={0.8}
          >
            <View style={styles.cardLeft}>
              <Text style={styles.cardIcon}>{category.icon}</Text>
              <View>
                <Text style={styles.cardTitle}>{category.titleAr}</Text>
                <Text style={styles.cardSubtitle}>{category.title}</Text>
                <Text style={styles.cardCount}>{category.azkar.length} adhkar</Text>
              </View>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        {/* Dhikr reminder */}
        <View style={styles.reminderCard}>
          <Text style={styles.reminderTitle}>💡 Remember</Text>
          <Text style={styles.reminderText}>
            The best dhikr is{'\n'}«لَا إِلَهَ إِلَّا اللَّهُ»{'\n'}(La ilaha illallah)
          </Text>
          <Text style={styles.reminderSource}>— At-Tirmidhi</Text>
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
  cardSubtitle: { fontSize: 13, color: '#666', marginTop: 2 },
  cardCount: { fontSize: 12, color: '#999', marginTop: 2 },
  arrow: { fontSize: 24, color: '#ccc', fontWeight: '300' },
  reminderCard: {
    marginHorizontal: 16, marginTop: 8, backgroundColor: '#fff',
    borderRadius: 16, padding: 20, alignItems: 'center',
    borderTopWidth: 4, borderTopColor: '#d4ac0d',
    shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, elevation: 3,
  },
  reminderTitle: { fontSize: 15, fontWeight: '700', color: '#1a5276', marginBottom: 10 },
  reminderText: { fontSize: 16, color: '#333', textAlign: 'center', lineHeight: 28 },
  reminderSource: { fontSize: 12, color: '#999', marginTop: 8 },
});
