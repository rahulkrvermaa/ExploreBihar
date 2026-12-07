import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { AssetRecord, Language } from '@/types';
import { AssetFallback } from './AssetFallback';
import { MediaAttribution } from './MediaAttribution';

interface DocumentaryVideoProps {
  asset: AssetRecord;
  className?: string;
  autoPlayInView?: boolean;
}

export function DocumentaryVideo({
  asset,
  className = '',
  autoPlayInView = true,
}: DocumentaryVideoProps) {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !autoPlayInView || prefersReducedMotion || hasError) {
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          const playPromise = video.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {
              // Ignore browser autoplay restrictions; user still has manual controls
            });
          }
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      if (!video.paused) {
        video.pause();
      }
    };
  }, [autoPlayInView, prefersReducedMotion, hasError]);

  if (hasError || asset.verificationStatus !== 'verified' || !asset.localPath) {
    return (
      <AssetFallback
        title={asset.title[lang]}
        locationLabel={asset.actualLocation}
        aspectRatio="16/9"
        className={className}
      />
    );
  }

  return (
    <figure className={className}>
      <HeritageFrame className="p-3 sm:p-4">
        <div className="relative aspect-video overflow-hidden bg-background">
          <video
            ref={videoRef}
            controls
            muted
            loop
            playsInline
            preload="metadata"
            poster={asset.videoMeta?.posterPath}
            aria-label={asset.altText[lang]}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          >
            <source src={asset.localPath} type={asset.mimeType ?? 'video/mp4'} />
          </video>
        </div>
        <MediaAttribution asset={asset} />
      </HeritageFrame>
    </figure>
  );
}
