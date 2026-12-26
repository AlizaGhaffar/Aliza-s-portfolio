import type { Metadata } from 'next';
import { site } from '@/data/site';

// Page metadata with matching Open Graph and Twitter fields. A page's openGraph
// object replaces the layout's rather than merging with it, so every field is set here.
export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      type: 'website',
      locale: 'en',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
  };
}
