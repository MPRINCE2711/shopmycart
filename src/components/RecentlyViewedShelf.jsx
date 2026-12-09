import React from 'react';
import { useShop } from '../context/ShopContext';
import { History, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

export default function RecentlyViewedShelf() {
  const {
    recentlyViewed,
    clearRecentlyViewed,
    products,
    addToCart,
    formatPrice,
    setQuickViewProduct
  } = useShop();

  const recentProducts = recentlyViewed
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);

  if (recentProducts.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-orange-100 dark:bg-orange-950/50 text-orange-600 flex items-center justify-center">
            <History className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
              Recently Viewed
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Items you inspected in this session
            </span>
          </div>
        </div>

        <button
          onClick={clearRecentlyViewed}
          className="text-xs text-slate-400 hover:text-rose-500 flex items-center gap-1 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear History</span>
        </button>
      </div>

      {/* Horizontal Scrollable Row */}
      <div className="flex items-center gap-4 overflow-x-auto pb-4 no-scrollbar">
        {recentProducts.map(product => (
          <div
            key={product.id}
            onClick={() => setQuickViewProduct(product)}
            className="group min-w-[200px] max-w-[220px] p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-500 shadow-xs hover:shadow-md transition-all cursor-pointer flex-shrink-0"
          >
            <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900 mb-2">
              <img
                src={product.images[0]}
                alt={product.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <span className="text-[10px] uppercase font-bold text-orange-600 block">
              {product.category}
            </span>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate mt-0.5">
              {product.name}
            </h4>

            <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100 dark:border-slate-700">
              <span className="text-xs font-black text-slate-900 dark:text-white font-mono">
                {formatPrice(product.price)}
              </span>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                }}
                className="p-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white transition-colors"
                title="Add to cart"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
