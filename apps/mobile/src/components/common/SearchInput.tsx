import { TextInput, StyleSheet, View } from 'react-native';
import { colors, spacing, radius, controlHeight } from '../../theme/tokens';

export function SearchInput({ value, onChangeText, placeholder }: { value: string; onChangeText: (t: string) => void; placeholder?: string }) {
  return (
    <View style={styles.wrap}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder ?? 'Search'}
        placeholderTextColor={colors.textMuted}
        style={styles.input}
        accessibilityLabel="Search"
      />
    </View>
  );
}
const styles = StyleSheet.create({ wrap: { height: controlHeight.input }, input: { flex: 1, height: controlHeight.input, backgroundColor: colors.surface, color: colors.text, borderRadius: radius.md, paddingHorizontal: spacing.md, borderWidth: 1, borderColor: colors.border } });
