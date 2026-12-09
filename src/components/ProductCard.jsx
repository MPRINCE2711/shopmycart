import React, { useState, memo } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  Heart, 
  Eye, 
  Star, 
  ShoppingBag, 
  Check, 
  Plus, 
  Minus,
  Flame,
  Scale,
  Share2
} from 'lucide-react';

const ProductCard = memo(function ProductCard({ product, layout = 'grid' }) {
  const {
    formatPrice,
    addToCart,
    cart,
    updateCartQuantity,
    isInWishlist,
    toggleWishlist,
    setQuickViewProduct,
    compareList,
    toggleCompare,
    isInCompare,
    setShareModalProduct,
    addToRecentlyViewed
  } = useShop();

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);

  const isFavorite = isInWishlist(product.id);
  const inComparison = isInCompare(product.id);
  const cartItem = cart.find(item => item.productId === product.id);
  const inCartQty = cartItem ? cartItem.quantity : 0;

  // Calculate discount percentage
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleCardClick = () => {
    addToRecentlyViewed(product.id);
    setQuickViewProduct(product);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, {
      color: product.colors ? product.colors[selectedColorIndex] : null,
      colorName: product.colorNames ? product.colorNames[selectedColorIndex] : null,
      size: product.sizes ? product.sizes[0] : null,
      quantity: 1
    });
  };

  const handleIncrement = (e) => {
    e.stopPropagation();
    if (cartItem) {
      updateCartQuantity(cartItem.id, cartItem.quantity + 1);
    }
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    if (cartItem) {
      updateCartQuantity(cartItem.id, cartItem.quantity - 1);
    }
  };

  if (layout === 'list') {
    return (
      <div 
        onClick={handleCardClick}
        className="product-card-enter group relative flex flex-col sm:flex-row bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/90 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-500 shadow-sm hover:shadow-xl sm:hover:-translate-y-1 transition-[transform,box-shadow,border-color] duration-200 overflow-hidden cursor-pointer"
      >
        {/* Product Image */}
        <div className="relative w-full sm:w-56 h-56 flex-shrink-0 bg-slate-100 dark:bg-slate-900 overflow-hidden">
          <img
            src={product.images[Math.min(selectedColorIndex, product.images.length - 1)] || product.images[0]}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider bg-orange-600 text-white shadow-md">
              {product.badge}
            </span>
          )}
          {product.isFlashDeal && (
            <span className="absolute top-12 left-3 px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-wider bg-amber-400 text-slate-900 shadow-sm">
              Offer on this shoe
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs uppercase font-bold tracking-wider text-orange-600">
                {product.category}
              </span>
              <div className="flex items-center gap-1 text-xs text-amber-500 font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{product.rating}</span>
                <span className="text-slate-400 font-normal">({product.reviewsCount})</span>
              </div>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-1.5 group-hover:text-orange-600 transition-colors">
              {product.name}
            </h3>

            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
            {product.colors && product.colors.length > 0 && (
              <div className="flex items-center gap-1.5 mt-3" onClick={(e) => e.stopPropagation()}>
                {product.colors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedColorIndex(idx)}
                    className={`w-4 h-4 rounded-full border transition-all ${
                      selectedColorIndex === idx
                        ? 'ring-2 ring-orange-500 ring-offset-1 border-white scale-110'
                        : 'border-slate-300 dark:border-slate-600 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color }}
                    title={product.colorNames ? product.colorNames[idx] : `Color ${idx + 1}`}
                    aria-label={`Select ${product.colorNames?.[idx] || `color ${idx + 1}`} color`}
                    aria-pressed={selectedColorIndex === idx}
                  />
                ))}
                <span className="text-[10px] text-slate-400 ml-1">
                  {product.colorNames ? product.colorNames[selectedColorIndex] : ''}
                </span>
              </div>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-extrabold text-slate-900 dark:text-white font-mono">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xs text-slate-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="text-[11px] font-bold text-orange-600 bg-orange-50 dark:bg-orange-950/50 px-2 py-0.5 rounded-full">
                    Save {discountPercent}%
                  </span>
                )}
              </div>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-0.5">
                ● In Stock ({product.stock} units left)
              </p>
            </div>

            <div className="flex items-center gap-2">
              {/* Compare Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleCompare(product.id);
                }}
                className={`p-2.5 rounded-xl border transition-all ${
                  inComparison
                    ? 'bg-orange-500 border-orange-500 text-white'
                    : 'bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-500 hover:text-orange-500'
                }`}
                title="Compare product"
              >
                <Scale className="w-4 h-4" />
              </button>

              {/* Share Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShareModalProduct(product);
                }}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-500 hover:text-orange-500 transition-all"
                title="Share & QR Code"
              >
                <Share2 className="w-4 h-4" />
              </button>

              {/* Wishlist Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist(product.id);
                }}
                className={`p-2.5 rounded-xl border transition-all ${
                  isFavorite 
                    ? 'bg-rose-50 border-rose-200 text-rose-500' 
                    : 'bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-500 hover:text-rose-500'
                }`}
                title="Wishlist"
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
              </button>

              <button
                onClick={handleAddToCart}
                className="flex items-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-orange-500/25 transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={handleCardClick}
      className="product-card-enter group relative flex min-w-0 flex-col bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-500 shadow-sm hover:shadow-xl sm:hover:-translate-y-1 transition-[transform,box-shadow,border-color] duration-200 overflow-hidden cursor-pointer"
    >
      {/* Top Media Container */}
      <div className="relative w-full aspect-square bg-slate-100 dark:bg-slate-900 overflow-hidden">
        {/* Main Image */}
        <img
          src={product.images[Math.min(selectedColorIndex, product.images.length - 1)] || product.images[0]}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transform transition-transform duration-500 ease-in-out group-hover:scale-110"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider bg-orange-600 text-white shadow-md shadow-orange-600/30">
              {product.isFlashDeal && <Flame className="w-3 h-3 fill-yellow-300 text-yellow-300" />}
              {product.badge}
            </span>
          )}
          {product.isFlashDeal && (
            <span className="inline-flex px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-amber-400 text-slate-900 shadow-sm">
              Offer on this shoe
            </span>
          )}
          {discountPercent > 0 && (
            <span className="inline-flex px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-amber-400 text-slate-900 shadow-sm">
              -{discountPercent}%
            </span>
          )}
        </div>

        {/* Quick Action Overlay Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-10">
          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`w-9 h-9 rounded-full flex items-center justify-center sm:backdrop-blur-md transition-colors shadow-md active:scale-90 ${
              isFavorite
                ? 'bg-rose-500 text-white'
                : 'bg-white/95 sm:bg-white/90 dark:bg-slate-800/95 sm:dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 hover:text-rose-500 hover:bg-white'
            }`}
            title={isFavorite ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
          </button>

          {/* Compare Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(product.id);
            }}
            className={`w-9 h-9 rounded-full flex items-center justify-center sm:backdrop-blur-md transition-colors shadow-md active:scale-90 ${
              inComparison
                ? 'bg-orange-500 text-white'
                : 'bg-white/95 sm:bg-white/90 dark:bg-slate-800/95 sm:dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 hover:text-orange-500 hover:bg-white'
            }`}
            title={inComparison ? 'In Comparison list' : 'Add to compare'}
          >
            <Scale className="w-4 h-4" />
          </button>

          {/* Share & QR Code Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShareModalProduct(product);
            }}
            className="w-9 h-9 rounded-full bg-white/95 sm:bg-white/90 dark:bg-slate-800/95 sm:dark:bg-slate-800/90 hover:bg-white text-slate-700 dark:text-slate-200 hover:text-orange-600 flex items-center justify-center sm:backdrop-blur-md transition-all shadow-md opacity-0 group-hover:opacity-100 transform translate-y-1 group-hover:translate-y-0 active:scale-90"
            title="Share & QR Code"
          >
            <Share2 className="w-4 h-4" />
          </button>

          {/* Quick View Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleCardClick();
            }}
            className="w-9 h-9 rounded-full bg-white/95 sm:bg-white/90 dark:bg-slate-800/95 sm:dark:bg-slate-800/90 hover:bg-white text-slate-700 dark:text-slate-200 hover:text-orange-600 flex items-center justify-center sm:backdrop-blur-md transition-all shadow-md opacity-0 group-hover:opacity-100 transform translate-y-1 group-hover:translate-y-0 active:scale-90"
            title="Quick View Details"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Low Stock Indicator Pill */}
        {product.stock <= 10 && (
          <div className="absolute bottom-2.5 left-2.5 bg-black/75 sm:bg-black/60 sm:backdrop-blur-sm text-white px-2 py-0.5 rounded-md text-[10px] font-medium">
            🔥 Only {product.stock} left
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between gap-1 mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600/90 truncate">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-xs text-amber-500 font-bold flex-shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-[11px] text-slate-400 font-normal">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-orange-600 transition-colors line-clamp-2 leading-snug">
            {product.name}
          </h3>

          {/* Color Swatches if available */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-1.5 mt-2.5" onClick={(e) => e.stopPropagation()}>
              {product.colors.map((color, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedColorIndex(idx)}
                  className={`w-4 h-4 rounded-full border transition-all ${
                    selectedColorIndex === idx
                      ? 'ring-2 ring-orange-500 ring-offset-1 border-white scale-110'
                      : 'border-slate-300 dark:border-slate-600 hover:scale-105'
                  }`}
                  style={{ backgroundColor: color }}
                  title={product.colorNames ? product.colorNames[idx] : `Color ${idx + 1}`}
                  aria-label={`Select ${product.colorNames?.[idx] || `color ${idx + 1}`} color`}
                  aria-pressed={selectedColorIndex === idx}
                />
              ))}
              <span className="text-[10px] text-slate-400 ml-1">
                {product.colorNames ? product.colorNames[selectedColorIndex] : ''}
              </span>
            </div>
          )}
        </div>

        {/* Pricing & Add To Cart Button */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base sm:text-lg font-black text-slate-900 dark:text-white font-mono">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-slate-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          {/* Cart Button with in-cart stepper if added */}
          {inCartQty > 0 ? (
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="flex items-center bg-orange-50 dark:bg-orange-950/50 border border-orange-200 dark:border-orange-800 rounded-xl p-1 gap-1.5"
            >
              <button
                onClick={handleDecrement}
                className="w-6 h-6 rounded-lg bg-white dark:bg-slate-700 text-orange-600 hover:bg-orange-100 flex items-center justify-center font-bold text-xs shadow-xs"
                title="Decrease quantity"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-xs font-bold text-orange-700 dark:text-orange-400 px-1 min-w-[16px] text-center font-mono">
                {inCartQty}
              </span>
              <button
                onClick={handleIncrement}
                className="w-6 h-6 rounded-lg bg-orange-500 text-white hover:bg-orange-600 flex items-center justify-center font-bold text-xs shadow-xs"
                title="Increase quantity"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAddToCart}
              className="flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white px-3 py-2 rounded-xl text-xs font-bold shadow-sm shadow-orange-500/25 transition-all"
              title="Add to shopping cart"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
});

export default ProductCard;
