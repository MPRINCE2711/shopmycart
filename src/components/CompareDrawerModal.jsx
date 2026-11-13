import React from 'react';
import { useShop } from '../context/ShopContext';
import { 
  X, 
  Scale, 
  ShoppingBag, 
  Star, 
  Trash2, 
  Check, 
  ExternalLink,
  Plus
} from 'lucide-react';

export default function CompareDrawerModal() {
  const {
    compareList,
    toggleCompare,
    clearCompare,
    isCompareOpen,
    setIsCompareOpen,
    products,
    addToCart,
    formatPrice,
    setQuickViewProduct
  } = useShop();

  const comparedProducts = products.filter(p => compareList.includes(p.id));

  // If dock is closed and not open, only show floating pill if compareList has items
  if (compareList.length === 0) return null;

  return (
    <>
      {/* Floating Bottom Comparison Pill Trigger */}
      {!isCompareOpen && (
        <div className="fixed bottom-6 left-6 z-40 animate-in slide-in-from-bottom duration-300">
          <button
            onClick={() => setIsCompareOpen(true)}
            className="flex items-center gap-3 bg-slate-900 hover:bg-slate-800 text-white pl-4 pr-5 py-3 rounded-2xl shadow-2xl border border-orange-500/30 hover:border-orange-500 active:scale-95 transition-all group"
          >
            <div className="w-8 h-8 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold text-xs shadow-md">
              <Scale className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold leading-tight flex items-center gap-1.5">
                <span>Compare Products</span>
                <span className="bg-orange-500/20 text-orange-400 text-[10px] font-mono px-1.5 py-0.2 rounded-md">
                  {compareList.length}/4
                </span>
              </p>
              <span className="text-[10px] text-slate-400">Click to view side-by-side</span>
            </div>
          </button>
        </div>
      )}

      {/* Comparison Modal Window */}
      {isCompareOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 lg:p-8">
          {/* Backdrop */}
          <div 
            onClick={() => setIsCompareOpen(false)} 
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
          />

          {/* Modal Container */}
          <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 max-w-5xl w-full overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 flex items-center justify-center">
                  <Scale className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-tight">
                    Product Comparison Engine
                  </h2>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Comparing {comparedProducts.length} items side-by-side
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={clearCompare}
                  className="text-xs font-semibold text-slate-400 hover:text-rose-500 transition-colors px-2 py-1"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setIsCompareOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Comparison Matrix Table */}
            <div className="p-4 sm:p-6 max-h-[75vh] overflow-y-auto overflow-x-auto">
              <div className="min-w-[650px]">
                <div className="grid grid-cols-5 gap-4 pb-6 border-b border-slate-100 dark:border-slate-800 items-start">
                  
                  {/* Row Label Column */}
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 pt-8">
                    Overview & Action
                  </div>

                  {/* Product Cards in Grid */}
                  {comparedProducts.map((p) => (
                    <div key={p.id} className="relative p-3 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col justify-between h-full">
                      <button
                        onClick={() => toggleCompare(p.id)}
                        className="absolute top-2 right-2 p-1 text-slate-400 hover:text-rose-500 transition-colors"
                        title="Remove from comparison"
                      >
                        <X className="w-4 h-4" />
                      </button>

                      <div className="cursor-pointer" onClick={() => setQuickViewProduct(p)}>
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-full aspect-square rounded-xl object-cover bg-white mb-2"
                        />
                        <span className="text-[10px] uppercase font-bold text-orange-600 block">
                          {p.category}
                        </span>
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2 mt-0.5">
                          {p.name}
                        </h4>
                      </div>

                      <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700 flex flex-col gap-2">
                        <span className="text-sm font-black text-slate-900 dark:text-white font-mono">
                          {formatPrice(p.price)}
                        </span>
                        <button
                          onClick={() => addToCart(p)}
                          className="w-full py-2 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold text-xs rounded-xl shadow-sm flex items-center justify-center gap-1.5 transition-all"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add to Cart</span>
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Empty slots if less than 4 */}
                  {[...Array(Math.max(0, 4 - comparedProducts.length))].map((_, idx) => (
                    <div key={idx} className="border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center justify-center p-6 text-center text-slate-400 min-h-[200px]">
                      <Plus className="w-6 h-6 mb-1 text-slate-300" />
                      <span className="text-xs font-medium">Add product to compare</span>
                    </div>
                  ))}
                </div>

                {/* Metric Rows */}
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  
                  {/* Rating */}
                  <div className="grid grid-cols-5 gap-4 py-3 items-center">
                    <span className="font-bold text-slate-500 dark:text-slate-400">Customer Rating</span>
                    {comparedProducts.map((p) => (
                      <div key={p.id} className="flex items-center gap-1 text-amber-500 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{p.rating}</span>
                        <span className="text-slate-400 font-normal">({p.reviewsCount})</span>
                      </div>
                    ))}
                  </div>

                  {/* Stock Status */}
                  <div className="grid grid-cols-5 gap-4 py-3 items-center">
                    <span className="font-bold text-slate-500 dark:text-slate-400">Stock Availability</span>
                    {comparedProducts.map((p) => (
                      <span key={p.id} className="font-semibold text-emerald-600 dark:text-emerald-400">
                        ● {p.stock} units available
                      </span>
                    ))}
                  </div>

                  {/* Flash Deal */}
                  <div className="grid grid-cols-5 gap-4 py-3 items-center">
                    <span className="font-bold text-slate-500 dark:text-slate-400">Deal Status</span>
                    {comparedProducts.map((p) => (
                      <span key={p.id} className="font-semibold text-slate-700 dark:text-slate-300">
                        {p.isFlashDeal ? '🔥 Flash Sale Active' : 'Regular Catalog'}
                      </span>
                    ))}
                  </div>

                  {/* Specs Breakdown */}
                  <div className="grid grid-cols-5 gap-4 py-3 items-start">
                    <span className="font-bold text-slate-500 dark:text-slate-400">Key Specifications</span>
                    {comparedProducts.map((p) => (
                      <div key={p.id} className="space-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                        {p.specs ? Object.entries(p.specs).map(([k, v]) => (
                          <div key={k}>
                            <span className="text-slate-400 font-medium">{k}:</span> {v}
                          </div>
                        )) : 'Standard warranty & specs'}
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
