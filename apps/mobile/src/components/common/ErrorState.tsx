import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../../theme/tokens';

export function ErrorState({ title, message }: { title: string; message: string }) {
  return <View style={styles.container}><Text style={styles.title}>{title}</Text><Text style={styles.message}>{message}</Text></View>;
}
const styles = StyleSheet.create({ container: { padding: spacing.lg, alignItems: 'center' }, title: { color: colors.error, fontSize: 16, fontWeight: '600' }, message: { color: colors.textMuted, fontSize: 13, marginTop: spacing.sm, textAlign: 'center' } });
