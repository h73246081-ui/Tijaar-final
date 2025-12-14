import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import MainLayout from "./layout/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import AllCategoryPage from "./pages/AllCategoryPage.jsx";
import AllSubCategoryPage from "./pages/AllSubCategoryPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";
import BrandProductsPage from "./pages/BrandProductsPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import CustomerPanel from "./pages/CustomerPanel.jsx";
import VendorPanel from "./pages/VendorPanel.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import ProtectedRoute from "./middleware/ProtectedRoute.jsx";
import ScrollToTopButton from "./components/common/ScrollToTopButton.jsx";
import Snackbar from "./components/common/Snackbar.jsx";
import Blogs from "./pages/Blogs.jsx";
import ShopPage from "./pages/ShopPage.jsx";
import VendorsPage from "./pages/VendorsPage.jsx";
import VendorDetailPage from "./pages/VendorDetailPage.jsx";
import AboutUsPage from "./pages/AboutUsPage.jsx";
import ContactUsPage from "./pages/ContactUsPage.jsx";
import BlogDetail from "./components/blogs/BlogDetail.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/customer/dashboard"
          element={
            <ProtectedRoute requiredRole="customer">
              <CustomerPanel />
            </ProtectedRoute>
          }
        />
        <Route
          path="/vendor/dashboard"
          element={
            <ProtectedRoute requiredRole="vendor">
              <VendorPanel />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <CheckoutPage />
            </ProtectedRoute>
          }
        />
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/all-categories" element={<AllCategoryPage />} />
          <Route path="/category/:name" element={<AllSubCategoryPage />} />
          <Route path="/category/:name/:subName" element={<AllSubCategoryPage />} />
          <Route path="/product/:productId" element={<ProductDetailPage />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/brand/:slug" element={<BrandProductsPage />} />
          <Route path="/vendors" element={<VendorsPage />} />
          <Route path="/vendor/:vendorId" element={<VendorDetailPage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          
        </Route>
      </Routes>
      <ScrollToTopButton />
      <Snackbar />
    </>
  );
}

export default App;
