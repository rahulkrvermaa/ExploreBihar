import { ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { HeritageFrame } from '@/components/heritage/HeritageFrame';
import { ResponsivePicture } from '@/components/media/ResponsivePicture';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ASSET_REGISTRY, OFFICIAL_SOURCES } from '@/data/assets';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { Language } from '@/types';

export function CreditsPage() {
  const { i18n, t } = useTranslation();
  const lang: Language = i18n.language === 'hi' ? 'hi' : 'en';

  useDocumentTitle(`${t('credits.title')} | ${t('brand.name')}`);

  return (
    <div className="mx-auto max-w-[var(--container-max)] px-5 pt-28 pb-24 sm:px-8 sm:pt-36">
      <SectionHeading
        as="h1"
        eyebrow={t('credits.eyebrow')}
        title={t('credits.title')}
        subtitle={t('credits.subtitle')}
        showDivider
      />

      <section className="mt-10">
        <HeritageFrame accent="secondary">
          <h2 className="font-display text-2xl text-text">
            {lang === 'hi'
              ? 'मौलिक डिजिटल सज्जा बनाम बाह्य विरासत सामग्री'
              : 'Original Digital Decorations vs. External Documentary Assets'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-muted">
            {lang === 'hi'
              ? 'वेबसाइट के बॉर्डर (मधुबनी, मंजुषा व सुजनी शैलियों से प्रेरित), मिट्टी-भित्ति बनावट और सजावटी तोरण द्वार मौलिक डिजिटल रेखांकन हैं। नीचे सूचीबद्ध सभी छायाचित्र, वीडियो और भौगोलिक सीमाएँ सत्यापित बाह्य स्रोतों से लाइसेंस सहित संकलित किए गए हैं।'
              : 'Geometric borders (inspired by Madhubani, Manjusha, and Sujani visual principles), mud-wall textures, and the decorative archway are original digital linework. All photographs, documentary video, and geographic boundary datasets listed below are externally sourced and individually licensed.'}
          </p>
        </HeritageFrame>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl text-text">
          {lang === 'hi' ? 'हिंदी वाचन' : 'Hindi narration'}
        </h2>
        <p className="mt-2 text-sm text-text-muted">
          {lang === 'hi'
            ? 'अध्यायों और ज़िलों का हिंदी पाठ पाइपर की प्रथम आवाज़ से तैयार किया गया है।'
            : 'The chapter and district recordings use the Pratham Hindi (India) voice for Piper, trained by PravalX.'}{' '}
          <a
            className="text-primary underline"
            href="https://huggingface.co/rhasspy/piper-voices/blob/main/hi/hi_IN/pratham/medium/MODEL_CARD"
          >
            {lang === 'hi' ? 'आवाज़ का स्रोत' : 'Voice model and dataset credits'}
          </a>
          {' · '}
          <a
            className="text-primary underline"
            href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
          >
            CC BY-NC-SA 4.0 ({lang === 'hi' ? 'प्रशिक्षण डेटा' : 'training data'})
          </a>
        </p>
      </section>
      <section aria-labelledby="official-sources-heading" className="mt-12">
        <h2
          id="official-sources-heading"
          className="font-display text-[length:var(--text-h2)] text-text"
        >
          {t('credits.officialSourcesHeading')}
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {OFFICIAL_SOURCES.map((source) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-start justify-between gap-4 border border-terracotta/55 bg-surface p-5 transition-colors hover:border-primary"
            >
              <div>
                <p className="font-display text-xl font-semibold text-text group-hover:text-primary">
                  {source.title}
                </p>
                <p className="mt-1 text-xs text-text-muted">{source.organization}</p>
              </div>
              <ExternalLink
                className="mt-1 h-4 w-4 shrink-0 text-terracotta group-hover:text-primary"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>

      <section aria-labelledby="asset-registry-heading" className="mt-16">
        <h2
          id="asset-registry-heading"
          className="font-display text-[length:var(--text-h2)] text-text"
        >
          {t('credits.registryHeading')}
        </h2>
        <div className="mt-6 space-y-5">
          {ASSET_REGISTRY.map((asset) => (
            <article key={asset.id}>
              <HeritageFrame>
                <div className="grid gap-6 sm:grid-cols-12">
                  {asset.type === 'image' && asset.localPath ? (
                    <div className="aspect-[4/3] overflow-hidden border border-terracotta/40 bg-background sm:col-span-3">
                      <ResponsivePicture
                        asset={asset}
                        lang={lang}
                        sizes="(max-width: 640px) 100vw, 240px"
                      />
                    </div>
                  ) : null}

                  <div
                    className={
                      asset.type === 'image' && asset.localPath ? 'sm:col-span-9' : 'sm:col-span-12'
                    }
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-terracotta/30 pb-3">
                      <h3 className="font-display text-2xl text-text">{asset.title[lang]}</h3>
                      <span className="border border-terracotta/50 bg-background px-2.5 py-1 text-xs font-semibold text-primary">
                        {t(`chapters.status.${asset.verificationStatus}`)}
                      </span>
                    </div>

                    <dl className="mt-4 grid gap-3 text-xs text-text-muted sm:grid-cols-3">
                      <div>
                        <dt className="font-semibold tracking-wider text-primary uppercase">
                          {t('credits.locationLabel')}
                        </dt>
                        <dd className="mt-1 text-text">{asset.actualLocation}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold tracking-wider text-primary uppercase">
                          {t('credits.licenseLabel')}
                        </dt>
                        <dd className="mt-1 text-text">
                          {asset.licenseUrl ? (
                            <a
                              href={asset.licenseUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 underline decoration-terracotta/50 underline-offset-2 hover:text-primary"
                            >
                              <span>{asset.license}</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          ) : (
                            asset.license
                          )}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold tracking-wider text-primary uppercase">
                          {t('credits.attributionLabel')}
                        </dt>
                        <dd className="mt-1 text-text">{asset.requiredAttribution ?? '—'}</dd>
                      </div>
                    </dl>

                    {asset.modificationInfo || asset.originalSourceUrl ? (
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-terracotta/20 pt-3 text-xs text-text-muted">
                        <span>{asset.modificationInfo}</span>
                        {asset.originalSourceUrl ? (
                          <a
                            href={asset.originalSourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-primary underline decoration-terracotta/50 underline-offset-2"
                          >
                            <span>{t('credits.sourceLabel')}</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>
              </HeritageFrame>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default CreditsPage;
