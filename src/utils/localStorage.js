// ===== USER MANAGEMENT =====
export const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem('users')) || [];
  } catch { return []; }
};

export const saveUsers = (users) => {
  localStorage.setItem('users', JSON.stringify(users));
};

export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem('currentUser')) || null;
  } catch { return null; }
};

export const setCurrentUser = (user) => {
  localStorage.setItem('currentUser', JSON.stringify(user));
};

export const clearCurrentUser = () => {
  localStorage.removeItem('currentUser');
};

// ===== FAVORITES =====
export const getFavorites = () => {
  try {
    return JSON.parse(localStorage.getItem('favorites')) || [];
  } catch { return []; }
};

export const saveFavorites = (favorites) => {
  localStorage.setItem('favorites', JSON.stringify(favorites));
};

export const addToFavorites = (book) => {
  const favs = getFavorites();
  if (!favs.find(f => f.id === book.id)) {
    const updated = [...favs, book];
    saveFavorites(updated);
    return { success: true, message: `"${book.title}" added to favorites!` };
  }
  return { success: false, message: 'Already in favorites.' };
};

export const removeFromFavorites = (bookId) => {
  const favs = getFavorites().filter(f => f.id !== bookId);
  saveFavorites(favs);
};

export const isFavorite = (bookId) => {
  return getFavorites().some(f => f.id === bookId);
};

// ===== CART =====
export const getCart = () => {
  try {
    return JSON.parse(localStorage.getItem('cart')) || [];
  } catch { return []; }
};

export const saveCart = (cart) => {
  localStorage.setItem('cart', JSON.stringify(cart));
};

export const addToCart = (book) => {
  const cart = getCart();
  const existing = cart.find(c => c.id === book.id);
  if (existing) {
    const updated = cart.map(c => c.id === book.id ? { ...c, quantity: c.quantity + 1 } : c);
    saveCart(updated);
    return { success: true, message: `"${book.title}" quantity updated!` };
  } else {
    const updated = [...cart, { ...book, quantity: 1 }];
    saveCart(updated);
    return { success: true, message: `"${book.title}" added to cart!` };
  }
};

export const removeFromCart = (bookId) => {
  const cart = getCart().filter(c => c.id !== bookId);
  saveCart(cart);
};

export const updateCartQty = (bookId, qty) => {
  if (qty < 1) { removeFromCart(bookId); return; }
  const cart = getCart().map(c => c.id === bookId ? { ...c, quantity: qty } : c);
  saveCart(cart);
};

export const clearCart = () => {
  localStorage.removeItem('cart');
};

export const isInCart = (bookId) => {
  return getCart().some(c => c.id === bookId);
};

export const getCartTotal = () => {
  return getCart().reduce((sum, c) => sum + c.price * c.quantity, 0);
};

// ===== THEME =====
export const getTheme = () => {
  return localStorage.getItem('theme') || 'light';
};

export const setTheme = (theme) => {
  localStorage.setItem('theme', theme);
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
};

// ===== RECENTLY VIEWED =====
export const getRecentlyViewed = () => {
  try {
    return JSON.parse(localStorage.getItem('recentlyViewed')) || [];
  } catch { return []; }
};

export const addRecentlyViewed = (book) => {
  const viewed = getRecentlyViewed().filter(v => v.id !== book.id);
  const updated = [book, ...viewed].slice(0, 6);
  localStorage.setItem('recentlyViewed', JSON.stringify(updated));
};
