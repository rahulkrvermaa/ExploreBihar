import fs from 'node:fs/promises';
import path from 'node:path';

const MANIFEST_PATH = path.resolve(process.cwd(), 'data/asset-manifest.json');

async function fileExists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const raw = await fs.readFile(MANIFEST_PATH, 'utf8');
  const manifest = JSON.parse(raw);
  const assets = manifest.assets ?? [];
  const errors = [];
  const ids = new Set();

  for (const asset of assets) {
    if (!asset.id) errors.push('Asset missing id');
    if (ids.has(asset.id)) errors.push(`Duplicate asset id: ${asset.id}`);
    ids.add(asset.id);

    if (asset.verificationStatus === 'verified') {
      if (!asset.localPath) {
        errors.push(`Verified asset ${asset.id} missing localPath`);
      } else {
        const publicFile = path.resolve(
          process.cwd(),
          'public',
          asset.localPath.replace(/^\//, ''),
        );
        if (!(await fileExists(publicFile))) {
          errors.push(`Missing local file for ${asset.id}: ${publicFile}`);
        }
      }
      if (!asset.license || !asset.licenseUrl) {
        errors.push(`Verified asset ${asset.id} missing license or licenseUrl`);
      }
      if (!asset.altText?.en || !asset.altText?.hi) {
        errors.push(`Verified asset ${asset.id} missing bilingual altText`);
      }
    }
  }

  if (errors.length > 0) {
    console.error('Asset validation failed:\n' + errors.join('\n'));
    process.exit(1);
  }

  console.log(`Asset validation passed (${assets.length} records checked).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
