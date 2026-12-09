import { useEffect, useState } from 'react';
import type { Language } from '@/types';

export interface DistrictNavSectionItem {
  id: string;
  label: { en: string; hi: string };
}

const DISTRICT_NAV_SECTIONS: DistrictNavSectionItem[] = [
  { id: 'overview', label: { en: 'Overview', hi: 'परिचय' } },
  { id: 'history', label: { en: 'History', hi: 'इतिहास' } },
  { id: 'geography', label: { en: 'Geography', hi: 'भूगोल' } },
  { id: 'food', label: { en: 'Food', hi: 'व्यंजन' } },
  { id: 'culture', label: { en: 'Culture', hi: 'संस्कृति' } },
  { id: 'festivals', label: { en: 'Festivals', hi: 'पर्व एवं मेले' } },
  { id: 'heritage', label: { en: 'Heritage', hi: 'धरोहर' } },
  { id: 'places', label: { en: 'Places', hi: 'प्रमुख स्थल' } },
  { id: 'specialties', label: { en: 'Specialties', hi: 'विशेष पहचान' } },
  { id: 'gallery', label: { en: 'Gallery', hi: 'चित्र दीर्घा' } },
];

interface DistrictSectionNavProps {
  lang: Language;
  visibleSectionIds?: string[];
}

export function DistrictSectionNav({ lang, visibleSectionIds }: DistrictSectionNavProps) {
  const sections = visibleSectionIds
    ? DISTRICT_NAV_SECTIONS.filter((s) => visibleSectionIds.includes(s.id))
    : DISTRICT_NAV_SECTIONS;

  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? 'overview');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const handleJump = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <nav
      aria-label={lang === 'hi' ? 'ज़िला अनुभाग नेविगेशन' : 'District section navigation'}
      className="sticky top-[var(--nav-height)] z-20 -mx-5 border-t border-b border-terracotta/50 bg-surface/95 px-5 py-2.5 backdrop-blur-sm sm:-mx-8 sm:px-8"
    >
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {sections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleJump(section.id);
              }}
              aria-current={isActive ? 'location' : undefined}
              className={`shrink-0 border px-3 py-1.5 text-xs font-semibold tracking-wide whitespace-nowrap transition-colors ${
                isActive
                  ? 'border-primary bg-primary text-surface'
                  : 'border-terracotta/40 bg-background/70 text-text hover:border-primary hover:text-primary'
              }`}
            >
              {section.label[lang]}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
