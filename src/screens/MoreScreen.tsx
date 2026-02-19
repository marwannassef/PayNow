import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
const COLORS = { primary: '#1a5276', secondary: '#154360', accent: '#d4ac0d' };

interface MenuItem {
  icon: string;
  title: string;
  subtitle: string;
  screen?: keyof RootStackParamList;
  color?: string;
}

const menuItems: MenuItem[] = [
  { icon: '🤲', title: 'Daily Duas', subtitle: 'Islamic supplications by category', screen: 'Duas', color: '#8e44ad' },
  { icon: '🕋', title: 'Hajj & Umrah Guide', subtitle: 'Step-by-step guide with duas', screen: 'HajjGuide', color: '#16a085' },
  { icon: '⚙️', title: 'Settings', subtitle: 'Calculation method, notifications', screen: 'Settings' as any, color: '#2980b9' },
];

const infoItems = [
  {
    icon: '📅', title: 'Five Pillars of Islam',
    items: ['Shahada - Declaration of faith', 'Salah - Prayer', 'Zakat - Charity', 'Sawm - Fasting', 'Hajj - Pilgrimage'],
  },
  {
    icon: '🌙', title: 'Islamic Months',
    items: ['Muharram', 'Safar', "Rabi' Al-Awwal", "Rabi' Al-Akhir", 'Jumada Al-Awwal', 'Jumada Al-Akhirah', 'Rajab', "Sha'ban", 'Ramadan', 'Shawwal', "Dhu Al-Qa'dah", 'Dhu Al-Hijjah'],
  },
];

export default function MoreScreen() {
  const nav = useNavigation<Nav>();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.header}>
        <Text style={styles.title}>More</Text>
        <Text style={styles.subtitle}>Additional Features & Information</Text>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionLabel}>Features</Text>

        {menuItems.map((item, i) => (
          <TouchableOpacity
            key={i}
            style={styles.menuItem}
            onPress={() => item.screen && nav.navigate(item.screen as any)}
            activeOpacity={0.85}
          >
            <View style={[styles.menuIcon, { backgroundColor: `${item.color}20` }]}>
              <Text style={styles.menuEmoji}>{item.icon}</Text>
            </View>
            <View style={styles.menuText}>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        {infoItems.map((section, i) => (
          <View key={i} style={styles.infoSection}>
            <Text style={styles.infoTitle}>{section.icon} {section.title}</Text>
            {section.items.map((item, j) => (
              <View key={j} style={styles.infoItem}>
                <View style={styles.dot} />
                <Text style={styles.infoItemText}>{item}</Text>
              </View>
            ))}
          </View>
        ))}

        {/* App info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoTitle}>🕌 Muslim Prayer App</Text>
          <Text style={styles.appInfoText}>
            A comprehensive Islamic companion app with prayer times, azkar, duas, Quran, and Hajj guide.
          </Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24, alignItems: 'center' },
  title: { color: '#fff', fontSize: 28, fontWeight: '700' },
  subtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginTop: 4 },
  sectionLabel: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 8, fontSize: 14, fontWeight: '700', color: '#999', textTransform: 'uppercase', letterSpacing: 1 },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    marginHorizontal: 16, marginBottom: 10, borderRadius: 16, padding: 14,
    shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, elevation: 3, gap: 12,
  },
  menuIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  menuEmoji: { fontSize: 24 },
  menuText: { flex: 1 },
  menuTitle: { fontSize: 16, fontWeight: '700', color: '#1a1a1a' },
  menuSubtitle: { fontSize: 12, color: '#888', marginTop: 2 },
  arrow: { fontSize: 22, color: '#ccc' },
  infoSection: {
    marginHorizontal: 16, marginTop: 12, backgroundColor: '#fff',
    borderRadius: 16, padding: 16,
    shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, elevation: 3,
  },
  infoTitle: { fontSize: 16, fontWeight: '700', color: '#1a5276', marginBottom: 12 },
  infoItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 10 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#d4ac0d' },
  infoItemText: { fontSize: 14, color: '#444' },
  appInfo: {
    marginHorizontal: 16, marginTop: 16, backgroundColor: '#1a5276',
    borderRadius: 16, padding: 20, alignItems: 'center',
  },
  appInfoTitle: { color: '#d4ac0d', fontSize: 18, fontWeight: '700', marginBottom: 8 },
  appInfoText: { color: 'rgba(255,255,255,0.85)', fontSize: 13, textAlign: 'center', lineHeight: 20, marginBottom: 8 },
  appVersion: { color: 'rgba(255,255,255,0.5)', fontSize: 12 },
});
