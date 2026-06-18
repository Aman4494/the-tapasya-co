// src/components/Cart/Cart.jsx
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import './Cart.css';

function formatPrice(n) {
  return '₹' + n.toLocaleString('en-IN');
}

export default function Cart({ isOpen, onClose }) {
  const { items, changeQty, removeItem, subtotal } = useCart();

  return (
    <>
      <div className={`cart-overlay${isOpen ? ' open' : ''}`} onClick={onClose} />
      <aside className={`cart-sidebar${isOpen ? ' open' : ''}`} aria-hidden={!isOpen}>
        <div className="cart-header">
          <span className="cart-title">Your Basket</span>
          <button className="close-btn" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        <div className="cart-body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🪷</div>
              <div className="cart-empty-text">Your basket is empty</div>
            </div>
          ) : (
            items.map((item) => (
              <div className="cart-item" key={item.id}>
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
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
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
            <Link to="/checkout" className="checkout-btn" onClick={onClose}>
              Proceed to Checkout →
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
