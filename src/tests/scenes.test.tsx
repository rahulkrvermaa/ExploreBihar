import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { I18nextProvider } from 'react-i18next';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { DocumentaryVideo } from '@/components/media/DocumentaryVideo';
import { getAssetById } from '@/data/assets';
import { CHAPTERS } from '@/data/chapters';
import { CINEMATIC_SCENES } from '@/data/scenes';
import { ChapterProgress } from '@/features/immersive/ChapterProgress';
import { GatewayTransition } from '@/features/immersive/GatewayTransition';
import { SceneAttribution } from '@/features/immersive/SceneAttribution';
import i18n from '@/i18n/config';

describe('Phase 3 Cinematic Scene Registry', () => {
  it('defines 10 ordered scenes covering all 8 documentary chapters', () => {
    expect(CINEMATIC_SCENES).toHaveLength(10);

    const orders = CINEMATIC_SCENES.map((s) => s.order);
    expect(orders).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

    const coveredChapters = new Set(
      CINEMATIC_SCENES.map((s) => s.chapterId).filter((id): id is string => id !== null),
    );
    expect(coveredChapters.size).toBe(CHAPTERS.length);
  });

  it('references valid verified assets and bilingual headings in every scene', () => {
    for (const scene of CINEMATIC_SCENES) {
      expect(scene.heading.en.trim().length).toBeGreaterThan(0);
      expect(scene.heading.hi.trim().length).toBeGreaterThan(0);
      expect(scene.description.en.trim().length).toBeGreaterThan(0);
      expect(scene.description.hi.trim().length).toBeGreaterThan(0);

      for (const assetId of scene.mediaAssetIds) {
        const asset = getAssetById(assetId);
        expect(asset, `Missing asset ${assetId} in scene ${scene.id}`).toBeDefined();
        expect(asset?.verificationStatus).toBe('verified');
      }
    }
  });
});

describe('Phase 3 Cinematic Components', () => {
  it('renders GatewayTransition with original archway label and Golghar attribution', () => {
    const gatewayScene = CINEMATIC_SCENES.find((s) => s.transitionType === 'gateway-mask');
    expect(gatewayScene).toBeDefined();
    if (!gatewayScene) return;

    render(
      <I18nextProvider i18n={i18n}>
        <MemoryRouter>
          <GatewayTransition scene={gatewayScene} />
        </MemoryRouter>
      </I18nextProvider>,
    );

    expect(screen.getAllByText(/Original Digital Archway/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/Golghar Granary Monument, Patna/i)).toBeInTheDocument();
    expect(screen.getByText(/Nandanupadhyay/i)).toBeInTheDocument();
  });

  it('renders ChapterProgress and triggers chapter jump callbacks', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <ChapterProgress
          chapters={CHAPTERS}
          activeChapterId={CHAPTERS[0]?.id ?? null}
          onSelectChapter={onSelect}
        />
      </I18nextProvider>,
    );

    const desktopBtn = screen.getByRole('button', { name: /03 — Ancient Knowledge/i });
    await user.click(desktopBtn);
    expect(onSelect).toHaveBeenCalledWith('ancient-knowledge-and-civilization');
  });

  it('renders DocumentaryVideo with accessible muted controls and attribution', () => {
    const videoAsset = getAssetById('vid-rajgir-ajatsatru-stupa');
    expect(videoAsset).toBeDefined();
    if (!videoAsset) return;

    const { container } = render(
      <I18nextProvider i18n={i18n}>
        <DocumentaryVideo asset={videoAsset} />
      </I18nextProvider>,
    );

    const videoEl = container.querySelector('video');
    expect(videoEl).not.toBeNull();
    expect(videoEl?.muted).toBe(true);
    expect(videoEl?.hasAttribute('controls')).toBe(true);
    expect(videoEl?.hasAttribute('playsinline')).toBe(true);
    expect(screen.getByText(/Ajatsatru Stupa Aerial Documentary Clip/i)).toBeInTheDocument();
    expect(screen.getByText(/Sumitsurai/i)).toBeInTheDocument();
  });

  it('renders SceneAttribution with license and source links', () => {
    const asset = getAssetById('img-nalanda-mahavihara');
    expect(asset).toBeDefined();
    if (!asset) return;

    render(
      <I18nextProvider i18n={i18n}>
        <SceneAttribution asset={asset} variant="overlay-pill" />
      </I18nextProvider>,
    );

    expect(screen.getByText(/Ruins of Nalanda Mahavihara/i)).toBeInTheDocument();
    expect(screen.getByText(/Wikimedia Commons Contributor/i)).toBeInTheDocument();
  });
});
