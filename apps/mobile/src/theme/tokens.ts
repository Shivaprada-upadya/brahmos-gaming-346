export const colors = {
  background: '#090B10',
  surface: '#121722',
  card: '#171D28',
  accent: '#E63946',
  text: '#FFFFFF',
  textMuted: '#A1A8B3',
  border: '#262D3A',
} as const;

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;
export const radius = { sm: 8, md: 12, lg: 16, xl: 24 } as const;
export const typography = {
  title: { fontSize: 24, fontWeight: '700' as const, color: colors.text },
  subtitle: { fontSize: 18, fontWeight: '600' as const, color: colors.text },
  body: { fontSize: 14, fontWeight: '400' as const, color: colors.text },
  caption: { fontSize: 12, fontWeight: '400' as const, color: colors.textMuted },
} as const;
