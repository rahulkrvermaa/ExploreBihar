import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import sharp from 'sharp';

const execFileAsync = promisify(execFile);
const MANIFEST_PATH = path.resolve(process.cwd(), 'data/asset-manifest.json');
const RESPONSIVE_WIDTHS = [480, 768, 1280, 1920];

async function optimizeImage(asset) {
  const inputPath = path.resolve(process.cwd(), asset.originalLocalPath);
  const category = asset.category ?? 'heritage';
  const outDir = path.resolve(process.cwd(), 'public/assets/images', category);
  await fs.mkdir(outDir, { recursive: true });

  const image = sharp(inputPath);
  const metadata = await image.metadata();
  const origWidth = metadata.width ?? 1280;
  const origHeight = metadata.height ?? 720;

  const variants = [];
  for (const width of RESPONSIVE_WIDTHS) {
    if (width > origWidth && width > 480) continue; // Avoid upscaling low-resolution images
    const targetWidth = Math.min(width, origWidth);
    const filename = `${asset.id}-${targetWidth}w.webp`;
    const outPath = path.join(outDir, filename);

    const info = await sharp(inputPath)
      .resize({ width: targetWidth, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(outPath);

    variants.push({
      width: info.width,
      height: info.height,
      path: `/assets/images/${category}/${filename}`,
      sizeBytes: info.size,
    });
  }

  // Primary fallback WebP (up to 1280w)
  const primaryFilename = `${asset.id}.webp`;
  const primaryOut = path.join(outDir, primaryFilename);
  const primaryInfo = await sharp(inputPath)
    .resize({ width: Math.min(1280, origWidth), withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(primaryOut);

  asset.localPath = `/assets/images/${category}/${primaryFilename}`;
  asset.dimensions = { width: origWidth, height: origHeight };
  asset.optimizedDimensions = { width: primaryInfo.width, height: primaryInfo.height };
  asset.fileSizeBytes = primaryInfo.size;
  asset.mimeType = 'image/webp';
  asset.responsiveSources = variants;
}

async function optimizeVideo(asset) {
  const inputPath = path.resolve(process.cwd(), asset.originalLocalPath);
  const outDir = path.resolve(process.cwd(), 'public/assets/videos/optimized');
  const posterDir = path.resolve(process.cwd(), 'public/assets/posters');
  await fs.mkdir(outDir, { recursive: true });
  await fs.mkdir(posterDir, { recursive: true });

  const mp4Out = path.join(outDir, `${asset.id}-720p.mp4`);
  const posterOut = path.join(posterDir, `${asset.id}-poster.webp`);

  // Generate muted 720p H.264 MP4
  await execFileAsync('ffmpeg', [
    '-y',
    '-i',
    inputPath,
    '-vf',
    'scale=1280:-2',
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '26',
    '-an',
    '-movflags',
    '+faststart',
    mp4Out,
  ]);

  // Extract poster frame and convert to WebP
  const tempPng = path.join(posterDir, `${asset.id}-poster.png`);
  await execFileAsync('ffmpeg', [
    '-y',
    '-i',
    inputPath,
    '-ss',
    '00:00:01',
    '-vframes',
    '1',
    tempPng,
  ]);
  await sharp(tempPng)
    .resize({ width: 1280, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(posterOut);
  await fs.unlink(tempPng);

  const stat = await fs.stat(mp4Out);
  asset.localPath = `/assets/videos/optimized/${asset.id}-720p.mp4`;
  asset.fileSizeBytes = stat.size;
  asset.mimeType = 'video/mp4';
  asset.videoMeta = {
    ...(asset.videoMeta ?? {}),
    posterPath: `/assets/posters/${asset.id}-poster.webp`,
    codecs: ['avc1.42E01E'],
    resolution: '1280x720',
  };
}

async function main() {
  const raw = await fs.readFile(MANIFEST_PATH, 'utf8');
  const manifest = JSON.parse(raw);
  const assets = manifest.assets ?? [];

  let processed = 0;
  for (const asset of assets) {
    if (!asset.approved || !asset.originalLocalPath) continue;
    if (asset.type === 'image') {
      await optimizeImage(asset);
      processed++;
    } else if (asset.type === 'video') {
      await optimizeVideo(asset);
      processed++;
    }
  }

  manifest.updatedAt = new Date().toISOString();
  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Optimization complete. Processed ${processed} assets.`);
}

if (
  import.meta.url === `file://${process.argv[1]}` ||
  process.argv[1]?.endsWith('optimize-assets.mjs')
) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
