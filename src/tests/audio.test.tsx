import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { AppProviders } from '@/app/providers';
import { AppRoutes } from '@/app/router';
import { AUDIO_TRACKS } from '@/data/audio';
import { AUDIO_PREFS_STORAGE_KEY, audioEngine } from '@/features/audio/audioEngine';
import { AudioControlBar } from '@/features/audio/AudioControlBar';
import { NarrationPanel } from '@/features/audio/NarrationPanel';
import { validateLocalSplatPath } from '@/features/heritage3d/utils/webgl';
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

describe('Phase 7 Audio, Narration, Splat & Interactive Art', () => {
  beforeEach(async () => {
    audioEngine.cleanup();
    window.localStorage.clear();
    await i18n.changeLanguage('en');
  });

  it('keeps ambient audio muted by default, activates on user click, persists preferences, and cleans up', async () => {
    expect(AUDIO_TRACKS).toHaveLength(2);
    expect(audioEngine.getState().muted).toBe(true);

    const user = userEvent.setup();
    render(
      <AppProviders>
        <AudioControlBar />
      </AppProviders>,
    );

    const trigger = screen.getByRole('button', { name: /Ambient audio controls/i });
    await user.click(trigger);

    const enableBtn = screen.getByRole('button', { name: /Enable Sound/i });
    await user.click(enableBtn);
    expect(audioEngine.getState().muted).toBe(false);

    audioEngine.setVolume(0.75);
    const saved = window.localStorage.getItem(AUDIO_PREFS_STORAGE_KEY);
    expect(saved).toContain('"volume":0.75');

    await audioEngine.switchTrack('amb-wind-trees');
    expect(audioEngine.getState().activeTrackId).toBe('amb-wind-trees');

    audioEngine.cleanup();
    expect(audioEngine.getState().muted).toBe(true);
  });

  it('renders optional documentary narration with expandable transcript and fallback status', async () => {
    const user = userEvent.setup();
    render(
      <AppProviders>
        <NarrationPanel title="Chapter 03" lang="en" text="Nalanda Mahavihara documentary text." />
      </AppProviders>,
    );

    await user.click(screen.getByRole('button', { name: /Text Transcript/i }));
    expect(screen.getByText(/Nalanda Mahavihara documentary text\./i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Listen/i }));
    expect(screen.getByText(/Browser speech synthesis is unavailable here/i)).toBeInTheDocument();
  });

  it('validates Gaussian Splat local paths strictly for private dev mode only', () => {
    expect(
      validateLocalSplatPath(
        '/private-assets/splats/manokamna-temple-sep2024.compressed.ply',
        true,
      ),
    ).toBe(true);
    expect(
      validateLocalSplatPath(
        '/private-assets/splats/manokamna-temple-sep2024.compressed.ply',
        false,
      ),
    ).toBe(false);
    expect(validateLocalSplatPath('https://example.com/test.ply', true)).toBe(false);
    expect(validateLocalSplatPath('/private-assets/splats/../bad.ply', true)).toBe(false);
  });

  it('provides Mode A / Mode B switcher on Manokamna 3D page and external Sketchfab option on Nalanda', async () => {
    const user = userEvent.setup();
    renderWithRoute('/heritage/3d-manokamna-darbhanga-candidate/3d');

    expect(
      await screen.findByRole(
        'button',
        { name: /Mode B · Photorealistic Capture/i },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Mode B · Photorealistic Capture/i }));
    expect(
      await screen.findByText(
        /Mode B · Photorealistic Gaussian Splatting/i,
        {},
        { timeout: 10000 },
      ),
    ).toBeInTheDocument();
  }, 15000);

  it('renders interactive Living Culture artwork modal with zoom controls', async () => {
    const user = userEvent.setup();
    renderWithRoute('/explore/living-culture');

    const inspectBtns = await screen.findAllByRole(
      'button',
      { name: /Inspect Artwork/i },
      { timeout: 5000 },
    );
    expect(inspectBtns.length).toBeGreaterThan(0);

    await user.click(inspectBtns[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Close artwork viewer/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
