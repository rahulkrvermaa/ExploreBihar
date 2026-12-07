import fs from 'node:fs/promises';
import path from 'node:path';
import { createServer } from 'vite';

const MANIFEST_PATH = path.resolve(process.cwd(), 'data/asset-manifest.json');

const PRIORITY_DISTRICTS = [
  'patna',
  'nalanda',
  'gaya',
  'munger',
  'bhagalpur',
  'madhubani',
  'darbhanga',
  'vaishali',
  'rohtas',
  'west-champaran',
  'banka',
  'bhojpur',
];

const VALID_VARIANTS = new Set([
  'mithila-folio',
  'magadha-chronicle',
  'anga-scroll',
  'heritage-ledger',
]);

function assertBilingual(obj, label, errors) {
  if (
    !obj ||
    typeof obj.en !== 'string' ||
    !obj.en.trim() ||
    typeof obj.hi !== 'string' ||
    !obj.hi.trim()
  ) {
    errors.push(`Missing bilingual text for ${label}`);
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
    const [
      { CONTENT_SOURCES },
      { HISTORICAL_EVENTS },
      { CHAPTER_STORIES },
      { DISTRICT_STORIES },
      { CULTURAL_TRADITIONS },
      { HERITAGE_3D_EXPERIENCES },
      { DISTRICTS },
      { CHAPTERS },
      { LANDMARKS },
    ] = await Promise.all([
      server.ssrLoadModule('/src/data/content/sources.ts'),
      server.ssrLoadModule('/src/data/content/timelines.ts'),
      server.ssrLoadModule('/src/data/content/chapters.ts'),
      server.ssrLoadModule('/src/data/content/districts.ts'),
      server.ssrLoadModule('/src/data/content/traditions.ts'),
      server.ssrLoadModule('/src/data/content/experiences3d.ts'),
      server.ssrLoadModule('/src/data/districts.ts'),
      server.ssrLoadModule('/src/data/chapters.ts'),
      server.ssrLoadModule('/src/data/landmarks.ts'),
    ]);

    const sourceIds = new Set(Object.keys(CONTENT_SOURCES));
    const eventIds = new Set();
    const landmarkIds = new Set(LANDMARKS.map((l) => l.id));
    const districtSlugs = new Set(DISTRICTS.map((d) => d.slug));
    const chapterSlugs = new Set(CHAPTERS.map((c) => c.slug));

    for (const [key, src] of Object.entries(CONTENT_SOURCES)) {
      if (src.id !== key) errors.push(`Source key/id mismatch: ${key} !== ${src.id}`);
      if (!src.title || !src.url || !src.institution || !src.supportedClaim) {
        errors.push(`Source ${key} missing title, url, institution, or supportedClaim`);
      }
    }

    for (const ev of HISTORICAL_EVENTS) {
      if (!ev.id) errors.push('HistoricalEvent missing id');
      if (eventIds.has(ev.id)) errors.push(`Duplicate HistoricalEvent id: ${ev.id}`);
      eventIds.add(ev.id);
      assertBilingual(ev.title, `HistoricalEvent(${ev.id}).title`, errors);
      assertBilingual(ev.dateLabel, `HistoricalEvent(${ev.id}).dateLabel`, errors);
      assertBilingual(ev.summary, `HistoricalEvent(${ev.id}).summary`, errors);
      if (typeof ev.yearSortKey !== 'number' || Number.isNaN(ev.yearSortKey)) {
        errors.push(`HistoricalEvent(${ev.id}) invalid yearSortKey`);
      }
      if (!ev.sourceIds?.length) {
        errors.push(`HistoricalEvent(${ev.id}) missing sourceIds`);
      } else {
        for (const sid of ev.sourceIds) {
          if (!sourceIds.has(sid))
            errors.push(`HistoricalEvent(${ev.id}) unknown sourceId: ${sid}`);
        }
      }
    }

    const expIds = new Set(HERITAGE_3D_EXPERIENCES.map((e) => e.id));

    const seenChapterSlugs = new Set();
    for (const ch of CHAPTER_STORIES) {
      if (seenChapterSlugs.has(ch.chapterSlug)) {
        errors.push(`Duplicate ChapterStory slug: ${ch.chapterSlug}`);
      }
      seenChapterSlugs.add(ch.chapterSlug);
      if (!chapterSlugs.has(ch.chapterSlug)) {
        errors.push(`Unknown ChapterStory slug: ${ch.chapterSlug}`);
      }
      assertBilingual(
        ch.openingQuoteOrNote,
        `ChapterStory(${ch.chapterSlug}).openingQuoteOrNote`,
        errors,
      );
      if (!ch.sections?.length) {
        errors.push(`ChapterStory(${ch.chapterSlug}) has no sections`);
      }
      const secIds = new Set();
      for (const sec of ch.sections ?? []) {
        if (secIds.has(sec.id)) {
          errors.push(`ChapterStory(${ch.chapterSlug}) duplicate section id: ${sec.id}`);
        }
        secIds.add(sec.id);
        assertBilingual(
          sec.title,
          `ChapterStory(${ch.chapterSlug}).section(${sec.id}).title`,
          errors,
        );
        assertBilingual(
          sec.body,
          `ChapterStory(${ch.chapterSlug}).section(${sec.id}).body`,
          errors,
        );
        for (const sid of sec.sourceIds ?? []) {
          if (!sourceIds.has(sid)) {
            errors.push(
              `ChapterStory(${ch.chapterSlug}).section(${sec.id}) unknown sourceId: ${sid}`,
            );
          }
        }
        for (const mid of sec.mediaAssetIds ?? []) {
          if (!assetIds.has(mid)) {
            errors.push(
              `ChapterStory(${ch.chapterSlug}).section(${sec.id}) unknown mediaAssetId: ${mid}`,
            );
          }
        }
      }
      for (const eid of ch.timelineEventIds ?? []) {
        if (!eventIds.has(eid))
          errors.push(`ChapterStory(${ch.chapterSlug}) unknown timelineEventId: ${eid}`);
      }
      for (const lid of ch.landmarkIds ?? []) {
        if (!landmarkIds.has(lid))
          errors.push(`ChapterStory(${ch.chapterSlug}) unknown landmarkId: ${lid}`);
      }
      for (const sid of ch.sourceIds ?? []) {
        if (!sourceIds.has(sid))
          errors.push(`ChapterStory(${ch.chapterSlug}) unknown sourceId: ${sid}`);
      }
      if (ch.future3dExperienceId && !expIds.has(ch.future3dExperienceId)) {
        errors.push(
          `ChapterStory(${ch.chapterSlug}) unknown future3dExperienceId: ${ch.future3dExperienceId}`,
        );
      }
    }
    for (const slug of chapterSlugs) {
      if (!seenChapterSlugs.has(slug)) errors.push(`Missing ChapterStory for chapter: ${slug}`);
    }

    const seenDistrictSlugs = new Set();
    for (const ds of DISTRICT_STORIES) {
      if (seenDistrictSlugs.has(ds.slug)) {
        errors.push(`Duplicate DistrictStory slug: ${ds.slug}`);
      }
      seenDistrictSlugs.add(ds.slug);
      if (!districtSlugs.has(ds.slug)) {
        errors.push(`Unknown DistrictStory slug: ${ds.slug}`);
      }
      if (!VALID_VARIANTS.has(ds.regionalVariant)) {
        errors.push(`DistrictStory(${ds.slug}) invalid regionalVariant: ${ds.regionalVariant}`);
      }
      assertBilingual(
        ds.regionalTraditionLabel,
        `DistrictStory(${ds.slug}).regionalTraditionLabel`,
        errors,
      );
      assertBilingual(ds.summary, `DistrictStory(${ds.slug}).summary`, errors);
      assertBilingual(ds.historicalContext, `DistrictStory(${ds.slug}).historicalContext`, errors);
      assertBilingual(
        ds.geographyAndNature,
        `DistrictStory(${ds.slug}).geographyAndNature`,
        errors,
      );
      assertBilingual(ds.livingCulture, `DistrictStory(${ds.slug}).livingCulture`, errors);
      if (!ds.officialWebsiteUrl?.startsWith('https://')) {
        errors.push(
          `DistrictStory(${ds.slug}) invalid officialWebsiteUrl: ${ds.officialWebsiteUrl}`,
        );
      }
      if (PRIORITY_DISTRICTS.includes(ds.slug) && !ds.isPriorityDeepProfile) {
        errors.push(`Priority district ${ds.slug} must have isPriorityDeepProfile === true`);
      }
      for (const eid of ds.timelineEventIds ?? []) {
        if (!eventIds.has(eid))
          errors.push(`DistrictStory(${ds.slug}) unknown timelineEventId: ${eid}`);
      }
      for (const lid of ds.landmarkIds ?? []) {
        if (!landmarkIds.has(lid))
          errors.push(`DistrictStory(${ds.slug}) unknown landmarkId: ${lid}`);
      }
      for (const sid of ds.sourceIds ?? []) {
        if (!sourceIds.has(sid)) errors.push(`DistrictStory(${ds.slug}) unknown sourceId: ${sid}`);
      }
    }
    for (const slug of districtSlugs) {
      if (!seenDistrictSlugs.has(slug)) errors.push(`Missing DistrictStory for district: ${slug}`);
    }

    const traditionIds = new Set();
    for (const tr of CULTURAL_TRADITIONS) {
      if (traditionIds.has(tr.id)) errors.push(`Duplicate CulturalTradition id: ${tr.id}`);
      traditionIds.add(tr.id);
      assertBilingual(tr.name, `CulturalTradition(${tr.id}).name`, errors);
      assertBilingual(tr.region, `CulturalTradition(${tr.id}).region`, errors);
      assertBilingual(tr.summary, `CulturalTradition(${tr.id}).summary`, errors);
      for (const sid of tr.sourceIds ?? []) {
        if (!sourceIds.has(sid))
          errors.push(`CulturalTradition(${tr.id}) unknown sourceId: ${sid}`);
      }
      for (const mid of tr.assetIds ?? []) {
        if (!assetIds.has(mid)) errors.push(`CulturalTradition(${tr.id}) unknown assetId: ${mid}`);
      }
    }

    const seenExpIds = new Set();
    for (const exp of HERITAGE_3D_EXPERIENCES) {
      if (seenExpIds.has(exp.id)) errors.push(`Duplicate Heritage3DExperience id: ${exp.id}`);
      seenExpIds.add(exp.id);
      assertBilingual(exp.title, `Heritage3DExperience(${exp.id}).title`, errors);
      assertBilingual(
        exp.reconstructionLimitations,
        `Heritage3DExperience(${exp.id}).reconstructionLimitations`,
        errors,
      );
      if (exp.previewAssetId && !assetIds.has(exp.previewAssetId)) {
        errors.push(
          `Heritage3DExperience(${exp.id}) unknown previewAssetId: ${exp.previewAssetId}`,
        );
      }
    }

    if (errors.length > 0) {
      console.error(`Content validation failed (${errors.length} error(s)):\n` + errors.join('\n'));
      process.exitCode = 1;
      return;
    }

    console.log(
      `Content validation passed: ${CHAPTER_STORIES.length} chapters, ${DISTRICT_STORIES.length} districts, ${HISTORICAL_EVENTS.length} timeline events, ${CULTURAL_TRADITIONS.length} traditions, ${HERITAGE_3D_EXPERIENCES.length} 3D slots, ${sourceIds.size} sources.`,
    );
  } finally {
    await server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
