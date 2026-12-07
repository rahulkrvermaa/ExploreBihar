import { Search, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface DistrictSearchProps {
  value: string;
  onChange: (value: string) => void;
  totalCount: number;
  filteredCount: number;
}

export function DistrictSearch({
  value,
  onChange,
  totalCount,
  filteredCount,
}: DistrictSearchProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-3">
      <div className="relative">
        <label htmlFor="district-search-input" className="sr-only">
          {t('districts.searchLabel')}
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-primary"
          aria-hidden="true"
        />
        <input
          id="district-search-input"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={t('districts.searchPlaceholder')}
          className="min-h-[48px] w-full border-2 border-terracotta bg-surface py-3 pr-12 pl-11 text-sm text-text placeholder:text-text-muted focus:border-primary focus:outline-none"
        />
        {value ? (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label={t('districts.clearSearch')}
            className="absolute top-1/2 right-2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center text-text-muted transition-colors hover:text-primary"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <p className="text-xs font-medium tracking-wide text-text-muted" aria-live="polite">
        {t('districts.showingCount', { count: filteredCount, total: totalCount })}
      </p>
    </div>
  );
}
