import { View, FlatList, Image, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../src/components/common/ScreenContainer';
import { AppText } from '../src/components/common/AppText';
import { EmptyState } from '../src/components/common/EmptyState';
import { colors, spacing, radius } from '../src/theme/tokens';
import { getLiveNow, getUpcoming, getPrevious } from '../src/services/live';

export default function Live() {
  const router = useRouter();
  const live = getLiveNow();
  const upcoming = getUpcoming();
  const previous = getPrevious();

  const open = (id: string) => router.push(`/video/${id}`);

  return (
    <ScreenContainer>
      <AppText style={styles.h1}>Live</AppText>
      <AppText style={styles.section}>Live Now</AppText>
      {live.length === 0 ? <EmptyState title="No live stream" message="No stream is currently live." /> : (
        <FlatList data={live} keyExtractor={(i) => i.videoId} renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => open(item.videoId)}>
            <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
            <AppText>{item.title}</AppText>
          </Pressable>
        )} />
      )}
      <AppText style={styles.section}>Upcoming</AppText>
      {upcoming.length === 0 ? <EmptyState title="No upcoming streams" message="No scheduled streams." /> : (
        <FlatList data={upcoming} keyExtractor={(i) => i.videoId} renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => open(item.videoId)}>
            <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
            <AppText>{item.title}</AppText>
          </Pressable>
        )} />
      )}
      <AppText style={styles.section}>Previous Streams</AppText>
      {previous.length === 0 ? <EmptyState title="No archive" message="No previous streams." /> : (
        <FlatList data={previous} keyExtractor={(i: any) => i.videoId} renderItem={({ item }: any) => (
          <Pressable style={styles.card} onPress={() => open(item.videoId)}>
            <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
            <AppText>{item.title}</AppText>
          </Pressable>
        )} />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 24, fontWeight: '700', color: colors.text },
  section: { fontSize: 18, fontWeight: '600', color: colors.text, marginTop: spacing.md },
  card: { flexDirection: 'row', gap: spacing.sm, padding: spacing.sm, backgroundColor: colors.surfaceElevated, borderRadius: radius.md, marginBottom: spacing.sm },
  thumb: { width: 120, height: 68, borderRadius: radius.sm },
});
EOF