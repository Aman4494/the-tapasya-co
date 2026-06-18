// src/components/ProductCard/ProductCard.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import './ProductCard.css';

function formatPrice(n) {
  return '₹' + n.toLocaleString('en-IN');
}

export default function ProductCard({ product, index = 0, visible = true }) {
  const { addItem } = useCart();
  const [wishlisted, setWishlisted] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted((prev) => !prev);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className={`product-card${visible ? ' visible' : ''}`}
      style={{ transitionDelay: `${index * 0.07}s` }}
    >
      <div className="product-img-wrap">
        <img src={product.img} alt={product.name} loading="lazy" />
        {product.badge && (
          <span className={`product-badge${product.badge === 'new' ? ' new' : ''}`}>
            {product.badge}
          </span>
        )}
        <button
          className={`wishlist-btn${wishlisted ? ' active' : ''}`}
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
        >
          {wishlisted ? '♥' : '♡'}
        </button>
        <button className="quick-add" onClick={handleAddToCart}>
          Add to basket
        </button>
      </div>
      <div className="product-info">
        <div className="product-category">{product.cat}</div>
        <div className="product-name">{product.name}</div>
        <div className="product-sub">{product.sub}</div>
        <div className="product-footer">
          <div className="product-price">
            {formatPrice(product.price)}
            {product.original && (
              <span className="original">{formatPrice(product.original)}</span>
            )}
          </div>
          <div className="stars">
            {'★'.repeat(product.rating)}
            {'☆'.repeat(5 - product.rating)}
          </div>
        </div>
      </div>
    </Link>
  );
}
