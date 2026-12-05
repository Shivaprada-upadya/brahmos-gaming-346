import { View, StyleSheet, type ViewProps } from 'react-native';
import { colors, spacing } from '../../theme/tokens';

export function ScreenContainer({ style, ...props }: ViewProps) {
  return <View style={[styles.container, style]} {...props} />;
}
const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: colors.background, padding: spacing.md } });
