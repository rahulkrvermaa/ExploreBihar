import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { MuralReveal } from '@/components/heritage/MuralReveal';
import type { AssetRecord, Language } from '@/types';
import { AssetFallback } from './AssetFallback';
import { MediaAttribution } from './MediaAttribution';
import { ResponsivePicture } from './ResponsivePicture';

interface AuthenticImageProps {
  asset: AssetRecord;
  aspectRatio?: '16/9' | '4/3' | '21/9' | 'auto';
  sizes?: string;
  priority?: boolean;
  className?: string;
  tradition?: 'double' | 'sujani';
}

const ASPECT_CLASSES: Record<NonNullable<AuthenticImageProps['aspectRatio']>, string> = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '21/9': 'aspect-[21/9]',
  auto: 'min-h-[14rem]',
};

export function AuthenticImage({
  asset,
  aspectRatio = '16/9',
  sizes,
  priority = false,
  className = '',
  tradition = 'double',
}: AuthenticImageProps) {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const [failed, setFailed] = useState(false);

  if (failed || asset.verificationStatus !== 'verified' || !asset.localPath) {
    return (
      <AssetFallback
        title={asset.title[lang]}
        locationLabel={asset.actualLocation}
        aspectRatio={aspectRatio}
        className={className}
      />
    );
  }

  return (
    <MuralReveal className={className}>
      <figure>
        <HeritageFrame tradition={tradition} className="p-3 sm:p-4">
          <div className={`relative overflow-hidden bg-background ${ASPECT_CLASSES[aspectRatio]}`}>
            <ResponsivePicture
              asset={asset}
              lang={lang}
              sizes={sizes}
              priority={priority}
              onError={() => setFailed(true)}
            />
          </div>
          <MediaAttribution asset={asset} />
        </HeritageFrame>
      </figure>
    </MuralReveal>
  );
}
