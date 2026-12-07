import { HeritageMedia } from '@/components/media/HeritageMedia';
import type { AssetRecord } from '@/types';

interface MediaPlaceholderProps {
  title: string;
  note?: string;
  locationLabel?: string;
  aspectRatio?: '16/9' | '4/3' | '21/9' | 'auto';
  className?: string;
  asset?: AssetRecord;
  priority?: boolean;
}

export function MediaPlaceholder({
  title,
  note,
  locationLabel,
  aspectRatio = '16/9',
  className = '',
  asset,
  priority = false,
}: MediaPlaceholderProps) {
  return (
    <HeritageMedia
      asset={asset}
      fallbackTitle={title}
      fallbackNote={note}
      locationLabel={locationLabel}
      aspectRatio={aspectRatio}
      priority={priority}
      className={className}
    />
  );
}
