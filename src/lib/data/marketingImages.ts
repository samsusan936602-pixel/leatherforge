import type { CSSProperties } from 'react';
import catalogData from './marketing-images.json';

export interface MarketingImage {
  id: string;
  src: string;
  alt: string;
  usage: string;
  pexelsId: number;
  photographer: string;
  sourceUrl: string;
  license: string;
  downloadedAt: string;
  width: number;
  height: number;
  maxBytes: number;
  quality: number;
  desktopPosition: string;
  mobilePosition: string;
}

const catalog = catalogData as MarketingImage[];
const byId = new Map(catalog.map((image) => [image.id, image]));

export function getMarketingImage(id: string): MarketingImage {
  const image = byId.get(id);
  if (!image) {
    throw new Error(`Unknown marketing image: ${id}`);
  }
  return image;
}

export function marketingImageStyle(image: MarketingImage): CSSProperties {
  return {
    '--marketing-position-mobile': image.mobilePosition,
    '--marketing-position-desktop': image.desktopPosition,
  } as CSSProperties;
}

export const marketingImages = {
  home: {
    hero: getMarketingImage('home-hero'),
    categories: [
      getMarketingImage('home-category-starter'),
      getMarketingImage('home-category-tools'),
      getMarketingImage('home-category-workspace'),
      getMarketingImage('home-category-storage'),
    ],
    process: [
      getMarketingImage('home-process-cut'),
      getMarketingImage('home-process-punch'),
      getMarketingImage('home-process-stitch'),
      getMarketingImage('home-process-finish'),
      getMarketingImage('home-process-create'),
    ],
    gallery: Array.from({ length: 8 }, (_, index) =>
      getMarketingImage(
        `community-inspiration-${String(index + 1).padStart(2, '0')}`,
      ),
    ),
  },
  about: {
    hero: getMarketingImage('about-hero'),
    mission: getMarketingImage('about-mission'),
  },
  learn: {
    hero: getMarketingImage('learn-hero'),
    articles: Array.from({ length: 6 }, (_, index) =>
      getMarketingImage(`learn-article-${String(index + 1).padStart(2, '0')}`),
    ),
  },
  community: {
    hero: getMarketingImage('community-hero'),
    inspiration: Array.from({ length: 12 }, (_, index) =>
      getMarketingImage(
        `community-inspiration-${String(index + 1).padStart(2, '0')}`,
      ),
    ),
  },
} as const;
