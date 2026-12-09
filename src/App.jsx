import React, { useState, lazy, Suspense } from 'react';
import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import ProductGrid from './components/ProductGrid';
import RecentlyViewedShelf from './components/RecentlyViewedShelf';
import ToastContainer from './components/ToastContainer';
import Footer from './components/Footer';

const ProductQuickViewModal = lazy(() => import('./components/ProductQuickViewModal'));
const CartDrawer = lazy(() => import('./components/CartDrawer'));
const CheckoutModal = lazy(() => import('./components/CheckoutModal'));
const OrderTrackerModal = lazy(() => import('./components/OrderTrackerModal'));
const OrdersHistoryModal = lazy(() => import('./components/OrdersHistoryModal'));
const WishlistDrawer = lazy(() => import('./components/WishlistDrawer'));
const AuthModal = lazy(() => import('./components/AuthModal'));
const CompareDrawerModal = lazy(() => import('./components/CompareDrawerModal'));
const LuckyWheelModal = lazy(() => import('./components/LuckyWheelModal'));
const ChatbotWidget = lazy(() => import('./components/ChatbotWidget'));
const SocialProofTicker = lazy(() => import('./components/SocialProofTicker'));
const ShareProductModal = lazy(() => import('./components/ShareProductModal'));
const InvoiceModal = lazy(() => import('./components/InvoiceModal'));

function ShopApp() {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-orange-500 selection:text-white transition-colors duration-300">
      {/* Sticky Header Navigation */}
      <Navbar onOpenMobileFilters={() => setMobileFiltersOpen(true)} />

      {/* Main Promotional & Catalog Content */}
      <main className="flex-1">
        {/* Hero Slider & Flash Deals Timer */}
        <HeroBanner />

        {/* Catalog with Filters & Products */}
        <ProductGrid 
          mobileFiltersOpen={mobileFiltersOpen} 
          onCloseMobileFilters={() => setMobileFiltersOpen(false)} 
        />

        {/* Recently Viewed Products Shelf */}
        <RecentlyViewedShelf />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Slide-out Drawers */}
      <Suspense fallback={null}>
        <ProductQuickViewModal />
        <CartDrawer />
        <CheckoutModal />
        <OrderTrackerModal />
        <OrdersHistoryModal />
        <WishlistDrawer />
        <AuthModal />
        <CompareDrawerModal />
        <LuckyWheelModal />
        <ChatbotWidget />
        <SocialProofTicker />
        <ShareProductModal />
        <InvoiceModal />
      </Suspense>
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <ShopApp />
    </ShopProvider>
  );
}
