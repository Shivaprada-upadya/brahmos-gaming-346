import { Text, StyleSheet, type TextProps } from 'react-native';
import { colors, typography } from '../../theme/tokens';

export function AppText({ style, ...props }: TextProps) {
  return <Text style={[{ color: colors.text }, style]} {...props} />;
}
export { colors, typography };
