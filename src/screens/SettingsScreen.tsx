import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Switch, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { getSettings, saveSettings, defaultSettings } from '../services/storageService';
import { requestNotificationPermissions, scheduleMorningAzkarReminder, scheduleEveningAzkarReminder, scheduleQuranReminder } from '../services/notificationService';
import { AppSettings } from '../types';
import { CALCULATION_METHODS } from '../services/prayerTimeService';

const COLORS = { primary: '#1a5276', secondary: '#154360', accent: '#d4ac0d' };

const MADHABS = ['Shafi', 'Hanafi'];

interface SettingRowProps {
  label: string;
  value: string;
  onPress: () => void;
}

function SettingRow({ label, value, onPress }: SettingRowProps) {
  return (
    <TouchableOpacity style={styles.settingRow} onPress={onPress}>
      <Text style={styles.settingLabel}>{label}</Text>
      <View style={styles.settingValueRow}>
        <Text style={styles.settingValue}>{value}</Text>
        <Text style={styles.chevron}>›</Text>
      </View>
    </TouchableOpacity>
  );
}

function ToggleRow({ label, subtitle, value, onToggle }: { label: string; subtitle?: string; value: boolean; onToggle: (v: boolean) => void }) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.toggleTextBox}>
        <Text style={styles.settingLabel}>{label}</Text>
        {subtitle ? <Text style={styles.toggleSubtitle}>{subtitle}</Text> : null}
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: '#ccc', true: COLORS.primary }}
        thumbColor={value ? COLORS.accent : '#f4f4f4'}
      />
    </View>
  );
}

export default function SettingsScreen() {
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);
  const [saving, setSaving] = useState(false);

  useEffect(() => { getSettings().then(setSettings); }, []);

  const update = async (key: keyof AppSettings, value: any) => {
    const updated = { ...settings, [key]: value };
    setSettings(updated);
    await saveSettings(updated);
  };

  const selectMethod = () => {
    const methods = Object.keys(CALCULATION_METHODS);
    const labels = methods.map(k => `${k} - ${CALCULATION_METHODS[k as keyof typeof CALCULATION_METHODS]}`);
    Alert.alert('Calculation Method', 'Select prayer time calculation method:', [
      ...methods.map((m, i) => ({
        text: labels[i],
        style: settings.calculationMethod === m ? 'destructive' as const : 'default' as const,
        onPress: () => update('calculationMethod', m),
      })),
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const selectMadhab = () => {
    Alert.alert('Asr Calculation', 'Select Asr prayer calculation method:', [
      ...MADHABS.map(m => ({
        text: `${m} (${m === 'Shafi' ? 'Shadow length = 1x object' : 'Shadow length = 2x object'})`,
        style: settings.madhab === m ? 'destructive' as const : 'default' as const,
        onPress: () => update('madhab', m),
      })),
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleNotificationToggle = async (v: boolean) => {
    if (v) {
      const granted = await requestNotificationPermissions();
      if (!granted) {
        Alert.alert('Permission Required', 'Please enable notifications in your device settings.');
        return;
      }
      await scheduleMorningAzkarReminder();
      await scheduleEveningAzkarReminder();
      await scheduleQuranReminder();
    }
    await update('notificationsEnabled', v);
  };

  const resetSettings = () => {
    Alert.alert('Reset Settings', 'Are you sure you want to reset all settings to defaults?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Reset', style: 'destructive', onPress: async () => {
          setSettings(defaultSettings);
          await saveSettings(defaultSettings);
        }
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.header}>
        <Text style={styles.title}>⚙️ Settings</Text>
        <Text style={styles.subtitle}>Customize your prayer experience</Text>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Prayer Times */}
        <Text style={styles.sectionLabel}>Prayer Times</Text>
        <View style={styles.card}>
          <SettingRow
            label="Calculation Method"
            value={settings.calculationMethod}
            onPress={selectMethod}
          />
          <View style={styles.divider} />
          <SettingRow
            label="Asr Madhab"
            value={settings.madhab}
            onPress={selectMadhab}
          />
        </View>

        {/* Notifications */}
        <Text style={styles.sectionLabel}>Notifications</Text>
        <View style={styles.card}>
          <ToggleRow
            label="Prayer Notifications"
            subtitle="Get notified at each prayer time"
            value={settings.notificationsEnabled}
            onToggle={handleNotificationToggle}
          />
          <View style={styles.divider} />
          <ToggleRow
            label="Adhan Sound"
            subtitle="Play adhan sound with notifications"
            value={settings.adhanSound}
            onToggle={v => update('adhanSound', v)}
          />
        </View>

        {/* Daily Reminders */}
        <Text style={styles.sectionLabel}>Daily Reminders</Text>
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>🌅</Text>
            <View>
              <Text style={styles.infoLabel}>Morning Azkar Reminder</Text>
              <Text style={styles.infoValue}>6:30 AM daily</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>🌙</Text>
            <View>
              <Text style={styles.infoLabel}>Evening Azkar Reminder</Text>
              <Text style={styles.infoValue}>5:00 PM daily</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>📖</Text>
            <View>
              <Text style={styles.infoLabel}>Quran Reading Reminder</Text>
              <Text style={styles.infoValue}>8:00 PM daily</Text>
            </View>
          </View>
        </View>

        {/* App info */}
        <Text style={styles.sectionLabel}>About</Text>
        <View style={styles.card}>
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>🕌</Text>
            <View>
              <Text style={styles.infoLabel}>Muslim Prayer App</Text>
              <Text style={styles.infoValue}>Version 1.0.0</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>📍</Text>
            <View>
              <Text style={styles.infoLabel}>Location</Text>
              <Text style={styles.infoValue}>{settings.location?.city || 'Auto-detected'}</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.resetBtn} onPress={resetSettings}>
          <Text style={styles.resetText}>Reset to Defaults</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24, alignItems: 'center' },
  title: { color: '#fff', fontSize: 24, fontWeight: '700' },
  subtitle: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 4 },
  sectionLabel: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 8, fontSize: 13, fontWeight: '700', color: '#999', textTransform: 'uppercase', letterSpacing: 1 },
  card: {
    marginHorizontal: 16, backgroundColor: '#fff', borderRadius: 16,
    shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, elevation: 3, overflow: 'hidden',
  },
  settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  settingLabel: { fontSize: 15, color: '#1a1a1a', fontWeight: '500' },
  settingValueRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  settingValue: { fontSize: 14, color: '#888' },
  chevron: { fontSize: 20, color: '#ccc' },
  toggleTextBox: { flex: 1, paddingRight: 10 },
  toggleSubtitle: { fontSize: 12, color: '#999', marginTop: 2 },
  divider: { height: 1, backgroundColor: '#f0f0f0', marginLeft: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, gap: 12 },
  infoIcon: { fontSize: 22 },
  infoLabel: { fontSize: 15, color: '#1a1a1a', fontWeight: '500' },
  infoValue: { fontSize: 13, color: '#888', marginTop: 2 },
  resetBtn: {
    marginHorizontal: 16, marginTop: 20, backgroundColor: '#fff', borderRadius: 14,
    padding: 16, alignItems: 'center', borderWidth: 1.5, borderColor: '#e74c3c',
  },
  resetText: { color: '#e74c3c', fontSize: 15, fontWeight: '600' },
});
