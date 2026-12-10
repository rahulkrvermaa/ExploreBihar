import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import { describe, expect, it, vi } from 'vitest';
import i18n from '@/i18n/config';
import { MaaGangaSection } from '@/features/maa-ganga/MaaGangaSection';
import { GANGA_DISTRICTS, GANGA_MILESTONES } from '@/features/maa-ganga/data/gangaStory';
import { GANGA_TRIBUTARIES } from '@/features/maa-ganga/data/gangaGeo';
import { audioEngine } from '@/features/audio/audioEngine';

function renderMaaGanga() {
  return render(
    <I18nextProvider i18n={i18n}>
      <MemoryRouter>
        <MaaGangaSection headingLevel="h1" />
      </MemoryRouter>
    </I18nextProvider>,
  );
}

describe('Maa Ganga — The Divine Lifeline of Bihar', () => {
  it('renders the cinematic hero Hindi title, English heading, and all 6 milestones', () => {
    renderMaaGanga();

    expect(screen.getByText('माँ गंगा — बिहार की जीवनधारा')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Maa Ganga — The Divine Lifeline of Bihar/i }),
    ).toBeInTheDocument();

    for (const milestone of GANGA_MILESTONES) {
      const matches = screen.getAllByRole('button', {
        name: new RegExp(`${milestone.stepNumber}\\.\\s*${milestone.name.en.split(' (')[0]}`, 'i'),
      });
      expect(matches.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('renders verified tributaries, all 12 riverbank districts, and Chhath Puja quotes', () => {
    renderMaaGanga();

    expect(GANGA_TRIBUTARIES.length).toBeGreaterThanOrEqual(7);
    expect(screen.getByText('Ghaghara')).toBeInTheDocument();
    expect(screen.getByText('Gandak')).toBeInTheDocument();
    expect(screen.getByText('Kosi')).toBeInTheDocument();

    expect(GANGA_DISTRICTS).toHaveLength(12);
    for (const dist of GANGA_DISTRICTS) {
      const matches = screen.getAllByText(new RegExp(dist.name.en, 'i'));
      expect(matches.length).toBeGreaterThanOrEqual(1);
    }

    expect(screen.getByText('“गंगा सिर्फ एक नदी नहीं, बिहार की आत्मा है।”')).toBeInTheDocument();
    expect(
      screen.getByText('“Not just a river, but a living connection between our past, present and future.”'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Aviral Ganga, Nirmal Ganga/i }),
    ).toBeInTheDocument();
  });

  it('supports interactive playback controls, camera zoom, milestone jump, and muted-by-default audio', () => {
    const activateSpy = vi.spyOn(audioEngine, 'activate').mockResolvedValue();
    renderMaaGanga();

    const audioBtn = screen.getByRole('button', { name: /River Ambience \(Muted\)/i });
    expect(audioBtn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(audioBtn);
    expect(activateSpy).toHaveBeenCalledWith('amb-river-swale');
    activateSpy.mockRestore();

    const playBtn = screen.getByRole('button', { name: /Play Journey/i });
    fireEvent.click(playBtn);
    expect(screen.getByRole('button', { name: /Pause/i })).toBeInTheDocument();

    const zoomBtn = screen.getByRole('button', { name: /Camera Zoom/i });
    fireEvent.click(zoomBtn);
    expect(screen.getByRole('button', { name: /Full Bihar/i })).toBeInTheDocument();

    // Jump to Bhagalpur milestone
    const bhagalpurBtns = screen.getAllByRole('button', { name: /5\.\s*Bhagalpur/i });
    fireEvent.click(bhagalpurBtns[0]!);
    expect(screen.getAllByRole('heading', { name: /^Bhagalpur$/i }).length).toBeGreaterThanOrEqual(1);

    // Restart journey
    const restartBtn = screen.getByRole('button', { name: /Restart/i });
    fireEvent.click(restartBtn);
    expect(screen.getAllByRole('heading', { name: /Buxar \(Chausa\)/i }).length).toBeGreaterThanOrEqual(1);
  });
});
