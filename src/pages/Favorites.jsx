import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiTrash2, FiBook, FiEye } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useApp } from '../context/AppContext';

export default function Favorites() {
  const { favorites, removeFavorite, addCart } = useApp();

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-900">
      <Navbar />
      <div className="pt-16">
        {/* Header */}
        <div className="bg-gradient-to-r from-rose-900 to-rose-700 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-3 mb-3">
                <FiHeart className="text-rose-300 text-3xl" style={{ fill: '#fca5a5' }} />
                <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white">
                  My Favorite Books
                </h1>
              </div>
              <p className="text-rose-200 text-lg">
                {favorites.length > 0 ? `You have ${favorites.length} favorite book${favorites.length !== 1 ? 's' : ''}` : 'Your favorites list is empty'}
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {favorites.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {favorites.map((book, i) => (
                  <motion.div
                    key={book.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-book hover:shadow-book-hover transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={book.image}
                        alt={book.title}
                        className="w-full h-full object-cover"
                        onError={e => { e.target.style.display = 'none'; }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 left-3">
                        <span className="bg-rose-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">❤️ Saved</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-playfair font-bold text-slate-800 dark:text-stone-100 text-lg mb-1 line-clamp-1">{book.title}</h3>
                      <p className="text-stone-500 dark:text-stone-400 text-xs mb-3">by {book.author} · {book.category}</p>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-emerald-700 dark:text-emerald-400 font-bold text-lg">₹{book.price}</span>
                        <span className="text-amber-500 text-sm font-semibold">⭐ {book.rating}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <Link
                          to={`/book/${book.id}`}
                          className="flex items-center justify-center gap-1 py-2 text-xs font-semibold rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-stone-600 dark:text-stone-300 transition-all"
                        >
                          <FiEye className="text-xs" /> View
                        </Link>
                        <button
                          onClick={() => addCart(book)}
                          className="flex items-center justify-center gap-1 py-2 text-xs font-semibold rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white transition-all"
                        >
                          <FiBook className="text-xs" /> Cart
                        </button>
                        <button
                          onClick={() => removeFavorite(book.id)}
                          className="flex items-center justify-center gap-1 py-2 text-xs font-semibold rounded-xl bg-rose-100 hover:bg-rose-200 dark:bg-rose-900/30 dark:hover:bg-rose-900/50 text-rose-600 dark:text-rose-400 transition-all"
                        >
                          <FiTrash2 className="text-xs" /> Remove
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-28 text-center"
            >
              <div className="w-28 h-28 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center mb-6">
                <FiHeart className="text-5xl text-rose-400" />
              </div>
              <h2 className="font-playfair text-3xl font-bold text-slate-700 dark:text-stone-200 mb-3">No Favorites Yet</h2>
              <p className="text-stone-500 dark:text-stone-400 text-lg mb-8 max-w-md">
                Start exploring books and click the heart icon to save your favorites here.
              </p>
              <Link to="/books" className="btn-primary">
                Explore Books →
              </Link>
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
