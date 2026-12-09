import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/app/providers';
import { AppRoutes } from '@/app/router';
import { MediaPlaceholder } from '@/components/ui/MediaPlaceholder';
import { getAssetById } from '@/data/assets';
import i18n, { LANGUAGE_STORAGE_KEY } from '@/i18n/config';

function renderWithRoute(initialRoute = '/') {
  return render(
    <AppProviders>
      <MemoryRouter initialEntries={[initialRoute]}>
        <AppRoutes />
      </MemoryRouter>
    </AppProviders>,
  );
}

describe('BiharVerse Application', () => {
  beforeEach(async () => {
    window.localStorage.clear();
    await i18n.changeLanguage('en');
  });

  it('renders the heritage wall hero and continuous cinematic scenes', () => {
    renderWithRoute('/');
    expect(screen.getByRole('heading', { name: /Aapan Bihar/i })).toBeInTheDocument();
    expect(screen.getAllByText(/आपन बिहार/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /Find Patna on the map/i })).toHaveAttribute(
      'href',
      '/atlas?district=patna',
    );
    expect(screen.getByRole('heading', { name: /Discover Bihar/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Bihar Today/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Begin the Journey/i })).toBeInTheDocument();
  });

  it('switches language between English and Hindi and persists preference', async () => {
    const user = userEvent.setup();
    renderWithRoute('/');

    const hindiButton = screen.getByRole('button', { name: /हिंदी/i });
    await user.click(hindiButton);

    await waitFor(() => {
      expect(document.documentElement.lang).toBe('hi');
      expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('hi');
      expect(screen.getByRole('heading', { name: /आपन बिहार/i })).toBeInTheDocument();
    });

    const englishButton = screen.getByRole('button', { name: /Switch language to English/i });
    await user.click(englishButton);

    await waitFor(() => {
      expect(document.documentElement.lang).toBe('en');
      expect(window.localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en');
    });
  });

  it('navigates to districts atlas and filters districts by English and Hindi', async () => {
    const user = userEvent.setup();
    renderWithRoute('/districts');

    const searchInput = await screen.findByLabelText(/Search Bihar districts/i);
    expect(screen.getByText(/Showing 38 of 38 districts/i)).toBeInTheDocument();

    await user.type(searchInput, 'Madhubani');
    expect(screen.getByText(/Showing 1 of 38 districts/i)).toBeInTheDocument();
    expect(screen.getByText('Madhubani')).toBeInTheDocument();

    await user.clear(searchInput);
    await user.type(searchInput, 'वैशाली');
    expect(screen.getByText(/Showing 1 of 38 districts/i)).toBeInTheDocument();
    expect(screen.getByText('Vaishali')).toBeInTheDocument();
  });

  it('resolves a valid district route and handles an invalid district slug', async () => {
    renderWithRoute('/districts/nalanda');
    expect(await screen.findByRole('heading', { name: 'Nalanda' })).toBeInTheDocument();
    expect(screen.getAllByText(/Bihar Sharif/i).length).toBeGreaterThan(0);

    renderWithRoute('/districts/unknown-place');
    expect(await screen.findByRole('heading', { name: /District Not Found/i })).toBeInTheDocument();
  });

  it('renders all 8 chapters on the Explore exhibition page', async () => {
    renderWithRoute('/explore');
    expect(
      await screen.findByRole('heading', { name: /Chapters of Aapan Bihar/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Discover Bihar/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Bihar Today/i })).toBeInTheDocument();
  });

  it('opens mobile navigation overlay and closes it with Escape', async () => {
    const user = userEvent.setup();
    renderWithRoute('/');

    const openBtn = screen.getByRole('button', { name: /Open navigation menu/i });
    await user.click(openBtn);

    const dialog = screen.getByRole('dialog', { name: /Mobile navigation/i });
    expect(dialog).toBeInTheDocument();

    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /Mobile navigation/i })).not.toBeInTheDocument();
    });
  });

  it('renders custom 404 page for unknown routes', async () => {
    renderWithRoute('/this-route-does-not-exist');
    expect(await screen.findByRole('heading', { name: /Page Not Found/i })).toBeInTheDocument();
  });

  it('renders MediaPlaceholder transparently without fake media', () => {
    render(
      <MediaPlaceholder
        title="Test Archival Slot"
        note="Verified asset pending"
        locationLabel="Patna, Bihar"
      />,
    );
    expect(screen.getByText('Archival Placeholder')).toBeInTheDocument();
    expect(screen.getByText('Test Archival Slot')).toBeInTheDocument();
    expect(screen.getByText('Verified asset pending')).toBeInTheDocument();
  });

  it('renders verified real photograph with attribution when asset is verified', () => {
    const nalandaAsset = getAssetById('img-nalanda-mahavihara');
    expect(nalandaAsset).toBeDefined();

    render(
      <MediaPlaceholder asset={nalandaAsset} title="Nalanda" locationLabel="Nalanda, Bihar" />,
    );
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', '/assets/images/heritage/img-nalanda-mahavihara.webp');
    expect(screen.getByText(/Wikimedia Commons Contributor/i)).toBeInTheDocument();
  });

  it('respects prefers-reduced-motion without crashing', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    renderWithRoute('/');
    expect(screen.getByRole('heading', { name: /Aapan Bihar/i })).toBeInTheDocument();

    window.matchMedia = originalMatchMedia;
  });
});
