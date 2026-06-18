// src/App.js
import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Cart from './components/Cart/Cart';
import Footer from './components/Footer/Footer';
import Toast from './components/Toast/Toast';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import { CartProvider } from './contexts/CartContext';
import { AuthProvider } from './contexts/AuthContext';
import { useToast } from './hooks/useToast';
import './styles/global.css';

function AppShell() {
  const [cartOpen, setCartOpen] = useState(false);
  const { message, show, showToast } = useToast();

  return (
    <>
      <Navbar onCartClick={() => setCartOpen(true)} />
      <Routes>
        <Route path="/" element={<Home showToast={showToast} />} />
        <Route path="/product/:id" element={<ProductDetail showToast={showToast} />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
      </Routes>
      <Footer />
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <Toast message={message} show={show} />
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </AuthProvider>
  );
}
