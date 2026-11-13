import React, { useState } from 'react';
import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import ProductGrid from './components/ProductGrid';
import RecentlyViewedShelf from './components/RecentlyViewedShelf';
import ProductQuickViewModal from './components/ProductQuickViewModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderTrackerModal from './components/OrderTrackerModal';
import OrdersHistoryModal from './components/OrdersHistoryModal';
import WishlistDrawer from './components/WishlistDrawer';
import AuthModal from './components/AuthModal';
import CompareDrawerModal from './components/CompareDrawerModal';
import LuckyWheelModal from './components/LuckyWheelModal';
import ChatbotWidget from './components/ChatbotWidget';
import SocialProofTicker from './components/SocialProofTicker';
import ShareProductModal from './components/ShareProductModal';
import InvoiceModal from './components/InvoiceModal';
import ToastContainer from './components/ToastContainer';
import Footer from './components/Footer';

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
