import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const USER_AGENT = 'AapanBiharProject/2.0 (https://localhost; educational heritage archive)';
const MANIFEST_PATH = path.resolve(process.cwd(), 'data/asset-manifest.json');
const ORIGINALS_DIR = path.resolve(process.cwd(), 'data/originals');
const ALLOWED_HOSTS = new Set(['upload.wikimedia.org', 'commons.wikimedia.org']);
const MAX_IMAGE_BYTES = 25 * 1024 * 1024;
const MAX_VIDEO_BYTES = 60 * 1024 * 1024;

export function isApprovedUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' && ALLOWED_HOSTS.has(parsed.hostname);
  } catch {
    return false;
  }
}

export function sanitizeFilename(name) {
  return name
    .replace(/[^a-zA-Z0-9._-]/g, '-')
    .replace(/-+/g, '-')
    .toLowerCase();
}

export function verifySignature(buffer, mimeType) {
  if (buffer.length < 4) return false;
  if (mimeType?.startsWith('image/jpeg')) {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType?.startsWith('image/png')) {
    return buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
  }
  if (mimeType?.startsWith('video/webm')) {
    return buffer[0] === 0x1a && buffer[1] === 0x45 && buffer[2] === 0xdf && buffer[3] === 0xa3;
  }
  return true;
}

async function downloadWithRetry(url, retries = 3, delayMs = 2000) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    if ((res.status === 429 || res.status >= 500) && attempt < retries) {
      await new Promise((r) => setTimeout(r, delayMs * Math.pow(2, attempt)));
      continue;
    }
    throw new Error(`HTTP ${res.status} downloading ${url}`);
  }
}

async function main() {
  const raw = await fs.readFile(MANIFEST_PATH, 'utf8');
  const manifest = JSON.parse(raw);
  const assets = manifest.assets ?? [];

  await fs.mkdir(ORIGINALS_DIR, { recursive: true });
  let downloaded = 0;

  for (const asset of assets) {
    if (!asset.approved || !asset.originalDownloadUrl) continue;
    if (!isApprovedUrl(asset.originalDownloadUrl)) {
      throw new Error(
        `Rejected unapproved download URL for ${asset.id}: ${asset.originalDownloadUrl}`,
      );
    }

    const ext = path.extname(new URL(asset.originalDownloadUrl).pathname) || '.jpg';
    const targetFile = path.join(ORIGINALS_DIR, sanitizeFilename(`${asset.id}${ext}`));

    let buffer;
    try {
      buffer = await fs.readFile(targetFile);
    } catch {
      buffer = await downloadWithRetry(asset.originalDownloadUrl);
      const maxBytes = asset.type === 'video' ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
      if (buffer.length > maxBytes) {
        throw new Error(`Asset ${asset.id} exceeds max size (${buffer.length} > ${maxBytes})`);
      }
      if (!verifySignature(buffer, asset.mimeType)) {
        throw new Error(`Signature verification failed for ${asset.id}`);
      }
      await fs.writeFile(targetFile, buffer);
      downloaded++;
      await new Promise((r) => setTimeout(r, 1200));
    }

    asset.originalLocalPath = path.relative(process.cwd(), targetFile).replace(/\\/g, '/');
    asset.sha256 = crypto.createHash('sha256').update(buffer).digest('hex');
    asset.downloadDate = asset.downloadDate ?? new Date().toISOString().slice(0, 10);
  }

  manifest.updatedAt = new Date().toISOString();
  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Download complete. Newly downloaded: ${downloaded}.`);
}

if (
  import.meta.url === `file://${process.argv[1]}` ||
  process.argv[1]?.endsWith('download-assets.mjs')
) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
