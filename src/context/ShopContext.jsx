import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS } from '../data/products';
import { COUPONS } from '../data/coupons';
import { CURRENCIES } from '../data/currencies';
import confetti from 'canvas-confetti';

const ShopContext = createContext(null);

const STORAGE_KEYS = {
  CART: 'shopmycart_cart',
  WISHLIST: 'shopmycart_wishlist',
  ORDERS: 'shopmycart_orders',
  CURRENCY: 'shopmycart_currency',
  USER: 'shopmycart_user',
  COMPARE: 'shopmycart_compare',
  RECENTLY_VIEWED: 'shopmycart_recently_viewed',
  DARK_MODE: 'shopmycart_dark_mode'
};

const DEFAULT_USER = {
  name: 'Alex Rivera',
  email: 'alex.rivera@example.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  phone: '+1 (555) 019-2834',
  address: {
    street: '742 Evergreen Terrace',
    city: 'Springfield',
    state: 'OR',
    zip: '97477',
    country: 'United States'
  }
};

export const ShopProvider = ({ children }) => {
  // Products with dynamic review updates
  const [productsList, setProductsList] = useState(PRODUCTS);

  // Theme: Dark Mode / Light Mode
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.DARK_MODE) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DARK_MODE, String(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  // Cart State
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [
        {
          id: 'cart-init-1',
          productId: 'prod-1',
          name: 'Nike Air Jordan 1 Retro High OG',
          price: 180.00,
          originalPrice: 220.00,
          image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80',
          color: '#ea580c',
          colorName: 'Starfish Orange',
          size: 'US 10',
          quantity: 1,
        }
      ];
    } catch {
      return [];
    }
  });

  // Wishlist State
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      return saved ? JSON.parse(saved) : ['prod-2', 'prod-3'];
    } catch {
      return [];
    }
  });

  // Product Comparison State (Feature 1)
  const [compareList, setCompareList] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COMPARE);
      return saved ? JSON.parse(saved) : ['prod-1', 'prod-6'];
    } catch {
      return [];
    }
  });
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  // Recently Viewed Products (Feature 2)
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.RECENTLY_VIEWED);
      return saved ? JSON.parse(saved) : ['prod-3', 'prod-5', 'prod-8'];
    } catch {
      return [];
    }
  });

  // Lucky Wheel Modal (Feature 3)
  const [isLuckyWheelOpen, setIsLuckyWheelOpen] = useState(false);

  // AI Shopping Assistant Chatbot (Feature 5)
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: '👋 Welcome to **ShopMyCart Sneaker Vault**! I am your AI sneakerhead concierge. Looking for **Nike**, **Adidas**, **Air Jordan**, **New Balance**, or today\'s secret drop codes? Ask me anything!'
    }
  ]);

  // Product Share Modal (Feature 9)
  const [shareModalProduct, setShareModalProduct] = useState(null);

  // Formal Commercial Tax Invoice Modal (Feature 10)
  const [invoiceModalOrder, setInvoiceModalOrder] = useState(null);

  // Orders History
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : [
        {
          orderId: 'SMC-88412',
          date: 'Oct 24, 2026',
          status: 'Delivered',
          step: 4,
          trackingNumber: 'TRK-99214710',
          carrier: 'FedEx Express',
          estimatedDelivery: 'Oct 26, 2026',
          items: [
            {
              name: 'Adidas Ultraboost Light Performance Runner',
              quantity: 1,
              price: 190.00,
              image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=800&q=80',
              colorName: 'Solar Orange Flash',
              size: 'US 10'
            }
          ],
          shippingAddress: {
            fullName: 'Alex Rivera',
            street: '742 Evergreen Terrace',
            city: 'Springfield',
            state: 'OR',
            zip: '97477'
          },
          subtotal: 190.00,
          discount: 0,
          shipping: 0,
          tax: 15.20,
          total: 205.20,
          paymentMethod: 'Credit Card (ending in •••• 4242)'
        }
      ];
    } catch {
      return [];
    }
  });

  // Currency
  const [currency, setCurrencyState] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.CURRENCY) || 'USD';
  });

  // User
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : DEFAULT_USER;
    } catch {
      return DEFAULT_USER;
    }
  });
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  // Applied Coupon
  const [appliedCoupon, setAppliedCoupon] = useState(COUPONS[0]); // pre-apply ORANGE25 for instant delight!

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedRating, setSelectedRating] = useState(0);
  const [sortBy, setSortBy] = useState('featured');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyFlashDeals, setOnlyFlashDeals] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  const showFlashDeals = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedBrand('all');
    setPriceRange([0, 1000]);
    setSelectedRating(0);
    setOnlyInStock(false);
    setOnlyFlashDeals(true);
  };

  // Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState(false);
  const [activeTrackingOrder, setActiveTrackingOrder] = useState(null);
  const [isOrdersHistoryOpen, setIsOrdersHistoryOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Toasts
  const [toasts, setToasts] = useState([]);

  // Sync with LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMPARE, JSON.stringify(compareList));
  }, [compareList]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RECENTLY_VIEWED, JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENCY, currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }, [user]);

  // Toast Helper
  const addToast = (title, message, type = 'success') => {
    const id = Date.now() + Math.random().toString(36).substring(2, 6);
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Currency Formatter
  const setCurrency = (currCode) => {
    if (CURRENCIES[currCode]) {
      setCurrencyState(currCode);
      addToast('Currency Changed', `Displaying prices in ${CURRENCIES[currCode].name} (${CURRENCIES[currCode].symbol})`, 'info');
    }
  };

  const formatPrice = (usdAmount) => {
    const curr = CURRENCIES[currency] || CURRENCIES.USD;
    const converted = usdAmount * curr.rate;
    if (curr.code === 'INR') {
      return `${curr.symbol}${Math.round(converted).toLocaleString('en-IN')}`;
    }
    return `${curr.symbol}${converted.toFixed(2)}`;
  };

  // Recently Viewed tracking helper
  const addToRecentlyViewed = (productId) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== productId);
      return [productId, ...filtered].slice(0, 8);
    });
  };

  const clearRecentlyViewed = () => {
    setRecentlyViewed([]);
    addToast('History Cleared', 'Recently viewed products have been cleared.', 'info');
  };

  // Product Comparison (Feature 1)
  const toggleCompare = (productId) => {
    const product = productsList.find(p => p.id === productId);
    setCompareList(prev => {
      if (prev.includes(productId)) {
        addToast('Comparison Updated', `Removed ${product?.name || 'item'} from comparison.`, 'info');
        return prev.filter(id => id !== productId);
      } else {
        if (prev.length >= 4) {
          addToast('Comparison Limit', 'You can compare up to 4 products at once.', 'warning');
          return prev;
        }
        addToast('Added to Compare', `Added ${product?.name || 'item'} to side-by-side comparison.`, 'success');
        return [...prev, productId];
      }
    });
  };

  const isInCompare = (productId) => compareList.includes(productId);
  const clearCompare = () => setCompareList([]);

  // Cart Operations
  const addToCart = (product, options = {}) => {
    const selectedColor = options.color || (product.colors && product.colors[0]) || null;
    const selectedColorName = options.colorName || (product.colorNames && product.colorNames[0]) || null;
    const selectedSize = options.size || (product.sizes && product.sizes[0]) || null;
    const quantityToAdd = options.quantity || 1;

    setCart(prev => {
      const existingIndex = prev.findIndex(item => 
        item.productId === product.id &&
        item.color === selectedColor &&
        item.size === selectedSize
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantityToAdd;
        return updated;
      } else {
        const newItem = {
          id: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
          productId: product.id,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.images[0],
          color: selectedColor,
          colorName: selectedColorName,
          size: selectedSize,
          quantity: quantityToAdd,
          stock: product.stock
        };
        return [...prev, newItem];
      }
    });

    addToRecentlyViewed(product.id);
    addToast('Added to Cart', `${product.name} (x${quantityToAdd}) added to your shopping bag!`, 'success');
  };

  const updateCartQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prev => prev.map(item => item.id === cartItemId ? { ...item, quantity: newQty } : item));
  };

  const removeFromCart = (cartItemId) => {
    const item = cart.find(i => i.id === cartItemId);
    setCart(prev => prev.filter(i => i.id !== cartItemId));
    if (item) {
      addToast('Removed from Cart', `${item.name} removed`, 'info');
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist Operations
  const toggleWishlist = (productId) => {
    const product = productsList.find(p => p.id === productId);
    setWishlist(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        addToast('Wishlist Updated', `Removed ${product?.name || 'item'} from wishlist`, 'info');
        return prev.filter(id => id !== productId);
      } else {
        addToast('Saved to Wishlist', `Added ${product?.name || 'item'} to your wishlist! ❤️`, 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  const moveToCartFromWishlist = (productId) => {
    const product = productsList.find(p => p.id === productId);
    if (product) {
      addToCart(product);
      toggleWishlist(productId);
    }
  };

  // Calculations
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  // Shipping calculation
  const freeShippingThreshold = 75;
  const isFreeShipping = cartSubtotal >= freeShippingThreshold || (appliedCoupon && appliedCoupon.code === 'FREESHIP');
  const baseShippingCost = cart.length > 0 ? (isFreeShipping ? 0 : 9.99) : 0;

  // Discount calculation
  let discountAmount = 0;
  if (appliedCoupon && cartSubtotal >= appliedCoupon.minOrder) {
    if (appliedCoupon.discountType === 'percentage') {
      discountAmount = (cartSubtotal * appliedCoupon.discountValue) / 100;
    } else if (appliedCoupon.discountType === 'fixed') {
      discountAmount = Math.min(appliedCoupon.discountValue, cartSubtotal);
    }
  }

  const estimatedTax = (cartSubtotal - discountAmount) > 0 ? (cartSubtotal - discountAmount) * 0.08 : 0;
  const cartTotal = Math.max(0, cartSubtotal - discountAmount + baseShippingCost + estimatedTax);
  const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Coupon Operations
  const applyCoupon = (code) => {
    const cleanCode = code.trim().toUpperCase();
    const found = COUPONS.find(c => c.code === cleanCode);

    if (!found) {
      addToast('Invalid Coupon', `The promo code "${cleanCode}" is not valid.`, 'warning');
      return false;
    }

    if (cartSubtotal < found.minOrder) {
      addToast('Coupon Requirement', `Minimum order of $${found.minOrder} required for ${cleanCode}.`, 'warning');
      return false;
    }

    setAppliedCoupon(found);
    addToast('Coupon Applied!', `Enjoy your discount with ${cleanCode} 🎉`, 'success');
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast('Coupon Removed', 'Promo code removed from your order.', 'info');
  };

  // Orders & Checkout
  const placeOrder = (orderData) => {
    const orderNumber = `SMC-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder = {
      orderId: orderNumber,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Processing',
      step: 1,
      trackingNumber: `TRK-${Math.floor(10000000 + Math.random() * 90000000)}`,
      carrier: orderData.shippingMethod?.name || 'Express Priority Logistics',
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      items: [...cart],
      shippingAddress: orderData.shippingAddress,
      subtotal: cartSubtotal,
      discount: discountAmount,
      shipping: orderData.shippingMethod?.price ?? baseShippingCost,
      tax: estimatedTax,
      total: cartTotal + (orderData.shippingMethod?.price || 0) - baseShippingCost,
      paymentMethod: orderData.paymentMethod || 'Credit Card'
    };

    setOrders(prev => [newOrder, ...prev]);
    setActiveTrackingOrder(newOrder);
    clearCart();

    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#ea580c', '#f97316', '#fb923c', '#fdba74', '#10b981']
      });
    } catch {
      // Fallback gracefully
    }

    addToast('Order Placed Successfully!', `Order #${orderNumber} is on its way.`, 'success');
    return newOrder;
  };

  const openOrderTracker = (order) => {
    setActiveTrackingOrder(order);
    setIsOrderTrackerOpen(true);
  };

  // Enhanced Reviews: Add Review & Vote Helpful (Feature 4)
  const addProductReview = (productId, review) => {
    setProductsList(prev => prev.map(p => {
      if (p.id === productId) {
        const enrichedReview = {
          ...review,
          helpfulCount: 0,
          unhelpfulCount: 0,
          verified: true
        };
        const newReviews = [enrichedReview, ...(p.reviews || [])];
        const newRating = +(newReviews.reduce((acc, r) => acc + r.rating, 0) / newReviews.length).toFixed(1);
        return {
          ...p,
          reviews: newReviews,
          reviewsCount: (p.reviewsCount || 0) + 1,
          rating: newRating
        };
      }
      return p;
    }));

    addToast('Review Submitted', 'Thank you for your valuable feedback!', 'success');
  };

  const voteReviewHelpful = (productId, reviewId, type = 'up') => {
    setProductsList(prev => prev.map(p => {
      if (p.id === productId && p.reviews) {
        const updatedReviews = p.reviews.map(r => {
          if (r.id === reviewId) {
            return {
              ...r,
              helpfulCount: type === 'up' ? (r.helpfulCount || 0) + 1 : (r.helpfulCount || 0),
              unhelpfulCount: type === 'down' ? (r.unhelpfulCount || 0) + 1 : (r.unhelpfulCount || 0)
            };
          }
          return r;
        });
        return { ...p, reviews: updatedReviews };
      }
      return p;
    }));
    addToast('Vote Recorded', 'Thanks for helping our community!', 'info');
  };

  // AI Shopping Assistant Chat Message Handler (Feature 5)
  const sendChatMessage = (userText) => {
    if (!userText.trim()) return;

    const userMsg = { id: `user-${Date.now()}`, sender: 'user', text: userText.trim() };
    setChatMessages(prev => [...prev, userMsg]);

    // Generate intelligent AI response based on keywords
    setTimeout(() => {
      const q = userText.toLowerCase();
      let botReply = '';
      let recommendedProducts = [];

      if (q.includes('coupon') || q.includes('discount') || q.includes('promo') || q.includes('code')) {
        botReply = "🎉 You can use coupon **ORANGE25** right now for 25% off all sneaker drops over $50! We also have **FREESHIP** for orders over $30 and **WELCOME10** for $10 instant off!";
      } else if (q.includes('nike') || q.includes('dunk') || q.includes('af1') || q.includes('air force') || q.includes('vaporfly')) {
        botReply = `⚡ For Nike, our hottest pairs are the **Nike Dunk Low Retro "Panda"**, the **Nike Air Force 1 '07 LV8**, and the sub-2 hour marathon racer **Nike ZoomX Vaporfly Next% 3**!`;
        recommendedProducts = productsList.filter(p => p.brand === 'Nike');
      } else if (q.includes('jordan') || q.includes('aj1') || q.includes('aj4') || q.includes('jumpman')) {
        botReply = `🏀 For Jordan, we have the iconic **Nike Air Jordan 1 Retro High OG "Starfish"** ($180) and the **Air Jordan 4 Retro Fire Red & Sunset** ($215)! Both 100% deadstock verified.`;
        recommendedProducts = productsList.filter(p => p.brand === 'Air Jordan');
      } else if (q.includes('adidas') || q.includes('samba') || q.includes('boost') || q.includes('gazelle')) {
        botReply = "👟 Top Adidas picks: the viral **Adidas Samba OG Classic Leather**, the high-propulsion **Adidas Ultraboost Light**, and the stacked **Gazelle Bold Platform**!";
        recommendedProducts = productsList.filter(p => p.brand === 'Adidas');
      } else if (q.includes('new balance') || q.includes('nb') || q.includes('9060') || q.includes('550')) {
        botReply = "☁️ New Balance comfort is unbeatable! Check out the chunky **New Balance 9060** with ABZORB pods and the vintage court **New Balance 550**.";
        recommendedProducts = productsList.filter(p => p.brand === 'New Balance');
      } else if (q.includes('size') || q.includes('sizing') || q.includes('fit')) {
        botReply = "📏 All our Nike, Adidas, and Jordan sneakers fit **True to Size (TTS)**! If you have wider feet, we suggest going up half a size (+0.5). Every pair comes with free 30-day size exchanges.";
      } else if (q.includes('legit') || q.includes('authentic') || q.includes('real')) {
        botReply = "🛡️ Every single sneaker on ShopMyCart is **100% Guaranteed Authentic**. Inspected by professional sneaker authenticators before dispatch.";
      } else if (q.includes('return') || q.includes('policy') || q.includes('refund')) {
        botReply = "🔄 We provide a **30-Day Hassle-Free Returns & Size Exchanges Policy** with pre-paid return shipping labels in every box!";
      } else if (q.includes('shipping') || q.includes('delivery')) {
        botReply = "🚚 All sneaker orders over $75 unlock **FREE Express 2-Day Air Delivery** in reinforced protective double boxes!";
      } else {
        botReply = `Looking for clean kicks? You can filter by Nike, Adidas, Jordan, or New Balance on the left sidebar! Which silhouette is your favorite?`;
        recommendedProducts = productsList.slice(0, 2);
      }

      setChatMessages(prev => [
        ...prev, 
        {
          id: `bot-${Date.now()}`, 
          sender: 'bot', 
          text: botReply,
          products: recommendedProducts.slice(0, 2)
        }
      ]);
    }, 600);
  };

  return (
    <ShopContext.Provider
      value={{
        products: productsList,
        isDarkMode,
        toggleDarkMode,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartSubtotal,
        discountAmount,
        baseShippingCost,
        estimatedTax,
        cartTotal,
        totalItemsCount,
        freeShippingThreshold,
        isFreeShipping,
        wishlist,
        toggleWishlist,
        isInWishlist,
        moveToCartFromWishlist,
        compareList,
        toggleCompare,
        isInCompare,
        clearCompare,
        isCompareOpen,
        setIsCompareOpen,
        recentlyViewed,
        addToRecentlyViewed,
        clearRecentlyViewed,
        isLuckyWheelOpen,
        setIsLuckyWheelOpen,
        isChatbotOpen,
        setIsChatbotOpen,
        chatMessages,
        sendChatMessage,
        shareModalProduct,
        setShareModalProduct,
        invoiceModalOrder,
        setInvoiceModalOrder,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        currency,
        setCurrency,
        formatPrice,
        orders,
        placeOrder,
        activeTrackingOrder,
        setActiveTrackingOrder,
        openOrderTracker,
        user,
        setUser,
        isLoggedIn,
        setIsLoggedIn,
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
        showFlashDeals,
        viewMode,
        setViewMode,
        isCartOpen,
        setIsCartOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isOrderTrackerOpen,
        setIsOrderTrackerOpen,
        isOrdersHistoryOpen,
        setIsOrdersHistoryOpen,
        isAuthOpen,
        setIsAuthOpen,
        quickViewProduct,
        setQuickViewProduct,
        toasts,
        addToast,
        removeToast,
        addProductReview,
        voteReviewHelpful
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
