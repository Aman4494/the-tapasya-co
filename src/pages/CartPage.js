// src/pages/CartPage.js
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

function formatPrice(n) {
  return '₹' + n.toLocaleString('en-IN');
}

export default function CartPage() {
  const { items, changeQty, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="page-status">
        <div className="cart-empty-icon">🪷</div>
        <p>Your basket is empty.</p>
        <Link to="/" className="btn-primary">
          Explore the collection →
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1 className="section-title cart-page-title">Your Basket</h1>
      <div className="cart-page-layout">
        <div className="cart-page-items">
          {items.map((item) => (
            <div className="cart-item cart-page-item" key={item.id}>
              <img className="cart-item-img" src={item.img} alt={item.name} />
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-sub">{item.sub}</div>
                <div className="cart-item-footer">
                  <div className="qty-control">
                    <button className="qty-btn" onClick={() => changeQty(item.id, -1)}>
                      −
                    </button>
                    <span className="qty-num">{item.qty}</span>
                    <button className="qty-btn" onClick={() => changeQty(item.id, 1)}>
                      +
                    </button>
                  </div>
                  <span className="cart-item-price">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </div>
              </div>
              <button
                className="remove-btn"
                onClick={() => removeItem(item.id)}
                aria-label={`Remove ${item.name}`}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <aside className="cart-page-summary">
          <div className="cart-subtotal">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="cart-subtotal">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="cart-total">
            <span className="cart-total-label">Total</span>
            <span className="cart-total-price">{formatPrice(subtotal)}</span>
          </div>
          <Link to="/checkout" className="checkout-btn">
            Proceed to Checkout →
          </Link>
        </aside>
      </div>
    </div>
  );
}
