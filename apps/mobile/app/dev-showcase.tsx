import { ScreenContainer } from '../../src/components/common/ScreenContainer';
import { SectionHeader } from '../../src/components/common/SectionHeader';
import { AppButton } from '../../src/components/common/AppButton';
import { AppCard } from '../../src/components/common/AppCard';
import { SearchInput } from '../../src/components/common/SearchInput';
import { LoadingState } from '../../src/components/common/LoadingState';
import { EmptyState } from '../../src/components/common/EmptyState';
import { ErrorState } from '../../src/components/common/ErrorState';
import { Divider } from '../../src/components/common/Divider';
import { useState } from 'react';
import { AppText } from '../../src/components/common/AppText';

export default function Showcase() {
  const [q, setQ] = useState('');
  return (
    <ScreenContainer>
      <SectionHeader title="Buttons" />
      <AppButton label="Primary" onPress={() => {}} />
      <AppButton label="Disabled" disabled onPress={() => {}} />
      <AppButton label="Loading" loading onPress={() => {}} />
      <Divider />
      <SectionHeader title="Search" />
      <SearchInput value={q} onChangeText={setQ} />
      <Divider />
      <SectionHeader title="Card" />
      <AppCard><AppText>Card content</AppText></AppCard>
      <Divider />
      <LoadingState />
      <EmptyState title="Empty" message="Nothing here" />
      <ErrorState title="Error" message="Something failed" />
    </ScreenContainer>
  );
}
