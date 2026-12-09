import { useTranslation } from 'react-i18next';
import { MaaGangaSection } from '@/features/maa-ganga/MaaGangaSection';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { Language } from '@/types';

export function MaaGangaPage() {
  const { i18n, t } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';

  useDocumentTitle(
    `${lang === 'hi' ? 'माँ गंगा — बिहार की जीवनधारा' : 'Maa Ganga — The Divine Lifeline of Bihar'} | ${t('brand.name')}`,
    {
      description:
        lang === 'hi'
          ? 'बक्सर के चौसा से कटिहार तक ४४५ किमी की माँ गंगा यात्रा, १२ तटवर्ती ज़िले, विक्रमशिला डॉल्फ़िन अभयारण्य और छठ पूजा।'
          : 'Explore Maa Ganga’s 445 km journey through Bihar across 12 riverbank districts from Buxar to Katihar, tributaries, Vikramshila Dolphin Sanctuary, and Chhath Puja.',
      canonicalPath: '/maa-ganga',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'Maa Ganga — The Divine Lifeline of Bihar',
        alternativeHeadline: 'माँ गंगा — बिहार की जीवनधारा',
        inLanguage: ['en', 'hi'],
        url: 'https://explorebihar.vercel.app/maa-ganga',
      },
    },
  );

  return <MaaGangaSection headingLevel="h1" />;
}

export default MaaGangaPage;
