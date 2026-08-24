import type { Metadata } from 'next';

const BASE_URL = 'https://christkoonce.com';

export function pageMetadata(title: string, description: string, path: string, keywords?: string[]): Metadata {
  return {
    title,
    description,
    keywords: keywords || [],
    openGraph: {
      title: `${title} | LeatherForge`,
      description,
      url: `${BASE_URL}${path}`,
      type: 'website',
    },
    alternates: {
      canonical: path,
    },
  };
}

export const noIndexMetadata: Metadata = {
  robots: { index: false, follow: false },
};
