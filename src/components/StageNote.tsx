import { StyleSheet, Text, View } from 'react-native';
import { theme } from '@/theme/theme';

export function StageNote({ children }: { children: string }) {
  return <View style={styles.box}><Text style={styles.label}>1. GÜN · ÇALIŞMA TASLAĞI</Text><Text style={styles.text}>{children}</Text></View>;
}

const styles = StyleSheet.create({
  box: { backgroundColor: theme.colors.surface, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border, marginBottom: 24 },
  label: { color: theme.colors.gold, fontSize: 12, fontWeight: 'bold', letterSpacing: 1, marginBottom: 8 },
  text: { color: theme.colors.muted, fontSize: 15, lineHeight: 22 },
});
