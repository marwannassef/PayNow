import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList, Dua } from '../types';

type Route = RouteProp<RootStackParamList, 'DuaDetail'>;
const COLORS = { primary: '#1a5276', accent: '#d4ac0d' };

function DuaCard({ dua, index }: { dua: Dua; index: number }) {
  const [expanded, setExpanded] = useState(false);

  const handleShare = async () => {
    await Share.share({ message: `${dua.titleAr}\n\n${dua.arabic}\n\n${dua.translation}\n\n— ${dua.source || 'Islamic Dua'}` });
  };

  return (
    <View style={styles.duaCard}>
      <View style={styles.duaHeader}>
        <View style={styles.indexBadge}><Text style={styles.indexText}>{index + 1}</Text></View>
        <View style={styles.duaTitleBox}>
          <Text style={styles.duaTitleAr}>{dua.titleAr}</Text>
          <Text style={styles.duaTitle}>{dua.title}</Text>
        </View>
        <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
          <Text style={styles.shareIcon}>⬆️</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.arabicText}>{dua.arabic}</Text>

      <TouchableOpacity onPress={() => setExpanded(v => !v)} style={styles.expandBtn}>
        <Text style={styles.expandText}>{expanded ? '▲ Hide' : '▼ Show'} transliteration & translation</Text>
      </TouchableOpacity>

      {expanded && (
        <View style={styles.expandedBox}>
          <Text style={styles.translitText}>{dua.transliteration}</Text>
          <View style={styles.divider} />
          <Text style={styles.translationText}>{dua.translation}</Text>
          {dua.source && <Text style={styles.sourceText}>— {dua.source}</Text>}
        </View>
      )}
    </View>
  );
}

export default function DuaDetailScreen() {
  const route = useRoute<Route>();
  const { category } = route.params;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.headerBox}>
          <Text style={styles.headerIcon}>{category.icon}</Text>
          <Text style={styles.headerTitle}>{category.titleAr}</Text>
          <Text style={styles.headerSub}>{category.title}</Text>
        </View>

        <View style={styles.content}>
          {category.duas.map((dua, i) => (
            <DuaCard key={dua.id} dua={dua} index={i} />
          ))}
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  headerBox: { alignItems: 'center', padding: 20, backgroundColor: COLORS.primary, marginBottom: 12 },
  headerIcon: { fontSize: 36, marginBottom: 8 },
  headerTitle: { color: '#fff', fontSize: 26, fontWeight: '700' },
  headerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginTop: 4 },
  content: { paddingHorizontal: 16 },
  duaCard: {
    backgroundColor: '#fff', borderRadius: 18, padding: 18, marginBottom: 14,
    shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 8, elevation: 3,
  },
  duaHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 14, gap: 10 },
  indexBadge: {
    backgroundColor: COLORS.primary, borderRadius: 12, width: 28, height: 28,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2,
  },
  indexText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  duaTitleBox: { flex: 1 },
  duaTitleAr: { fontSize: 17, fontWeight: '700', color: '#1a5276', textAlign: 'right' },
  duaTitle: { fontSize: 13, color: '#666', marginTop: 2 },
  shareBtn: { padding: 4 },
  shareIcon: { fontSize: 18 },
  arabicText: { fontSize: 19, color: '#1a1a1a', textAlign: 'right', lineHeight: 34, marginBottom: 12, fontWeight: '500' },
  expandBtn: { alignSelf: 'center', marginBottom: 8 },
  expandText: { color: COLORS.primary, fontSize: 12, fontWeight: '600', textDecorationLine: 'underline' },
  expandedBox: { backgroundColor: '#f8f9fa', borderRadius: 10, padding: 14, marginTop: 4 },
  translitText: { color: '#555', fontSize: 13, fontStyle: 'italic', lineHeight: 22, marginBottom: 10 },
  divider: { height: 1, backgroundColor: '#e0e0e0', marginBottom: 10 },
  translationText: { color: '#333', fontSize: 14, lineHeight: 22, marginBottom: 8 },
  sourceText: { color: '#999', fontSize: 12, textAlign: 'right' },
});
