import { Pressable, View, StyleSheet, type ViewProps } from 'react-native';
import { colors, spacing, radius } from '../../theme/tokens';

export function AppCard({ children, onPress, style }: ViewProps & { onPress?: () => void }) {
  const content = <View style={[styles.card, style]}>{children}</View>;
  if (onPress) {
    return <Pressable onPress={onPress} accessibilityRole="button" style={({ pressed }) => [pressed && { opacity: 0.85 }]}>{content}</Pressable>;
  }
  return content;
}
const styles = StyleSheet.create({ card: { backgroundColor: colors.surfaceElevated, borderRadius: radius.lg, padding: spacing.md, borderWidth: 1, borderColor: colors.border } });
