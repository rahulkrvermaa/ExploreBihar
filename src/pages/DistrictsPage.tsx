import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { MithilaBorder } from '@/components/heritage/MithilaBorder';
import { CinematicButton } from '@/components/ui/CinematicButton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DISTRICTS, searchDistricts } from '@/data/districts';
import { DistrictListItem } from '@/features/districts/DistrictListItem';
import { DistrictSearch } from '@/features/districts/DistrictSearch';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function DistrictsPage() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');

  useDocumentTitle(`${t('districts.title')} | ${t('brand.name')}`, {
    description: t('districts.subtitle'),
    canonicalPath: '/districts',
  });

  const filteredDistricts = useMemo(() => searchDistricts(query), [query]);

  return (
    <div className="mx-auto max-w-[var(--container-max)] px-5 pt-28 pb-24 sm:px-8 sm:pt-36">
      <SectionHeading
        as="h1"
        eyebrow={t('districts.eyebrow')}
        title={t('districts.title')}
        subtitle={t('districts.subtitle')}
        showDivider
      />

      <div className="mt-8 max-w-xl">
        <DistrictSearch
          value={query}
          onChange={setQuery}
          totalCount={DISTRICTS.length}
          filteredCount={filteredDistricts.length}
        />
      </div>

      {filteredDistricts.length > 0 ? (
        <HeritageFrame accent="indigo" tradition="sujani" className="mt-10">
          <MithilaBorder variant="indigo" tradition="sujani" className="mb-6" />
          <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDistricts.map((district) => (
              <DistrictListItem key={district.id} district={district} />
            ))}
          </div>
          <MithilaBorder variant="terracotta" tradition="manjusha" className="mt-8" />
        </HeritageFrame>
      ) : (
        <HeritageFrame className="mt-10 text-center">
          <h2 className="font-display text-2xl text-text">{t('districts.noResultsTitle')}</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-text-muted">
            {t('districts.noResultsBody')}
          </p>
          <div className="mt-6">
            <CinematicButton variant="secondary" onClick={() => setQuery('')}>
              {t('districts.clearSearch')}
            </CinematicButton>
          </div>
        </HeritageFrame>
      )}
    </div>
  );
}

export default DistrictsPage;
