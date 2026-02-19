import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text, View } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import PrayerTimesScreen from '../screens/PrayerTimesScreen';
import AzkarScreen from '../screens/AzkarScreen';
import AzkarDetailScreen from '../screens/AzkarDetailScreen';
import DuaScreen from '../screens/DuaScreen';
import DuaDetailScreen from '../screens/DuaDetailScreen';
import QuranScreen from '../screens/QuranScreen';
import QuranPlayerScreen from '../screens/QuranPlayerScreen';
import TrackerScreen from '../screens/TrackerScreen';
import MoreScreen from '../screens/MoreScreen';
import HajjUmrahScreen from '../screens/HajjUmrahScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { RootStackParamList, TabParamList } from '../types';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const COLORS = {
  primary: '#1a5276',
  accent: '#d4ac0d',
  bg: '#f8f9fa',
};

function TabIcon({ emoji, focused }: { emoji: string; focused: boolean }) {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: focused ? 24 : 20 }}>{emoji}</Text>
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopColor: '#e0e0e0',
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 4,
          height: 62,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) => <TabIcon emoji="🏠" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="PrayerTimes"
        component={PrayerTimesScreen}
        options={{
          tabBarLabel: 'Prayers',
          tabBarIcon: ({ focused }) => <TabIcon emoji="🕌" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Azkar"
        component={AzkarScreen}
        options={{
          tabBarLabel: 'Azkar',
          tabBarIcon: ({ focused }) => <TabIcon emoji="📿" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Quran"
        component={QuranScreen}
        options={{
          tabBarLabel: 'Quran',
          tabBarIcon: ({ focused }) => <TabIcon emoji="📖" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Tracker"
        component={TrackerScreen}
        options={{
          tabBarLabel: 'Tracker',
          tabBarIcon: ({ focused }) => <TabIcon emoji="📊" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="More"
        component={MoreScreen}
        options={{
          tabBarLabel: 'More',
          tabBarIcon: ({ focused }) => <TabIcon emoji="☰" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: COLORS.primary },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name="AzkarDetail" component={AzkarDetailScreen} options={({ route }) => ({ title: route.params.category.title })} />
        <Stack.Screen name="DuaDetail" component={DuaDetailScreen} options={({ route }) => ({ title: route.params.category.title })} />
        <Stack.Screen name="QuranPlayer" component={QuranPlayerScreen} options={({ route }) => ({ title: route.params.surah.name })} />
        <Stack.Screen name="Duas" component={DuaScreen} options={{ title: 'Islamic Duas' }} />
        <Stack.Screen name="HajjGuide" component={HajjUmrahScreen} options={{ title: 'Hajj & Umrah Guide' }} />
        <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
