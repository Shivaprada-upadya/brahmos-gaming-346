import { View, StyleSheet, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../src/components/common/ScreenContainer';
import { AppText } from '../src/components/common/AppText';
import { AppButton } from '../src/components/common/AppButton';
import { colors, spacing } from '../src/theme/tokens';
import { BRAND_NAME, CHANNEL_URL, SUBSCRIBE_URL, HANDLE } from '../src/constants/brand';

export default function About() {
  const router = useRouter();
  return (
    <ScreenContainer>
      <AppText style={styles.h1}>{BRAND_NAME}</AppText>
      <AppText style={styles.meta}>{HANDLE}</AppText>
      <AppText style={styles.meta}>{CHANNEL_URL}</AppText>
      <AppButton label="Subscribe" onPress={() => Linking.openURL(SUBSCRIBE_URL).catch(() => {})} />
      <AppButton label="Website" onPress={() => Linking.openURL('https://brahmos-gaming-346.pages.dev/').catch(() => {})} />
      <AppButton label="Settings" onPress={() => router.push('/settings')} />
      <AppText style={styles.meta}>Version 0.0.1</AppText>
    </ScreenContainer>
  );
}
const styles = StyleSheet.create({ h1: { fontSize: 24, fontWeight: '700', color: colors.text }, meta: { color: colors.textMuted, fontSize: 12, marginTop: 4 } });
EOF