// src/components/Navbar/Navbar.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import './Navbar.css';

export default function Navbar({ onCartClick }) {
  const { itemCount } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : 'on-hero'}>
      <Link className="nav-logo" to="/">
        The Tapasya <span>Co.</span>
      </Link>
      <ul className="nav-links">
        <li>
          <Link to="/#products">Shop</Link>
        </li>
        <li>
          <Link to="/#brand">Story</Link>
        </li>
        <li>
          <Link to="/#journey">Process</Link>
        </li>
        <li>
          <Link to="/#testimonials">Reviews</Link>
        </li>
        <li>
          <Link to="/#newsletter">Journal</Link>
        </li>
      </ul>
      <div className="nav-right">
        <button className="cart-btn" onClick={onCartClick} aria-label="Open cart">
          <span>Cart</span>
          <span className="cart-count">{itemCount}</span>
        </button>
      </div>
    </nav>
  );
}
