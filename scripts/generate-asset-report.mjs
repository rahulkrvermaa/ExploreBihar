import fs from 'node:fs/promises';
import path from 'node:path';

const MANIFEST_PATH = path.resolve(process.cwd(), 'data/asset-manifest.json');
const PUBLIC_ASSETS_DIR = path.resolve(process.cwd(), 'public/assets');

async function getDirSize(dir) {
  let total = 0;
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        total += await getDirSize(full);
      } else {
        const stat = await fs.stat(full);
        total += stat.size;
      }
    }
  } catch {
    // ignore missing
  }
  return total;
}

async function main() {
  const raw = await fs.readFile(MANIFEST_PATH, 'utf8');
  const manifest = JSON.parse(raw);
  const assets = manifest.assets ?? [];

  const verifiedImages = assets.filter(
    (a) => a.type === 'image' && a.verificationStatus === 'verified',
  );
  const verifiedVideos = assets.filter(
    (a) => a.type === 'video' && a.verificationStatus === 'verified',
  );

  const licenseDist = {};
  for (const a of assets) {
    if (a.verificationStatus !== 'verified') continue;
    licenseDist[a.license] = (licenseDist[a.license] ?? 0) + 1;
  }

  const coveredDistricts = new Set(
    assets
      .filter((a) => a.verificationStatus === 'verified' && a.districtId)
      .map((a) => a.districtId),
  );
  const coveredChapters = new Set(
    assets
      .filter((a) => a.verificationStatus === 'verified')
      .flatMap((a) => a.relatedChapters ?? []),
  );

  const totalBytes = await getDirSize(PUBLIC_ASSETS_DIR);

  console.log(
    JSON.stringify(
      {
        verifiedImages: verifiedImages.length,
        verifiedVideos: verifiedVideos.length,
        districtCoverageCount: coveredDistricts.size,
        chapterCoverageCount: coveredChapters.size,
        licenseDistribution: licenseDist,
        totalPublicAssetsBytes: totalBytes,
        totalPublicAssetsMB: Number((totalBytes / (1024 * 1024)).toFixed(2)),
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
