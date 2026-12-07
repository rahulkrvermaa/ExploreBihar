import fs from 'node:fs';
import path from 'node:path';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nextProvider } from 'react-i18next';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/app/providers';
import { AppRoutes } from '@/app/router';
import { BIHAR_OUTLINE_PATHS } from '@/data/biharOutlineSvg';
import { DISTRICTS } from '@/data/districts';
import { getLandmarksByCategory, LANDMARKS } from '@/data/landmarks';
import { AtlasControls } from '@/features/map/components/AtlasControls';
import { AtlasPreviewSection } from '@/features/map/components/AtlasPreviewSection';
import { MapFallback } from '@/features/map/components/MapFallback';
import { validateDistrictGeoJSON } from '@/features/map/utils/validateGeoData';
import i18n from '@/i18n/config';

describe('Phase 4 Geographic Data & Landmarks', () => {
  it('validates the 38-district Bihar GeoJSON and detects invalid geometry', () => {
    const geoPath = path.resolve(
      process.cwd(),
      'public/assets/geo/boundaries/bihar-districts.geojson',
    );
    const raw = JSON.parse(fs.readFileSync(geoPath, 'utf8'));
    const validResult = validateDistrictGeoJSON(raw);
    expect(validResult.valid).toBe(true);
    expect(validResult.districtCount).toBe(38);
    expect(validResult.errors).toEqual([]);

    const invalidResult = validateDistrictGeoJSON({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: { slug: 'patna' },
          geometry: { type: 'Point', coordinates: [85.1, 25.6] },
        },
      ],
    });
    expect(invalidResult.valid).toBe(false);
    expect(invalidResult.errors.length).toBeGreaterThan(0);
  });

  it('derives static homepage outline SVG for all 38 districts', () => {
    expect(BIHAR_OUTLINE_PATHS).toHaveLength(38);
  });

  it('validates all 10 landmarks have verified Bihar WGS84 coordinates and valid district links', () => {
    expect(LANDMARKS).toHaveLength(10);
    const districtSlugs = new Set(DISTRICTS.map((d) => d.slug));

    for (const lm of LANDMARKS) {
      expect(lm.coordinateVerificationStatus).toBe('verified');
      expect(lm.longitude).toBeGreaterThanOrEqual(83);
      expect(lm.longitude).toBeLessThanOrEqual(89);
      expect(lm.latitude).toBeGreaterThanOrEqual(24);
      expect(lm.latitude).toBeLessThanOrEqual(28);
      expect(districtSlugs.has(lm.districtSlug)).toBe(true);
      expect(lm.name.en.length).toBeGreaterThan(0);
      expect(lm.name.hi.length).toBeGreaterThan(0);
    }

    expect(getLandmarksByCategory('nature').length).toBe(2);
    expect(getLandmarksByCategory('all').length).toBe(10);
  });
});

describe('Phase 4 Atlas Components & Routing', () => {
  it('renders AtlasPreviewSection with GeoJSON-derived outline and link to /atlas', () => {
    render(
      <I18nextProvider i18n={i18n}>
        <MemoryRouter>
          <AtlasPreviewSection />
        </MemoryRouter>
      </I18nextProvider>,
    );

    expect(screen.getByText(/One Bihar\. Thirty-eight districts\./i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore the Heritage Atlas/i })).toHaveAttribute(
      'href',
      '/atlas',
    );
  });

  it('renders AtlasControls with bilingual search, category filters, and terrain toggle', async () => {
    const user = userEvent.setup();
    const onSelectDistrict = vi.fn();
    const onCategoryChange = vi.fn();
    const onModeChange = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <AtlasControls
          mode="atlas"
          onModeChange={onModeChange}
          category="all"
          onCategoryChange={onCategoryChange}
          onSelectDistrict={onSelectDistrict}
          onZoomIn={vi.fn()}
          onZoomOut={vi.fn()}
          onResetView={vi.fn()}
          terrainError={null}
        />
      </I18nextProvider>,
    );

    const searchInput = screen.getByLabelText(/Search Bihar districts/i);
    await user.type(searchInput, 'पटना');
    const patnaOption = await screen.findByRole('button', { name: /पटना/i });
    await user.click(patnaOption);
    expect(onSelectDistrict).toHaveBeenCalledWith('patna');

    await user.click(screen.getByRole('button', { name: /Nature/i }));
    expect(onCategoryChange).toHaveBeenCalledWith('nature');

    await user.click(screen.getByRole('button', { name: /Terrain View/i }));
    expect(onModeChange).toHaveBeenCalledWith('terrain');
  });

  it('renders MapFallback with all 38 selectable districts when WebGL is unavailable', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <MemoryRouter>
          <MapFallback selectedDistrictSlug={null} onSelectDistrict={onSelect} />
        </MemoryRouter>
      </I18nextProvider>,
    );

    expect(screen.getByText(/Static Geographic Atlas Fallback/i)).toBeInTheDocument();
    const nalandaBtn = screen.getByRole('button', { name: 'Nalanda' });
    await user.click(nalandaBtn);
    expect(onSelect).toHaveBeenCalledWith('nalanda');
  });

  it('resolves /atlas?district=nalanda and handles invalid district query gracefully', async () => {
    render(
      <AppProviders>
        <MemoryRouter initialEntries={['/atlas?district=nalanda']}>
          <AppRoutes />
        </MemoryRouter>
      </AppProviders>,
    );

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: /Aapan Bihar Heritage Atlas/i }),
      ).toBeInTheDocument();
      expect(screen.getAllByText('Nalanda').length).toBeGreaterThan(0);
    });

    render(
      <AppProviders>
        <MemoryRouter initialEntries={['/atlas?district=invalid-place']}>
          <AppRoutes />
        </MemoryRouter>
      </AppProviders>,
    );

    await waitFor(() => {
      expect(
        screen.getByText(/No verified Bihar district matched "invalid-place"/i),
      ).toBeInTheDocument();
    });
  });
});
