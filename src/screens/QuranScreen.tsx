import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  TextInput, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { quranSurahs } from '../data/quranSurahs';
import { QuranSurah, RootStackParamList } from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
const COLORS = { primary: '#1a5276', secondary: '#154360', accent: '#d4ac0d' };

function SurahItem({ surah, onPress }: { surah: QuranSurah; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.surahItem} activeOpacity={0.8}>
      <View style={styles.surahNum}>
        <Text style={styles.surahNumText}>{surah.number}</Text>
      </View>
      <View style={styles.surahInfo}>
        <Text style={styles.surahName}>{surah.name}</Text>
        <Text style={styles.surahEnglish}>{surah.englishName} • {surah.verses} verses • {surah.revelationType}</Text>
      </View>
      <Text style={styles.surahNameAr}>{surah.nameAr}</Text>
    </TouchableOpacity>
  );
}

export default function QuranScreen() {
  const nav = useNavigation<Nav>();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'All' | 'Meccan' | 'Medinan'>('All');

  const filtered = quranSurahs.filter(s => {
    const matchSearch = !search ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.nameAr.includes(search) ||
      s.englishName.toLowerCase().includes(search.toLowerCase()) ||
      s.number.toString() === search;
    const matchFilter = filter === 'All' || s.revelationType === filter;
    return matchSearch && matchFilter;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.header}>
        <Text style={styles.title}>القرآن الكريم</Text>
        <Text style={styles.subtitle}>The Holy Quran • 114 Surahs</Text>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search surahs..."
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
          />
        </View>
        <View style={styles.filterRow}>
          {(['All', 'Meccan', 'Medinan'] as const).map(f => (
            <TouchableOpacity
              key={f}
              style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
              onPress={() => setFilter(f)}
            >
              <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>

      <FlatList
        data={filtered}
        keyExtractor={s => s.number.toString()}
        renderItem={({ item }) => (
          <SurahItem surah={item} onPress={() => nav.navigate('QuranPlayer', { surah: item })} />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  header: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16 },
  title: { color: '#fff', fontSize: 28, fontWeight: '700', textAlign: 'center' },
  subtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 13, textAlign: 'center', marginTop: 4, marginBottom: 12 },
  searchBox: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8, marginBottom: 10,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: '#333' },
  filterRow: { flexDirection: 'row', gap: 8, justifyContent: 'center' },
  filterBtn: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)' },
  filterBtnActive: { backgroundColor: '#d4ac0d' },
  filterText: { color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: '600' },
  filterTextActive: { color: '#1a5276' },
  listContent: { backgroundColor: '#fff' },
  surahItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, gap: 12 },
  surahNum: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: '#eaf2ff', alignItems: 'center', justifyContent: 'center',
  },
  surahNumText: { fontSize: 14, fontWeight: '700', color: '#1a5276' },
  surahInfo: { flex: 1 },
  surahName: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
  surahEnglish: { fontSize: 12, color: '#888', marginTop: 2 },
  surahNameAr: { fontSize: 20, fontWeight: '700', color: '#1a5276' },
  separator: { height: 1, backgroundColor: '#f0f0f0', marginLeft: 70 },
});
