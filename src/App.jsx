import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider, theme as antdTheme } from 'antd';
import viVN from 'antd/locale/vi_VN';
import { StoreProvider, useStore } from './context/StoreContext';

import StoreLayout from './layouts/StoreLayout';

import HomeOnePage from './pages/HomeOnePage';
import AllProductsPage from './pages/AllProductsPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CartPage from './pages/CartPage';
import CartPersonalPage from './pages/CartPersonalPage';
import CartPaymentPage from './pages/CartPaymentPage';
import CartThankYouPage from './pages/CartThankYouPage';
import BrandProfilePage from './pages/BrandProfilePage';
import AdminProductsPage from './pages/AdminProductsPage';
import { BlogGridPage, BlogDetailsPage } from './pages/BlogPages';
import { ContactPage, AuthPage } from './pages/ContactAndAuthPages';

function ThemedRouter() {
  const { themeMode } = useStore();

  return (
    <ConfigProvider
      locale={viVN}
      theme={{
        algorithm: themeMode === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: {
          colorPrimary: '#5e35f5',
          colorInfo: '#06b6d4',
          borderRadius: 12,
          fontFamily: '"Lexend", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          fontFamilyCode: '"Lexend", sans-serif',
          controlHeight: 38,
          controlHeightLG: 44,
          controlHeightSM: 30,
        },
        components: {
          Input: {
            paddingInline: 14,
            paddingInlineLG: 16,
            inputFontSize: 14,
            inputFontSizeLG: 14,
          },
          Select: {
            optionFontSize: 14,
          },
          Button: {
            contentFontSize: 14,
            contentFontSizeLG: 14,
            fontWeight: 600,
          },
        },
      }}
    >
      <BrowserRouter>
        <Routes>
          {/* Unified Storefront, Auth & Admin Product CRUD inside common StoreLayout */}
          <Route element={<StoreLayout />}>
            <Route path="/" element={<HomeOnePage />} />
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="/home-two" element={<Navigate to="/" replace />} />
            <Route path="/index-two.html" element={<Navigate to="/" replace />} />
            <Route path="/home-three" element={<Navigate to="/" replace />} />
            <Route path="/index-three.html" element={<Navigate to="/" replace />} />

            <Route path="/products" element={<AllProductsPage />} />
            <Route path="/all-product.html" element={<Navigate to="/products" replace />} />

            <Route path="/product/:id" element={<ProductDetailsPage />} />
            <Route path="/product-details" element={<ProductDetailsPage />} />
            <Route path="/product-details.html" element={<Navigate to="/product/iphone-16-pro-max" replace />} />

            <Route path="/profile" element={<BrandProfilePage />} />
            <Route path="/profile.html" element={<Navigate to="/profile" replace />} />

            <Route path="/cart" element={<CartPage />} />
            <Route path="/cart.html" element={<Navigate to="/cart" replace />} />

            <Route path="/cart-personal" element={<CartPersonalPage />} />
            <Route path="/cart-personal-info" element={<CartPersonalPage />} />
            <Route path="/cart-personal.html" element={<Navigate to="/cart-personal" replace />} />

            <Route path="/cart-payment" element={<CartPaymentPage />} />
            <Route path="/cart-payment.html" element={<Navigate to="/cart-payment" replace />} />

            <Route path="/cart-thank-you" element={<CartThankYouPage />} />
            <Route path="/cart-thank-you.html" element={<Navigate to="/cart-thank-you" replace />} />

            <Route path="/blog" element={<BlogGridPage />} />
            <Route path="/blog.html" element={<Navigate to="/blog" replace />} />

            <Route path="/blog-details" element={<BlogDetailsPage withSidebar={false} />} />
            <Route path="/blog-details.html" element={<Navigate to="/blog-details" replace />} />

            <Route path="/blog-details-sidebar" element={<BlogDetailsPage withSidebar={true} />} />
            <Route path="/blog-details-sidebar.html" element={<Navigate to="/blog-details-sidebar" replace />} />

            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contact.html" element={<Navigate to="/contact" replace />} />

            {/* Auth inside common UI (User stays on common UI; Admin manages products at /admin) */}
            <Route path="/login" element={<AuthPage mode="login" />} />
            <Route path="/login.html" element={<Navigate to="/login" replace />} />
            <Route path="/register" element={<AuthPage mode="register" />} />
            <Route path="/register.html" element={<Navigate to="/register" replace />} />

            {/* Admin-only Product CRUD Management inside common UI */}
            <Route path="/admin" element={<AdminProductsPage />} />
          </Route>

          {/* Legacy user portal URLs redirect cleanly to homepage */}
          <Route path="/dashboard" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <ThemedRouter />
    </StoreProvider>
  );
}
