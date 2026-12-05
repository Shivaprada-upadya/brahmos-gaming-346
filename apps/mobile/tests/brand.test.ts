import { BRAND_NAME, CHANNEL_ID, SUBSCRIBE_URL } from '../src/constants/brand';
import { colors } from '../src/theme/tokens';

test('brand name', () => { expect(BRAND_NAME).toBe('Brahmos Gaming 346'); });
test('channel id', () => { expect(CHANNEL_ID).toBe('UCeFRX2ACldJRkNuqKImNbIw'); });
test('subscribe url', () => { expect(SUBSCRIBE_URL).toBe('https://www.youtube.com/channel/UCeFRX2ACldJRkNuqKImNbIw?sub_confirmation=1'); });
test('accent color', () => { expect(colors.accent).toBe('#E63946'); });
test('background color', () => { expect(colors.background).toBe('#090B10'); });
