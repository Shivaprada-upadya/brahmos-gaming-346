import { describe, it, expect } from 'vitest';
import { CHANNEL, YOUTUBE } from '@/constants';
// @ts-expect-error Node.js fs module available at runtime in vitest
import { readdirSync, readFileSync } from 'fs';
// @ts-expect-error Node.js path module available at runtime in vitest

declare const process: { cwd: () => string };

const CORRECT_CHANNEL_ID = 'UCeFRX2ACldJRkNuqKImNbIw';
const CORRECT_CHANNEL_URL = `https://www.youtube.com/channel/${CORRECT_CHANNEL_ID}`;

const FAN_TERMINOLOGY = ['fan', 'fan-made', 'fanpage', 'fan page', 'fan-platform', 'fan platform', 'unofficial', 'community platform'];

function containsFanTerminology(text: string): boolean {
  const lower = text.toLowerCase();
  return FAN_TERMINOLOGY.some((term) => lower.includes(term));
}

function collectTsFiles(dir: string): string[] {
  let results: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(collectTsFiles(full));
    } else if (entry.name.match(/\.(ts|tsx)$/) && !entry.name.includes('.test.')) {
      results.push(full);
    }
  }
  return results;
}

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

describe('No fan/fan-platform terminology in user-facing content', () => {
  it('CHANNEL.name does not contain fan terminology', () => {
    expect(containsFanTerminology(CHANNEL.name)).toBe(false);
  });

  it('CHANNEL.handle does not contain fan terminology', () => {
    expect(containsFanTerminology(CHANNEL.handle)).toBe(false);
  });

  it('CHANNEL.youtubeUrl does not contain fan terminology', () => {
    expect(containsFanTerminology(CHANNEL.youtubeUrl)).toBe(false);
  });

  it('YOUTUBE.channelUrl does not contain fan terminology', () => {
    expect(containsFanTerminology(YOUTUBE.channelUrl)).toBe(false);
  });

  it('YOUTUBE.subscribeUrl does not contain fan terminology', () => {
    expect(containsFanTerminology(YOUTUBE.subscribeUrl)).toBe(false);
  });

  it('no source file contains fan/fan-platform terminology', () => {
    const srcDir = path.resolve(process.cwd(), 'src');
    const files = collectTsFiles(srcDir);
    const violations: Array<{ file: string; line: string }> = [];
    for (const file of files) {
      const content = readFileSync(file, 'utf8');
      const lines = content.split('\n');
      lines.forEach((line: string, index: number) => {
        if (containsFanTerminology(line)) {
          violations.push({ file, line: `${index + 1}: ${line.trim()}` });
        }
      });
    }
    if (violations.length > 0) {
      console.log('Fan terminology violations found:');
      for (const v of violations) {
        console.log(`  ${v.file}${v.line}`);
      }
    }
    expect(violations).toHaveLength(0);
  });
});
