import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { BIHAR_OUTLINE_PATHS, BIHAR_OUTLINE_VIEWBOX } from '@/data/biharOutlineSvg';
import { DISTRICTS } from '@/data/districts';
import type { Language } from '@/types';

interface MapFallbackProps {
  selectedDistrictSlug: string | null;
  onSelectDistrict: (slug: string) => void;
  reason?: string;
}

export function MapFallback({ selectedDistrictSlug, onSelectDistrict, reason }: MapFallbackProps) {
  const { i18n } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';

  return (
    <HeritageFrame accent="indigo" className="bg-surface">
      <div className="border-b border-terracotta/35 pb-4">
        <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
          {lang === 'hi' ? 'स्थिर भौगोलिक मानचित्र (फ़ॉलबैक)' : 'Static Geographic Atlas Fallback'}
        </p>
        <p className="mt-1.5 text-sm text-text-muted">
          {reason ??
            (lang === 'hi'
              ? 'इस डिवाइस या ब्राउज़र में WebGL उपलब्ध नहीं है। आप नीचे दिए गए सत्यापित मानचित्र या ज़िला सूची से सभी 38 ज़िलों का अन्वेषण कर सकते हैं।'
              : 'Interactive WebGL rendering is unavailable in this environment. You can still select any of the 38 verified districts below.')}
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <svg
            viewBox={BIHAR_OUTLINE_VIEWBOX}
            className="h-auto w-full border border-terracotta/40 bg-background p-2"
            role="img"
            aria-label={
              lang === 'hi'
                ? 'बिहार के 38 ज़िलों का मानचित्र'
                : 'Interactive SVG map of 38 Bihar districts'
            }
          >
            {BIHAR_OUTLINE_PATHS.map((item) => {
              const isSelected = selectedDistrictSlug === item.slug;
              return (
                <path
                  key={item.slug}
                  d={item.d}
                  fill={isSelected ? '#A63D2F' : '#F5EBD8'}
                  stroke="#30241C"
                  strokeWidth={isSelected ? '1.8' : '1.1'}
                  onClick={() => onSelectDistrict(item.slug)}
                  className="cursor-pointer transition-colors hover:fill-[#D8BA91]"
                />
              );
            })}
          </svg>
        </div>

        <div className="lg:col-span-5">
          <p className="mb-3 text-xs font-semibold tracking-wider text-primary uppercase">
            {lang === 'hi' ? 'सभी 38 ज़िले' : 'All 38 Districts'}
          </p>
          <ul className="grid max-h-[340px] grid-cols-2 gap-1.5 overflow-y-auto pr-1 text-xs">
            {DISTRICTS.map((d) => {
              const isSelected = selectedDistrictSlug === d.slug;
              return (
                <li key={d.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectDistrict(d.slug)}
                    className={`w-full border px-2.5 py-1.5 text-left transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary font-semibold text-surface'
                        : 'border-terracotta/35 bg-background text-text hover:border-primary'
                    }`}
                  >
                    {d.name[lang]}
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-4">
            <Link
              to="/districts"
              className="text-xs font-semibold text-primary underline underline-offset-4"
            >
              {lang === 'hi' ? 'संपूर्ण ज़िला निर्देशिका देखें' : 'Open full 38-district directory'}
            </Link>
          </div>
        </div>
      </div>
    </HeritageFrame>
  );
}
