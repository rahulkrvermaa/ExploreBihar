import { useTranslation } from 'react-i18next';

export function RouteLoader() {
  const { t } = useTranslation();

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] items-center justify-center px-6 py-24"
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <div
          aria-hidden="true"
          className="h-6 w-6 animate-spin border-2 border-terracotta border-t-primary"
        />
        <p className="text-sm tracking-wide text-text-muted">{t('common.routeLoading')}</p>
      </div>
    </div>
  );
}
