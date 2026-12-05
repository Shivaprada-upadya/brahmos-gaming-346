export const colors = {
  background: '#090B10',
  backgroundSecondary: '#0F131B',
  surface: '#121722',
  surfaceElevated: '#171D28',
  text: '#FFFFFF',
  textSecondary: '#C7CDD6',
  textMuted: '#A1A8B3',
  accent: '#E63946',
  accentPressed: '#C62836',
  border: '#262D3A',
  divider: '#1F2530',
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
} as const;

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;
export const radius = { sm: 6, md: 10, lg: 14, xl: 20, pill: 999 } as const;
export const typography = {
  display: { fontSize: 32, fontWeight: '800' as const },
  h1: { fontSize: 26, fontWeight: '700' as const },
  h2: { fontSize: 20, fontWeight: '700' as const },
  h3: { fontSize: 16, fontWeight: '600' as const },
  body: { fontSize: 14, fontWeight: '400' as const },
  bodySmall: { fontSize: 13, fontWeight: '400' as const },
  caption: { fontSize: 12, fontWeight: '400' as const },
  button: { fontSize: 14, fontWeight: '600' as const },
  label: { fontSize: 12, fontWeight: '600' as const },
} as const;
export const elevation = { none: 0, sm: 2, md: 4 } as const;
export const iconSize = { sm: 16, md: 20, lg: 24 } as const;
export const controlHeight = { button: 44, input: 44 } as const;
