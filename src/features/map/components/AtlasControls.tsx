import { useMemo, useState } from 'react';
import { Mountain, RotateCcw, Search, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { searchDistricts } from '@/data/districts';
import type { LandmarkCategory } from '@/data/landmarks';
import type { Language } from '@/types';
import type { MapMode } from '../types';

interface AtlasControlsProps {
  mode: MapMode;
  onModeChange: (mode: MapMode) => void;
  category: LandmarkCategory | 'all';
  onCategoryChange: (category: LandmarkCategory | 'all') => void;
  onSelectDistrict: (slug: string) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  terrainError: string | null;
}

const CATEGORIES: Array<{ id: LandmarkCategory | 'all'; en: string; hi: string }> = [
  { id: 'all', en: 'All Landmarks', hi: 'सभी स्थल' },
  { id: 'heritage', en: 'Heritage', hi: 'विरासत' },
  { id: 'spiritual', en: 'Spiritual', hi: 'आध्यात्मिक' },
  { id: 'nature', en: 'Nature', hi: 'प्रकृति' },
];

export function AtlasControls({
  mode,
  onModeChange,
  category,
  onCategoryChange,
  onSelectDistrict,
  onZoomIn,
  onZoomOut,
  onResetView,
  terrainError,
}: AtlasControlsProps) {
  const { i18n, t } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const [query, setQuery] = useState('');

  const matches = useMemo(() => {
    if (!query.trim()) return [];
    return searchDistricts(query).slice(0, 8);
  }, [query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-terracotta bg-surface p-3 sm:p-4">
        {/* Search Districts */}
        <div className="relative w-full sm:w-72">
          <label htmlFor="atlas-district-search" className="sr-only">
            {t('districts.searchLabel')}
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-primary"
            aria-hidden="true"
          />
          <input
            id="atlas-district-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('districts.searchPlaceholder')}
            className="min-h-[40px] w-full border border-terracotta bg-background py-2 pr-9 pl-9 text-xs text-text placeholder:text-text-muted focus:border-primary focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t('districts.clearSearch')}
              className="absolute top-1/2 right-2 -translate-y-1/2 p-1 text-text-muted hover:text-primary"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}

          {query.trim() ? (
            <ul
              role="listbox"
              aria-label={t('districts.searchLabel')}
              className="absolute right-0 left-0 z-30 mt-1 max-h-56 overflow-y-auto border-2 border-terracotta bg-surface shadow-lg"
            >
              {matches.length > 0 ? (
                matches.map((d) => (
                  <li key={d.slug}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectDistrict(d.slug);
                        setQuery('');
                      }}
                      className="flex w-full items-center justify-between border-b border-terracotta/25 px-3 py-2 text-left text-xs text-text hover:bg-background hover:text-primary"
                    >
                      <span className="font-semibold">{d.name[lang]}</span>
                      <span className="text-text-muted">
                        {lang === 'hi' ? d.name.en : d.name.hi}
                      </span>
                    </button>
                  </li>
                ))
              ) : (
                <li className="px-3 py-2 text-xs text-text-muted">
                  {t('districts.noResultsTitle')}
                </li>
              )}
            </ul>
          ) : null}
        </div>

        {/* Mode Switcher: Flat Atlas vs Real Terrain */}
        <div
          role="group"
          aria-label={lang === 'hi' ? 'मानचित्र मोड' : 'Map mode'}
          className="inline-flex border border-terracotta bg-background p-0.5"
        >
          <button
            type="button"
            onClick={() => onModeChange('atlas')}
            aria-pressed={mode === 'atlas'}
            className={`min-h-[36px] px-3 py-1.5 text-xs font-semibold transition-colors ${
              mode === 'atlas' ? 'bg-primary text-surface' : 'text-text hover:text-primary'
            }`}
          >
            {lang === 'hi' ? 'विरासत मानचित्र' : 'Heritage Atlas'}
          </button>
          <button
            type="button"
            onClick={() => onModeChange('terrain')}
            aria-pressed={mode === 'terrain'}
            className={`inline-flex min-h-[36px] items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-colors ${
              mode === 'terrain' ? 'bg-secondary text-surface' : 'text-text hover:text-secondary'
            }`}
          >
            <Mountain className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'hi' ? 'स्थलाकृति (3D भू-भाग)' : 'Terrain View'}</span>
          </button>
        </div>

        {/* Camera Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onZoomIn}
            aria-label={lang === 'hi' ? 'ज़ूम इन' : 'Zoom in'}
            className="inline-flex h-9 w-9 items-center justify-center border border-terracotta bg-background text-text hover:border-primary hover:text-primary"
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onZoomOut}
            aria-label={lang === 'hi' ? 'ज़ूम आउट' : 'Zoom out'}
            className="inline-flex h-9 w-9 items-center justify-center border border-terracotta bg-background text-text hover:border-primary hover:text-primary"
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onResetView}
            aria-label={lang === 'hi' ? 'दृश्य रीसेट करें' : 'Reset view'}
            className="inline-flex h-9 items-center gap-1.5 border border-terracotta bg-background px-3 text-xs font-semibold text-text hover:border-primary hover:text-primary"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'hi' ? 'रीसेट' : 'Reset'}</span>
          </button>
        </div>
      </div>

      {/* Landmark Filters & Legend */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label={lang === 'hi' ? 'प्रमुख स्थल फ़िल्टर' : 'Landmark category filters'}
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                aria-pressed={active}
                className={`border px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-primary bg-primary text-surface'
                    : 'border-terracotta/55 bg-surface text-text hover:border-primary'
                }`}
              >
                {lang === 'hi' ? cat.hi : cat.en}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px] text-text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rotate-45 bg-primary" aria-hidden="true" />
            {lang === 'hi' ? 'विरासत' : 'Heritage'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rotate-45 bg-accent" aria-hidden="true" />
            {lang === 'hi' ? 'आध्यात्मिक' : 'Spiritual'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rotate-45 bg-secondary" aria-hidden="true" />
            {lang === 'hi' ? 'प्रकृति' : 'Nature'}
          </span>
        </div>
      </div>

      {terrainError ? (
        <div
          role="alert"
          className="border-l-4 border-primary bg-surface px-4 py-2.5 text-xs text-text"
        >
          {terrainError}
        </div>
      ) : null}
    </div>
  );
}
