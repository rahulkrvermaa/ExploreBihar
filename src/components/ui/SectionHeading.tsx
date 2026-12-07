import type { ReactNode } from 'react';
import { PaintedDivider } from '@/components/heritage/PaintedDivider';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  action?: ReactNode;
  className?: string;
  showDivider?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  as: HeadingTag = 'h2',
  align = 'left',
  action,
  className = '',
  showDivider = false,
}: SectionHeadingProps) {
  const alignment =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';
  const sizeClass =
    HeadingTag === 'h1'
      ? 'text-[length:var(--text-h1)]'
      : HeadingTag === 'h2'
        ? 'text-[length:var(--text-h2)]'
        : 'text-[length:var(--text-h3)]';

  return (
    <div className={`flex flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow ? (
        <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">{eyebrow}</p>
      ) : null}
      <div className="flex w-full flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className={align === 'center' ? 'mx-auto max-w-3xl' : 'max-w-3xl'}>
          <HeadingTag className={`font-display text-text ${sizeClass}`}>{title}</HeadingTag>
          {subtitle ? (
            <p className="mt-3 text-[length:var(--text-lead)] leading-relaxed text-text-muted">
              {subtitle}
            </p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      {showDivider ? <PaintedDivider className="mt-2 w-full" /> : null}
    </div>
  );
}
