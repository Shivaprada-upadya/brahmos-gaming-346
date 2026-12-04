// Catalog validation script — Brahmos Gaming 346
// Phase 2 deliverable. Validates apps/web/src/data/catalog.json.

const fs = require('fs');
const path = require('path');

const catalogPath = path.resolve(__dirname, '../apps/web/src/data/catalog.json');

function fail(msg) {
  console.error(`VALIDATION ERROR: ${msg}`);
  process.exit(1);
}

let catalog;
try {
  catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
} catch (err) {
  fail(`Could not read or parse catalog.json: ${err.message}`);
}

const errors = [];

if (!catalog || typeof catalog !== 'object') {
  fail('Catalog must be a JSON object');
}

if (!catalog.channel || !catalog.channel.handle || !catalog.channel.youtubeUrl) {
  errors.push('Channel missing handle or youtubeUrl');
}

if (!Array.isArray(catalog.videos)) {
  fail('Catalog videos must be an array');
}

const seenIds = new Set();
const requiredVideoFields = ['videoId', 'title', 'description', 'thumbnail', 'publishedAt', 'playlistIds', 'visibility'];

catalog.videos.forEach((video, i) => {
  const prefix = `video[${i}]`;
  requiredVideoFields.forEach((field) => {
    if (!(field in video)) {
      errors.push(`${prefix}: missing required field '${field}'`);
    }
  });

  const videoId = video.videoId;
  if (typeof videoId !== 'string' || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
    errors.push(`${prefix}: invalid videoId '${videoId}' (must be 11 chars)`);
  } else if (seenIds.has(videoId)) {
    errors.push(`${prefix}: duplicate videoId '${videoId}'`);
  } else {
    seenIds.add(videoId);
  }

  if (video.publishedAt && isNaN(Date.parse(video.publishedAt))) {
    errors.push(`${prefix}: invalid publishedAt '${video.publishedAt}' (not ISO 8601)`);
  }

  if (video.visibility && !['public', 'private', 'unlisted'].includes(video.visibility)) {
    errors.push(`${prefix}: invalid visibility '${video.visibility}'`);
  }

  if (video.liveBroadcastContent && !['live', 'none', 'upcoming', 'completed'].includes(video.liveBroadcastContent)) {
    errors.push(`${prefix}: invalid liveBroadcastContent '${video.liveBroadcastContent}'`);
  }

  const ls = video.liveStreamingDetails;
  if (ls && typeof ls === 'object') {
    for (const field of ['scheduledStartTime', 'actualStartTime', 'actualEndTime']) {
      if (ls[field] && isNaN(Date.parse(ls[field]))) {
        errors.push(`${prefix}: invalid liveStreamingDetails.${field} '${ls[field]}' (not ISO 8601)`);
      }
    }
  }

  if (!Array.isArray(video.playlistIds)) {
    errors.push(`${prefix}: playlistIds must be an array`);
  }
});

if (errors.length > 0) {
  errors.forEach((e) => console.error(e));
  process.exit(1);
}

console.log(`Catalog validation passed: ${catalog.videos.length} videos, channel handle ${catalog.channel.handle}`);
process.exit(0);