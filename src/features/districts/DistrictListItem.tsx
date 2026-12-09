import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { getAssetById } from '@/data/assets';
import { ResponsivePicture } from '@/components/media/ResponsivePicture';
import type { District, Language } from '@/types';

interface DistrictListItemProps {
  district: District;
}

export function DistrictListItem({ district }: DistrictListItemProps) {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const secondaryLang: Language = lang === 'hi' ? 'en' : 'hi';
  const cover = getAssetById(district.mediaAssetIds[0] ?? '');

  return (
    <Link
      to={`/districts/${district.slug}`}
      className="group flex min-h-[72px] items-center justify-between gap-4 border-b border-terracotta/35 px-2 py-4 transition-colors duration-200 hover:bg-surface/80"
    >
      <div className="flex min-w-0 items-center gap-4">
        {cover && (
          <div className="h-20 w-24 shrink-0 overflow-hidden border border-terracotta/35">
            <ResponsivePicture asset={cover} lang={lang} sizes="96px" />
          </div>
        )}
        <div className="min-w-0">
          <p className="font-display truncate text-xl font-semibold text-text transition-colors group-hover:text-primary">
            {district.name[lang]}
          </p>
          <p className="mt-0.5 truncate text-xs text-text-muted">{district.name[secondaryLang]}</p>
          {cover && (
            <p className="mt-1 text-xs leading-relaxed text-text-muted">{cover.title[lang]}</p>
          )}
        </div>
      </div>

      <ArrowUpRight
        className="h-4 w-4 shrink-0 text-terracotta transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
        aria-hidden="true"
      />
    </Link>
  );
}
