import { ScreenContainer } from '../src/components/common/ScreenContainer';
import { AppText } from '../src/components/common/AppText';
import { EmptyState } from '../src/components/common/EmptyState';

export default function Live() {
  return <ScreenContainer><AppText style={{ fontSize: 24, fontWeight: '700' }}>Live</AppText><EmptyState title="Live Now" message="No live stream currently." /><EmptyState title="Upcoming" message="No upcoming streams." /><EmptyState title="Previous Streams" message="Archive coming soon." /></ScreenContainer>;
}
