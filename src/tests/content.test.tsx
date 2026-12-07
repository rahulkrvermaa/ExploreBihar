import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import { AppProviders } from '@/app/providers';
import { AppRoutes } from '@/app/router';
import { CHAPTERS } from '@/data/chapters';
import { CHAPTER_STORIES } from '@/data/content/chapters';
import { DISTRICT_STORIES, getDistrictStoryBySlug } from '@/data/content/districts';
import { HERITAGE_3D_EXPERIENCES } from '@/data/content/experiences3d';
import { CONTENT_SOURCES } from '@/data/content/sources';
import { getTimelineEventsByIds, HISTORICAL_EVENTS } from '@/data/content/timelines';
import { CULTURAL_TRADITIONS } from '@/data/content/traditions';
import { DISTRICTS } from '@/data/districts';
import { LANDMARKS } from '@/data/landmarks';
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

describe('Phase 5 Documentary Content & Regional Experience', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    await i18n.changeLanguage('en');
  });

  it('covers all 8 chapters, 38 districts, 12 deep priority profiles, and valid sources', () => {
    expect(CHAPTER_STORIES).toHaveLength(CHAPTERS.length);
    for (const ch of CHAPTERS) {
      expect(CHAPTER_STORIES.some((s) => s.chapterSlug === ch.slug)).toBe(true);
    }

    expect(DISTRICT_STORIES).toHaveLength(DISTRICTS.length);
    for (const d of DISTRICTS) {
      expect(getDistrictStoryBySlug(d.slug)).toBeDefined();
    }

    const prioritySlugs = [
      'patna',
      'nalanda',
      'gaya',
      'munger',
      'bhagalpur',
      'madhubani',
      'darbhanga',
      'vaishali',
      'rohtas',
      'west-champaran',
      'banka',
      'bhojpur',
    ];
    for (const slug of prioritySlugs) {
      expect(getDistrictStoryBySlug(slug)?.isPriorityDeepProfile).toBe(true);
    }

    expect(CULTURAL_TRADITIONS.length).toBeGreaterThanOrEqual(4);
    expect(HERITAGE_3D_EXPERIENCES.length).toBeGreaterThanOrEqual(2);
    expect(Object.keys(CONTENT_SOURCES).length).toBeGreaterThanOrEqual(10);
  });

  it('sorts historical timeline events chronologically across BCE and CE and marks approximate dates', () => {
    const ordered = getTimelineEventsByIds(HISTORICAL_EVENTS.map((e) => e.id));
    for (let i = 1; i < ordered.length; i++) {
      expect(ordered[i].yearSortKey).toBeGreaterThanOrEqual(ordered[i - 1].yearSortKey);
    }
    expect(ordered.some((e) => e.era === 'BCE')).toBe(true);
    expect(ordered.some((e) => e.isApproximate)).toBe(true);
  });

  it('renders /explore/:chapterSlug with documentary sections, timeline, and Hindi support', async () => {
    renderWithRoute('/explore/ancient-knowledge-and-civilization');
    expect(
      await screen.findByRole('heading', { name: /Ancient Knowledge and Civilization/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Historical Timeline/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Nalanda Mahavihara/i })).toHaveAttribute(
      'href',
      '/heritage/lm-nalanda-mahavihara',
    );

    await i18n.changeLanguage('hi');
    expect(
      await screen.findByRole('heading', { name: /प्राचीन ज्ञान और सभ्यता/i }, { timeout: 5000 }),
    ).toBeInTheDocument();
  }, 15000);

  it('renders regional variants on /districts/:slug and links to Heritage Atlas and landmarks', async () => {
    const { container } = renderWithRoute('/districts/madhubani');
    expect(await screen.findByRole('heading', { name: /Madhubani/i })).toBeInTheDocument();
    expect(container.querySelector('[data-regional-variant="mithila-folio"]')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View in Heritage Atlas/i })).toHaveAttribute(
      'href',
      '/atlas?district=madhubani',
    );
  });

  it('renders /heritage/:landmarkSlug including documented Vaishali boundary note', async () => {
    expect(LANDMARKS).toHaveLength(10);
    renderWithRoute('/heritage/lm-vaishali-stupa');
    expect(
      await screen.findByRole('heading', { name: /Vaishali & Ashoka Pillar/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Geographic Boundary Note/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open in Heritage Atlas/i })).toHaveAttribute(
      'href',
      '/atlas?district=vaishali',
    );
  });
});
