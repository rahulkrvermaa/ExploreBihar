import { Component, type ErrorInfo, type ReactNode } from 'react';
import i18n from '@/i18n/config';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('BiharVerse ErrorBoundary caught error:', error, info);
  }

  private handleReload = () => {
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex min-h-dvh flex-col items-center justify-center bg-background px-6 text-center text-text"
        >
          <p className="text-xs tracking-[0.2em] text-gold uppercase">BiharVerse</p>
          <h1 className="font-display mt-3 text-3xl">{i18n.t('common.errorTitle')}</h1>
          <p className="mt-3 max-w-md text-sm text-text-muted">{i18n.t('common.errorBody')}</p>
          <button
            type="button"
            onClick={this.handleReload}
            className="mt-6 min-h-[44px] rounded-sm border border-gold bg-gold px-6 py-2.5 text-sm font-medium text-background transition-colors hover:bg-gold-light"
          >
            {i18n.t('common.reload')}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
