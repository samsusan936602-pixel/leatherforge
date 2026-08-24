import type { Product } from '@/lib/types';
import productsData from '@/lib/data/products.json';

const ALL_PRODUCTS = productsData as Product[];

export interface ProductQuery {
  category?: string;
  subcategory?: string;
  search?: string;
  sortBy?: string;
  priceMin?: number;
  priceMax?: number;
  page?: number;
  limit?: number;
}

export interface ProductQueryResult {
  products: Product[];
  total: number;
  page: number;
  totalPages: number;
  hasMore: boolean;
}

/**
 * Queries products with filtering, sorting, and pagination.
 * Simulates server-side logic; when a real backend is connected,
 * this will be replaced by apiClient.getProducts().
 */
export function queryProducts(query: ProductQuery): ProductQueryResult {
  let result = [...ALL_PRODUCTS];

  // Category filter
  if (query.category) {
    result = result.filter((p) => p.category === query.category);
  }

  // Subcategory filter
  if (query.subcategory) {
    result = result.filter((p) => p.subcategory === query.subcategory);
  }

  // Search query (name, description, subcategory, category)
  if (query.search && query.search.trim()) {
    const q = query.search.toLowerCase().trim();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  // Price range
  if (query.priceMin !== undefined) {
    result = result.filter((p) => p.price >= query.priceMin!);
  }
  if (query.priceMax !== undefined) {
    result = result.filter((p) => p.price <= query.priceMax!);
  }

  // Sort
  switch (query.sortBy) {
    case 'price-low':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
      break;
    case 'name':
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'newest':
      result.reverse();
      break;
    // 'featured' = default order
  }

  const total = result.length;
  const page = query.page || 1;
  const limit = query.limit || 12;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  const paginated = result.slice(start, start + limit);

  return {
    products: paginated,
    total,
    page,
    totalPages,
    hasMore: page < totalPages,
  };
}

/** Get all subcategories for a given category */
export function getSubcategories(category?: string): string[] {
  const filtered = category
    ? ALL_PRODUCTS.filter((p) => p.category === category)
    : ALL_PRODUCTS;
  return Array.from(new Set(filtered.map((p) => p.subcategory)));
}

/** Get all categories */
export function getCategories(): string[] {
  return Array.from(new Set(ALL_PRODUCTS.map((p) => p.category)));
}

/** Search products by keyword (for search page) */
export function searchProducts(query: string, limit?: number): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  let results = ALL_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.subcategory.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
  if (limit) results = results.slice(0, limit);
  return results;
}

/** Get product by slug */
export function getProductBySlug(slug: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

/** Get related products */
export function getRelatedProducts(product: Product, count = 4): Product[] {
  return ALL_PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, count);
}
