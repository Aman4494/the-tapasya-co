// src/contexts/CartContext.js
import { createContext, useContext, useEffect, useReducer } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'tapasya_cart';

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.find((item) => item.id === action.payload.id);
      if (existing) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, qty: item.qty + (action.payload.qty || 1) }
            : item
        );
      }
      return [...state, { ...action.payload, qty: action.payload.qty || 1 }];
    }
    case 'REMOVE_ITEM':
      return state.filter((item) => item.id !== action.payload.id);
    case 'CHANGE_QTY': {
      const next = state
        .map((item) =>
          item.id === action.payload.id
            ? { ...item, qty: item.qty + action.payload.delta }
            : item
        )
        .filter((item) => item.qty > 0);
      return next;
    }
    case 'CLEAR_CART':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, loadInitialCart);

  // Persist to localStorage whenever the cart changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // localStorage may be unavailable (private browsing, quota, etc.) —
      // fail silently rather than break the cart experience.
    }
  }, [items]);

  const addItem = (product, qty = 1) =>
    dispatch({ type: 'ADD_ITEM', payload: { ...product, qty } });

  const removeItem = (id) => dispatch({ type: 'REMOVE_ITEM', payload: { id } });

  const changeQty = (id, delta) =>
    dispatch({ type: 'CHANGE_QTY', payload: { id, delta } });

  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const value = {
    items,
    addItem,
    removeItem,
    changeQty,
    clearCart,
    itemCount,
    subtotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
