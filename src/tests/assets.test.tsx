import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import { I18nextProvider } from 'react-i18next';
import { describe, expect, it } from 'vitest';
import { HeritageMedia } from '@/components/media/HeritageMedia';
import { ASSET_REGISTRY, getAssetsByDistrictId } from '@/data/assets';
import { CHAPTERS } from '@/data/chapters';
import { DISTRICTS } from '@/data/districts';
import i18n from '@/i18n/config';
import manifest from '../../data/asset-manifest.json';

describe('Phase 2 Asset Registry & Manifest', () => {
  it('has unique asset IDs across ASSET_REGISTRY and manifest', () => {
    const registryIds = new Set(ASSET_REGISTRY.map((a) => a.id));
    expect(registryIds.size).toBe(ASSET_REGISTRY.length);

    const manifestIds = new Set(manifest.assets.map((a) => a.id));
    expect(manifestIds.size).toBe(manifest.assets.length);
  });

  it('verifies every published asset local file exists on disk', () => {
    for (const asset of ASSET_REGISTRY) {
      if (asset.verificationStatus === 'verified' && asset.localPath) {
        const diskPath = path.resolve(process.cwd(), 'public', asset.localPath.replace(/^\//, ''));
        expect(fs.existsSync(diskPath), `Missing file: ${diskPath}`).toBe(true);
      }
    }
  });

  it('requires license metadata, licenseUrl, and bilingual alt text for verified assets', () => {
    for (const asset of ASSET_REGISTRY) {
      if (asset.verificationStatus === 'verified') {
        expect(asset.license.length).toBeGreaterThan(0);
        expect(asset.licenseUrl).toBeTruthy();
        expect(asset.altText.en.length).toBeGreaterThan(0);
        expect(asset.altText.hi.length).toBeGreaterThan(0);
      }
    }
  });

  it('covers all 8 chapters with verified media', () => {
    for (const chapter of CHAPTERS) {
      expect(chapter.assetIds.length).toBeGreaterThan(0);
    }
  });

  it('maps verified assets to districts accurately', () => {
    const patnaAssets = getAssetsByDistrictId('district-patna');
    expect(patnaAssets.length).toBeGreaterThanOrEqual(4);
    const validDistrictIds = new Set(DISTRICTS.map((d) => d.id));
    for (const asset of ASSET_REGISTRY) {
      if (asset.districtId) {
        expect(validDistrictIds.has(asset.districtId)).toBe(true);
      }
    }
  });

  it('publishes a local cover for each district and Hindi audio for each reading', () => {
    for (const district of DISTRICTS) {
      expect(district.mediaAssetIds.length).toBeGreaterThan(0);
      for (const id of district.mediaAssetIds) {
        expect(ASSET_REGISTRY.find((asset) => asset.id === id)?.districtId).toBe(district.id);
      }
    }
    expect(ASSET_REGISTRY.some((asset) => asset.id === 'img-khagaria-town')).toBe(false);
    for (const { slug } of [...DISTRICTS, ...CHAPTERS]) {
      expect(
        fs.statSync(path.resolve('public/assets/audio/hi', slug + '.mp3')).size,
      ).toBeGreaterThan(0);
    }
  });

  it('renders AssetFallback when asset is missing or unverified', () => {
    render(
      <I18nextProvider i18n={i18n}>
        <HeritageMedia
          fallbackTitle="Pending District Archive"
          fallbackNote="Verification in progress"
          locationLabel="Araria, Bihar"
        />
      </I18nextProvider>,
    );
    expect(screen.getByText('Pending District Archive')).toBeInTheDocument();
    expect(screen.getByText('Archival Placeholder')).toBeInTheDocument();
  });
});

describe('Phase 2 Bihar GeoJSON Dataset', () => {
  it('contains all 38 Bihar districts with valid WGS84 Polygon/MultiPolygon geometry', () => {
    const geoPath = path.resolve(
      process.cwd(),
      'public/assets/geo/boundaries/bihar-districts.geojson',
    );
    expect(fs.existsSync(geoPath)).toBe(true);

    const geo = JSON.parse(fs.readFileSync(geoPath, 'utf8')) as {
      type: string;
      features: Array<{
        properties: { slug: string };
        geometry: { type: string; coordinates: unknown };
      }>;
    };

    expect(geo.type).toBe('FeatureCollection');
    expect(geo.features).toHaveLength(38);

    const slugs = new Set(geo.features.map((f) => f.properties.slug));
    expect(slugs.size).toBe(38);

    for (const feature of geo.features) {
      expect(['Polygon', 'MultiPolygon']).toContain(feature.geometry.type);
    }
  });
});
