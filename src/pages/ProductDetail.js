// src/pages/ProductDetail.js
import { useParams, Link } from 'react-router-dom';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../contexts/CartContext';
import { useState } from 'react';

function formatPrice(n) {
  return '₹' + n.toLocaleString('en-IN');
}

export default function ProductDetail({ showToast }) {
  const { id } = useParams();
  const { product, loading, error } = useProduct(id);
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  if (loading) {
    return <div className="page-status">Loading product…</div>;
  }

  if (error || !product) {
    return (
      <div className="page-status">
        <p>{error || 'Product not found.'}</p>
        <Link to="/" className="btn-outline">
          ← Back to shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, qty);
    showToast(`${product.name} added to basket ✓`);
  };

  return (
    <div className="product-detail-page">
      <div className="product-detail-layout">
        <div className="product-detail-img-wrap">
          <img src={product.img} alt={product.name} />
        </div>
        <div className="product-detail-info">
          <div className="product-category">{product.cat}</div>
          <h1 className="product-detail-name">{product.name}</h1>
          <div className="stars">
            {'★'.repeat(product.rating)}
            {'☆'.repeat(5 - product.rating)}
          </div>
          <div className="product-detail-price">
            {formatPrice(product.price)}
            {product.original && (
              <span className="original">{formatPrice(product.original)}</span>
            )}
          </div>
          <p className="product-detail-desc">{product.description}</p>
          <p className="product-detail-stock">{product.stock} in stock</p>

          <div className="product-detail-actions">
            <div className="qty-control product-detail-qty">
              <button className="qty-btn" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                −
              </button>
              <span className="qty-num">{qty}</span>
              <button className="qty-btn" onClick={() => setQty((q) => q + 1)}>
                +
              </button>
            </div>
            <button className="btn-primary" onClick={handleAddToCart}>
              Add to basket
            </button>
          </div>

          <Link to="/" className="btn-outline product-detail-back">
            ← Continue shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
