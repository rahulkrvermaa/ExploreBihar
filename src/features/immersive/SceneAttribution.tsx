import { useTranslation } from 'react-i18next';
import type { AssetRecord, Language } from '@/types';

interface SceneAttributionProps {
  asset: AssetRecord;
  variant?: 'overlay-pill' | 'folio-caption';
  className?: string;
}

export function SceneAttribution({
  asset,
  variant = 'folio-caption',
  className = '',
}: SceneAttributionProps) {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';

  const containerStyle =
    variant === 'overlay-pill'
      ? 'border border-terracotta/70 bg-surface/95 px-4 py-2.5 text-text'
      : 'border-t border-terracotta/35 pt-2.5 text-text';

  return (
    <div
      className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs ${containerStyle} ${className}`}
    >
      <span className="font-display text-base font-semibold text-text">{asset.title[lang]}</span>
      <span className="flex flex-wrap items-center gap-2 text-text-muted">
        {asset.originalSourceUrl?.startsWith('https://') && (
          <a
            href={asset.originalSourceUrl}
            className="underline underline-offset-2"
            target="_blank"
            rel="noreferrer"
          >
            {lang === 'hi' ? 'चित्र स्रोत' : 'Image source'} · {asset.license}
          </a>
        )}
        {asset.creator ? (
          <>
            <span aria-hidden="true">•</span>
            <span>{asset.creator}</span>
          </>
        ) : null}
      </span>
    </div>
  );
}
