import type { DistrictEnrichment } from '@/types/content';
import { NORTH_BIHAR_ENRICHMENTS } from './northBiharDistricts';
import { REFERENCE_DISTRICT_ENRICHMENTS } from './referenceDistricts';
import { SOUTH_BIHAR_ENRICHMENTS } from './southBiharDistricts';

export const DISTRICT_ENRICHMENTS: Record<string, DistrictEnrichment> = {
  ...REFERENCE_DISTRICT_ENRICHMENTS,
  ...NORTH_BIHAR_ENRICHMENTS,
  ...SOUTH_BIHAR_ENRICHMENTS,
};

export function getDistrictEnrichmentBySlug(slug: string): DistrictEnrichment | undefined {
  return DISTRICT_ENRICHMENTS[slug];
}

export function getDistrictSearchableEnrichmentText(slug: string): string {
  const data = DISTRICT_ENRICHMENTS[slug];
  if (!data) return '';

  const parts: string[] = [];
  for (const f of data.foods) {
    parts.push(f.name.en, f.name.hi, f.shortDescription.en, f.locality.en);
  }
  for (const c of data.culturalTraditions) {
    parts.push(c.name.en, c.name.hi, c.description.en);
  }
  for (const fest of data.festivals) {
    parts.push(fest.name.en, fest.name.hi, fest.description.en);
  }
  for (const h of data.heritageSites) {
    parts.push(h.name.en, h.name.hi, h.description.en);
  }
  for (const s of data.localSpecialties) {
    parts.push(s.name.en, s.name.hi, s.description.en);
  }
  return parts.join(' ').toLowerCase();
}
