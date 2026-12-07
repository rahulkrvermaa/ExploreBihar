import type { AssetRecord } from '@/types';
import { AssetFallback } from './AssetFallback';
import { AuthenticImage } from './AuthenticImage';
import { DocumentaryVideo } from './DocumentaryVideo';

interface HeritageMediaProps {
  asset?: AssetRecord;
  fallbackTitle: string;
  fallbackNote?: string;
  locationLabel?: string;
  aspectRatio?: '16/9' | '4/3' | '21/9' | 'auto';
  priority?: boolean;
  className?: string;
  tradition?: 'double' | 'sujani';
}

export function HeritageMedia({
  asset,
  fallbackTitle,
  fallbackNote,
  locationLabel,
  aspectRatio = '16/9',
  priority = false,
  className = '',
  tradition = 'double',
}: HeritageMediaProps) {
  if (!asset || asset.verificationStatus !== 'verified' || !asset.localPath) {
    return (
      <AssetFallback
        title={fallbackTitle}
        note={fallbackNote}
        locationLabel={locationLabel}
        aspectRatio={aspectRatio}
        className={className}
      />
    );
  }

  if (asset.type === 'video') {
    return <DocumentaryVideo asset={asset} className={className} />;
  }

  return (
    <AuthenticImage
      asset={asset}
      aspectRatio={aspectRatio}
      priority={priority}
      className={className}
      tradition={tradition}
    />
  );
}
