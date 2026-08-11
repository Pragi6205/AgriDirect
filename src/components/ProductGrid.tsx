import React, { useState } from 'react';
import { Product, FilterState } from '../types';
import { ProductCard } from './ProductCard';
import { ArrowUpDown, Grid, SlidersHorizontal, PackageX } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  filterState: FilterState;
  onAddToCart: (product: Product, quantity?: number) => void;
  onViewProduct: (product: Product) => void;
  savedProductIds: string[];
  onToggleSave: (productId: string) => void;
  onResetFilters: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  filterState,
  onAddToCart,
  onViewProduct,
  savedProductIds,
  onToggleSave,
  onResetFilters
}) => {
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc' | 'rating' | 'freshness'>('recommended');

  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'freshness') return (b.isFreshToday ? 1 : 0) - (a.isFreshToday ? 1 : 0);
    return 0; // recommended default
  });

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-[#E2E8F0]">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="font-heading font-black text-2xl text-[#101C17] uppercase tracking-tight">
              {filterState.category === 'ALL' ? 'MARKETPLACE PRODUCE BATCHES' : `${filterState.category} PRODUCE`}
            </h2>
            <span className="bg-[#DDEFE4] text-[#16A05D] text-xs font-mono font-bold px-2 py-0.5 rounded">
              {products.length} BATCHES
            </span>
          </div>
          <p className="text-xs text-[#68716C] mt-0.5">
            Verified direct farm inventory • Prices guaranteed by regional agricultural co-operatives
          </p>
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center space-x-2 self-end sm:self-auto">
          <ArrowUpDown className="w-4 h-4 text-[#68716C]" />
          <span className="text-xs font-mono text-[#68716C] uppercase font-bold">SORT BY:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-white border border-[#E2E8F0] text-xs font-semibold text-[#101C17] rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#16A05D]"
          >
            <option value="recommended">Recommended Marketplace Order</option>
            <option value="freshness">Fresh Harvest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Grid of Product Cards */}
      {sortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onViewProduct={onViewProduct}
              isSaved={savedProductIds.includes(product.id)}
              onToggleSave={onToggleSave}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-12 text-center max-w-lg mx-auto space-y-4 my-8">
          <div className="w-12 h-12 rounded-full bg-[#E2E8F0] text-[#68716C] flex items-center justify-center mx-auto">
            <PackageX className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-extrabold text-lg text-[#101C17]">
            NO PRODUCE BATCHES MATCH YOUR FILTERS
          </h3>
          <p className="text-xs text-[#68716C]">
            Try adjusting your region, category, or price parameters to discover available farm inventory.
          </p>
          <button
            onClick={onResetFilters}
            className="bg-[#16A05D] hover:bg-[#12824B] text-white font-heading font-bold text-xs px-5 py-2.5 rounded-lg transition-colors inline-block"
          >
            RESET ALL FILTERS
          </button>
        </div>
      )}

    </section>
  );
};
