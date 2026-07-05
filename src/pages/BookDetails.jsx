import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiHeart, FiShoppingCart, FiStar, FiBook, FiCheckCircle } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BookCard from '../components/BookCard';
import { books } from '../data/books';
import { useApp } from '../context/AppContext';
import { addRecentlyViewed } from '../utils/localStorage';

export default function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addFavorite, addCart, isFav, inCart } = useApp();
  const book = books.find(b => b.id === Number(id));
  const related = books.filter(b => b.category === book?.category && b.id !== book?.id).slice(0, 4);

  useEffect(() => {
    if (book) {
      addRecentlyViewed(book);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [book]);

  if (!book) {
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-slate-900 flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center flex-col gap-4 pt-16">
          <div className="text-7xl">😕</div>
          <h2 className="font-playfair text-3xl font-bold text-slate-700 dark:text-stone-200">Book Not Found</h2>
          <Link to="/books" className="btn-primary">Back to Books</Link>
        </div>
        <Footer />
      </div>
    );
  }

  const fav = isFav(book.id);
  const inCartAlready = inCart(book.id);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-900">
      <Navbar />
      <div className="pt-16">
        {/* Hero */}
        <div className="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 py-16 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={book.image}
              alt=""
              className="w-full h-full object-cover opacity-10"
              onError={e => { e.target.style.display = 'none'; }}
            />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Back button */}
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-stone-300 hover:text-white mb-8 transition-colors text-sm font-medium"
            >
              <FiArrowLeft /> Back
            </button>

            <div className="grid md:grid-cols-2 gap-10 items-center">
              {/* Book Image */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="flex justify-center"
              >
                <div className="relative w-60 h-80 md:w-72 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={book.image}
                    alt={book.title}
                    className="w-full h-full object-cover"
                    onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                  />
                  {/* Fallback */}
                  <div className="absolute inset-0 hidden items-center justify-center bg-emerald-800" style={{ display: 'none' }}>
                    <div className="text-center p-6">
                      <div className="text-6xl mb-3">📖</div>
                      <p className="text-white font-bold">{book.category}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Book Info */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block bg-amber-500 text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
                  {book.category}
                </span>
                <h1 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-3">
                  {book.title}
                </h1>
                <p className="text-stone-300 text-lg mb-4">by <span className="text-amber-300 font-semibold">{book.author}</span></p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-0.5">
                    {[1,2,3,4,5].map(s => (
                      <FiStar key={s} className={`text-lg ${s <= Math.floor(book.rating) ? 'text-amber-400' : 'text-stone-600'}`} style={{ fill: s <= Math.floor(book.rating) ? '#fbbf24' : 'none' }} />
                    ))}
                  </div>
                  <span className="text-white font-bold">{book.rating}</span>
                  <span className="text-stone-400 text-sm">/5.0</span>
                </div>

                <div className="text-4xl font-bold text-emerald-400 mb-6">₹{book.price}</div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {book.isNew && <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full">New Release</span>}
                  {book.isFeatured && <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold px-3 py-1 rounded-full">⭐ Top Pick</span>}
                  {book.isBookOfMonth && <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold px-3 py-1 rounded-full">📖 Book of the Month</span>}
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap gap-3">
                  <button
                    id="details-add-favorite"
                    onClick={() => addFavorite(book)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-95 ${
                      fav
                        ? 'bg-rose-500 text-white'
                        : 'bg-white/10 border border-white/20 text-white hover:bg-rose-500 hover:border-rose-500'
                    }`}
                  >
                    <FiHeart style={{ fill: fav ? 'white' : 'none' }} />
                    {fav ? 'Saved to Favorites' : 'Add to Favorites'}
                  </button>
                  <button
                    id="details-add-cart"
                    onClick={() => addCart(book)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-95 ${
                      inCartAlready
                        ? 'bg-emerald-500 text-white'
                        : 'btn-accent'
                    }`}
                  >
                    <FiShoppingCart />
                    {inCartAlready ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Details Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 shadow-book"
              >
                <h2 className="font-playfair text-2xl font-bold text-slate-800 dark:text-stone-100 mb-4 flex items-center gap-2">
                  <FiBook className="text-emerald-600" /> Book Summary
                </h2>
                <p className="text-stone-600 dark:text-stone-400 leading-relaxed text-base">{book.summary}</p>
              </motion.div>

              {/* Key Lessons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 shadow-book"
              >
                <h2 className="font-playfair text-2xl font-bold text-slate-800 dark:text-stone-100 mb-5 flex items-center gap-2">
                  <FiStar className="text-amber-500" /> Key Lessons
                </h2>
                <ul className="space-y-3">
                  {book.lessons.map((lesson, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                      className="flex items-start gap-3 text-stone-600 dark:text-stone-400"
                    >
                      <FiCheckCircle className="text-emerald-500 flex-shrink-0 mt-0.5 text-lg" />
                      <span>{lesson}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Why Read */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-emerald-50 to-amber-50 dark:from-emerald-900/20 dark:to-amber-900/10 border border-emerald-100 dark:border-emerald-800/30 rounded-2xl p-6 md:p-8"
              >
                <h2 className="font-playfair text-2xl font-bold text-slate-800 dark:text-stone-100 mb-4">
                  💡 Why You Should Read This
                </h2>
                <p className="text-stone-600 dark:text-stone-400 leading-relaxed italic text-base">"{book.whyRead}"</p>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Info */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-book">
                <h3 className="font-bold text-slate-800 dark:text-stone-100 mb-4">Book Details</h3>
                <dl className="space-y-3">
                  {[
                    { label: 'Author', value: book.author },
                    { label: 'Category', value: book.category },
                    { label: 'Rating', value: `${book.rating} / 5.0 ⭐` },
                    { label: 'Price', value: `₹${book.price}` },
                  ].map(item => (
                    <div key={item.label} className="flex justify-between items-center py-2 border-b border-stone-100 dark:border-slate-700 last:border-0">
                      <dt className="text-stone-500 dark:text-stone-400 text-sm">{item.label}</dt>
                      <dd className="text-slate-700 dark:text-stone-200 text-sm font-semibold">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Actions */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-book space-y-3">
                <h3 className="font-bold text-slate-800 dark:text-stone-100 mb-4">Quick Actions</h3>
                <button onClick={() => addCart(book)} className="w-full btn-primary text-sm">
                  <FiShoppingCart className="inline mr-2" />
                  {inCartAlready ? 'Add Another to Cart' : 'Add to Cart'}
                </button>
                <button onClick={() => addFavorite(book)} className="w-full btn-secondary text-sm">
                  <FiHeart className="inline mr-2" />
                  {fav ? '❤️ Saved' : 'Save to Favorites'}
                </button>
              </div>
            </div>
          </div>

          {/* Related Books */}
          {related.length > 0 && (
            <section className="mt-16">
              <h2 className="section-title mb-6">More in {book.category}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {related.map((b, i) => <BookCard key={b.id} book={b} index={i} />)}
              </div>
            </section>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
