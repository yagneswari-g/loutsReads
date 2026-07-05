import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  getCurrentUser, setCurrentUser, clearCurrentUser,
  getFavorites, addToFavorites as lsAddFav, removeFromFavorites as lsRemoveFav,
  getCart, addToCart as lsAddCart, removeFromCart as lsRemoveCart,
  updateCartQty as lsUpdateQty, clearCart as lsClearCart,
  getTheme, setTheme as lsSetTheme,
} from '../utils/localStorage';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUserState] = useState(getCurrentUser);
  const [favorites, setFavorites] = useState(getFavorites);
  const [cart, setCart] = useState(getCart);
  const [theme, setThemeState] = useState(getTheme);
  const [toasts, setToasts] = useState([]);

  // Apply theme on mount and change
  useEffect(() => {
    lsSetTheme(theme);
  }, [theme]);

  // Toast system
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Auth
  const login = useCallback((user) => {
    setCurrentUser(user);
    setCurrentUserState(user);
  }, []);

  const logout = useCallback(() => {
    clearCurrentUser();
    setCurrentUserState(null);
  }, []);

  // Favorites
  const addFavorite = useCallback((book) => {
    const result = lsAddFav(book);
    if (result.success) {
      setFavorites(getFavorites());
      showToast(result.message, 'success');
    } else {
      showToast(result.message, 'info');
    }
    return result.success;
  }, [showToast]);

  const removeFavorite = useCallback((bookId) => {
    lsRemoveFav(bookId);
    setFavorites(getFavorites());
    showToast('Removed from favorites.', 'info');
  }, [showToast]);

  const isFav = useCallback((bookId) => {
    return favorites.some(f => f.id === bookId);
  }, [favorites]);

  // Cart
  const addCart = useCallback((book) => {
    const result = lsAddCart(book);
    setCart(getCart());
    showToast(result.message, 'success');
    return result.success;
  }, [showToast]);

  const removeCart = useCallback((bookId) => {
    lsRemoveCart(bookId);
    setCart(getCart());
    showToast('Removed from cart.', 'info');
  }, [showToast]);

  const updateQty = useCallback((bookId, qty) => {
    lsUpdateQty(bookId, qty);
    setCart(getCart());
  }, []);

  const clearCartAll = useCallback(() => {
    lsClearCart();
    setCart([]);
  }, []);

  const inCart = useCallback((bookId) => {
    return cart.some(c => c.id === bookId);
  }, [cart]);

  const cartTotal = cart.reduce((sum, c) => sum + c.price * c.quantity, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  // Theme
  const toggleTheme = useCallback(() => {
    setThemeState(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  return (
    <AppContext.Provider value={{
      currentUser, login, logout,
      favorites, addFavorite, removeFavorite, isFav,
      cart, addCart, removeCart, updateQty, clearCartAll, inCart, cartTotal, cartCount,
      theme, toggleTheme,
      toasts, showToast, dismissToast,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
