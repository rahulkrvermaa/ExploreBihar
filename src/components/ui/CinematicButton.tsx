import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface BaseProps {
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}

interface LinkButtonProps extends BaseProps {
  to: string;
  onClick?: () => void;
}

interface NativeButtonProps extends BaseProps {
  to?: never;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
}

type CinematicButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'border-2 border-primary bg-primary text-surface hover:bg-text hover:border-text',
  secondary:
    'border-2 border-terracotta bg-surface text-text hover:border-primary hover:text-primary',
  ghost:
    'border border-transparent bg-transparent text-text-muted hover:text-primary hover:border-terracotta/50',
};

export function CinematicButton(props: CinematicButtonProps) {
  const { variant = 'primary', children, className = '', icon } = props;
  const baseClass =
    'inline-flex min-h-[44px] items-center justify-center gap-2.5 px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-primary';
  const combinedClass = `${baseClass} ${VARIANT_CLASSES[variant]} ${className}`;

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={combinedClass}>
        <span>{children}</span>
        {icon ? <span aria-hidden="true">{icon}</span> : null}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props.ariaLabel}
      className={`${combinedClass} disabled:cursor-not-allowed disabled:opacity-50`}
    >
      <span>{children}</span>
      {icon ? <span aria-hidden="true">{icon}</span> : null}
    </button>
  );
}
