import { View, FlatList, Image, StyleSheet, Pressable, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../src/components/common/ScreenContainer';
import { AppText } from '../src/components/common/AppText';
import { AppButton } from '../src/components/common/AppButton';
import { SectionHeader } from '../src/components/common/SectionHeader';
import { EmptyState } from '../src/components/common/EmptyState';
import { colors, spacing, radius } from '../src/theme/tokens';
import { BRAND_NAME, SUBSCRIBE_URL } from '../src/constants/brand';
import { getFeatured, getLatestRegular, getShortsPreview } from '../src/services/homeData';

export default function Home() {
  const router = useRouter();
  const featured = getFeatured();
  const latest = getLatestRegular();
  const shorts = getShortsPreview();

  const openSubscribe = () => Linking.openURL(SUBSCRIBE_URL).catch(() => {});

  return (
    <ScreenContainer>
      <AppText style={styles.brand}>{BRAND_NAME}</AppText>
      <AppText style={styles.hero}>Welcome to Brahmos Gaming 346</AppText>
      <AppText style={styles.sub}>Epic gaming moments, gameplay highlights and memorable streams.</AppText>
      <View style={styles.actions}>
        <AppButton label="Subscribe" onPress={openSubscribe} />
        <AppButton label="Watch Videos" onPress={() => router.push('/videos')} />
      </View>

      <SectionHeader title="Featured" />
      {featured ? (
        <Pressable style={styles.featured} onPress={() => router.push(`/video/${featured.videoId}`)}>
          <Image source={{ uri: featured.thumbnail }} style={styles.thumb} />
          <AppText style={styles.title}>{featured.title}</AppText>
          <AppText style={styles.meta}>{featured.publishedAt}</AppText>
        </Pressable>
      ) : (
        <EmptyState title="No featured video" message="Catalog is empty." />
      )}

      <SectionHeader title="Latest Uploads" />
      <FlatList
        horizontal
        data={latest}
        keyExtractor={(i) => i.videoId}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => router.push(`/video/${item.videoId}`)}>
            <Image source={{ uri: item.thumbnail }} style={styles.cardThumb} />
            <AppText numberOfLines={2} style={styles.cardTitle}>{item.title}</AppText>
          </Pressable>
        )}
        showsHorizontalScrollIndicator={false}
      />
      <AppButton label="View All" onPress={() => router.push('/videos')} />

      <SectionHeader title="Shorts" />
      {shorts.length === 0 ? (
        <EmptyState title="No Shorts" message="No confirmed Shorts available." />
      ) : (
        <FlatList
          horizontal
          data={shorts}
          keyExtractor={(i) => i.videoId}
          renderItem={({ item }) => (
            <Pressable style={styles.shortCard} onPress={() => router.push(`/video/${item.videoId}`)}>
              <Image source={{ uri: item.thumbnail }} style={styles.shortThumb} />
            </Pressable>
          )}
          showsHorizontalScrollIndicator={false}
        />
      )}
      <AppButton label="View All Shorts" onPress={() => router.push('/shorts')} />

      <SectionHeader title="Live" />
      <EmptyState title="Live Now" message="No live stream currently." />
      <EmptyState title="Upcoming" message="No upcoming streams." />
      <EmptyState title="Previous Streams" message="Archive available in Live tab." />
      <AppButton label="View All Live" onPress={() => router.push('/live')} />

      <SectionHeader title="Channel" />
      <AppText>{BRAND_NAME}</AppText>
      <AppText style={styles.meta}>@brahmosgaming3468</AppText>
      <AppButton label="Subscribe" onPress={openSubscribe} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  brand: { fontSize: 20, fontWeight: '700', color: colors.accent },
  hero: { fontSize: 24, fontWeight: '800', color: colors.text, marginTop: spacing.sm },
  sub: { color: colors.textMuted, marginTop: spacing.xs },
  actions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  featured: { backgroundColor: colors.surfaceElevated, borderRadius: radius.lg, padding: spacing.sm, marginTop: spacing.sm },
  thumb: { width: '100%', aspectRatio: 16 / 9, borderRadius: radius.md },
  title: { color: colors.text, fontWeight: '600', marginTop: spacing.sm },
  meta: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  card: { width: 160, marginRight: spacing.sm },
  cardThumb: { width: 160, height: 90, borderRadius: radius.md },
  cardTitle: { color: colors.text, fontSize: 12, marginTop: spacing.xs },
  shortCard: { width: 100, marginRight: spacing.sm },
  shortThumb: { width: 100, height: 178, borderRadius: radius.md },
});
EOF