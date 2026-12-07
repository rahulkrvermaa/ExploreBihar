import fs from 'node:fs/promises';
import path from 'node:path';

const USER_AGENT = 'AapanBiharProject/2.0 (https://localhost; educational heritage archive)';
const MANIFEST_PATH = path.resolve(process.cwd(), 'data/asset-manifest.json');

const APPROVED_LICENSE_PATTERNS = [
  /^cc0/i,
  /^public domain/i,
  /^pd/i,
  /^cc[- ]by([- ]sa)?\s*[0-9.]+/i,
];

const REJECTED_LICENSE_PATTERNS = [/nc/i, /nd/i, /copyright/i, /all rights reserved/i];

export function isSupportedLicense(licenseName) {
  if (!licenseName || typeof licenseName !== 'string') return false;
  const trimmed = licenseName.trim();
  if (REJECTED_LICENSE_PATTERNS.some((rx) => rx.test(trimmed))) return false;
  return APPROVED_LICENSE_PATTERNS.some((rx) => rx.test(trimmed));
}

function stripHtml(raw) {
  if (!raw) return '';
  return String(raw)
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchWithRetry(url, retries = 3, delayMs = 1500) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': USER_AGENT } });
    if (res.ok) return res.json();
    if ((res.status === 429 || res.status >= 500) && attempt < retries) {
      await new Promise((r) => setTimeout(r, delayMs * Math.pow(2, attempt)));
      continue;
    }
    throw new Error(`Wikimedia API HTTP ${res.status} for ${url}`);
  }
}

export async function searchWikimediaFiles(query, limit = 5) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query' +
    `&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(query)}` +
    `&gsrlimit=${limit}&prop=imageinfo` +
    '&iiprop=url|extmetadata|size|mime&format=json';

  const data = await fetchWithRetry(url);
  const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
  const results = [];

  for (const page of pages) {
    const info = page?.imageinfo?.[0];
    if (!info) continue;
    const meta = info.extmetadata ?? {};
    const license = stripHtml(meta.LicenseShortName?.value);
    if (!isSupportedLicense(license)) continue;

    results.push({
      fileTitle: page.title,
      originalFileDescriptionUrl: info.descriptionurl ?? null,
      originalDownloadUrl: info.url ?? null,
      creator: stripHtml(meta.Artist?.value) || 'Wikimedia Commons Contributor',
      copyrightHolder: stripHtml(meta.Artist?.value) || 'Wikimedia Commons Contributor',
      license,
      licenseUrl: meta.LicenseUrl?.value ?? null,
      dimensions:
        info.width && info.height
          ? { width: Number(info.width), height: Number(info.height) }
          : null,
      fileSizeBytes: info.size ? Number(info.size) : null,
      mimeType: info.mime ?? null,
      description: stripHtml(meta.ImageDescription?.value),
    });
  }

  return results;
}

async function main() {
  const args = process.argv.slice(2);
  const queries =
    args.length > 0
      ? args
      : [
          'Ganga river Patna Bihar',
          'Rajgir Bihar hills',
          'Vikramshila ruins Bhagalpur',
          'Vaishali Ashoka Pillar Bihar',
          'Munger Fort Bihar',
          'Takht Sri Patna Sahib',
          'Valmiki Tiger Reserve Bihar',
          'Mandar Hill Banka Bihar',
          'Kakolat waterfall Nawada',
          'Chhath Puja Bihar',
          'Manjusha art Bhagalpur',
          'Tikuli art Patna',
          'Sujani embroidery Bihar',
        ];

  let existing = { version: '2.0', updatedAt: new Date().toISOString(), candidates: [] };
  try {
    const raw = await fs.readFile(MANIFEST_PATH, 'utf8');
    existing = JSON.parse(raw);
  } catch {
    // Fresh manifest
  }

  const seenUrls = new Set(existing.candidates.map((c) => c.originalDownloadUrl));
  let added = 0;

  for (const q of queries) {
    try {
      const items = await searchWikimediaFiles(q, 3);
      for (const item of items) {
        if (!item.originalDownloadUrl || seenUrls.has(item.originalDownloadUrl)) continue;
        seenUrls.add(item.originalDownloadUrl);
        existing.candidates.push({
          query: q,
          approved: false,
          ...item,
          discoveredAt: new Date().toISOString(),
        });
        added++;
      }
      await new Promise((r) => setTimeout(r, 800));
    } catch (err) {
      console.warn(`Discovery skipped for "${q}": ${err.message}`);
    }
  }

  existing.updatedAt = new Date().toISOString();
  await fs.mkdir(path.dirname(MANIFEST_PATH), { recursive: true });
  await fs.writeFile(MANIFEST_PATH, JSON.stringify(existing, null, 2) + '\n', 'utf8');
  console.log(
    `Discovery complete. Added ${added} new candidates. Total: ${existing.candidates.length}`,
  );
}

if (
  import.meta.url === `file://${process.argv[1]}` ||
  process.argv[1]?.endsWith('discover-assets.mjs')
) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
