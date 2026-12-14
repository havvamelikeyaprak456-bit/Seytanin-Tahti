import { StyleSheet } from 'react-native';
import { theme } from '@/theme/theme';

export const screenStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: 16, paddingBottom: 32, flexGrow: 1 },
  eyebrow: { color: theme.colors.gold, fontSize: 12, letterSpacing: 2, marginTop: 16, marginBottom: 12 },
  heading: { color: theme.colors.parchment, fontFamily: theme.fonts.title, fontSize: 28, marginBottom: 12 },
  text: { color: theme.colors.muted, fontSize: 16, lineHeight: 24, marginBottom: 20 },
  card: { backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border, padding: 20, borderRadius: 16, marginBottom: 24 },
  divider: { height: 16 },
});
