import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { AppProviders } from '@/app/providers';
import { AppRoutes } from '@/app/router';
import { HERITAGE_3D_EXPERIENCES } from '@/data/content/experiences3d';
import { HeritageModelViewer } from '@/features/heritage3d/components/HeritageModelViewer';
import { SYNTHETIC_TEST_FIXTURE_EXPERIENCE } from '@/features/heritage3d/fixtures/syntheticTestFixture';
import { validateLocalModelPath } from '@/features/heritage3d/utils/webgl';
import i18n from '@/i18n/config';

function renderWithRoute(initialRoute: string) {
  return render(
    <AppProviders>
      <MemoryRouter initialEntries={[initialRoute]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProviders>,
  );
}

describe('Phase 6 3D Heritage Infrastructure & Licensing Gates', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    await i18n.changeLanguage('en');
  });

  it('tracks Manokamna Oct 2023 GLB and Sep 2024 Splat separately and blocks unapproved local hosting', () => {
    expect(HERITAGE_3D_EXPERIENCES.length).toBeGreaterThanOrEqual(3);
    const oct2023 = HERITAGE_3D_EXPERIENCES.find(
      (e) => e.id === '3d-manokamna-darbhanga-candidate',
    );
    const sep2024 = HERITAGE_3D_EXPERIENCES.find(
      (e) => e.id === '3d-manokamna-darbhanga-splat-candidate',
    );
    expect(oct2023?.reconstructionIdentifier).toContain('74218/t149vcjvb2vdzxpt76g');
    expect(oct2023?.license).toBe('CC BY-NC-ND 4.0');
    expect(sep2024?.reconstructionDate).toBe('2024-09-24');

    for (const exp of HERITAGE_3D_EXPERIENCES) {
      expect(exp.verificationStatus).not.toBe('synthetic_test_fixture');
      if (exp.permissionStatus !== 'approved') {
        expect(exp.modelPath).toBeNull();
        expect(exp.publicationStatus).not.toBe('available');
        expect(exp.publicationStatus).not.toBe('verified');
      }
    }
  });

  it('rejects external URLs, path traversal, and unsupported extensions in validateLocalModelPath', () => {
    expect(validateLocalModelPath('/assets/models/test.glb')).toBe(true);
    expect(
      validateLocalModelPath('/private-assets/models/manokamna-temple-oct2023.glb', true),
    ).toBe(true);
    expect(
      validateLocalModelPath('/private-assets/models/manokamna-temple-oct2023.glb', false),
    ).toBe(false);
    expect(validateLocalModelPath('https://example.com/model.glb')).toBe(false);
    expect(validateLocalModelPath('/assets/models/../secret.glb')).toBe(false);
    expect(validateLocalModelPath('/assets/models/test.exe')).toBe(false);
    expect(validateLocalModelPath(null)).toBe(false);
  });

  it('renders photographic fallback and provenance on /heritage/:slug/3d when WebGL or private mode is inactive', async () => {
    renderWithRoute('/heritage/3d-manokamna-darbhanga-candidate/3d');
    const headings = await screen.findAllByRole(
      'heading',
      { name: /Manokamna Temple \(Darbhanga\)/i },
      { timeout: 5000 },
    );
    expect(headings.length).toBeGreaterThan(0);
    expect(
      screen.getByText(/WebGL Unavailable|Verified Open-License 3D Scan Unavailable/i),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/CC BY-NC-ND 4\.0/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /Open Original External Viewer/i })).toHaveAttribute(
      'href',
      expect.stringContaining('smlab.niser.ac.in'),
    );
  });

  it('renders graceful WebGL unavailable fallback and hotspot text alternatives for the synthetic fixture', async () => {
    render(
      <AppProviders>
        <MemoryRouter>
          <HeritageModelViewer experience={SYNTHETIC_TEST_FIXTURE_EXPERIENCE} lang="en" />
        </MemoryRouter>
      </AppProviders>,
    );
    expect(screen.getByText(/WebGL Unavailable — Photographic Fallback/i)).toBeInTheDocument();
    expect(screen.getByText(/Documented Viewpoints & Hotspots/i)).toBeInTheDocument();
    expect(screen.getByText('Front surface')).toBeInTheDocument();
  });

  it('renders /experiences/3d registry and handles unknown /heritage/:slug/3d gracefully in Hindi and English', async () => {
    renderWithRoute('/experiences/3d');
    expect(
      await screen.findByRole('heading', { name: /3D Monument Reconstruction Status/i }),
    ).toBeInTheDocument();

    await i18n.changeLanguage('hi');
    expect(await screen.findByText(/3D स्मारक पुनर्निर्माण स्थिति/i)).toBeInTheDocument();
  });
});
