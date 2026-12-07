import { ResponsivePicture } from '@/components/media/ResponsivePicture';
import { getAssetById } from '@/data/assets';
import type { Language } from '@/types';

/**
 * Full-screen heritage plaster wall backdrop with the two featured Mithila
 * paintings mounted symmetrically left and right in carved teakwood and
 * sandstone-mat heritage frames flanking the central Ganga gateway.
 */
export function MithilaMuralBackdrop({ lang = 'en' }: { lang?: Language }) {
  const plasterAsset = getAssetById('img-lime-plaster-wall');
  const leftPeacock = getAssetById('img-hero-mithila-peacock');
  const rightArdhanarishvara = getAssetById('img-hero-ardhanarishvara');

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Primary photographed lime-plaster wall texture */}
      {plasterAsset && (
        <ResponsivePicture
          asset={plasterAsset}
          lang={lang}
          className="absolute inset-0 h-full w-full scale-110 object-cover object-[50%_18%] opacity-65 mix-blend-multiply"
          priority
        />
      )}

      {/* Secondary cross-grained earthen plaster layer for organic wall depth */}
      {plasterAsset && (
        <ResponsivePicture
          asset={plasterAsset}
          lang={lang}
          className="absolute inset-0 h-full w-full scale-125 rotate-180 object-cover object-[50%_22%] opacity-25 mix-blend-soft-light"
          priority
        />
      )}

      {/* Warm lime-ochre & terracotta earthen wall wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_46%,rgba(244,233,212,0.52)_0%,rgba(225,204,167,0.44)_56%,rgba(148,92,56,0.34)_100%)]" />

      {/* Left Framed Painting: Mithila Peacock & Floral Mandala */}
      {leftPeacock && (
        <div
          data-mural-left
          className="absolute top-[19%] left-4 hidden w-[21vw] max-w-[310px] will-change-transform md:block lg:left-8 xl:left-12"
        >
          <div className="border-[5px] border-[#4A2B1B] bg-[#EDE0C8] p-2 shadow-[0_14px_28px_rgba(43,30,22,0.28),inset_0_1px_0_rgba(255,255,255,0.4)] lg:border-[6px] lg:p-2.5">
            <div className="border border-[#7A1E19]/75 bg-[#F6EFE2] p-1">
              <ResponsivePicture
                asset={leftPeacock}
                lang={lang}
                className="aspect-[3/4] w-full object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      )}

      {/* Right Framed Painting: Soni Jha — Ardhanarishvara Mithila Masterpiece */}
      {rightArdhanarishvara && (
        <div
          data-mural-right
          className="absolute top-[17%] right-4 hidden w-[20vw] max-w-[295px] will-change-transform md:block lg:right-8 xl:right-12"
        >
          <div className="border-[5px] border-[#4A2B1B] bg-[#EDE0C8] p-2 shadow-[0_14px_28px_rgba(43,30,22,0.28),inset_0_1px_0_rgba(255,255,255,0.4)] lg:border-[6px] lg:p-2.5">
            <div className="border border-[#7A1E19]/75 bg-[#F6EFE2] p-1">
              <ResponsivePicture
                asset={rightArdhanarishvara}
                lang={lang}
                className="aspect-[2/3] w-full object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      )}

      {/* Mobile Framed Pair (390px): Compact matched frames below the archway */}
      {(leftPeacock || rightArdhanarishvara) && (
        <div className="absolute inset-x-6 bottom-12 flex items-center justify-center gap-4 md:hidden">
          {leftPeacock && (
            <div className="w-[96px] border-[3px] border-[#4A2B1B] bg-[#EDE0C8] p-1 shadow-[0_6px_14px_rgba(43,30,22,0.24)]">
              <div className="border border-[#7A1E19]/70 p-0.5">
                <ResponsivePicture
                  asset={leftPeacock}
                  lang={lang}
                  className="aspect-[3/4] w-full object-cover"
                  priority
                />
              </div>
            </div>
          )}
          {rightArdhanarishvara && (
            <div className="w-[88px] border-[3px] border-[#4A2B1B] bg-[#EDE0C8] p-1 shadow-[0_6px_14px_rgba(43,30,22,0.24)]">
              <div className="border border-[#7A1E19]/70 p-0.5">
                <ResponsivePicture
                  asset={rightArdhanarishvara}
                  lang={lang}
                  className="aspect-[2/3] w-full object-cover"
                  priority
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Subtle architectural earthen dado band grounding the base of the wall */}
      <div className="absolute right-0 bottom-0 left-0 h-16 bg-gradient-to-t from-[#966847]/22 via-[#B58963]/10 to-transparent" />
    </div>
  );
}
