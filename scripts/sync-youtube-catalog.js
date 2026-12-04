#!/usr/bin/env node
/**
 * sync-youtube-catalog.js — Brahmos Gaming 346
 *
 * Build-time synchronization of the COMPLETE public YouTube video catalog using
 * the YouTube Data API v3. Generates apps/web/src/data/catalog.json before the
 * Vite build so the frontend ships a complete, static catalog.
 *
 * Design goals (see docs/YOUTUBE_INTEGRATION.md):
 *  - Retrieve EVERY page of the channel uploads playlist (no hardcoded limit).
 *  - Batch metadata requests via videos.list (<= 50 ids per call).
 *  - Preserve real YouTube metadata only. Never invent data.
 *  - Exclude deleted/private/unavailable/invalid videos.
 *  - Deduplicate by videoId. Sort newest-first by publishedAt.
 *  - Safe + repeatable. On missing key or API failure, keep the existing
 *    verified catalog and exit 0 (build must not break).
 *  - Print a useful sync summary.
 *
 * Required environment variable:
 *   YOUTUBE_API_KEY   A Google Cloud API key with YouTube Data API v3 enabled.
 *
 * The API key is read from the environment ONLY and is never written into the
 * generated catalog or bundled into the frontend.
 */

'use strict';

const fs = require('fs');
const path = require('path');

/**
 * Minimal .env loader (dependency-free).
 * Loads KEY=VALUE lines from the repo-root .env into process.env ONLY when the
 * variable is not already set (so Cloudflare/CI-provided env vars win).
 * The .env file is gitignored and its values are never printed or written out.
 */
function loadDotEnv() {
  const envPath = path.resolve(__dirname, '../.env');
  let raw;
  try {
    raw = fs.readFileSync(envPath, 'utf8');
  } catch {
    return; // no .env file — rely on the ambient environment
  }
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (key && process.env[key] === undefined) process.env[key] = val;
  }
}

loadDotEnv();

const API_KEY = process.env.YOUTUBE_API_KEY || '';
const CHANNEL_ID = process.env.YOUTUBE_CHANNEL_ID || 'UCeFRX2ACldJRkNuqKImNbIw';
const CATALOG_PATH = path.resolve(__dirname, '../apps/web/src/data/catalog.json');
const API_BASE = 'https://www.googleapis.com/youtube/v3';
const VALID_VIDEO_ID = /^[a-zA-Z0-9_-]{11}$/;
const MAX_RESULTS = 50; // API maximum per page for playlistItems.list / videos.list

const CHANNEL_FALLBACK = {
  name: 'Brahmos Gaming346',
  handle: '@brahmosgaming3468',
  youtubeUrl: 'https://www.youtube.com/@brahmosgaming3468',
};

function log(msg) {
  console.log(`[sync-youtube] ${msg}`);
}

function warn(msg) {
  console.warn(`[sync-youtube] ${msg}`);
}

function readExistingCatalog() {
  try {
    return JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
  } catch {
    return null;
  }
}

/**
 * Emit a catalog object in the exact shape the frontend expects and write it
 * to disk. Kept in one place so the schema cannot drift.
 */
function writeCatalog(videos, meta) {
  const catalog = {
    channel: CHANNEL_FALLBACK,
    videos,
    playlists: [],
    _meta: meta,
  };
  fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2) + '\n', 'utf8');
  return catalog;
}

function skip(reason) {
  const existing = readExistingCatalog();
  if (existing && Array.isArray(existing.videos)) {
    log(`Synchronization SKIPPED: ${reason}`);
    log(`Preserved existing verified catalog (${existing.videos.length} videos) at ${CATALOG_PATH}`);
  } else {
    warn(`Synchronization SKIPPED: ${reason}`);
    warn('No existing catalog found to preserve.');
  }
  log('To enable synchronization: set YOUTUBE_API_KEY (see .env.example and docs/YOUTUBE_INTEGRATION.md).');
  process.exit(0);
}

