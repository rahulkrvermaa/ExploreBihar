import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { AppProviders } from '@/app/providers';
import { LANDMARKS } from '@/data/landmarks';
import { HeritageModelViewer } from '@/features/heritage3d/components/HeritageModelViewer';
import {
  getEffectivePixelRatio,
  GRAPHICS_QUALITY_STORAGE_KEY,
  loadGraphicsQuality,
  saveGraphicsQuality,
  shouldUseAntialias,
} from '@/features/heritage3d/utils/quality';
import { validateLocalModelPath, validateLocalSplatPath } from '@/features/heritage3d/utils/webgl';
import { get3DExperienceById } from '@/data/content/experiences3d';
import i18n from '@/i18n/config';

describe('Phase 8 Polish, Quality Settings, Security & Content Integrity', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    await i18n.changeLanguage('en');
  });

  it('persists graphics quality preferences and computes device-adaptive DPR and antialiasing', () => {
    expect(loadGraphicsQuality()).toBe('auto');
    saveGraphicsQuality('low');
    expect(window.localStorage.getItem(GRAPHICS_QUALITY_STORAGE_KEY)).toBe('low');
    expect(loadGraphicsQuality()).toBe('low');

    expect(getEffectivePixelRatio('low', true)).toBe(1);
    expect(getEffectivePixelRatio('low', false)).toBe(1);
    expect(shouldUseAntialias('low', false)).toBe(false);
    expect(shouldUseAntialias('high', true)).toBe(true);
    expect(shouldUseAntialias('auto', true)).toBe(false);
    expect(shouldUseAntialias('auto', false)).toBe(true);
  });

  it('blocks path traversal, remote URLs, and private paths when private mode is disabled', () => {
    expect(validateLocalModelPath('/private-assets/models/../../package.json', true)).toBe(false);
    expect(validateLocalModelPath('https://evil.example/model.glb', true)).toBe(false);
    expect(
      validateLocalModelPath('/private-assets/models/manokamna-temple-oct2023.glb', false),
    ).toBe(false);
    expect(validateLocalSplatPath('/private-assets/splats/../models/a.ply', true)).toBe(false);
    expect(
      validateLocalSplatPath(
        '/private-assets/splats/manokamna-temple-sep2024.compressed.ply',
        false,
      ),
    ).toBe(false);
  });

  it('removes internal phase tags from public brand.museumLabel in EN and HI', async () => {
    expect(i18n.t('brand.museumLabel')).not.toMatch(/Phase 1\.1/i);
    await i18n.changeLanguage('hi');
    expect(i18n.t('brand.museumLabel')).not.toMatch(/चरण 1\.1/i);
  });

  it('preserves Census 2011 boundary disclosure on Vaishali landmark', () => {
    const vaishali = LANDMARKS.find((l) => l.id === 'lm-vaishali-stupa');
    expect(vaishali?.boundaryNote).toMatch(/Census 2011/i);
  });

  it('renders fallback on HeritageModelViewer when private mode is disabled', () => {
    const exp = get3DExperienceById('3d-manokamna-darbhanga-candidate');
    expect(exp).toBeDefined();
    render(
      <AppProviders>
        <MemoryRouter>
          <HeritageModelViewer experience={exp!} lang="en" />
        </MemoryRouter>
      </AppProviders>,
    );
    expect(
      screen.getByText(/WebGL Unavailable|Verified Open-License 3D Scan Unavailable/i),
    ).toBeInTheDocument();
  });
});
