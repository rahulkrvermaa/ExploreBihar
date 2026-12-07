import { ExternalLink } from 'lucide-react';
import { getSourcesByIds } from '@/data/content/sources';
import type { Language } from '@/types';

interface SourcesListProps {
  sourceIds: string[];
  lang: Language;
  heading?: string;
}

export function SourcesList({ sourceIds, lang, heading }: SourcesListProps) {
  const uniqueIds = Array.from(new Set(sourceIds));
  const sources = getSourcesByIds(uniqueIds);
  if (sources.length === 0) return null;

  const defaultHeading = lang === 'hi' ? 'सत्यापित अभिलेख एवं स्रोत' : 'Verified Records & Sources';

  return (
    <section
      aria-labelledby="verified-sources-heading"
      className="mt-10 border-t border-border pt-8"
    >
      <h2 id="verified-sources-heading" className="font-display text-xl text-text sm:text-2xl">
        {heading ?? defaultHeading}
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {sources.map((src) => (
          <li key={src.id} className="border border-border bg-surface/75 p-4 text-xs">
            <p className="font-semibold tracking-[0.12em] text-primary uppercase">
              {src.institution}
            </p>
            <p className="mt-1 font-medium text-text">{src.title}</p>
            <p className="mt-1 text-text-muted">{src.supportedClaim}</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-text-muted">
              <span>
                {lang === 'hi' ? 'सत्यापन तिथि:' : 'Accessed:'} {src.accessDate}
              </span>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
              >
                {lang === 'hi' ? 'आधिकारिक स्रोत' : 'Official Source'}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
