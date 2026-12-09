import React, { useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES, BRANDS } from '../data/products';
import ProductCard from './ProductCard';
import { 
  SlidersHorizontal, 
  RotateCcw, 
  LayoutGrid, 
  List, 
  Star, 
  Check, 
  X, 
  Flame, 
  SearchX, 
  ChevronDown,
  Tag
} from 'lucide-react';

function FilterContent({
  hasActiveFilters,
  handleResetFilters,
  selectedBrand,
  setSelectedBrand,
  brandCounts,
  selectedCategory,
  setSelectedCategory,
  categoryCounts,
  formatPrice,
  maxPrice,
  handleMaxPriceChange,
  selectedRating,
  setSelectedRating,
  onlyInStock,
  setOnlyInStock,
  onlyFlashDeals,
  setOnlyFlashDeals
}) {
  return (
    <div className="space-y-6">
      {/* Header with Reset */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-orange-600" />
          <h3 className="font-bold text-slate-900 dark:text-white text-sm">Filters</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={handleResetFilters}
            className="text-xs font-semibold text-orange-600 hover:text-orange-700 flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All</span>
          </button>
        )}
      </div>

      {/* Brands Filter (Nike, Adidas, Jordan, etc.) */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5 flex items-center gap-1.5">
          <Tag className="w-3.5 h-3.5 text-orange-500" />
          <span>Top Sneaker Brands</span>
        </h4>
        <div className="grid grid-cols-2 gap-1.5">
          {BRANDS.map(b => {
            const isSelected = selectedBrand === b.id;
            const count = brandCounts[b.id] || 0;

            return (
              <button
                key={b.id}
                onClick={() => setSelectedBrand(b.id)}
                className={`flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 hover:bg-orange-50 dark:hover:bg-slate-700 hover:text-orange-600'
                }`}
              >
                <span className="truncate">{b.name}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isSelected 
                    ? 'bg-white/20 dark:bg-slate-900/20 text-white dark:text-slate-900' 
                    : 'bg-slate-200/80 dark:bg-slate-600 text-slate-500 dark:text-slate-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Categories */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
          Categories & Silhouettes
        </h4>
        <div className="space-y-1">
          {CATEGORIES.map(cat => {
            const isSelected = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] || 0;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-orange-500 text-white font-bold shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-orange-50 dark:hover:bg-slate-700 hover:text-orange-600'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isSelected ? 'bg-white/25 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Slider */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Max Price
          </h4>
          <span className="text-xs font-bold text-orange-600 font-mono">
            Up to {formatPrice(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min="50"
          max="350"
          step="10"
          value={maxPrice}
          onChange={(e) => handleMaxPriceChange(Number(e.target.value))}
          className="w-full accent-orange-500 cursor-pointer"
        />
        <div className="flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 mt-1 font-mono">
          <span>{formatPrice(50)}</span>
          <span>{formatPrice(200)}</span>
          <span>{formatPrice(350)}</span>
        </div>
      </div>

      {/* Customer Rating */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
          Customer Rating
        </h4>
        <div className="space-y-1.5">
          {[4.8, 4.5, 4.0].map(rating => (
            <button
              key={rating}
              onClick={() => setSelectedRating(selectedRating === rating ? 0 : rating)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${
                selectedRating === rating
                  ? 'bg-amber-500 text-white font-bold shadow-sm'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(rating) 
                          ? 'fill-amber-400 text-amber-400' 
                          : 'text-slate-300 dark:text-slate-600'
                      }`}
                    />
                  ))}
                </div>
                <span>{rating} & Above</span>
              </div>
              {selectedRating === rating && <Check className="w-3.5 h-3.5" />}
            </button>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-3">
        <label className="flex items-center justify-between cursor-pointer group">
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white">
            In Stock Only
          </span>
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => setOnlyInStock(e.target.checked)}
            className="w-4 h-4 text-orange-600 rounded accent-orange-500 cursor-pointer"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer group">
          <span className="text-xs font-medium text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
            Flash Drop Specials Only
          </span>
          <input
            type="checkbox"
            checked={onlyFlashDeals}
            onChange={(e) => setOnlyFlashDeals(e.target.checked)}
            className="w-4 h-4 text-orange-600 rounded accent-orange-500 cursor-pointer"
          />
        </label>
      </div>
    </div>
  );
}

export default function ProductGrid({ mobileFiltersOpen, onCloseMobileFilters }) {
  const {
    products,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedBrand,
    setSelectedBrand,
    priceRange,
    setPriceRange,
    selectedRating,
    setSelectedRating,
    sortBy,
    setSortBy,
    onlyInStock,
    setOnlyInStock,
    onlyFlashDeals,
    setOnlyFlashDeals,
    viewMode,
    setViewMode,
    formatPrice
  } = useShop();

  const maxPrice = priceRange[1];

  const handleMaxPriceChange = (val) => {
    setPriceRange([0, val]);
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSearchQuery('');
    setPriceRange([0, 1000]);
    setSelectedRating(0);
    setOnlyInStock(false);
    setOnlyFlashDeals(false);
    setSortBy('featured');
  };

  const hasActiveFilters = 
    selectedCategory !== 'all' || 
    selectedBrand !== 'all' || 
    searchQuery.trim() !== '' || 
    maxPrice < 1000 || 
    selectedRating > 0 || 
    onlyInStock || 
    onlyFlashDeals;

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products.filter(item => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesDesc = item.description?.toLowerCase().includes(q);
        const matchesBrand = item.brand?.toLowerCase().includes(q);
        const matchesCat = item.category.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesCat && !matchesBrand) return false;
      }

      // Brand filter
      if (selectedBrand !== 'all' && item.brand !== selectedBrand) {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }

      // Price filter
      if (item.price > maxPrice) {
        return false;
      }

      // Rating filter
      if (selectedRating > 0 && item.rating < selectedRating) {
        return false;
      }

      // Stock
      if (onlyInStock && item.stock <= 0) {
        return false;
      }

      // Flash Deals
      if (onlyFlashDeals && !item.isFlashDeal) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'popular') return b.reviewsCount - a.reviewsCount;
      return 0; // 'featured' retains natural catalog order
    });
  }, [products, searchQuery, selectedCategory, selectedBrand, maxPrice, selectedRating, onlyInStock, onlyFlashDeals, sortBy]);

  const { brandCounts, categoryCounts } = useMemo(() => {
    const bCounts = { all: products.length };
    const cCounts = { all: products.length };
    for (const p of products) {
      if (p.brand) bCounts[p.brand] = (bCounts[p.brand] || 0) + 1;
      if (p.category) cCounts[p.category] = (cCounts[p.category] || 0) + 1;
    }
    return { brandCounts: bCounts, categoryCounts: cCounts };
  }, [products]);

  const filterContentProps = {
    hasActiveFilters,
    handleResetFilters,
    selectedBrand,
    setSelectedBrand,
    brandCounts,
    selectedCategory,
    setSelectedCategory,
    categoryCounts,
    formatPrice,
    maxPrice,
    handleMaxPriceChange,
    selectedRating,
    setSelectedRating,
    onlyInStock,
    setOnlyInStock,
    onlyFlashDeals,
    setOnlyFlashDeals
  };

  return (
    <section id="products-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Desktop Sidebar (Left Col) */}
        <aside className="hidden lg:block lg:col-span-1">
          <div className="sticky top-32 p-5 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-sm">
            <FilterContent {...filterContentProps} />
          </div>
        </aside>

        {/* Mobile Filter Drawer Modal */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            {/* Backdrop */}
            <div 
              onClick={onCloseMobileFilters} 
              className="fixed inset-0 bg-black/55 sm:backdrop-blur-xs transition-opacity" 
            />

            {/* Drawer */}
            <div className="relative ml-auto w-full max-w-xs bg-white dark:bg-slate-800 h-full shadow-2xl p-6 overflow-y-auto flex flex-col justify-between z-10">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-700 mb-4">
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">Filter Sneakers</h3>
                  <button
                    onClick={onCloseMobileFilters}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <FilterContent {...filterContentProps} />
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-slate-700 mt-6">
                <button
                  onClick={onCloseMobileFilters}
                  className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl text-sm shadow-md shadow-orange-500/25"
                >
                  Apply Filters ({filteredProducts.length} kicks)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Products Results (Right Col) */}
        <main className="lg:col-span-3">
          {onlyFlashDeals && (
            <div className="flex items-start gap-3 p-4 mb-5 rounded-2xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900 text-orange-900 dark:text-orange-200">
              <Flame className="w-5 h-5 mt-0.5 text-orange-500 flex-shrink-0" />
              <div>
                <h2 className="text-sm font-bold">Special offers on these shoes</h2>
                <p className="text-xs mt-1 text-orange-800/80 dark:text-orange-200/80">
                  Browse deal shoes below. Each offer and product discount is shown on its card.
                </p>
              </div>
            </div>
          )}
          
          {/* Top Controls Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm mb-6">
            
            {/* Results Count & Current Category / Brand */}
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white capitalize">
                  {selectedBrand !== 'all' ? `${selectedBrand} Sneakers` : selectedCategory === 'all' ? 'All Authentic Kicks' : CATEGORIES.find(c => c.id === selectedCategory)?.name || selectedCategory}
                </h2>
                {selectedBrand !== 'all' && (
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-orange-500 text-white">
                    {selectedBrand}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Showing <strong className="text-slate-800 dark:text-slate-200">{filteredProducts.length}</strong> verified drops
              </p>
            </div>

            {/* Controls (Sort & Layout View) */}
            <div className="flex w-full sm:w-auto items-center gap-3">
              
              {/* Sort By Dropdown */}
              <div className="relative min-w-0 flex-1 sm:flex-none">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full sm:w-auto appearance-none bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-xs font-semibold py-2 pl-3 pr-8 rounded-xl focus:outline-none focus:border-orange-500 cursor-pointer"
                >
                  <option value="featured">Featured / Hype Drops</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Customer Rating</option>
                  <option value="popular">Most Popular Reviews</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-2.5 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              </div>

              {/* View Switcher (Grid vs List) */}
              <div className="flex items-center bg-slate-100 dark:bg-slate-700 rounded-xl p-0.5 border border-slate-200 dark:border-slate-600">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === 'grid'
                      ? 'bg-white dark:bg-slate-800 text-orange-600 shadow-xs'
                      : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === 'list'
                      ? 'bg-white dark:bg-slate-800 text-orange-600 shadow-xs'
                      : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

          {/* Active Filter Badges */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">Active filters:</span>
              
              {selectedBrand !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs">
                  Brand: {selectedBrand}
                  <button onClick={() => setSelectedBrand('all')} className="hover:text-orange-400 ml-0.5">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {selectedCategory !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800">
                  Category: {CATEGORIES.find(c => c.id === selectedCategory)?.name}
                  <button onClick={() => setSelectedCategory('all')} className="hover:text-orange-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {searchQuery && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800">
                  Search: "{searchQuery}"
                  <button onClick={() => setSearchQuery('')} className="hover:text-orange-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {maxPrice < 1000 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800">
                  Under {formatPrice(maxPrice)}
                  <button onClick={() => handleMaxPriceChange(1000)} className="hover:text-orange-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {selectedRating > 0 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800">
                  ★ {selectedRating}+
                  <button onClick={() => setSelectedRating(0)} className="hover:text-orange-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {onlyFlashDeals && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-50 dark:bg-orange-950/50 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800">
                  Flash Drops Only
                  <button onClick={() => setOnlyFlashDeals(false)} className="hover:text-orange-900">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              <button
                onClick={handleResetFilters}
                className="text-xs text-slate-500 dark:text-slate-400 hover:text-orange-600 underline underline-offset-2 ml-1"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Product Items Display */}
          {filteredProducts.length > 0 ? (
            <div className={
              viewMode === 'grid'
                ? "grid grid-cols-1 min-[400px]:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6"
                : "flex flex-col gap-4"
            }>
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  layout={viewMode}
                />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="text-center py-16 px-4 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700 shadow-sm">
              <div className="w-16 h-16 rounded-3xl bg-orange-50 dark:bg-slate-700 text-orange-500 flex items-center justify-center mx-auto mb-4">
                <SearchX className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                No sneakers match your filters
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-6">
                Try selecting "All Brands", widening your price range, or clearing active filters.
              </p>
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-md shadow-orange-500/25 transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            </div>
          )}

        </main>
      </div>
    </section>
  );
}
