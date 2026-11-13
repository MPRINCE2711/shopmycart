import React from 'react';
import { useShop } from '../context/ShopContext';
import { 
  X, 
  Heart, 
  Trash2, 
  ShoppingBag, 
  ArrowRight,
  Star
} from 'lucide-react';

export default function WishlistDrawer() {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlist,
    products,
    toggleWishlist,
    addToCart,
    moveToCartFromWishlist,
    formatPrice
  } = useShop();

  if (!isWishlistOpen) return null;

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  const handleMoveAllToCart = () => {
    wishlistProducts.forEach(product => {
      addToCart(product);
      toggleWishlist(product.id);
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div 
        onClick={() => setIsWishlistOpen(false)} 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 h-full shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-500 flex items-center justify-center">
              <Heart className="w-4 h-4 fill-rose-500" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                My Saved Wishlist
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {wishlist.length} saved favorites
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsWishlistOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wishlist Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {wishlistProducts.length > 0 ? (
            wishlistProducts.map(product => (
              <div 
                key={product.id}
                className="flex items-center gap-3 p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-xs hover:border-orange-200 transition-all"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-16 h-16 rounded-xl object-cover bg-slate-100 dark:bg-slate-900 flex-shrink-0 border border-slate-200 dark:border-slate-700"
                />

                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 block">
                    {product.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                    {product.name}
                  </h4>

                  <div className="flex items-baseline gap-1.5 mt-1">
                    <span className="text-xs sm:text-sm font-bold text-orange-600 font-mono">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-[11px] text-slate-400 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className="p-1 text-slate-300 hover:text-rose-500 transition-colors"
                    title="Remove from wishlist"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => moveToCartFromWishlist(product.id)}
                    className="flex items-center gap-1 bg-orange-500 hover:bg-orange-600 text-white px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all shadow-xs"
                    title="Move item to shopping bag"
                  >
                    <ShoppingBag className="w-3 h-3" />
                    <span>To Cart</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-20 h-20 rounded-3xl bg-rose-50 dark:bg-slate-800 text-rose-500 flex items-center justify-center">
                <Heart className="w-10 h-10" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Your wishlist is empty</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
                Tap the heart on any product card to save it for later and track price drops!
              </p>
              <button
                onClick={() => setIsWishlistOpen(false)}
                className="px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                Explore Catalog
              </button>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {wishlistProducts.length > 0 && (
          <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={handleMoveAllToCart}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 active:scale-98 text-white font-bold text-sm shadow-md shadow-orange-500/25 transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Move All to Cart ({wishlistProducts.length})</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
