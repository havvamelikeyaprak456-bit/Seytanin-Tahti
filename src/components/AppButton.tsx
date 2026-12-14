import { Pressable, StyleSheet, Text } from 'react-native';
import { theme } from '@/theme/theme';

type AppButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  secondary?: boolean;
};

export function AppButton({ title, onPress, disabled = false, secondary = false }: AppButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, secondary && styles.secondary, pressed && styles.pressed, disabled && styles.disabled]}>
      <Text style={[styles.label, secondary && styles.secondaryLabel]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { minHeight: 52, justifyContent: 'center', padding: 16, backgroundColor: theme.colors.primary, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.primary },
  secondary: { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
  label: { color: theme.colors.parchment, textAlign: 'center', fontSize: 16, fontWeight: 'bold' },
  secondaryLabel: { color: theme.colors.gold },
  pressed: { opacity: 0.7 },
  disabled: { opacity: 0.4 },
});
