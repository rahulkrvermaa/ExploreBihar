import { useTranslation } from 'react-i18next';
import type { AssetRecord, Language } from '@/types';

interface MediaAttributionProps {
  asset: AssetRecord;
  compact?: boolean;
}

export function MediaAttribution({ asset, compact = false }: MediaAttributionProps) {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';

  return (
    <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-terracotta/30 pt-2.5 text-xs">
      <span className="font-display text-base font-semibold text-text">{asset.title[lang]}</span>
      <span className="flex flex-wrap items-center gap-2 text-text-muted">
        <span>{asset.actualLocation}</span>
        {!compact && asset.creator ? (
          <>
            <span aria-hidden="true">•</span>
            <span>{asset.creator}</span>
          </>
        ) : null}
      </span>
    </figcaption>
  );
}
