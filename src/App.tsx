import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { QuickViewModal } from './components/QuickViewModal';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage, WishlistPage } from './pages/CartAndWishlistPages';
import { CheckoutPage } from './pages/CheckoutPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import {
  AboutPage,
  ContactAndWarrantyPage,
  CorporateGiftingPage,
  PolicyPage,
} from './pages/BrandPages';
import { AdminPage } from './pages/AdminPage';

const KeyedProductDetail: React.FC = () => {
  const { slug } = useParams();
  return <ProductDetailPage key={slug} />;
};

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const ToastBanner: React.FC = () => {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="fixed bottom-5 right-5 z-50 bg-[#141414] text-white px-4 py-3 rounded-2xl shadow-xl border border-white/15 flex items-center gap-2.5 text-xs font-bold">
      <CheckCircle2 className="w-4 h-4 text-[#E5A96E]" />
      <span>{toast}</span>
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white text-[#171717]">
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/collections/:slug" element={<ShopPage />} />
              <Route path="/product/:slug" element={<KeyedProductDetail />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/track-order" element={<TrackOrderPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/corporate-gifting" element={<CorporateGiftingPage />} />
              <Route path="/contact" element={<ContactAndWarrantyPage mode="contact" />} />
              <Route path="/warranty" element={<ContactAndWarrantyPage mode="warranty" />} />
              <Route path="/policies/:type" element={<PolicyPage />} />
              <Route path="/hc-portal" element={<AdminPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <CartDrawer />
        <SearchModal />
        <QuickViewModal />
        <ToastBanner />
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
