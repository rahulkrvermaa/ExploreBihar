import { useTranslation } from 'react-i18next';
import type { Chapter, Language } from '@/types';

interface ChapterIndicatorProps {
  chapters: Chapter[];
  activeChapterId: string | null;
  onSelectChapter?: (chapterId: string) => void;
}

export function ChapterIndicator({
  chapters,
  activeChapterId,
  onSelectChapter,
}: ChapterIndicatorProps) {
  const { i18n, t } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';

  const handleClick = (chapterId: string) => {
    if (onSelectChapter) {
      onSelectChapter(chapterId);
      return;
    }
    const target = document.getElementById(`chapter-${chapterId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label={t('common.chapterProgress')}
      className="hidden xl:fixed xl:top-1/2 xl:right-5 xl:z-30 xl:flex xl:-translate-y-1/2 xl:flex-col xl:gap-2.5 xl:border xl:border-terracotta/45 xl:bg-surface/95 xl:px-2.5 xl:py-3"
    >
      {chapters.map((chapter) => {
        const isActive = activeChapterId === chapter.id;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => handleClick(chapter.id)}
            aria-current={isActive ? 'step' : undefined}
            aria-label={`${chapter.sequence} — ${chapter.title[lang]}`}
            className="group flex items-center justify-end gap-2 py-0.5 text-right"
          >
            <span
              className={`font-mono text-[11px] font-medium transition-colors ${
                isActive ? 'text-primary' : 'text-text-muted group-hover:text-text'
              }`}
            >
              {chapter.sequence}
            </span>
            <span
              aria-hidden="true"
              className={`block h-2 w-2 rotate-45 border transition-colors ${
                isActive
                  ? 'border-primary bg-primary'
                  : 'border-terracotta bg-transparent group-hover:border-primary'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
