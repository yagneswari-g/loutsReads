import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiSun, FiMoon, FiShoppingCart, FiHeart, FiLogOut, FiMenu, FiX, FiBook } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { to: '/home', label: 'Home' },
  { to: '/books', label: 'Books' },
  { to: '/categories', label: 'Categories' },
  //{ to: '/favorites', label: 'Favorites', icon: 'heart' },
  //{ to: '/cart', label: 'Cart', icon: 'cart' },
  { to: '/book-of-month', label: 'Book of Month' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { currentUser, logout, cartCount, favorites, theme, toggleTheme } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-emerald-900/95 backdrop-blur-md shadow-lg'
        : 'bg-emerald-900'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/home" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-amber-500 rounded-xl flex items-center justify-center shadow-lg group-hover:bg-amber-400 transition-colors duration-200">
              <FiBook className="text-white text-lg" />
            </div>
            <span className="font-playfair text-xl font-bold text-white">
              Lotus<span className="text-amber-400">Reads</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center gap-1.5 ${
                  isActive(link.to)
                    ? 'text-amber-400 bg-white/10'
                    : 'text-stone-200 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
                {link.icon === 'cart' && cartCount > 0 && (
                  <span className="ml-1 bg-amber-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
                {link.icon === 'heart' && favorites.length > 0 && (
                  <span className="ml-1 bg-rose-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {favorites.length > 9 ? '9+' : favorites.length}
                  </span>
                )}
                {isActive(link.to) && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-amber-400 rounded-full"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-3">
            {currentUser && (
              <span className="text-stone-300 text-sm font-medium">
                👋 <span className="text-amber-300">{currentUser.name?.split(' ')[0]}</span>
              </span>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-stone-200 hover:text-white transition-all duration-200"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <FiSun className="text-amber-400" /> : <FiMoon />}
            </button>

            {/* Quick cart */}
            <Link to="/cart" className="relative w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-stone-200 hover:text-white transition-all duration-200">
              <FiShoppingCart />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Quick favorites */}
            <Link to="/favorites" className="relative w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-stone-200 hover:text-white transition-all duration-200">
              <FiHeart />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {favorites.length}
                </span>
              )}
            </Link>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 active:scale-95"
            >
              <FiLogOut className="text-sm" />
              Logout
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button onClick={toggleTheme} className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-stone-200">
              {theme === 'dark' ? <FiSun className="text-amber-400" /> : <FiMoon />}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all duration-200"
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-emerald-950 border-t border-emerald-800 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {currentUser && (
                <div className="px-3 py-2 text-stone-300 text-sm font-medium border-b border-emerald-800 mb-2 pb-3">
                  👋 Welcome, <span className="text-amber-300 font-semibold">{currentUser.name}</span>
                </div>
              )}
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive(link.to)
                      ? 'text-amber-400 bg-white/10'
                      : 'text-stone-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                  {link.icon === 'cart' && cartCount > 0 && (
                    <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full">{cartCount}</span>
                  )}
                  {link.icon === 'heart' && favorites.length > 0 && (
                    <span className="bg-rose-500 text-white text-xs px-2 py-0.5 rounded-full">{favorites.length}</span>
                  )}
                </Link>
              ))}
              <button
                onClick={() => { handleLogout(); setMenuOpen(false); }}
                className="w-full flex items-center gap-2 px-3 py-2.5 mt-2 bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold rounded-xl transition-all duration-200"
              >
                <FiLogOut /> Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
