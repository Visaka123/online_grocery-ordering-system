import React, { useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import ProductsPage from "./pages/ProductsPage";
import CartPage from "./pages/CartPage";
import PaymentPage from "./pages/PaymentPage";
import { AuthContext, AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import PaymentSuccessPage from "./pages/PaymentSuccessPage";
import OrdersPage from "./pages/OrdersPage";
import AdminPage from "./pages/AdminPage"; // ✅ Added AdminPage
import { ProductProvider } from "./context/ProductContext"; // ✅ Added ProductProvider

function AppContent() {
  const { isLoggedIn, user, token } = useContext(AuthContext);

  return (
    <CartProvider username={user?.username} token={token}>
      <Router>
        <Routes>
          <Route
            path="/login"
            element={isLoggedIn ? <Navigate to="/products" /> : <LoginPage />}
          />
          <Route
            path="/products"
            element={isLoggedIn ? <ProductsPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/cart"
            element={isLoggedIn ? <CartPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/payment"
            element={isLoggedIn ? <PaymentPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/payment-success"
            element={isLoggedIn ? <PaymentSuccessPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/orders"
            element={isLoggedIn ? <OrdersPage /> : <Navigate to="/login" />}
          />

          {/* ✅ Admin Route */}
          <Route
            path="/admin"
            element={isLoggedIn ? <AdminPage /> : <Navigate to="/login" />}
          />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

function App() {
  return (
    <AuthProvider>
      {/* ✅ Wrap the app with ProductProvider so allProducts is available */}
      <ProductProvider>
        <AppContent />
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;
