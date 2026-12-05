import { Pressable, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, spacing, radius, typography, controlHeight } from '../../theme/tokens';

export function AppButton({ label, onPress, disabled, loading }: { label: string; onPress?: () => void; disabled?: boolean; loading?: boolean }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.base, (disabled || loading) && styles.disabled, pressed && !disabled && styles.pressed]}
    >
      {loading ? <ActivityIndicator color={colors.text} /> : <Text style={styles.label}>{label}</Text>}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  base: { height: controlHeight.button, paddingHorizontal: spacing.md, borderRadius: radius.md, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  pressed: { backgroundColor: colors.accentPressed },
  disabled: { opacity: 0.5 },
  label: { color: colors.text, fontSize: typography.button.fontSize, fontWeight: typography.button.fontWeight },
});
