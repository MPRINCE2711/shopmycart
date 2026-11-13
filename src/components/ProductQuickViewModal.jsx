import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { 
  X, 
  Star, 
  Heart, 
  ShoppingBag, 
  Zap, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Check, 
  Plus, 
  Minus, 
  Send, 
  Scale, 
  Share2, 
  ThumbsUp, 
  ThumbsDown, 
  BadgeCheck 
} from 'lucide-react';

export default function ProductQuickViewModal() {
  const { quickViewProduct } = useShop();

  if (!quickViewProduct) return null;

  return <ProductQuickViewContent key={quickViewProduct.id} product={quickViewProduct} />;
}

function ProductQuickViewContent({ product }) {
  const {
    setQuickViewProduct,
    formatPrice,
    addToCart,
    isInWishlist,
    toggleWishlist,
    setIsCheckoutOpen,
    addProductReview,
    voteReviewHelpful,
    toggleCompare,
    isInCompare,
    setShareModalProduct
  } = useShop();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('specs'); // 'specs' | 'reviews' | 'shipping'

  // New review form state
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  const isFavorite = isInWishlist(product.id);
  const inComparison = isInCompare(product.id);

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, {
      color: product.colors ? product.colors[selectedColorIndex] : null,
      colorName: product.colorNames ? product.colorNames[selectedColorIndex] : null,
      size: selectedSize,
      quantity
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setQuickViewProduct(null);
    setIsCheckoutOpen(true);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;

    setIsSubmittingReview(true);
    setTimeout(() => {
      addProductReview(product.id, {
        id: Date.now(),
        user: reviewName.trim(),
        rating: reviewRating,
        date: 'Just now',
        comment: reviewComment.trim()
      });
      setReviewName('');
      setReviewComment('');
      setIsSubmittingReview(false);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div 
        onClick={() => setQuickViewProduct(null)} 
        className="fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity" 
      />

      {/* Modal Dialog */}
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 max-w-4xl w-full overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Floating Action Buttons */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
          {/* Compare Button */}
          <button
            onClick={() => toggleCompare(product.id)}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-sm ${
              inComparison
                ? 'bg-orange-500 text-white'
                : 'bg-white/80 dark:bg-slate-800/80 hover:bg-white text-slate-700 dark:text-slate-200'
            }`}
            title={inComparison ? 'In Comparison' : 'Add to Compare'}
          >
            <Scale className="w-4 h-4" />
          </button>

          {/* Share Button */}
          <button
            onClick={() => setShareModalProduct(product)}
            className="w-9 h-9 rounded-full bg-white/80 dark:bg-slate-800/80 hover:bg-white text-slate-700 dark:text-slate-200 flex items-center justify-center transition-all shadow-sm"
            title="Share Product"
          >
            <Share2 className="w-4 h-4" />
          </button>

          {/* Close Button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 max-h-[85vh] overflow-y-auto">
          
          {/* Left Column: Image Gallery */}
          <div className="p-6 sm:p-8 bg-slate-50 dark:bg-slate-950/40 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-100 dark:border-slate-800">
            <div>
              {/* Main Image Display */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white dark:bg-slate-800 shadow-sm border border-slate-200/80 dark:border-slate-700 mb-4">
                <img
                  key={activeImageIndex}
                  src={product.images[activeImageIndex] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-300 quick-view-product-image"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-xl text-xs font-bold uppercase tracking-wider bg-orange-600 text-white shadow-md">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Thumbnails row */}
              {product.images.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                        activeImageIndex === idx 
                          ? 'border-orange-500 ring-2 ring-orange-500/20 shadow-xs' 
                          : 'border-slate-200 dark:border-slate-700 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick trust badges */}
            <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-center text-[11px] text-slate-500 dark:text-slate-400">
              <div className="flex flex-col items-center gap-1">
                <Truck className="w-4 h-4 text-orange-600" />
                <span>Fast Shipping</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-orange-600" />
                <span>2 Year Guarantee</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <RotateCcw className="w-4 h-4 text-orange-600" />
                <span>Free Returns</span>
              </div>
            </div>
          </div>

          {/* Right Column: Product Details & Actions */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              
              {/* Category & Ratings */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                  {product.category}
                </span>
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-500">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.floor(product.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    ))}
                  </div>
                  <span>{product.rating}</span>
                  <span className="text-slate-400 font-normal">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
                {product.name}
              </h2>

              {/* Price & Savings */}
              <div className="flex items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-mono">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-slate-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="text-xs font-bold bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 px-2.5 py-1 rounded-full">
                    Save {discountPercent}% (${(product.originalPrice - product.price).toFixed(2)})
                  </span>
                )}
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-2 text-xs">
                <span className={`w-2.5 h-2.5 rounded-full ${product.stock > 5 ? 'bg-emerald-500' : 'bg-amber-500 animate-ping'}`} />
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {product.stock > 5 ? 'In Stock & Ready to Ship' : `Hurry! Only ${product.stock} items left in stock`}
                </span>
              </div>

              {/* Color Selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-300">Color:</span>
                    <span className="text-slate-500 dark:text-slate-400 font-medium">
                      {product.colorNames ? product.colorNames[selectedColorIndex] : ''}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {product.colors.map((color, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setSelectedColorIndex(idx);
                          setActiveImageIndex(Math.min(idx, product.images.length - 1));
                        }}
                        className={`w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center ${
                          selectedColorIndex === idx
                            ? 'ring-2 ring-orange-500 ring-offset-2 border-white scale-110 shadow-sm'
                            : 'border-slate-300 dark:border-slate-600 hover:scale-105'
                        }`}
                        style={{ backgroundColor: color }}
                        title={product.colorNames ? product.colorNames[idx] : `Color ${idx + 1}`}
                      >
                        {selectedColorIndex === idx && (
                          <Check className="w-3.5 h-3.5 text-white drop-shadow-sm" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selection if available */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-300">Size:</span>
                    <span className="text-slate-500 dark:text-slate-400 font-medium">{selectedSize}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          selectedSize === size
                            ? 'bg-orange-500 border-orange-500 text-white shadow-sm'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-orange-300'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Stepper & CTAs */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  {/* Quantity Stepper */}
                  <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl p-1 bg-slate-50 dark:bg-slate-800">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 flex items-center justify-center transition-colors shadow-xs"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center font-bold text-sm text-slate-900 dark:text-white font-mono">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="w-8 h-8 rounded-lg bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 flex items-center justify-center transition-colors shadow-xs"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 active:scale-98 text-white font-bold text-sm shadow-lg shadow-orange-500/25 transition-all"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>

                  {/* Wishlist Heart */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`p-3 rounded-xl border transition-all ${
                      isFavorite 
                        ? 'bg-rose-50 border-rose-200 text-rose-500' 
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-500'
                    }`}
                    title="Save to Wishlist"
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-rose-500' : ''}`} />
                  </button>
                </div>

                {/* Instant Buy Now Button */}
                <button
                  onClick={handleBuyNow}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 active:scale-98 text-white font-bold text-sm shadow-md transition-all"
                >
                  <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>Buy Now with 1-Click Checkout</span>
                </button>
              </div>

              {/* Information Tabs */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-2 text-xs font-bold">
                  <button
                    onClick={() => setActiveTab('specs')}
                    className={`pb-2 -mb-2 border-b-2 transition-colors ${
                      activeTab === 'specs' 
                        ? 'border-orange-500 text-orange-600' 
                        : 'border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                    }`}
                  >
                    Specifications
                  </button>
                  <button
                    onClick={() => setActiveTab('reviews')}
                    className={`pb-2 -mb-2 border-b-2 transition-colors ${
                      activeTab === 'reviews' 
                        ? 'border-orange-500 text-orange-600' 
                        : 'border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                    }`}
                  >
                    Reviews ({product.reviews?.length || 0})
                  </button>
                  <button
                    onClick={() => setActiveTab('shipping')}
                    className={`pb-2 -mb-2 border-b-2 transition-colors ${
                      activeTab === 'shipping' 
                        ? 'border-orange-500 text-orange-600' 
                        : 'border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                    }`}
                  >
                    Delivery & Returns
                  </button>
                </div>

                {/* Tab Content */}
                <div className="py-3 text-xs text-slate-600 dark:text-slate-300 max-h-48 overflow-y-auto">
                  {activeTab === 'specs' && (
                    <div className="space-y-2">
                      <p className="leading-relaxed mb-3 text-slate-700 dark:text-slate-300">{product.description}</p>
                      {product.specs && (
                        <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-100 dark:border-slate-700">
                          {Object.entries(product.specs).map(([key, val]) => (
                            <div key={key} className="space-y-0.5">
                              <span className="text-[10px] uppercase font-bold text-slate-400">{key}</span>
                              <p className="font-semibold text-slate-800 dark:text-slate-200">{val}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'reviews' && (
                    <div className="space-y-4">
                      {/* Reviews List */}
                      {product.reviews && product.reviews.length > 0 ? (
                        <div className="space-y-3">
                          {product.reviews.map((rev) => (
                            <div key={rev.id} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-700 space-y-1.5">
                              <div className="flex items-center justify-between gap-1">
                                <div className="flex items-center gap-1.5">
                                  <span className="font-bold text-slate-900 dark:text-white">{rev.user}</span>
                                  <span className="inline-flex items-center gap-0.5 text-[10px] bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 px-1.5 py-0.2 rounded-full font-semibold">
                                    <BadgeCheck className="w-3 h-3" /> Verified Buyer
                                  </span>
                                </div>
                                <div className="flex text-amber-400">
                                  {[...Array(rev.rating)].map((_, i) => (
                                    <Star key={i} className="w-3 h-3 fill-amber-400" />
                                  ))}
                                </div>
                              </div>
                              <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">{rev.comment}</p>
                              
                              <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400">
                                <span>{rev.date}</span>
                                <div className="flex items-center gap-3">
                                  <span>Helpful?</span>
                                  <button
                                    onClick={() => voteReviewHelpful(product.id, rev.id, 'up')}
                                    className="flex items-center gap-1 hover:text-orange-600"
                                  >
                                    <ThumbsUp className="w-3 h-3" />
                                    <span>{rev.helpfulCount || 0}</span>
                                  </button>
                                  <button
                                    onClick={() => voteReviewHelpful(product.id, rev.id, 'down')}
                                    className="flex items-center gap-1 hover:text-slate-600"
                                  >
                                    <ThumbsDown className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-slate-400 italic">No reviews yet. Be the first to share your experience!</p>
                      )}

                      {/* Interactive Add Review Form */}
                      <form onSubmit={handleSubmitReview} className="bg-orange-50/50 dark:bg-slate-800 p-3 rounded-2xl border border-orange-100 dark:border-slate-700 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 dark:text-white text-xs">Write a Customer Review</span>
                          <div className="flex gap-1 text-amber-400 cursor-pointer">
                            {[1, 2, 3, 4, 5].map((num) => (
                              <button
                                type="button"
                                key={num}
                                onClick={() => setReviewRating(num)}
                                className="p-0.5"
                              >
                                <Star className={`w-4 h-4 ${num <= reviewRating ? 'fill-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />
                              </button>
                            ))}
                          </div>
                        </div>

                        <input
                          type="text"
                          placeholder="Your Name (e.g. Alex Rivera)"
                          value={reviewName}
                          onChange={(e) => setReviewName(e.target.value)}
                          required
                          className="w-full text-xs p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:border-orange-500"
                        />

                        <textarea
                          placeholder="Share your experience with this item..."
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          required
                          rows="2"
                          className="w-full text-xs p-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:border-orange-500"
                        />

                        <button
                          type="submit"
                          disabled={isSubmittingReview}
                          className="w-full py-1.5 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Send className="w-3 h-3" />
                          <span>{isSubmittingReview ? 'Submitting...' : 'Post Verified Review'}</span>
                        </button>
                      </form>
                    </div>
                  )}

                  {activeTab === 'shipping' && (
                    <div className="space-y-3 leading-relaxed">
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-1">
                        <span className="font-bold text-slate-800 dark:text-slate-200">Standard Delivery:</span>
                        <p>3-5 business days. Free for orders over $75.</p>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-1">
                        <span className="font-bold text-slate-800 dark:text-slate-200">Express 2-Day Air:</span>
                        <p>Guaranteed delivery in 48 hours with real-time tracking.</p>
                      </div>
                      <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl space-y-1">
                        <span className="font-bold text-slate-800 dark:text-slate-200">Hassle-Free Returns:</span>
                        <p>Full refund within 30 days. Pre-printed shipping labels included.</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
