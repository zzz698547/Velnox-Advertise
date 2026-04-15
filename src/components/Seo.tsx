import { useEffect } from 'react';

type SeoProps = {
  title: string;
  description: string;
  path?: string;
};

export function Seo({ title, description, path = '/' }: SeoProps) {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://example.com';
  const url = `${origin}${path}`;

  useEffect(() => {
    document.title = title;

    const upsertMeta = (
      selector: string,
      attributes: Record<string, string>,
      content: string,
      elementName: 'meta' | 'link' = 'meta',
    ) => {
      let tag = document.head.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null;
      if (!tag) {
        tag = document.createElement(elementName);
        Object.entries(attributes).forEach(([key, value]) => tag?.setAttribute(key, value));
        document.head.appendChild(tag);
      }

      if (elementName === 'link') {
        (tag as HTMLLinkElement).href = content;
      } else {
        (tag as HTMLMetaElement).content = content;
      }
    };

    upsertMeta('meta[name="description"]', { name: 'description' }, description);
    upsertMeta('link[rel="canonical"]', { rel: 'canonical' }, url, 'link');
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, title);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, description);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, url);
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image');
  }, [title, description, url]);

  return null;
}
