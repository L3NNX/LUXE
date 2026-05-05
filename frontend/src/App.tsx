import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WhatsAppButton from './components/WhatsAppButton';

import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import SizeGuidePage from './pages/SizeGuidePage';
import ContactPage from './pages/ContactPage';
import { FAQPage, RefundPolicyPage, AboutPage, PrivacyPolicyPage, ShippingPage, TermsPage } from './pages/StaticPages';

import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import CreateProductPage from './pages/admin/Createproductpage';

function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <CartDrawer />
      {children}
      <Footer />
      <WhatsAppButton />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin routes (no header/footer) */}
        <Route path="/admin" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/products/create" element={<CreateProductPage />} />
         
        {/* Checkout (minimal header) */}
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-success" element={
          <StorefrontLayout>
            <OrderSuccessPage />
          </StorefrontLayout>
        } />

        {/* Main storefront */}
        <Route path="/" element={
          <StorefrontLayout>
            <HomePage />
          </StorefrontLayout>
        } />
        <Route path="/products" element={
          <StorefrontLayout>
            <ProductsPage />
          </StorefrontLayout>
        } />
        <Route path="/product/:id" element={
          <StorefrontLayout>
            <ProductDetailPage />
          </StorefrontLayout>
        } />
        <Route path="/size-guide" element={
          <StorefrontLayout>
            <SizeGuidePage />
          </StorefrontLayout>
        } />
        <Route path="/order-tracking" element={
          <StorefrontLayout>
            <OrderTrackingPage />
          </StorefrontLayout>
        } />
        <Route path="/contact" element={
          <StorefrontLayout>
            <ContactPage />
          </StorefrontLayout>
        } />
        <Route path="/faq" element={
          <StorefrontLayout>
            <FAQPage />
          </StorefrontLayout>
        } />
        <Route path="/refund-policy" element={
          <StorefrontLayout>
            <RefundPolicyPage />
          </StorefrontLayout>
        } />
        <Route path="/about" element={
          <StorefrontLayout>
            <AboutPage />
          </StorefrontLayout>
        } />
        <Route path="/privacy-policy" element={
          <StorefrontLayout>
            <PrivacyPolicyPage />
          </StorefrontLayout>
        } />
        <Route path="/shipping" element={
          <StorefrontLayout>
            <ShippingPage />
          </StorefrontLayout>
        } />
        <Route path="/terms" element={
          <StorefrontLayout>
            <TermsPage />
          </StorefrontLayout>
        } />

        {/* 404 fallback */}
        <Route path="*" element={
          <StorefrontLayout>
            <div className="max-w-xl mx-auto px-4 py-20 text-center">
              <p className="text-6xl font-black mb-4">404</p>
              <p className="text-[#737373] mb-6">Page not found.</p>
              <a href="/" className="bg-black text-white text-sm px-6 py-2.5 inline-block hover:bg-[#737373] transition-colors">
                Go Home
              </a>
            </div>
          </StorefrontLayout>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
