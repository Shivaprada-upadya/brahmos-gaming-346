import { View, StyleSheet } from 'react-native';
import { colors, spacing } from '../../theme/tokens';

export function Divider() {
  return <View style={styles.line} />;
}
const styles = StyleSheet.create({ line: { height: 1, backgroundColor: colors.divider, marginVertical: spacing.sm } });
