import React, { useState, useRef, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/products';
import { CURRENCIES } from '../data/currencies';
import { 
  ShoppingBag, 
  Search, 
  Heart, 
  User, 
  PackageCheck, 
  ChevronDown, 
  X, 
  Sparkles, 
  Flame, 
  Copy, 
  Check,
  Globe,
  SlidersHorizontal,
  Mic,
  MicOff,
  Sun,
  Moon,
  Scale,
  Gift,
  Trophy
} from 'lucide-react';

export default function Navbar({ onOpenMobileFilters }) {
  const {
    cart,
    totalItemsCount,
    cartSubtotal,
    wishlist,
    orders,
    compareList,
    setIsCompareOpen,
    isDarkMode,
    toggleDarkMode,
    setIsLuckyWheelOpen,
    currency,
    setCurrency,
    formatPrice,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedBrand,
    setSelectedBrand,
    onlyFlashDeals,
    setOnlyFlashDeals,
    showFlashDeals,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsOrdersHistoryOpen,
    setIsAuthOpen,
    user,
    isLoggedIn,
    products,
    setQuickViewProduct,
    applyCoupon,
    addToast
  } = useShop();

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [copiedCoupon, setCopiedCoupon] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const searchRef = useRef(null);
  const currencyRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsSearchFocused(false);
      }
      if (currencyRef.current && !currencyRef.current.contains(e.target)) {
        setIsCurrencyDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filtered search suggestions
  const searchSuggestions = searchQuery.trim()
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5)
    : [];

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText('ORANGE25');
    applyCoupon('ORANGE25');
    setCopiedCoupon(true);
    setTimeout(() => setCopiedCoupon(false), 2500);
  };

  // Voice Search Handler
  const handleVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      addToast('Voice Search', 'Voice search is not supported in this browser.', 'warning');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        addToast('Voice Search Active', 'Listening... Speak a product name or category!', 'info');
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        setIsListening(false);
        addToast('Voice Recognized', `Searching for: "${transcript}"`, 'success');
      };

      recognition.onerror = () => {
        setIsListening(false);
        addToast('Voice Search', 'Could not detect voice. Please speak clearly into your mic.', 'warning');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch {
      setIsListening(false);
      addToast('Voice Search', 'Could not access microphone.', 'warning');
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/98 dark:bg-slate-900/98 sm:bg-white/95 sm:dark:bg-slate-900/95 sm:backdrop-blur-md shadow-sm border-b border-orange-100 dark:border-slate-800 transition-colors">
      {/* Top Promotional Banner */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 text-white text-xs sm:text-sm py-2 px-4 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          
          <div className="flex items-center gap-2 truncate">
            <span className="inline-flex items-center gap-1 bg-white/20 sm:backdrop-blur-sm px-2 py-0.5 rounded-full text-xs font-semibold tracking-wide uppercase">
              <Flame className="w-3.5 h-3.5 text-yellow-200 fill-yellow-300 animate-pulse" /> Flash Sale
            </span>
            <span className="truncate hidden sm:inline">
              Get <strong className="underline underline-offset-2">25% OFF</strong> on all orders over $50 with code:
            </span>
            <span className="truncate sm:hidden">
              Use code <strong className="underline underline-offset-2">ORANGE25</strong> for 25% OFF!
            </span>
          </div>

          <div className="flex items-center gap-2.5 flex-shrink-0">
            {/* Lucky Spin Wheel trigger pill */}
            <button
              onClick={() => setIsLuckyWheelOpen(true)}
              className="hidden sm:flex items-center gap-1 bg-amber-400 hover:bg-amber-300 text-slate-900 px-2.5 py-1 rounded-lg text-xs font-black shadow-xs active:scale-95 transition-all"
              title="Spin the wheel to win coupons!"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>Spin & Win!</span>
            </button>

            {/* Coupon Chip */}
            <button
              onClick={handleCopyCoupon}
              className="flex items-center gap-1.5 bg-black/20 hover:bg-black/30 active:scale-95 text-white px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all"
              title="Click to copy and apply coupon"
            >
              {copiedCoupon ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-300" />
                  <span className="text-green-200 font-bold">Applied!</span>
                </>
              ) : (
                <>
                  <span>ORANGE25</span>
                  <Copy className="w-3 h-3 opacity-80" />
                </>
              )}
            </button>

            <div className="hidden lg:flex items-center gap-1.5 text-xs text-orange-100 border-l border-white/20 pl-3">
              <span>Free Delivery on orders $75+</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
              setOnlyFlashDeals(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 cursor-pointer group flex-shrink-0 select-none"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-400 flex items-center justify-center text-white shadow-md shadow-orange-500/25 group-hover:scale-105 group-hover:shadow-orange-500/40 transition-all duration-300">
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 transform -rotate-3" />
              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-300 rounded-full border-2 border-white dark:border-slate-900 pulse-orange" />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white group-hover:text-orange-600 transition-colors">
                Shop<span className="text-orange-600">MyCart</span>
              </span>
              <span className="text-[10px] uppercase font-black tracking-widest text-orange-600 dark:text-orange-400 -mt-1 hidden xs:block">
                Sneakers & Kicks
              </span>
            </div>
          </div>

          {/* Search Bar with live autocomplete & Voice Search */}
          <div ref={searchRef} className="relative flex-1 max-w-xl mx-2 hidden sm:block">
            <div className="relative flex items-center">
              <Search className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search over 10,000+ products, brands, or categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="w-full pl-10 pr-20 py-2.5 text-sm bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/15 transition-all text-slate-800 dark:text-slate-100 placeholder:text-slate-400"
              />
              
              <div className="absolute right-2 flex items-center gap-1">
                {/* Voice Search Button */}
                <button
                  type="button"
                  onClick={handleVoiceSearch}
                  className={`p-1.5 rounded-lg transition-colors ${
                    isListening 
                      ? 'bg-orange-500 text-white animate-pulse' 
                      : 'text-slate-400 hover:text-orange-600 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                  title="Voice Search"
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>

                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Live Autocomplete Dropdown */}
            {isSearchFocused && searchQuery.trim() && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden z-50">
                <div className="p-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium">
                  <span>Search results for "{searchQuery}"</span>
                  <span>{searchSuggestions.length} found</span>
                </div>
                {searchSuggestions.length > 0 ? (
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                    {searchSuggestions.map(product => (
                      <div
                        key={product.id}
                        onClick={() => {
                          setQuickViewProduct(product);
                          setIsSearchFocused(false);
                        }}
                        className="flex items-center gap-3 p-3 hover:bg-orange-50/60 dark:hover:bg-slate-800 cursor-pointer transition-colors"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover bg-slate-100 dark:bg-slate-800 flex-shrink-0 border border-slate-200 dark:border-slate-700"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                            {product.name}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs font-bold text-orange-600 font-mono">
                              {formatPrice(product.price)}
                            </span>
                            {product.originalPrice && (
                              <span className="text-[11px] text-slate-400 line-through">
                                {formatPrice(product.originalPrice)}
                              </span>
                            )}
                            <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-1.5 py-0.5 rounded capitalize">
                              {product.category}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center text-slate-500 dark:text-slate-400 text-sm">
                    No matching products found for "{searchQuery}"
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-0 sm:gap-2.5 flex-shrink-0">
            {/* Currency Selector */}
            <div ref={currencyRef} className="relative hidden lg:block">
              <button
                onClick={() => setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen)}
                className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-orange-600 bg-slate-50 dark:bg-slate-800 hover:bg-orange-50/60 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-orange-200 transition-all"
                title="Select currency"
              >
                <Globe className="w-3.5 h-3.5 text-slate-500" />
                <span>{currency} ({CURRENCIES[currency]?.symbol})</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {isCurrencyDropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-36 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-100 dark:border-slate-800 py-1.5 z-50">
                  {Object.values(CURRENCIES).map(curr => (
                    <button
                      key={curr.code}
                      onClick={() => {
                        setCurrency(curr.code);
                        setIsCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between hover:bg-orange-50 dark:hover:bg-slate-800 hover:text-orange-600 transition-colors ${
                        currency === curr.code ? 'text-orange-600 font-bold bg-orange-50/50 dark:bg-slate-800' : 'text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      <span>{curr.name}</span>
                      <span className="font-mono">{curr.symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dark / Light Mode Switcher */}
            <button
              onClick={toggleDarkMode}
              className="p-1.5 sm:p-2.5 text-slate-700 dark:text-slate-200 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-slate-800 rounded-xl transition-all"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Product Comparison Trigger */}
            <button
              onClick={() => setIsCompareOpen(true)}
              className="relative p-1.5 sm:p-2.5 text-slate-700 dark:text-slate-200 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-slate-800 rounded-xl transition-all"
              title="Compare Products"
            >
              <Scale className="w-5 h-5" />
              {compareList.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-orange-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {compareList.length}
                </span>
              )}
            </button>

            {/* Orders History Trigger */}
            <button
              onClick={() => setIsOrdersHistoryOpen(true)}
              className="relative p-1.5 sm:p-2.5 text-slate-700 dark:text-slate-200 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-slate-800 rounded-xl transition-all"
              title="Track Orders"
            >
              <PackageCheck className="w-5 h-5" />
              {orders.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-slate-800 dark:bg-slate-700 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {orders.length}
                </span>
              )}
            </button>

            {/* Wishlist Trigger */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-1.5 sm:p-2.5 text-slate-700 dark:text-slate-200 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-slate-800 rounded-xl transition-all"
              title="View Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'text-rose-500 fill-rose-500' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* User Account / Login */}
            <button
              onClick={() => setIsAuthOpen(true)}
              className="flex items-center gap-2 p-1 sm:px-2.5 sm:py-1.5 text-slate-700 dark:text-slate-200 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-slate-800 rounded-xl transition-all"
              title={isLoggedIn ? `Logged in as ${user.name}` : 'Sign In'}
            >
              {isLoggedIn ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-7 h-7 rounded-full object-cover border-2 border-orange-500"
                />
              ) : (
                <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600">
                  <User className="w-4 h-4" />
                </div>
              )}
              <span className="text-xs font-semibold hidden xl:inline max-w-[80px] truncate">
                {isLoggedIn ? user.name.split(' ')[0] : 'Sign In'}
              </span>
            </button>

            {/* Cart Trigger with dynamic subtotal preview */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 active:scale-95 text-white px-2 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-md shadow-orange-500/25 transition-all duration-200"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-amber-300 text-slate-900 text-xs font-black rounded-full flex items-center justify-center shadow-sm">
                    {totalItemsCount}
                  </span>
                )}
              </div>
              <span className="text-sm font-bold hidden lg:inline font-mono">
                {formatPrice(cartSubtotal)}
              </span>
            </button>

          </div>
        </div>

        {/* Mobile Search Bar & Voice Input */}
        <div className="mt-2.5 sm:hidden">
          <div className="relative flex items-center">
            <Search className="absolute left-3 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search products, brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-16 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:border-orange-500 text-slate-800 dark:text-slate-100"
            />
            <div className="absolute right-2 flex items-center gap-1">
              <button
                type="button"
                onClick={handleVoiceSearch}
                className={`p-1 rounded-md text-slate-400 ${isListening ? 'text-orange-600' : ''}`}
              >
                <Mic className="w-3.5 h-3.5" />
              </button>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-slate-400"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sub-nav Categories & Sneaker Brand Strip */}
      <div className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/90 px-4 sm:px-6 lg:px-8 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-max">
            {/* All Kicks */}
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedBrand('all');
                setOnlyFlashDeals(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedCategory === 'all' && selectedBrand === 'all' && !onlyFlashDeals
                  ? 'bg-orange-500 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-slate-800'
              }`}
            >
              All Kicks
            </button>

            {/* Brand Quick Links */}
            {['Nike', 'Adidas', 'Air Jordan', 'New Balance', 'Puma', 'Asics'].map(brandName => {
              const isSelected = selectedBrand === brandName;
              return (
                <button
                  key={brandName}
                  onClick={() => {
                    setSelectedBrand(selectedBrand === brandName ? 'all' : brandName);
                    setSelectedCategory('all');
                    setOnlyFlashDeals(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-orange-100/60 dark:hover:bg-slate-800 hover:text-orange-600'
                  }`}
                >
                  {brandName}
                </button>
              );
            })}

            <div className="h-4 w-px bg-slate-300 dark:bg-slate-700 mx-1" />

            {/* Flash Deals Special Button */}
            <button
              onClick={() => {
                if (onlyFlashDeals) {
                  setOnlyFlashDeals(false);
                } else {
                  showFlashDeals();
                }
                const el = document.getElementById('products-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                onlyFlashDeals
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-sm'
                  : 'bg-orange-100/70 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 hover:bg-orange-200/80'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500 animate-pulse" />
              <span>Hype Drops</span>
            </button>

            {/* Lucky Spin Button on Mobile */}
            <button
              onClick={() => setIsLuckyWheelOpen(true)}
              className="sm:hidden flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-400 text-slate-900 shadow-xs"
            >
              <Trophy className="w-3 h-3" />
              <span>Spin!</span>
            </button>
          </div>

          {/* Mobile Filter Toggle */}
          {onOpenMobileFilters && (
            <button
              onClick={onOpenMobileFilters}
              className="lg:hidden flex items-center gap-1.5 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-orange-600" />
              <span>Filters</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
