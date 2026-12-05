import { View, StyleSheet } from 'react-native';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScreenContainer } from '../src/components/common/ScreenContainer';
import { AppText } from '../src/components/common/AppText';
import { AppButton } from '../src/components/common/AppButton';
import { colors, spacing } from '../src/theme/tokens';

export default function Settings() {
  const [theme, setTheme] = useState('dark');
  useEffect(() => { AsyncStorage.getItem('theme').then((v) => v && setTheme(v)); }, []);
  const save = async (v: string) => { setTheme(v); await AsyncStorage.setItem('theme', v).catch(() => {}); };
  return (
    <ScreenContainer>
      <AppText style={styles.h1}>Settings</AppText>
      <AppText style={styles.meta}>Appearance: {theme}</AppText>
      <AppButton label="Dark" onPress={() => save('dark')} />
      <AppButton label="System" onPress={() => save('system')} />
    </ScreenContainer>
  );
}
const styles = StyleSheet.create({ h1: { fontSize: 24, fontWeight: '700', color: colors.text }, meta: { color: colors.textMuted, fontSize: 12, marginTop: 4, marginBottom: spacing.sm } });
EOF