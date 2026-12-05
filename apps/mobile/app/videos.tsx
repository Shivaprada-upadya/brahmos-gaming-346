import { useState, useMemo } from 'react';
import { View, FlatList, Image, StyleSheet, Pressable, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../src/components/common/ScreenContainer';
import { AppText } from '../src/components/common/AppText';
import { AppButton } from '../src/components/common/AppButton';
import { EmptyState } from '../src/components/common/EmptyState';
import { colors, spacing, radius } from '../src/theme/tokens';
import { searchVideos, filterByType, sortVideos } from '../src/services/videoLibrary';

type Filter = 'all' | 'video' | 'short' | 'live';
type Sort = 'newest' | 'oldest' | 'az' | 'za';

export default function Videos() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [sort, setSort] = useState<Sort>('newest');

  const data = useMemo(() => sortVideos(filterByType(searchVideos(q), filter), sort), [q, filter, sort]);

  return (
    <ScreenContainer>
      <AppText style={styles.h1}>Videos</AppText>
      <TextInput value={q} onChangeText={setQ} placeholder="Search" placeholderTextColor={colors.textMuted} style={styles.input} />
      <View style={styles.row}>
        {(['all', 'video', 'short', 'live'] as Filter[]).map((f) => (
          <AppButton key={f} label={f} onPress={() => setFilter(f)} />
        ))}
      </View>
      <View style={styles.row}>
        {(['newest', 'oldest', 'az', 'za'] as Sort[]).map((s) => (
          <AppButton key={s} label={s} onPress={() => setSort(s)} />
        ))}
      </View>
      <AppText style={styles.count}>{data.length} results</AppText>
      {data.length === 0 ? (
        <EmptyState title="No results" message="Try a different search or filter." />
      ) : (
        <FlatList
          data={data}
          keyExtractor={(i) => i.videoId}
          renderItem={({ item }) => (
            <Pressable style={styles.card} onPress={() => router.push(`/video/${item.videoId}`)}>
              <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
              <View style={{ flex: 1 }}>
                <AppText numberOfLines={2}>{item.title}</AppText>
                <AppText style={styles.meta}>{item.publishedAt}</AppText>
              </View>
            </Pressable>
          )}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 24, fontWeight: '700', color: colors.text },
  input: { height: 44, backgroundColor: colors.surface, color: colors.text, borderRadius: radius.md, paddingHorizontal: spacing.md, borderWidth: 1, borderColor: colors.border, marginVertical: spacing.sm },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginVertical: spacing.xs },
  count: { color: colors.textMuted, fontSize: 12, marginVertical: spacing.xs },
  card: { flexDirection: 'row', gap: spacing.sm, padding: spacing.sm, backgroundColor: colors.surfaceElevated, borderRadius: radius.md, marginBottom: spacing.sm },
  thumb: { width: 120, height: 68, borderRadius: radius.sm },
  meta: { color: colors.textMuted, fontSize: 11, marginTop: 2 },
});
EOF