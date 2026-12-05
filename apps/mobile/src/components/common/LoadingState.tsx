import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../../theme/tokens';

export function LoadingState({ label = 'Loading...' }: { label?: string }) {
  return <View style={styles.container}><ActivityIndicator color={colors.accent} /><Text style={styles.text}>{label}</Text></View>;
}
const styles = StyleSheet.create({ container: { padding: spacing.lg, alignItems: 'center' }, text: { color: colors.textMuted, marginTop: spacing.sm } });
