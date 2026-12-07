import { ExternalLink } from 'lucide-react';
import { getSourcesByIds } from '@/data/content/sources';
import type { HistoricalEvent } from '@/types/content';
import type { Language } from '@/types';

interface HistoricalTimelineProps {
  events: HistoricalEvent[];
  lang: Language;
  heading?: string;
}

export function HistoricalTimeline({ events, lang, heading }: HistoricalTimelineProps) {
  if (events.length === 0) return null;

  const defaultHeading = lang === 'hi' ? 'ऐतिहासिक कालक्रम' : 'Historical Timeline';

  return (
    <section aria-labelledby="historical-timeline-heading" className="mt-10">
      <h2 id="historical-timeline-heading" className="font-display text-2xl text-text sm:text-3xl">
        {heading ?? defaultHeading}
      </h2>

      <ol className="relative mt-6 space-y-6 border-l-2 border-primary/35 pl-6">
        {events.map((event) => {
          const sources = getSourcesByIds(event.sourceIds);
          return (
            <li key={event.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[31px] h-3 w-3 rotate-45 border-2 border-primary bg-surface"
              />
              <div className="border border-border bg-surface/85 p-4 sm:p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase">
                  <span className="border border-primary/35 bg-primary/10 px-2.5 py-0.5 text-primary">
                    {event.dateLabel[lang]}
                  </span>
                  <span className="text-text-muted">
                    {event.era}
                    {event.isApproximate
                      ? lang === 'hi'
                        ? ' · अनुमानित काल'
                        : ' · Approximate'
                      : ''}
                  </span>
                </div>

                <h3 className="font-display mt-2.5 text-xl text-text">{event.title[lang]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {event.summary[lang]}
                </p>

                {sources.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-3 border-t border-border/60 pt-2.5 text-xs text-text-muted">
                    <span className="font-medium text-text">
                      {lang === 'hi' ? 'संदर्भ:' : 'Source:'}
                    </span>
                    {sources.map((src) => (
                      <a
                        key={src.id}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-primary hover:underline"
                      >
                        {src.institution}
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
