import { useEffect, useState } from 'react';
import { ChevronUp, List } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Chapter, Language } from '@/types';

interface ChapterProgressProps {
  chapters: Chapter[];
  activeChapterId: string | null;
  onSelectChapter: (chapterId: string) => void;
}

export function ChapterProgress({
  chapters,
  activeChapterId,
  onSelectChapter,
}: ChapterProgressProps) {
  const { i18n, t } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';
  const [mobileExpanded, setMobileExpanded] = useState(false);
  const [showRail, setShowRail] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const bounds = document.getElementById('chapters-preview')?.getBoundingClientRect();
      setShowRail(
        Boolean(
          bounds &&
          bounds.top < window.innerHeight * 0.65 &&
          bounds.bottom > window.innerHeight * 0.4,
        ),
      );
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const activeChapter = chapters.find((c) => c.id === activeChapterId) ?? chapters[0];

  const handleJump = (chapterId: string) => {
    onSelectChapter(chapterId);
    setMobileExpanded(false);
  };

  return (
    <>
      {/* Desktop Chapter Progress Rail: appears discreetly after exiting the opening heritage wall */}
      <nav
        inert={!showRail}
        aria-label={t('common.chapterProgress')}
        className={`hidden xl:fixed xl:top-1/2 xl:right-3.5 xl:z-30 xl:flex xl:-translate-y-1/2 xl:flex-col xl:gap-2 xl:px-1.5 xl:py-2 xl:transition-opacity xl:duration-300 ${
          showRail ? 'xl:opacity-85 hover:xl:opacity-100' : 'xl:pointer-events-none xl:opacity-0'
        }`}
      >
        {chapters.map((chapter) => {
          const isActive = activeChapterId === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => handleJump(chapter.id)}
              aria-current={isActive ? 'step' : undefined}
              aria-label={`${chapter.sequence} — ${chapter.title[lang]}`}
              title={`${chapter.sequence} — ${chapter.title[lang]}`}
              className="group flex items-center justify-end gap-2 py-0.5 text-right"
            >
              {isActive && (
                <span className="max-w-36 border border-terracotta/40 bg-surface px-2 py-1 text-xs font-medium text-primary">
                  {chapter.title[lang]}
                </span>
              )}
              <span
                className={`font-mono text-[10px] font-medium transition-opacity ${
                  isActive
                    ? 'text-primary opacity-100'
                    : 'text-text-muted opacity-55 group-hover:text-text group-hover:opacity-100'
                }`}
              >
                {chapter.sequence}
              </span>
              <span
                aria-hidden="true"
                className={`block h-1.5 w-1.5 rotate-45 border transition-all ${
                  isActive
                    ? 'scale-125 border-primary bg-primary'
                    : 'border-terracotta/70 bg-transparent group-hover:border-primary'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Mobile Compact Chapter Bar (appears once scrolled past the opening wall) */}
      {showRail ? (
        <div className="fixed right-3 bottom-3 left-3 z-30 xl:hidden">
          {mobileExpanded ? (
            <div
              role="region"
              aria-label={t('common.chapterProgress')}
              className="mb-2 border-2 border-terracotta bg-surface p-3 shadow-lg"
            >
              <div className="mb-2 flex items-center justify-between border-b border-terracotta/30 pb-1.5">
                <span className="text-xs font-semibold tracking-wider text-primary uppercase">
                  {t('chapters.title')}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileExpanded(false)}
                  aria-label={t('nav.closeMenu')}
                  className="p-1 text-text-muted hover:text-primary"
                >
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <ul className="grid max-h-56 gap-1 overflow-y-auto sm:grid-cols-2">
                {chapters.map((chapter) => {
                  const isActive = activeChapterId === chapter.id;
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        onClick={() => handleJump(chapter.id)}
                        aria-current={isActive ? 'step' : undefined}
                        className={`flex w-full items-center gap-2 px-2 py-2 text-left text-xs ${
                          isActive
                            ? 'bg-primary font-semibold text-surface'
                            : 'text-text hover:bg-background'
                        }`}
                      >
                        <span className="font-mono">{chapter.sequence}</span>
                        <span className="truncate">{chapter.title[lang]}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}

          {activeChapter ? (
            <button
              type="button"
              onClick={() => setMobileExpanded((prev) => !prev)}
              aria-expanded={mobileExpanded}
              className="flex w-full items-center justify-between border-2 border-terracotta bg-surface/95 px-4 py-2.5 text-xs font-medium text-text shadow-md"
            >
              <span className="flex items-center gap-2 truncate">
                <span className="font-mono font-semibold text-primary">
                  {activeChapter.sequence}
                </span>
                <span className="truncate">{activeChapter.title[lang]}</span>
              </span>
              <List className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
