import { ScreenContainer } from '../src/components/common/ScreenContainer';
import { AppText } from '../src/components/common/AppText';
import { BRAND_NAME } from '../src/constants/brand';

export default function Home() {
  return (
    <ScreenContainer>
      <AppText style={{ fontSize: 24, fontWeight: '700' }}>{BRAND_NAME}</AppText>
      <AppText style={{ marginTop: 8 }}>Welcome. Content coming in later phases.</AppText>
    </ScreenContainer>
  );
}
