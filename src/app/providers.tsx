import type { ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';
import { ScrollEngineProvider } from '@/animations/scrollEngine';
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary';
import i18n from '@/i18n/config';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary>
      <I18nextProvider i18n={i18n}>
        <ScrollEngineProvider>{children}</ScrollEngineProvider>
      </I18nextProvider>
    </ErrorBoundary>
  );
}
