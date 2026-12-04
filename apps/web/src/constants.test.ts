import { describe, it, expect } from 'vitest';
import { CHANNEL, YOUTUBE } from '@/constants';

const CORRECT_CHANNEL_ID = 'UCeFRX2ACldJRkNuqKImNbIw';
const CORRECT_CHANNEL_URL = `https://www.youtube.com/channel/${CORRECT_CHANNEL_ID}`;

describe('YouTube canonical channel URL', () => {
  it('CHANNEL.handle uses the correct handle with trailing 8', () => {
    expect(CHANNEL.handle).toBe('@brahmosgaming3468');
  });

  it('CHANNEL.name is the official display name', () => {
    expect(CHANNEL.name).toBe('Brahmos Gaming 346');
  });

  it('CHANNEL.youtubeUrl uses the permanent channel ID', () => {
    expect(CHANNEL.youtubeUrl).toBe(CORRECT_CHANNEL_URL);
  });

  it('YOUTUBE.channelUrl uses the permanent channel ID', () => {
    expect(YOUTUBE.channelUrl).toBe(CORRECT_CHANNEL_URL);
  });

  it('YOUTUBE.subscribeUrl uses the permanent channel ID with sub_confirmation', () => {
    expect(YOUTUBE.subscribeUrl).toBe(`${CORRECT_CHANNEL_URL}?sub_confirmation=1`);
  });

  it('YOUTUBE.subscribeUrl contains sub_confirmation=1', () => {
    expect(YOUTUBE.subscribeUrl).toContain('sub_confirmation=1');
  });

  it('YOUTUBE.channelUrl does not use the @handle form', () => {
    expect(YOUTUBE.channelUrl).not.toContain('@brahmosgaming346');
  });

  it('YOUTUBE.subscribeUrl does not use the @handle form', () => {
    expect(YOUTUBE.subscribeUrl).not.toContain('@brahmosgaming346');
  });
});
