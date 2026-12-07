import { useTranslation } from 'react-i18next';
import { HeritageAtlas } from '@/features/map/components/HeritageAtlas';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function AtlasPage() {
  const { i18n, t } = useTranslation();
  const titlePrefix = i18n.language === 'hi' ? 'विरासत मानचित्र' : 'Heritage Atlas';

  useDocumentTitle(`${titlePrefix} | ${t('brand.name')}`);

  return <HeritageAtlas />;
}

export default AtlasPage;
