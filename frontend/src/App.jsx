import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage";
import CategoriesPage from "./pages/CategoriesPage";
import StorePage from "./pages/StorePage";
import SignInPage from "./pages/SignInPage";
import CreateAccountPage from "./pages/CreateAccountPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import "./App.css";
import { apiRequest } from "./data/api";

function AppRoutes() {
  const [cartItems, setCartItems] = useState([]);
  const [account, setAccount] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("nestora-account"));
    } catch {
      return null;
    }
  });
  function signIn(role, email) {
    const nextAccount = { role, email };
    sessionStorage.setItem("nestora-account", JSON.stringify(nextAccount));
    setAccount(nextAccount);
  }
  function addToCart(product) {
    setCartItems((items) => {
      const existingItem = items.find((item) => item.id === product.id);
      if (existingItem) {
        return items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...items, { ...product, quantity: 1 }];
    });
  }
  function changeCartQuantity(productId, requestedQuantity) {
    const quantity = Number(requestedQuantity);
    if (!Number.isInteger(quantity) || quantity < 1) return;

    setCartItems((items) =>
      items.map((item) =>
        item.id === productId ? { ...item, quantity } : item,
      ),
    );
  }
  function removeCartItem(productId) {
    setCartItems((items) => items.filter((item) => item.id !== productId));
  }
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  async function signOut() {
    if (account?.role !== "guest") {
      try {
        await apiRequest("/auth/logout", { method: "POST" });
      } catch {
        /* Clear local state even if the API is offline. */
      }
    }
    sessionStorage.removeItem("nestora-account");
    setCartItems([]);
    setAccount(null);
  }
  useEffect(() => {
    if (account && account.role !== "guest")
      apiRequest("/auth/me").catch(() => {
        sessionStorage.removeItem("nestora-account");
        setAccount(null);
      });
  }, []);
  const store = account ? (
    <StorePage
      role={account.role}
      onSignOut={signOut}
      onAddToCart={addToCart}
      cartCount={cartCount}
    />
  ) : (
    <Navigate to="/signin" replace />
  );
  const adminOnly = account?.role === "admin";
  return (
    <Routes>
      <Route
        path="/signin"
        element={
          account ? (
            <Navigate to="/" replace />
          ) : (
            <SignInPage onSignIn={signIn} />
          )
        }
      />
      <Route
        path="/create-account"
        element={
          account ? (
            <Navigate to="/" replace />
          ) : (
            <CreateAccountPage onSignIn={signIn} />
          )
        }
      />
      <Route path="/" element={store} />
      <Route
        path="/cart"
        element={
          account ? (
            <CartPage
              cartItems={cartItems}
              onQuantityChange={changeCartQuantity}
              onRemoveItem={removeCartItem}
            />
          ) : (
            <Navigate to="/signin" replace />
          )
        }
      />
      <Route
        path="/checkout"
        element={
          account?.role === "client" ? (
            <CheckoutPage
              cartItems={cartItems}
              onOrderPlaced={() => setCartItems([])}
            />
          ) : (
            <Navigate to={account ? "/" : "/signin"} replace />
          )
        }
      />
      <Route
        path="/products/:productId"
        element={
          account ? (
            <ProductDetailsPage
              onAddToCart={addToCart}
              cartCount={cartCount}
            />
          ) : (
            <Navigate to="/signin" replace />
          )
        }
      />
      <Route
        path="/manage/products"
        element={
          adminOnly ? (
            <ProductsPage />
          ) : (
            <Navigate to={account ? "/" : "/signin"} replace />
          )
        }
      />
      <Route
        path="/manage/categories"
        element={
          adminOnly ? (
            <CategoriesPage />
          ) : (
            <Navigate to={account ? "/" : "/signin"} replace />
          )
        }
      />
      <Route
        path="*"
        element={<Navigate to={account ? "/" : "/signin"} replace />}
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