async function apiGet(endpoint, params) {
  const url = new URL(`${API_BASE}/${endpoint}`);
  Object.entries({ ...params, key: API_KEY }).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
  });

  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url.toString(), { headers: { Accept: 'application/json' } });
      const body = await res.json().catch(() => ({}));

      if (!res.ok) {
        const reason = body?.error?.errors?.[0]?.reason || body?.error?.message || `HTTP ${res.status}`;
        const err = new Error(`YouTube API ${endpoint} failed: ${reason}`);
        err.status = res.status;
        err.reason = reason;
        throw err;
      }
      return body;
    } catch (err) {
      lastErr = err;
      // Do not retry on auth / quota / not-found style errors.
      if (err.status && [400, 401, 403, 404].includes(err.status)) throw err;
      if (attempt < 3) {
        const wait = 500 * attempt;
        warn(`Retrying ${endpoint} after ${wait}ms (attempt ${attempt})...`);
        await new Promise((r) => setTimeout(r, wait));
      }
    }
  }
  throw lastErr;
}

async function getUploadsPlaylistId() {
  // Resolve the channel's uploads playlist id via channels.list.
  const data = await apiGet('channels', {
    part: 'contentDetails,snippet',
    id: CHANNEL_ID,
  });
  const item = data?.items?.[0];
  if (!item) throw new Error(`Channel ${CHANNEL_ID} not found.`);
  const uploads = item?.contentDetails?.relatedPlaylists?.uploads;
  if (!uploads) throw new Error(`Channel ${CHANNEL_ID} has no uploads playlist.`);
  return { uploads, snippet: item.snippet };
}

