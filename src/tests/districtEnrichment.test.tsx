import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import { describe, expect, it } from 'vitest';
import i18n from '@/i18n/config';
import { getAssetById } from '@/data/assets';
import { DISTRICT_ENRICHMENTS } from '@/data/content/enrichment';
import { CONTENT_SOURCES } from '@/data/content/sources';
import { DISTRICTS, searchDistricts } from '@/data/districts';
import DistrictDetailPage from '@/pages/DistrictDetailPage';

describe('All 38 District Profiles — Data Integrity, Search & UI', () => {
  it('has exactly 38 unique district enrichments matching DISTRICTS', () => {
    expect(DISTRICTS).toHaveLength(38);
    expect(Object.keys(DISTRICT_ENRICHMENTS)).toHaveLength(38);

    for (const d of DISTRICTS) {
      const enrich = DISTRICT_ENRICHMENTS[d.slug];
      expect(enrich, `Missing enrichment for ${d.slug}`).toBeDefined();
      expect(enrich!.foods.length).toBeGreaterThanOrEqual(1);
      expect(enrich!.culturalTraditions.length).toBeGreaterThanOrEqual(1);
      expect(enrich!.festivals.length).toBeGreaterThanOrEqual(1);
      expect(enrich!.heritageSites.length).toBeGreaterThanOrEqual(1);
      expect(enrich!.localSpecialties.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('enforces unique content IDs, bilingual fields, valid sources, and valid assets', () => {
    const seenIds = new Set<string>();

    for (const enrich of Object.values(DISTRICT_ENRICHMENTS)) {
      const allItems = [
        ...enrich.foods,
        ...enrich.culturalTraditions,
        ...enrich.festivals,
        ...enrich.heritageSites,
        ...enrich.localSpecialties,
      ];

      for (const item of allItems) {
        expect(seenIds.has(item.id), `Duplicate content ID: ${item.id}`).toBe(false);
        seenIds.add(item.id);

        expect(item.name.en.trim().length).toBeGreaterThan(0);
        expect(item.name.hi.trim().length).toBeGreaterThan(0);

        expect(item.sourceIds.length).toBeGreaterThanOrEqual(1);
        for (const srcId of item.sourceIds) {
          expect(CONTENT_SOURCES[srcId], `Unknown sourceId ${srcId} in ${item.id}`).toBeDefined();
        }

        if ('assetId' in item && item.assetId) {
          expect(
            getAssetById(item.assetId),
            `Unknown assetId ${item.assetId} in ${item.id}`,
          ).toBeDefined();
        }
      }

      // Ensure foods have no unrelated images and section images are not repeated within a district
      const usedSectionAssets = new Set<string>();
      for (const food of enrich.foods) {
        expect(food.assetId).toBeUndefined();
      }
      for (const entry of [...enrich.culturalTraditions, ...enrich.festivals, ...enrich.heritageSites]) {
        if (entry.assetId) {
          expect(
            usedSectionAssets.has(entry.assetId),
            `Duplicate assetId ${entry.assetId} in district ${enrich.slug}`,
          ).toBe(false);
          usedSectionAssets.add(entry.assetId);
        }
      }
    }
  });

  it('supports searching districts by food, festival, heritage, and culture', () => {
    expect(searchDistricts('Maner Laddu').some((d) => d.slug === 'patna')).toBe(true);
    expect(searchDistricts('Tilkut').some((d) => d.slug === 'gaya')).toBe(true);
    expect(searchDistricts('Silao Khaja').some((d) => d.slug === 'nalanda')).toBe(true);
    expect(searchDistricts('Shahi Litchi').some((d) => d.slug === 'muzaffarpur')).toBe(true);
    expect(searchDistricts('Jardalu').some((d) => d.slug === 'bhagalpur')).toBe(true);
    expect(searchDistricts('Katyayani').some((d) => d.slug === 'khagaria')).toBe(true);
  });

  it('renders sticky section navigation and all enhanced cultural sections on DistrictDetailPage', () => {
    render(
      <I18nextProvider i18n={i18n}>
        <MemoryRouter initialEntries={['/districts/patna']}>
          <Routes>
            <Route path="/districts/:slug" element={<DistrictDetailPage />} />
          </Routes>
        </MemoryRouter>
      </I18nextProvider>,
    );

    expect(
      screen.getByRole('navigation', { name: /District section navigation/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('प्रसिद्ध व्यंजन एवं स्थानीय स्वाद')).toBeInTheDocument();
    expect(screen.getByText('लोक संस्कृति एवं परंपराएँ')).toBeInTheDocument();
    expect(screen.getByText('पर्व एवं स्थानीय मेले')).toBeInTheDocument();
    expect(screen.getByText('ऐतिहासिक एवं आध्यात्मिक धरोहर')).toBeInTheDocument();
    expect(screen.getByText('जिले की विशेष पहचान')).toBeInTheDocument();
    expect(screen.getByText(/Maner Laddu/i)).toBeInTheDocument();
  });
});
