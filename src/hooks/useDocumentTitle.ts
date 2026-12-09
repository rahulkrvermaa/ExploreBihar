import { useEffect } from 'react';

const SITE_ORIGIN = 'https://explorebihar.vercel.app';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/assets/images/nature/img-ganga-patna-hero.webp`;

export interface PageSeoOptions {
  description?: string;
  canonicalPath?: string;
  ogImage?: string | null;
  jsonLd?: Record<string, unknown> | null;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  if (typeof document === 'undefined') return;
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string): void {
  if (typeof document === 'undefined') return;
  let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

export function useDocumentTitle(title: string, options?: PageSeoOptions): void {
  const description = options?.description;
  const canonicalPath = options?.canonicalPath;
  const ogImage = options?.ogImage;
  const jsonLdString = options?.jsonLd ? JSON.stringify(options.jsonLd) : null;

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = title;
    upsertMeta('property', 'og:title', title);
    upsertMeta('name', 'twitter:title', title);

    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
      upsertMeta('name', 'twitter:description', description);
    }

    if (canonicalPath !== undefined) {
      const normalized = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
      const fullUrl = `${SITE_ORIGIN}${normalized === '/' ? '/' : normalized}`;
      upsertCanonical(fullUrl);
      upsertMeta('property', 'og:url', fullUrl);
    }

    if (ogImage) {
      const fullImg = ogImage.startsWith('http') ? ogImage : `${SITE_ORIGIN}${ogImage}`;
      upsertMeta('property', 'og:image', fullImg);
      upsertMeta('name', 'twitter:image', fullImg);
    } else if (ogImage === null) {
      upsertMeta('property', 'og:image', DEFAULT_OG_IMAGE);
      upsertMeta('name', 'twitter:image', DEFAULT_OG_IMAGE);
    }

    let ldScript = document.querySelector<HTMLScriptElement>('script[data-route-jsonld="true"]');
    if (jsonLdString) {
      if (!ldScript) {
        ldScript = document.createElement('script');
        ldScript.type = 'application/ld+json';
        ldScript.setAttribute('data-route-jsonld', 'true');
        document.head.appendChild(ldScript);
      }
      ldScript.textContent = jsonLdString;
    } else if (ldScript) {
      ldScript.remove();
    }
  }, [title, description, canonicalPath, ogImage, jsonLdString]);
}
