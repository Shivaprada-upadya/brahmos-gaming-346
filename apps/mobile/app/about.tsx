import { ScreenContainer } from '../src/components/common/ScreenContainer';
import { AppText } from '../src/components/common/AppText';
import { CHANNEL_ID, CHANNEL_URL, SUBSCRIBE_URL, HANDLE } from '../src/constants/brand';

export default function About() {
  return (
    <ScreenContainer>
      <AppText style={{ fontSize: 24, fontWeight: '700' }}>Brahmos Gaming 346</AppText>
      <AppText style={{ marginTop: 8 }}>{HANDLE}</AppText>
      <AppText style={{ marginTop: 4 }}>{CHANNEL_ID}</AppText>
      <AppText style={{ marginTop: 4 }}>{CHANNEL_URL}</AppText>
      <AppText style={{ marginTop: 4 }}>{SUBSCRIBE_URL}</AppText>
    </ScreenContainer>
  );
}
