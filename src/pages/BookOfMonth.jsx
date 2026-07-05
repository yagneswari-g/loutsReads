import { motion } from 'framer-motion';
import { FiStar, FiHeart, FiShoppingCart, FiCheckCircle, FiArrowLeft } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BookCard from '../components/BookCard';
import { books } from '../data/books';
import { useApp } from '../context/AppContext';

export default function BookOfMonth() {
  const { addFavorite, addCart, isFav, inCart } = useApp();
  const book = books.find(b => b.isBookOfMonth);
  const related = book ? books.filter(b => b.category === book.category && b.id !== book.id).slice(0, 4) : [];

  if (!book) {
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-slate-900">
        <Navbar />
        <div className="pt-16 flex items-center justify-center min-h-[60vh]">
          <p className="text-stone-500 text-lg">No book of the month selected.</p>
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
        <div className="relative min-h-[70vh] bg-gradient-to-br from-purple-950 via-emerald-950 to-slate-900 flex items-center overflow-hidden">
          {/* Background decorations */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 right-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl" />
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-6xl opacity-5 select-none"
                  style={{
                    top: `${Math.random() * 80}%`,
                    left: `${Math.random() * 80}%`,
                  }}
                  animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
                >
                  📚
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
            {/* Back */}
            <Link to="/home" className="inline-flex items-center gap-2 text-stone-300 hover:text-white mb-10 transition-colors text-sm font-medium">
              <FiArrowLeft /> Back to Home
            </Link>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 text-amber-300 text-sm font-bold px-4 py-2 rounded-full">
                ✨ Book of the Month
              </span>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, type: 'spring' }}
                className="flex justify-center"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-amber-400 rounded-3xl blur-2xl opacity-30 scale-110" />
                  <div className="relative w-64 h-80 md:w-72 md:h-96 rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-400/30">
                    <img
                      src={book.image}
                      alt={book.title}
                      className="w-full h-full object-cover"
                      onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                    />
                    <div className="absolute inset-0 hidden items-center justify-center bg-emerald-800" style={{ display: 'none' }}>
                      <div className="text-center p-6">
                        <div className="text-6xl mb-3">📖</div>
                        <p className="text-white font-bold">{book.title}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Info */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <span className="text-amber-400 text-sm font-bold uppercase tracking-widest mb-3 block">{book.category}</span>
                <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
                  {book.title}
                </h1>
                <p className="text-stone-300 text-xl mb-4">by <span className="text-amber-300 font-semibold">{book.author}</span></p>

                {/* Stars */}
                <div className="flex items-center gap-2 mb-6">
                  {[1,2,3,4,5].map(s => (
                    <FiStar key={s} className={`text-xl ${s <= Math.floor(book.rating) ? 'text-amber-400' : 'text-stone-600'}`} style={{ fill: s <= Math.floor(book.rating) ? '#fbbf24' : 'none' }} />
                  ))}
                  <span className="text-white font-bold ml-1">{book.rating}</span>
                  <span className="text-stone-400 text-sm">— Exceptional</span>
                </div>

                <p className="text-stone-300 leading-relaxed text-base mb-8 max-w-lg">{book.summary}</p>

                <div className="text-4xl font-bold text-emerald-400 mb-6">₹{book.price}</div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => addFavorite(book)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                      fav ? 'bg-rose-500 text-white' : 'bg-white/10 border border-white/20 text-white hover:bg-rose-500'
                    }`}
                  >
                    <FiHeart style={{ fill: fav ? 'white' : 'none' }} />
                    {fav ? 'Saved' : 'Add to Favorites'}
                  </button>
                  <button
                    onClick={() => addCart(book)}
                    className="btn-accent flex items-center gap-2"
                  >
                    <FiShoppingCart />
                    {inCartAlready ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Lessons & Why Read */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
          {/* Lessons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-book"
          >
            <h2 className="font-playfair text-3xl font-bold text-slate-800 dark:text-stone-100 mb-6 flex items-center gap-3">
              <FiStar className="text-amber-500 text-3xl" /> Key Lessons from this Book
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {book.lessons.map((lesson, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-4"
                >
                  <FiCheckCircle className="text-emerald-500 flex-shrink-0 mt-0.5 text-lg" />
                  <p className="text-stone-700 dark:text-stone-300 text-sm font-medium">{lesson}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Why Read */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-amber-50 to-emerald-50 dark:from-amber-900/20 dark:to-emerald-900/10 border border-amber-100 dark:border-amber-800/20 rounded-3xl p-8"
          >
            <h2 className="font-playfair text-3xl font-bold text-slate-800 dark:text-stone-100 mb-4">
              💡 Why We Chose This Book
            </h2>
            <p className="text-stone-600 dark:text-stone-400 text-lg leading-relaxed italic">"{book.whyRead}"</p>
          </motion.div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <h2 className="section-title mb-6">More {book.category} Books</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((b, i) => <BookCard key={b.id} book={b} index={i} />)}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
