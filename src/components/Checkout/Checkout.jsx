// src/components/Checkout/Checkout.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { placeOrder } from '../../services/api';
import './Checkout.css';

function formatPrice(n) {
  return '₹' + n.toLocaleString('en-IN');
}

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
};

function validate(form) {
  const errors = {};
  if (!form.fullName.trim()) errors.fullName = 'Full name is required.';
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Enter a valid email address.';
  if (!/^\d{10}$/.test(form.phone)) errors.phone = 'Enter a valid 10-digit phone number.';
  if (!form.address.trim()) errors.address = 'Address is required.';
  if (!form.city.trim()) errors.city = 'City is required.';
  if (!form.state.trim()) errors.state = 'State is required.';
  if (!/^\d{6}$/.test(form.pincode)) errors.pincode = 'Enter a valid 6-digit pincode.';
  if (!/^\d{16}$/.test(form.cardNumber.replace(/\s/g, '')))
    errors.cardNumber = 'Enter a valid 16-digit card number.';
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) errors.expiry = 'Use MM/YY format.';
  if (!/^\d{3,4}$/.test(form.cvv)) errors.cvv = 'Enter a valid CVV.';
  return errors;
}

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const result = await placeOrder({ form, items, total: subtotal });
      if (result.success) {
        clearCart();
        navigate('/', { state: { orderId: result.orderId } });
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="checkout-empty">
        <p>Your basket is empty. Add a few rituals before checking out.</p>
      </div>
    );
  }

  return (
    <div className="checkout-layout">
      <form className="checkout-form" onSubmit={handleSubmit} noValidate>
        <div className="checkout-section">
          <h3 className="checkout-section-title">Shipping details</h3>
          <div className="checkout-field">
            <label htmlFor="fullName">Full name</label>
            <input id="fullName" name="fullName" value={form.fullName} onChange={handleChange} />
            {errors.fullName && <span className="checkout-error">{errors.fullName}</span>}
          </div>
          <div className="checkout-row">
            <div className="checkout-field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
              {errors.email && <span className="checkout-error">{errors.email}</span>}
            </div>
            <div className="checkout-field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" value={form.phone} onChange={handleChange} />
              {errors.phone && <span className="checkout-error">{errors.phone}</span>}
            </div>
          </div>
          <div className="checkout-field">
            <label htmlFor="address">Address</label>
            <input id="address" name="address" value={form.address} onChange={handleChange} />
            {errors.address && <span className="checkout-error">{errors.address}</span>}
          </div>
          <div className="checkout-row checkout-row-3">
            <div className="checkout-field">
              <label htmlFor="city">City</label>
              <input id="city" name="city" value={form.city} onChange={handleChange} />
              {errors.city && <span className="checkout-error">{errors.city}</span>}
            </div>
            <div className="checkout-field">
              <label htmlFor="state">State</label>
              <input id="state" name="state" value={form.state} onChange={handleChange} />
              {errors.state && <span className="checkout-error">{errors.state}</span>}
            </div>
            <div className="checkout-field">
              <label htmlFor="pincode">Pincode</label>
              <input id="pincode" name="pincode" value={form.pincode} onChange={handleChange} />
              {errors.pincode && <span className="checkout-error">{errors.pincode}</span>}
            </div>
          </div>
        </div>

        <div className="checkout-section">
          <h3 className="checkout-section-title">Payment (simulated)</h3>
          <div className="checkout-field">
            <label htmlFor="cardNumber">Card number</label>
            <input
              id="cardNumber"
              name="cardNumber"
              placeholder="0000 0000 0000 0000"
              value={form.cardNumber}
              onChange={handleChange}
            />
            {errors.cardNumber && <span className="checkout-error">{errors.cardNumber}</span>}
          </div>
          <div className="checkout-row">
            <div className="checkout-field">
              <label htmlFor="expiry">Expiry (MM/YY)</label>
              <input id="expiry" name="expiry" placeholder="MM/YY" value={form.expiry} onChange={handleChange} />
              {errors.expiry && <span className="checkout-error">{errors.expiry}</span>}
            </div>
            <div className="checkout-field">
              <label htmlFor="cvv">CVV</label>
              <input id="cvv" name="cvv" value={form.cvv} onChange={handleChange} />
              {errors.cvv && <span className="checkout-error">{errors.cvv}</span>}
            </div>
          </div>
        </div>

        <button type="submit" className="checkout-submit-btn" disabled={submitting}>
          {submitting ? 'Placing order…' : `Place order — ${formatPrice(subtotal)}`}
        </button>
      </form>

      <aside className="order-summary">
        <h3 className="checkout-section-title">Order summary</h3>
        {items.map((item) => (
          <div className="summary-item" key={item.id}>
            <img src={item.img} alt={item.name} className="summary-item-img" />
            <div className="summary-item-info">
              <div className="summary-item-name">{item.name}</div>
              <div className="summary-item-qty">Qty {item.qty}</div>
            </div>
            <div className="summary-item-price">{formatPrice(item.price * item.qty)}</div>
          </div>
        ))}
        <div className="summary-divider" />
        <div className="summary-row">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div className="summary-row summary-total">
          <span>Total</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
      </aside>
    </div>
  );
}
