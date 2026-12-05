import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../../theme/tokens';

export function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}
const styles = StyleSheet.create({ container: { padding: spacing.lg, alignItems: 'center' }, title: { color: colors.text, fontSize: 18, fontWeight: '600' }, message: { color: colors.textMuted, fontSize: 14, marginTop: spacing.sm, textAlign: 'center' } });
