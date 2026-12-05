import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../../theme/tokens';

export function SectionHeader({ title }: { title: string }) {
  return <View style={styles.wrap}><Text style={styles.title}>{title}</Text></View>;
}
const styles = StyleSheet.create({ wrap: { paddingVertical: spacing.sm }, title: { color: colors.text, fontSize: typography.h3.fontSize, fontWeight: typography.h3.fontWeight } });
