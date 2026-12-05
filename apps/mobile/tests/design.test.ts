import { colors, spacing, radius } from '../src/theme/tokens';
import { BRAND_NAME } from '../src/constants/brand';

test('brand', () => expect(BRAND_NAME).toBe('Brahmos Gaming 346'));
test('accent', () => expect(colors.accent).toBe('#E63946'));
test('background', () => expect(colors.background).toBe('#090B10'));
test('spacing md', () => expect(spacing.md).toBe(16));
test('radius lg', () => expect(radius.lg).toBe(14));
