import { useTranslation } from 'react-i18next';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';

interface AssetFallbackProps {
  title: string;
  note?: string;
  locationLabel?: string;
  aspectRatio?: '16/9' | '4/3' | '21/9' | 'auto';
  className?: string;
}

const ASPECT_CLASSES: Record<NonNullable<AssetFallbackProps['aspectRatio']>, string> = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '21/9': 'aspect-[21/9]',
  auto: 'min-h-[14rem]',
};

export function AssetFallback({
  title,
  note,
  locationLabel,
  aspectRatio = '16/9',
  className = '',
}: AssetFallbackProps) {
  const { t } = useTranslation();

  return (
    <figure aria-label={title} className={className}>
      <HeritageFrame className={`flex flex-col justify-between ${ASPECT_CLASSES[aspectRatio]}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-terracotta/35 pb-3">
          <span className="text-[11px] font-semibold tracking-[0.18em] text-primary uppercase">
            {t('placeholder.badge')}
          </span>
          {locationLabel ? (
            <span className="text-xs font-medium tracking-wider text-text-muted uppercase">
              {locationLabel}
            </span>
          ) : null}
        </div>

        <figcaption className="mt-6 max-w-2xl">
          <p className="font-display text-xl text-text sm:text-2xl">{title}</p>
          <p className="mt-2 text-sm leading-relaxed text-text-muted">
            {note ?? t('placeholder.noMedia')}
          </p>
        </figcaption>
      </HeritageFrame>
    </figure>
  );
}
