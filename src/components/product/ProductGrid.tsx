'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Grid, List, X } from 'lucide-react';
import type { Product } from '@/lib/types';
import { queryProducts, getSubcategories } from '@/lib/data/productService';
import { getInitialPriceRange } from '@/lib/data/catalog';
import productsData from '@/lib/data/products.json';
import ProductCard from '@/components/product/ProductCard';
import Pagination from '@/components/product/Pagination';

interface ProductGridProps {
  category?: string;
  subcategory?: string;
  title?: string;
  searchQuery?: string;
}

const ITEMS_PER_PAGE = 12;
const CATALOG_PRICE_RANGE = getInitialPriceRange(productsData);

export default function ProductGrid({ category, subcategory, title, searchQuery }: ProductGridProps) {
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('featured');
  const [priceMin, setPriceMin] = useState(CATALOG_PRICE_RANGE.min);
  const [priceMax, setPriceMax] = useState(CATALOG_PRICE_RANGE.max);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedSubcats, setSelectedSubcats] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<{ products: Product[]; total: number; totalPages: number }>({ products: [], total: 0, totalPages: 1 });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const subcategories = useMemo(() => getSubcategories(category), [category]);

  // Build effective subcategory: explicit prop or filter selection
  const effectiveSubcat = subcategory || (selectedSubcats.length === 1 ? selectedSubcats[0] : undefined);

  useEffect(() => {
    setLoading(true);
    setPage(1);
    const r = queryProducts({
      category,
      subcategory: effectiveSubcat,
      search: searchQuery,
      sortBy,
      priceMin,
      priceMax,
      page: 1,
      limit: ITEMS_PER_PAGE,
    });
    setResult({ products: r.products, total: r.total, totalPages: r.totalPages });
    setLoading(false);
  }, [category, effectiveSubcat, searchQuery, sortBy, priceMin, priceMax]);

  // Re-query only when page changes; filter changes are handled by the effect above,
  // which also resets pagination before this effect runs again.
  useEffect(() => {
    if (page === 1) return;
    setLoading(true);
    const r = queryProducts({
      category,
      subcategory: effectiveSubcat,
      search: searchQuery,
      sortBy,
      priceMin,
      priceMax,
      page,
      limit: ITEMS_PER_PAGE,
    });
    setResult({ products: r.products, total: r.total, totalPages: r.totalPages });
    setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  const toggleSubcat = (sub: string) => {
    setSelectedSubcats((prev) =>
      prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub]
    );
  };

  const resetFilters = () => {
    setSelectedSubcats([]);
    setPriceMin(CATALOG_PRICE_RANGE.min);
    setPriceMax(CATALOG_PRICE_RANGE.max);
    setSortBy('featured');
    setPage(1);
  };

  const hasActiveFilters =
    selectedSubcats.length > 0 ||
    priceMin > CATALOG_PRICE_RANGE.min ||
    priceMax < CATALOG_PRICE_RANGE.max;

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center pt-20">
        <div className="text-warm-gray">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Page Header */}
      <div className="bg-dark-brown text-cream py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-brass-gold text-sm tracking-[0.2em] uppercase mb-2">
              {searchQuery ? `Search: "${searchQuery}"` : category || 'All Products'}
            </p>
            <h1 className="font-serif text-3xl md:text-4xl font-bold">
              {title || category || 'Shop All'}
            </h1>
            <p className="text-cream/60 mt-2 text-sm">
              {result.total} {result.total === 1 ? 'product' : 'products'} available
              {result.totalPages > 1 && ` • Page ${page} of ${result.totalPages}`}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* Subcategories */}
              {subcategories.length > 1 && !subcategory && (
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <h3 className="font-serif font-bold text-forge-black mb-3 flex items-center gap-2">
                    <SlidersHorizontal size={16} /> Categories
                  </h3>
                  <div className="space-y-2">
                    {subcategories.map((sub) => (
                      <label key={sub} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={selectedSubcats.includes(sub)} onChange={() => toggleSubcat(sub)} className="accent-brass-gold" />
                        <span className="text-sm text-warm-gray hover:text-forge-black">{sub}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Range */}
              <div className="bg-white rounded-xl p-4 shadow-sm">
                <h3 className="font-serif font-bold text-forge-black mb-3">Price Range</h3>
                <div className="flex items-center gap-2">
                  <input type="number" value={priceMin} onChange={(e) => setPriceMin(Number(e.target.value))} className="w-20 border border-warm-gray/30 rounded px-2 py-1 text-sm" min={CATALOG_PRICE_RANGE.min} max={CATALOG_PRICE_RANGE.max} />
                  <span className="text-warm-gray">-</span>
                  <input type="number" value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="w-20 border border-warm-gray/30 rounded px-2 py-1 text-sm" min={CATALOG_PRICE_RANGE.min} max={CATALOG_PRICE_RANGE.max} />
                </div>
                {hasActiveFilters && (
                  <button onClick={resetFilters} className="text-xs text-brass-gold hover:underline mt-3">Clear all filters</button>
                )}
              </div>
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="border border-warm-gray/30 rounded-lg px-4 py-2 text-sm bg-white">
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name A-Z</option>
                  <option value="newest">Newest</option>
                </select>
                <button onClick={() => setMobileFilterOpen(true)} className="lg:hidden flex items-center gap-1 text-sm text-warm-gray border border-warm-gray/30 rounded-lg px-3 py-2">
                  <SlidersHorizontal size={14} /> Filters
                </button>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-dark-brown text-cream' : 'bg-white text-warm-gray'}`}>
                  <Grid size={18} />
                </button>
                <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-dark-brown text-cream' : 'bg-white text-warm-gray'}`}>
                  <List size={18} />
                </button>
              </div>
            </div>

            {/* Active filter chips */}
            {(selectedSubcats.length > 0 || hasActiveFilters) && (
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedSubcats.map((sub) => (
                  <span key={sub} className="inline-flex items-center gap-1 bg-cream border border-warm-gray/20 rounded-full px-3 py-1 text-xs text-warm-gray">
                    {sub}
                    <button onClick={() => toggleSubcat(sub)} className="text-warm-gray hover:text-red-600"><X size={12} /></button>
                  </span>
                ))}
                {hasActiveFilters && <button onClick={resetFilters} className="text-xs text-brass-gold hover:underline">Clear all</button>}
              </div>
            )}

            {/* Grid */}
            {result.products.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-warm-gray">No products found matching your filters.</p>
                {hasActiveFilters && <button onClick={resetFilters} className="text-brass-gold text-sm hover:underline mt-2">Reset filters</button>}
              </div>
            ) : (
              <>
                <div className={viewMode === 'grid' ? 'grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6' : 'space-y-4'}>
                  {result.products.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} viewMode={viewMode} />
                  ))}
                </div>
                <Pagination page={page} totalPages={result.totalPages} onPageChange={handlePageChange} />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-forge-black/60" onClick={() => setMobileFilterOpen(false)} />
          <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} className="absolute right-0 top-0 bottom-0 w-80 bg-cream overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-serif text-lg font-bold">Filters</h3>
              <button onClick={() => setMobileFilterOpen(false)}><X size={24} className="text-warm-gray" /></button>
            </div>
            {subcategories.length > 1 && !subcategory && (
              <div className="mb-6">
                <h4 className="font-bold text-forge-black mb-2 text-sm">Categories</h4>
                <div className="space-y-2">
                  {subcategories.map((sub) => (
                    <label key={sub} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={selectedSubcats.includes(sub)} onChange={() => toggleSubcat(sub)} className="accent-brass-gold" />
                      <span className="text-sm text-warm-gray">{sub}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
            <div className="mb-6">
              <h4 className="font-bold text-forge-black mb-2 text-sm">Price Range</h4>
              <div className="flex items-center gap-2">
                <input type="number" value={priceMin} onChange={(e) => setPriceMin(Number(e.target.value))} className="w-20 border border-warm-gray/30 rounded px-2 py-1 text-sm" min={CATALOG_PRICE_RANGE.min} max={CATALOG_PRICE_RANGE.max} />
                <span>-</span>
                <input type="number" value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="w-20 border border-warm-gray/30 rounded px-2 py-1 text-sm" min={CATALOG_PRICE_RANGE.min} max={CATALOG_PRICE_RANGE.max} />
              </div>
            </div>
            <button onClick={() => { resetFilters(); setMobileFilterOpen(false); }} className="btn-outline w-full py-2 rounded-lg text-sm">Clear Filters</button>
            <button onClick={() => setMobileFilterOpen(false)} className="btn-brass w-full py-2 rounded-lg text-sm mt-2">Apply Filters</button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
