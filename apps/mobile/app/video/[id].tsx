import { useLocalSearchParams } from 'expo-router';
import { ScreenContainer } from '../../src/components/common/ScreenContainer';
import { AppText } from '../../src/components/common/AppText';

export default function VideoDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ScreenContainer><AppText>Video {id}</AppText></ScreenContainer>;
}