async function getAllUploads(uploadsPlaylistId) {
  // Paginate playlistItems.list until every page is consumed.
  const ids = [];
  const seen = new Set();
  let pageToken;
  let page = 0;

  do {
    page++;
    const data = await apiGet('playlistItems', {
      part: 'contentDetails',
      playlistId: uploadsPlaylistId,
      maxResults: MAX_RESULTS,
      pageToken,
    });

    for (const item of data?.items || []) {
      const vid = item?.contentDetails?.videoId;
      if (vid && !seen.has(vid)) {
        seen.add(vid);
        ids.push(vid);
      }
    }

    pageToken = data?.nextPageToken;
    log(`playlistItems page ${page}: +${(data?.items || []).length} items (total unique: ${ids.length})`);
  } while (pageToken);

  return { ids, pages: page };
}

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function getVideoMetadata(ids) {
  // Batch videos.list in groups of 50. Returns a Map videoId -> metadata.
  const byId = new Map();
  const batches = chunk(ids, MAX_RESULTS);

  for (let i = 0; i < batches.length; i++) {
    const batch = batches[i];
    const data = await apiGet('videos', {
      part: 'snippet,contentDetails,status,liveStreamingDetails',
      id: batch.join(','),
      maxResults: MAX_RESULTS,
    });

    for (const item of data?.items || []) {
      const id = item?.id;
      if (!id) continue;
      const snippet = item.snippet || {};
      const status = item.status || {};
      const contentDetails = item.contentDetails || {};

      // Exclude private / unlisted / deleted / unavailable videos.
      if (status.privacyStatus && status.privacyStatus !== 'public') continue;
      if (status.uploadStatus && status.uploadStatus !== 'processed') continue;
      const title = snippet.title;
      if (!title || title.trim() === '' || title === 'Deleted video' || title === 'Private video') continue;

      const thumb =
        snippet.thumbnails?.maxres?.url ||
        snippet.thumbnails?.standard?.url ||
        snippet.thumbnails?.high?.url ||
        snippet.thumbnails?.medium?.url ||
        snippet.thumbnails?.default?.url ||
        `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

      byId.set(id, {
        videoId: id,
        title,
        description: snippet.description || '',
        thumbnail: thumb,
        publishedAt: snippet.publishedAt || null,
        duration: contentDetails.duration || null, // ISO 8601, e.g. PT1M3S
        playlistIds: [],
        visibility: 'public',
        liveBroadcastContent: snippet.liveBroadcastContent || null,
        liveStreamingDetails: item.liveStreamingDetails || null,
      });
    }
    log(`videos.list batch ${i + 1}/${batches.length}: +${(data?.items || []).length} metadata`);
  }

  return byId;
}

function isValidEntry(v) {
  return (
    v &&
    typeof v.videoId === 'string' &&
    VALID_VIDEO_ID.test(v.videoId) &&
    typeof v.title === 'string' &&
    v.title.trim() !== '' &&
    typeof v.thumbnail === 'string' &&
    v.thumbnail.startsWith('http') &&
    typeof v.publishedAt === 'string' &&
    !Number.isNaN(Date.parse(v.publishedAt))
  );
}

async function main() {
  if (!API_KEY) {
    skip('YOUTUBE_API_KEY is not set.');
  }

  const existing = readExistingCatalog();
  const existingById = new Map(
    (existing?.videos || []).map((v) => [v.videoId, v]),
  );

  log(`Starting synchronization for channel ${CHANNEL_ID}...`);

  const { uploads, snippet } = await getUploadsPlaylistId();
  log(`Resolved uploads playlist: ${uploads}`);
  if (snippet?.title) log(`Channel title: ${snippet.title}`);

  const { ids, pages } = await getAllUploads(uploads);
  log(`Discovered ${ids.length} unique upload ids across ${pages} page(s).`);

  if (ids.length === 0) {
    // Nothing public; keep existing catalog rather than wiping it.
    skip('uploads playlist returned 0 public videos.');
  }

  const byId = await getVideoMetadata(ids);

  // Assemble + validate + dedupe + sort newest-first.
  const collected = [];
  let skippedUnavailable = 0;
  for (const id of ids) {
    const meta = byId.get(id);
    if (!meta || !isValidEntry(meta)) {
      skippedUnavailable++;
      continue;
    }
    collected.push(meta);
  }

  const seen = new Set();
  const deduped = [];
  for (const v of collected) {
    if (seen.has(v.videoId)) continue;
    seen.add(v.videoId);
    deduped.push(v);
  }

  deduped.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  // Summary accounting.
  let newCount = 0;
  let updatedCount = 0;
  for (const v of deduped) {
    const prev = existingById.get(v.videoId);
    if (!prev) newCount++;
    else if (
      prev.title !== v.title ||
      prev.thumbnail !== v.thumbnail ||
      prev.publishedAt !== v.publishedAt
    ) {
      updatedCount++;
    }
  }

  const meta = {
    source: 'youtube-data-api-v3',
    lastSynced: new Date().toISOString(),
    syncMethod: 'playlistItems.list + videos.list (paginated)',
    note:
      `Channel ${CHANNEL_ID}. Retrieved complete uploads playlist across ${pages} page(s). ` +
      `Discovered ${ids.length} ids, ${deduped.length} valid public videos (incl. live broadcast metadata). ` +
      `API key never stored in catalog.`,
  };

  writeCatalog(deduped, meta);

  // ---- Sync summary ----
  log('================ SYNC SUMMARY ================');
  log(`Uploads playlist pages fetched : ${pages}`);
  log(`Total videos discovered        : ${ids.length}`);
  log(`Total valid videos             : ${deduped.length}`);
  log(`Total new videos               : ${newCount}`);
  log(`Total updated videos           : ${updatedCount}`);
  log(`Unavailable/invalid skipped    : ${skippedUnavailable}`);
  log(`Catalog written to             : ${CATALOG_PATH}`);
  log('=============================================');

  if (deduped.length < ids.length) {
    warn(`${ids.length - deduped.length} discovered id(s) were excluded as unavailable/invalid.`);
  }
  process.exit(0);
}

main().catch((err) => {
  // Any unexpected failure must NOT break the production build.
  warn(`Synchronization failed: ${err.message}`);
  const existing = readExistingCatalog();
  if (existing && Array.isArray(existing.videos)) {
    log(`Preserved existing verified catalog (${existing.videos.length} videos).`);
  }
  log('Build will continue with the existing catalog. Configure YOUTUBE_API_KEY to enable sync.');
  process.exit(0);
});