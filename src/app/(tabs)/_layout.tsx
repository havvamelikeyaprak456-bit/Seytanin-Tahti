import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { theme } from '@/theme/theme';

export default function MainTabs() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarStyle: { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border }, tabBarActiveTintColor: theme.colors.gold, tabBarInactiveTintColor: theme.colors.muted }}>
      <Tabs.Screen name="heroes" options={{ title: 'Karakterler', tabBarIcon: ({ color, size }) => <Text style={{ color, fontSize: size }}>▤</Text> }} />
      <Tabs.Screen name="team" options={{ title: 'Takımım', tabBarIcon: ({ color, size }) => <Text style={{ color, fontSize: size }}>◉</Text> }} />
    </Tabs>
  );
}
