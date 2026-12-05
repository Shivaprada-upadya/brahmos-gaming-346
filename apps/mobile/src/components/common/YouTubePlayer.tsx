import { WebView } from 'react-native-webview';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, radius } from '../../theme/tokens';

export function YouTubePlayer({ videoId }: { videoId: string }) {
  const uri = `https://www.youtube.com/embed/${videoId}`;
  return (
    <View style={styles.container}>
      <WebView source={{ uri }} style={styles.webview} startInLoadingState renderLoading={() => <ActivityIndicator color={colors.accent} />} />
    </View>
  );
}
const styles = StyleSheet.create({ container: { width: '100%', aspectRatio: 16 / 9, borderRadius: radius.md, overflow: 'hidden' }, webview: { flex: 1 } });
