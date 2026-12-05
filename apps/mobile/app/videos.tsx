import { ScreenContainer } from '../src/components/common/ScreenContainer';
import { AppText } from '../src/components/common/AppText';
import { EmptyState } from '../src/components/common/EmptyState';

export default function Videos() {
  return (
    <ScreenContainer>
      <AppText style={{ fontSize: 24, fontWeight: '700' }}>Videos</AppText>
      <EmptyState title="Coming soon" message="Video library will be available in a later phase." />
    </ScreenContainer>
  );
}
