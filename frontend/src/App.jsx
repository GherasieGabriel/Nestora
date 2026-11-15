import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ProductsPage from './pages/ProductsPage';
import CategoriesPage from './pages/CategoriesPage';
import StorePage from './pages/StorePage';
import SignInPage from './pages/SignInPage';
import CreateAccountPage from './pages/CreateAccountPage';
import './App.css';
import { apiRequest } from './data/api';

function AppRoutes() {
  const [account, setAccount] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem('nestora-account')); } catch { return null; }
  });
  function signIn(role, email) {
    const nextAccount = { role, email };
    sessionStorage.setItem('nestora-account', JSON.stringify(nextAccount));
    setAccount(nextAccount);
  }
  async function signOut() {
    if (account?.role !== 'guest') { try { await apiRequest('/auth/logout', { method: 'POST' }); } catch { /* Clear local state even if the API is offline. */ } }
    sessionStorage.removeItem('nestora-account'); setAccount(null);
  }
  useEffect(() => {
    if (account && account.role !== 'guest') apiRequest('/auth/me').catch(() => { sessionStorage.removeItem('nestora-account'); setAccount(null); });
  }, []);
  const store = account ? <StorePage role={account.role} onSignOut={signOut} /> : <Navigate to="/signin" replace />;
  const adminOnly = account?.role === 'admin';
  return <Routes>
    <Route path="/signin" element={account ? <Navigate to="/" replace /> : <SignInPage onSignIn={signIn} />} />
    <Route path="/create-account" element={account ? <Navigate to="/" replace /> : <CreateAccountPage onSignIn={signIn} />} />
    <Route path="/" element={store} />
    <Route path="/manage/products" element={adminOnly ? <ProductsPage /> : <Navigate to={account ? '/' : '/signin'} replace />} />
    <Route path="/manage/categories" element={adminOnly ? <CategoriesPage /> : <Navigate to={account ? '/' : '/signin'} replace />} />
    <Route path="*" element={<Navigate to={account ? '/' : '/signin'} replace />} />
  </Routes>;
}

export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>;
}
