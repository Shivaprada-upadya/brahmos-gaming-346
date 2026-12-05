import { View, Image, StyleSheet, Share } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { ScreenContainer } from '../../src/components/common/ScreenContainer';
import { AppText } from '../../src/components/common/AppText';
import { AppButton } from '../../src/components/common/AppButton';
import { EmptyState } from '../../src/components/common/EmptyState';
import { YouTubePlayer } from '../../src/components/common/YouTubePlayer';
import { colors, spacing, radius } from '../../src/theme/tokens';
import { findById } from '../../src/services/videoLibrary';
import { Linking } from 'react-native';

export default function VideoDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const video = id ? findById(id) : null;

  if (!video) {
    return <ScreenContainer><EmptyState title="Not found" message="This video does not exist." /></ScreenContainer>;
  }

  const watchUrl = `https://www.youtube.com/watch?v=${video.videoId}`;

  const share = async () => {
    try { await Share.share({ message: `${video.title}\n${watchUrl}` }); } catch {}
  };

  return (
    <ScreenContainer>
      <YouTubePlayer videoId={video.videoId} />
      <Image source={{ uri: video.thumbnail }} style={styles.thumb} />
      <AppText style={styles.title}>{video.title}</AppText>
      <AppText style={styles.meta}>{video.publishedAt} {video.duration ? `• ${video.duration}` : ''}</AppText>
      <AppText style={styles.desc}>{video.description}</AppText>
      <View style={styles.row}>
        <AppButton label="Watch on YouTube" onPress={() => Linking.openURL(watchUrl).catch(() => {})} />
        <AppButton label="Share" onPress={share} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  thumb: { width: '100%', aspectRatio: 16 / 9, borderRadius: radius.md, marginTop: spacing.sm },
  title: { fontSize: 18, fontWeight: '700', color: colors.text, marginTop: spacing.sm },
  meta: { color: colors.textMuted, fontSize: 12, marginTop: 4 },
  desc: { color: colors.textSecondary, fontSize: 13, marginTop: spacing.md },
  row: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
});
EOF