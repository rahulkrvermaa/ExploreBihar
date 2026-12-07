import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';

const MANIFEST_PATH = path.resolve(process.cwd(), 'data/asset-manifest.json');
const VALID_PUBLICATION_STATUSES = new Set([
  'candidate',
  'awaiting-permission',
  'verified',
  'available',
  'unavailable',
  'failed-validation',
]);

async function verifyModelFile(modelPath, expectedSha256, isPrivate, label, errors) {
  const isSplat =
    modelPath.endsWith('.compressed.ply') ||
    modelPath.endsWith('.ply') ||
    modelPath.endsWith('.splat');
  const allowedPrefix = isPrivate
    ? '/private-assets/'
    : isSplat
      ? '/assets/splats/'
      : '/assets/models/';
  const isGlb = modelPath.endsWith('.glb') || modelPath.endsWith('.gltf');
  if (!modelPath.startsWith(allowedPrefix) || (!isGlb && !isSplat)) {
    errors.push(`${label}: invalid modelPath "${modelPath}" (expected prefix ${allowedPrefix})`);
    return;
  }

  const diskPath = isPrivate
    ? path.resolve(process.cwd(), modelPath.replace(/^\//, ''))
    : path.resolve(process.cwd(), 'public', modelPath.replace(/^\//, ''));

  let buf;
  try {
    buf = await fs.readFile(diskPath);
  } catch {
    if (isPrivate) {
      // Private assets are gitignored and local-only; warn if missing on CI, fail if explicitly enabled
      if (process.env.BIHARVERSE_PRIVATE_ASSETS === 'true') {
        errors.push(`${label}: missing private model file at ${diskPath}`);
      }
      return;
    }
    errors.push(`${label}: missing public model file at ${diskPath}`);
    return;
  }

  if (modelPath.endsWith('.glb')) {
    if (buf.length < 12 || buf.readUInt32LE(0) !== 0x46546c67) {
      errors.push(`${label}: ${modelPath} failed glTF 2.0 binary magic header check`);
    }
  } else if (modelPath.endsWith('.ply')) {
    if (buf.length < 4 || buf.subarray(0, 3).toString('ascii') !== 'ply') {
      errors.push(`${label}: ${modelPath} failed PLY header check`);
    }
  }
  if (!expectedSha256) {
    errors.push(`${label}: model missing modelChecksumSha256`);
  } else {
    const actualSha = crypto.createHash('sha256').update(buf).digest('hex');
    if (actualSha !== expectedSha256) {
      errors.push(`${label}: SHA-256 mismatch (expected ${expectedSha256}, got ${actualSha})`);
    }
  }
}

async function main() {
  const manifestRaw = await fs.readFile(MANIFEST_PATH, 'utf8');
  const manifest = JSON.parse(manifestRaw);
  const assetIds = new Set((manifest.assets ?? []).map((a) => a.id));

  const server = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  const errors = [];

  try {
    const [{ HERITAGE_3D_EXPERIENCES }, { SYNTHETIC_TEST_FIXTURE_EXPERIENCE }, { LANDMARKS }] =
      await Promise.all([
        server.ssrLoadModule('/src/data/content/experiences3d.ts'),
        server.ssrLoadModule('/src/features/heritage3d/fixtures/syntheticTestFixture.ts'),
        server.ssrLoadModule('/src/data/landmarks.ts'),
      ]);

    const landmarkIds = new Set(LANDMARKS.map((l) => l.id));
    const seenIds = new Set();

    for (const exp of HERITAGE_3D_EXPERIENCES) {
      if (seenIds.has(exp.id)) errors.push(`Duplicate 3D experience id: ${exp.id}`);
      seenIds.add(exp.id);

      if (!exp.title?.en || !exp.title?.hi || !exp.description?.en || !exp.description?.hi) {
        errors.push(`3D experience ${exp.id} missing bilingual title or description`);
      }
      if (!VALID_PUBLICATION_STATUSES.has(exp.publicationStatus)) {
        errors.push(`3D experience ${exp.id} invalid publicationStatus: ${exp.publicationStatus}`);
      }
      if (!exp.license || !exp.licenseUrl || !exp.creator || !exp.modelSource || !exp.attribution) {
        errors.push(`3D experience ${exp.id} missing required attribution or license metadata`);
      }
      if (exp.previewAssetId && !assetIds.has(exp.previewAssetId)) {
        errors.push(`3D experience ${exp.id} unknown previewAssetId: ${exp.previewAssetId}`);
      }
      if (exp.landmarkId.startsWith('lm-') && !landmarkIds.has(exp.landmarkId)) {
        errors.push(`3D experience ${exp.id} unknown landmarkId: ${exp.landmarkId}`);
      }
      if (exp.verificationStatus === 'synthetic_test_fixture') {
        errors.push(`Synthetic test fixture ${exp.id} must NOT appear in HERITAGE_3D_EXPERIENCES`);
      }

      const isPublished =
        exp.publicationStatus === 'available' || exp.publicationStatus === 'verified';
      if (isPublished && exp.permissionStatus !== 'approved') {
        errors.push(
          `3D experience ${exp.id} is ${exp.publicationStatus} without approved permissionStatus`,
        );
      }
      if (!exp.developmentOnly && isPublished && !exp.publicDistributionAllowed) {
        errors.push(`Public 3D experience ${exp.id} requires publicDistributionAllowed === true`);
      }
      if (exp.permissionStatus !== 'approved' && exp.modelPath) {
        errors.push(
          `3D experience ${exp.id} hosts modelPath "${exp.modelPath}" without approved permission`,
        );
      }
      if (exp.modelPath) {
        await verifyModelFile(
          exp.modelPath,
          exp.modelChecksumSha256,
          exp.developmentOnly,
          `3D(${exp.id})`,
          errors,
        );
      }
    }

    if (SYNTHETIC_TEST_FIXTURE_EXPERIENCE.modelPath) {
      await verifyModelFile(
        SYNTHETIC_TEST_FIXTURE_EXPERIENCE.modelPath,
        SYNTHETIC_TEST_FIXTURE_EXPERIENCE.modelChecksumSha256,
        true,
        'SyntheticFixture',
        errors,
      );
    }

    if (errors.length > 0) {
      console.error(`Model validation failed (${errors.length} error(s)):\n` + errors.join('\n'));
      process.exitCode = 1;
      return;
    }

    const privateReadyCount = HERITAGE_3D_EXPERIENCES.filter(
      (e) => e.developmentOnly && e.publicationStatus === 'available',
    ).length;
    console.log(
      `Model validation passed: ${HERITAGE_3D_EXPERIENCES.length} registry entries (${privateReadyCount} private-dev available, ${HERITAGE_3D_EXPERIENCES.length - privateReadyCount} gated/unavailable) + 1 isolated synthetic fixture.`,
    );
  } finally {
    await server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
