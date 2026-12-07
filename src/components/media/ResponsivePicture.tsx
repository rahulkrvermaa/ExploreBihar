import type { AssetRecord, Language } from '@/types';

interface ResponsivePictureProps {
  asset: AssetRecord;
  lang: Language;
  sizes?: string;
  priority?: boolean;
  className?: string;
  onError?: () => void;
}

export function ResponsivePicture({
  asset,
  lang,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  className = '',
  onError,
}: ResponsivePictureProps) {
  if (!asset.localPath) {
    return null;
  }

  const srcSet =
    asset.responsiveSources && asset.responsiveSources.length > 0
      ? asset.responsiveSources.map((s) => `${s.path} ${s.width}w`).join(', ')
      : undefined;

  return (
    <picture>
      {srcSet ? <source type="image/webp" srcSet={srcSet} sizes={sizes} /> : null}
      <img
        src={asset.localPath}
        alt={asset.altText[lang]}
        width={asset.optimizedDimensions?.width ?? asset.dimensions?.width}
        height={asset.optimizedDimensions?.height ?? asset.dimensions?.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onError={onError}
        className={`h-full w-full object-cover ${className}`}
      />
    </picture>
  );
}
