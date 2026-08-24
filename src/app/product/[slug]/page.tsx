import type { Metadata } from 'next';
import productsData from '@/lib/data/products.json';
import ProductDetailClient from './ProductDetailClient';

type Product = {
  slug: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  subcategory: string;
  rating?: number;
  reviewCount?: number;
  sku: string;
};

export function generateStaticParams() {
  return (productsData as { slug: string }[]).map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = (productsData as Product[]).find((p) => p.slug === params.slug);
  if (!product) {
    return { title: 'Product Not Found' };
  }
  return {
    title: product.name,
    description: product.description,
    keywords: [product.category, product.subcategory, 'leather craft', 'leather tools', product.name],
    openGraph: {
      title: product.name,
      description: product.description,
      type: 'website',
      images: [{ url: product.images[0], width: 800, height: 800, alt: product.name }],
    },
    alternates: {
      canonical: `https://christkoonce.com/product/${product.slug}/`,
    },
  };
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = (productsData as Product[]).find((p) => p.slug === params.slug);

  const jsonLd = product ? {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: `https://christkoonce.com${product.images[0]}`,
    sku: product.sku,
    category: product.category,
    brand: { '@type': 'Brand', name: 'LeatherForge' },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `https://christkoonce.com/product/${product.slug}/`,
    },
    ...(product.rating !== undefined && product.reviewCount !== undefined
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.rating,
            reviewCount: product.reviewCount,
          },
        }
      : {}),
  } : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ProductDetailClient />
    </>
  );
}
