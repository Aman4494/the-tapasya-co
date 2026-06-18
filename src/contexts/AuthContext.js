// src/contexts/AuthContext.js
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
const STORAGE_KEY = 'tapasya_user';

function loadInitialUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadInitialUser);

  /**
   * Simulated login. In a real app this would call a backend, verify
   * credentials, and receive a session token. Here we just persist a
   * lightweight user object to localStorage so the session survives reloads.
   */
  const login = async (email, password) => {
    if (!email || !password) {
      return { success: false, message: 'Email and password are required.' };
    }
    const fakeUser = { email, name: email.split('@')[0] };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fakeUser));
    setUser(fakeUser);
    return { success: true };
  };

  const register = async (name, email, password) => {
    if (!name || !email || !password) {
      return { success: false, message: 'All fields are required.' };
    }
    const fakeUser = { email, name };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fakeUser));
    setUser(fakeUser);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
