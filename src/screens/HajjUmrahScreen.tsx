import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { hajjSteps, umrahSteps } from '../data/hajjSteps';
import { HajjStep, UmrahStep } from '../types';

const COLORS = { primary: '#1a5276', secondary: '#154360', accent: '#d4ac0d' };

function StepCard({ step, index, expanded, onToggle }: {
  step: HajjStep | UmrahStep;
  index: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <TouchableOpacity style={[styles.stepCard, expanded && styles.stepCardExpanded]} onPress={onToggle} activeOpacity={0.85}>
      <View style={styles.stepHeader}>
        <View style={styles.stepNumBox}>
          <Text style={styles.stepNum}>{index + 1}</Text>
        </View>
        <View style={styles.stepTitleBox}>
          <Text style={styles.stepIcon}>{step.icon}</Text>
          <View>
            <Text style={styles.stepTitle}>{step.title}</Text>
            <Text style={styles.stepTitleAr}>{step.titleAr}</Text>
          </View>
        </View>
        <Text style={styles.chevron}>{expanded ? '▲' : '▼'}</Text>
      </View>

      {expanded && (
        <View style={styles.stepBody}>
          <Text style={styles.stepDesc}>{step.description}</Text>
          {step.duas.length > 0 && (
            <View style={styles.duasSection}>
              <Text style={styles.duasTitle}>📿 Recommended Duas:</Text>
              {step.duas.map((dua, i) => (
                <View key={i} style={styles.duaItem}>
                  <Text style={styles.duaText}>{dua}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function HajjUmrahScreen() {
  const [tab, setTab] = useState<'hajj' | 'umrah'>('umrah');
  const [expandedStep, setExpandedStep] = useState<number | null>(0);

  const steps = tab === 'hajj' ? hajjSteps : umrahSteps;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.header}>
        <Text style={styles.title}>🕋 Hajj & Umrah Guide</Text>
        <Text style={styles.subtitle}>Step-by-step guide with duas</Text>

        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tabBtn, tab === 'umrah' && styles.tabBtnActive]}
            onPress={() => { setTab('umrah'); setExpandedStep(0); }}
          >
            <Text style={[styles.tabText, tab === 'umrah' && styles.tabTextActive]}>🌙 Umrah</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabBtn, tab === 'hajj' && styles.tabBtnActive]}
            onPress={() => { setTab('hajj'); setExpandedStep(0); }}
          >
            <Text style={[styles.tabText, tab === 'hajj' && styles.tabTextActive]}>🕌 Hajj</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Info banner */}
      <View style={styles.infoBanner}>
        <Text style={styles.infoText}>
          {tab === 'umrah'
            ? `Umrah consists of ${umrahSteps.length} main steps. Tap each step to expand details and duas.`
            : `Hajj consists of ${hajjSteps.length} main steps (5 days). Tap each step for details and duas.`}
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        {steps.map((step, i) => (
          <StepCard
            key={step.id}
            step={step}
            index={i}
            expanded={expandedStep === i}
            onToggle={() => setExpandedStep(expandedStep === i ? null : i)}
          />
        ))}

        {/* Talbiyah */}
        <View style={styles.talbiyahCard}>
          <Text style={styles.talbiyahTitle}>الـتـلـبـيـة</Text>
          <Text style={styles.talbiyahAr}>
            لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ{'\n'}
            لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ{'\n'}
            إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ{'\n'}
            لَا شَرِيكَ لَكَ
          </Text>
          <Text style={styles.talbiyahEn}>
            Here I am, O Allah, here I am.{'\n'}
            Here I am. You have no partner. Here I am.{'\n'}
            Verily all praise and blessings are Yours, and all sovereignty.{'\n'}
            You have no partner.
          </Text>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 },
  title: { color: '#fff', fontSize: 22, fontWeight: '700', textAlign: 'center' },
  subtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 13, textAlign: 'center', marginTop: 4, marginBottom: 16 },
  tabRow: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 14, padding: 4 },
  tabBtn: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 11 },
  tabBtnActive: { backgroundColor: '#d4ac0d' },
  tabText: { color: 'rgba(255,255,255,0.8)', fontSize: 15, fontWeight: '600' },
  tabTextActive: { color: '#1a5276' },
  infoBanner: { backgroundColor: '#eaf2ff', padding: 12, paddingHorizontal: 16 },
  infoText: { color: '#1a5276', fontSize: 13, textAlign: 'center' },
  scroll: { flex: 1 },
  stepCard: {
    backgroundColor: '#fff', marginHorizontal: 16, marginTop: 10,
    borderRadius: 16, overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, elevation: 3,
  },
  stepCardExpanded: { borderWidth: 2, borderColor: COLORS.accent },
  stepHeader: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 10 },
  stepNumBox: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  stepNum: { color: '#fff', fontSize: 14, fontWeight: '700' },
  stepTitleBox: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  stepIcon: { fontSize: 24 },
  stepTitle: { fontSize: 15, fontWeight: '700', color: '#1a5276' },
  stepTitleAr: { fontSize: 13, color: '#888', marginTop: 2 },
  chevron: { color: '#999', fontSize: 14 },
  stepBody: { paddingHorizontal: 16, paddingBottom: 16, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  stepDesc: { fontSize: 14, color: '#444', lineHeight: 22, marginTop: 12, marginBottom: 12 },
  duasSection: { backgroundColor: '#f8f9fa', borderRadius: 12, padding: 12 },
  duasTitle: { fontSize: 14, fontWeight: '700', color: '#1a5276', marginBottom: 8 },
  duaItem: { marginBottom: 8 },
  duaText: { fontSize: 13, color: '#555', lineHeight: 22 },
  talbiyahCard: {
    marginHorizontal: 16, marginTop: 16, backgroundColor: COLORS.primary,
    borderRadius: 18, padding: 22, alignItems: 'center',
  },
  talbiyahTitle: { color: '#d4ac0d', fontSize: 22, fontWeight: '700', marginBottom: 14 },
  talbiyahAr: { color: '#fff', fontSize: 18, textAlign: 'center', lineHeight: 34, marginBottom: 14 },
  talbiyahEn: { color: 'rgba(255,255,255,0.8)', fontSize: 13, textAlign: 'center', lineHeight: 22, fontStyle: 'italic' },
});
