import { describe, expect, it } from 'vitest';
import { CHAPTERS } from '@/data/chapters';
import { DISTRICTS, getDistrictBySlug, searchDistricts } from '@/data/districts';

describe('BiharVerse District Registry', () => {
  it('contains all 38 official districts of Bihar', () => {
    expect(DISTRICTS).toHaveLength(38);
  });

  it('has unique slugs and unique IDs for every district', () => {
    const slugs = new Set(DISTRICTS.map((d) => d.slug));
    const ids = new Set(DISTRICTS.map((d) => d.id));
    expect(slugs.size).toBe(38);
    expect(ids.size).toBe(38);
  });

  it('provides both English and Hindi official names for every district', () => {
    for (const district of DISTRICTS) {
      expect(district.name.en.trim().length).toBeGreaterThan(0);
      expect(district.name.hi.trim().length).toBeGreaterThan(0);
      expect(district.sources.length).toBeGreaterThan(0);
    }
  });

  it('supports searching districts in English and Hindi', () => {
    const englishMatch = searchDistricts('Nalanda');
    expect(englishMatch).toHaveLength(1);
    expect(englishMatch[0]?.slug).toBe('nalanda');

    const hindiMatch = searchDistricts('पटना');
    expect(hindiMatch).toHaveLength(1);
    expect(hindiMatch[0]?.slug).toBe('patna');

    const hqMatch = searchDistricts('Motihari');
    expect(hqMatch).toHaveLength(1);
    expect(hqMatch[0]?.slug).toBe('east-champaran');
  });

  it('resolves valid district slugs and returns undefined for invalid ones', () => {
    expect(getDistrictBySlug('gaya')?.name.en).toBe('Gaya Ji');
    expect(getDistrictBySlug('non-existent-district')).toBeUndefined();
  });

  it('defines all 8 thematic chapters', () => {
    expect(CHAPTERS).toHaveLength(8);
  });
});
