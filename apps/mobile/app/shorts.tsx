import { useState, useMemo } from 'react';
import { View, FlatList, Image, StyleSheet, Pressable, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../src/components/common/ScreenContainer';
import { AppText } from '../src/components/common/AppText';
import { AppButton } from '../src/components/common/AppButton';
import { EmptyState } from '../src/components/common/EmptyState';
import { colors, spacing, radius } from '../src/theme/tokens';
import { getConfirmedShorts, sortShorts, searchShorts } from '../src/services/shorts';

export default function Shorts() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');

  const base = useMemo(() => getConfirmedShorts(), []);
  const data = useMemo(() => sortShorts(searchShorts(base, q), sort), [base, q, sort]);

  return (
    <ScreenContainer>
      <AppText style={styles.h1}>Shorts</AppText>
      <AppText style={styles.meta}>{base.length} confirmed Shorts</AppText>
      <TextInput value={q} onChangeText={setQ} placeholder="Search" placeholderTextColor={colors.textMuted} style={styles.input} />
      <View style={styles.row}>
        <AppButton label="Newest" onPress={() => setSort('newest')} />
        <AppButton label="Oldest" onPress={() => setSort('oldest')} />
      </View>
      {data.length === 0 ? (
        <EmptyState title="No Shorts" message="No confirmed Shorts available." />
      ) : (
        <FlatList
          data={data}
          keyExtractor={(i) => i.videoId}
          numColumns={2}
          renderItem={({ item }) => (
            <Pressable style={styles.card} onPress={() => router.push(`/video/${item.videoId}`)}>
              <Image source={{ uri: item.thumbnail }} style={styles.thumb} />
              <AppText numberOfLines={2} style={styles.title}>{item.title}</AppText>
            </Pressable>
          )}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 24, fontWeight: '700', color: colors.text },
  meta: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  input: { height: 44, backgroundColor: colors.surface, color: colors.text, borderRadius: radius.md, paddingHorizontal: spacing.md, borderWidth: 1, borderColor: colors.border, marginVertical: spacing.sm },
  row: { flexDirection: 'row', gap: spacing.xs, marginBottom: spacing.sm },
  card: { flex: 1, margin: spacing.xs },
  thumb: { width: '100%', aspectRatio: 9 / 16, borderRadius: radius.md },
  title: { color: colors.text, fontSize: 12, marginTop: spacing.xs },
});
EOF