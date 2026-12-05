import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../src/theme/tokens';

export default function Layout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: colors.accent, tabBarStyle: { backgroundColor: colors.surface }, headerStyle: { backgroundColor: colors.background }, headerTintColor: colors.text }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color }) => <Ionicons name="home" size={22} color={color} /> }} />
      <Tabs.Screen name="videos" options={{ title: 'Videos', tabBarIcon: ({ color }) => <Ionicons name="play-circle" size={22} color={color} /> }} />
      <Tabs.Screen name="shorts" options={{ title: 'Shorts', tabBarIcon: ({ color }) => <Ionicons name="flash" size={22} color={color} /> }} />
      <Tabs.Screen name="live" options={{ title: 'Live', tabBarIcon: ({ color }) => <Ionicons name="radio" size={22} color={color} /> }} />
      <Tabs.Screen name="about" options={{ title: 'About', tabBarIcon: ({ color }) => <Ionicons name="information-circle" size={22} color={color} /> }} />
      <Tabs.Screen name="video/[id]" options={{ href: null }} />
      <Tabs.Screen name="settings" options={{ href: null }} />
    </Tabs>
  );
}
EOF