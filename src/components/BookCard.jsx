import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiEye, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';

const categoryColors = {
  Science: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  History: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  Life: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  'Self-Help': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  'Peaceful Living': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300',
  Motivation: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
  Technology: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  Fiction: 'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300',
};

const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(star => (
        <FiStar
          key={star}
          className={`text-xs ${star <= Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-stone-300'}`}
          style={{ fill: star <= Math.floor(rating) ? '#fbbf24' : 'none' }}
        />
      ))}
      <span className="text-xs text-stone-500 dark:text-stone-400 ml-1">{rating}</span>
    </div>
  );
};

export default function BookCard({ book, index = 0 }) {
  const { addFavorite, addCart, isFav, inCart } = useApp();

  const fav = isFav(book.id);
  const inCartAlready = inCart(book.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="book-card group relative flex flex-col"
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
        {book.isNew && (
          <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">NEW</span>
        )}
        {book.isFeatured && (
          <span className="bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">⭐ TOP</span>
        )}
      </div>

      {/* Favorite quick button */}
      <button
        onClick={() => addFavorite(book)}
        className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-all duration-200 ${
          fav
            ? 'bg-rose-500 text-white'
            : 'bg-white/80 backdrop-blur text-stone-500 hover:bg-rose-50 hover:text-rose-500'
        }`}
        aria-label="Add to favorites"
      >
        <FiHeart className={`text-sm ${fav ? 'fill-white' : ''}`} style={{ fill: fav ? 'white' : 'none' }} />
      </button>

      {/* Book Image */}
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-stone-100 to-stone-200 dark:from-slate-700 dark:to-slate-600">
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        {/* Fallback placeholder */}
        <div
          className="absolute inset-0 hidden items-center justify-center"
          style={{ display: 'none' }}
        >
          <div className="text-center p-4">
            <div className="text-5xl mb-2">📚</div>
            <p className="text-stone-500 dark:text-stone-400 text-xs font-medium">{book.category}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        {/* Category badge */}
        <span className={`category-badge self-start mb-2 ${categoryColors[book.category] || 'bg-stone-100 text-stone-600'}`}>
          {book.category}
        </span>

        {/* Title & Author */}
        <h3 className="font-playfair font-bold text-slate-800 dark:text-stone-100 text-base leading-tight mb-1 line-clamp-2">
          {book.title}
        </h3>
        <p className="text-stone-500 dark:text-stone-400 text-xs mb-2">by {book.author}</p>

        {/* Rating */}
        <StarRating rating={book.rating} />

        {/* Price */}
        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="text-emerald-700 dark:text-emerald-400 font-bold text-lg">₹{book.price}</span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2 mt-3">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => addFavorite(book)}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 active:scale-95 ${
                fav
                  ? 'bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400'
                  : 'bg-stone-100 hover:bg-rose-50 text-stone-600 hover:text-rose-600 dark:bg-slate-700 dark:text-stone-300 dark:hover:text-rose-400'
              }`}
            >
              <FiHeart className="text-xs" style={{ fill: fav ? 'currentColor' : 'none' }} />
              {fav ? 'Saved' : 'Favorite'}
            </button>
            <button
              onClick={() => addCart(book)}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 active:scale-95 ${
                inCartAlready
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                  : 'bg-emerald-700 hover:bg-emerald-600 text-white'
              }`}
            >
              <FiShoppingCart className="text-xs" />
              {inCartAlready ? 'In Cart' : 'Add Cart'}
            </button>
          </div>
          <Link
            to={`/book/${book.id}`}
            className="flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border-2 border-emerald-700 text-emerald-700 hover:bg-emerald-700 hover:text-white dark:border-emerald-500 dark:text-emerald-400 dark:hover:bg-emerald-700 dark:hover:text-white transition-all duration-200 active:scale-95"
          >
            <FiEye className="text-xs" />
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
