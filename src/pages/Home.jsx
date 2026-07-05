import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiStar, FiBook, FiHeart, FiTrendingUp } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Slider from '../components/Slider';
import BookCard from '../components/BookCard';
import { books, categories } from '../data/books';
import { useApp } from '../context/AppContext';
import { getRecentlyViewed } from '../utils/localStorage';

const statsData = [
  { icon: <FiBook className="text-2xl" />, value: '500+', label: 'Books Available' },
  { icon: <FiStar className="text-2xl" />, value: '4.8', label: 'Average Rating' },
  { icon: <FiHeart className="text-2xl" />, value: '10K+', label: 'Happy Readers' },
  { icon: <FiTrendingUp className="text-2xl" />, value: '8', label: 'Categories' },
];

export default function Home() {
  const { currentUser } = useApp();
  const featuredBooks = books.filter(b => b.isFeatured).slice(0, 6);
  const topRated = [...books].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const newArrivals = books.filter(b => b.isNew).slice(0, 4);
  const bookOfMonth = books.find(b => b.isBookOfMonth);
  const recentlyViewed = getRecentlyViewed().slice(0, 4);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-900">
      <Navbar />

      {/* Hero Slider */}
      <div className="pt-16">
        <Slider />
      </div>

      {/* Stats Bar */}
      <div className="bg-emerald-800 dark:bg-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {statsData.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 text-white"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-amber-400">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-emerald-200 text-xs">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Text Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Welcome Back, {currentUser?.name?.split(' ')[0] || 'Reader'} 👋
          </span>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-slate-800 dark:text-stone-100 mb-4">
            Discover Your Next{' '}
            <span className="gradient-text">Favorite Book</span>
          </h2>
          <p className="text-stone-500 dark:text-stone-400 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Read books that improve your knowledge, peace, lifestyle, and imagination. Explore over 500 curated titles across 8 categories.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/books" className="btn-primary">
              Explore Books <FiArrowRight className="inline ml-1" />
            </Link>
            <Link to="/categories" className="btn-secondary">
              Browse Categories
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Featured Books */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="section-title">Featured Books</h2>
            <p className="text-stone-500 dark:text-stone-400 mt-1">Hand-picked titles for curious minds</p>
          </div>
          <Link to="/books" className="text-emerald-700 dark:text-emerald-400 text-sm font-semibold hover:text-emerald-600 flex items-center gap-1 transition-colors">
            View All <FiArrowRight />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
          {featuredBooks.map((book, i) => (
            <BookCard key={book.id} book={book} index={i} />
          ))}
        </div>
      </section>

      {/* Categories Preview */}
      <section className="bg-emerald-50 dark:bg-slate-800/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="section-title">Explore Categories</h2>
            <p className="text-stone-500 dark:text-stone-400 mt-2">Find books that match your interests</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {categories.map((cat, i) => {
              const count = books.filter(b => b.category === cat.name).length;
              return (
                <motion.div
                  key={cat.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={`/categories?cat=${encodeURIComponent(cat.name)}`}
                    className="group block"
                  >
                    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${cat.color} p-6 text-center text-white shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1`}>
                      <div className="text-4xl mb-2">{cat.icon}</div>
                      <h3 className="font-bold text-sm">{cat.name}</h3>
                      <p className="text-white/70 text-xs mt-0.5">{count} books</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Book of the Month */}
      {bookOfMonth && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-10">
            <span className="inline-block bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
              ✨ Special Pick
            </span>
            <h2 className="section-title">Book of the Month</h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-emerald-900 to-emerald-700 rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image side */}
              <div className="relative h-72 md:h-auto min-h-[300px] overflow-hidden">
                <img
                  src={bookOfMonth.image}
                  alt={bookOfMonth.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-emerald-900/80" />
              </div>
              {/* Content side */}
              <div className="p-8 md:p-12 flex flex-col justify-center text-white">
                <span className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">📖 {bookOfMonth.category}</span>
                <h3 className="font-playfair text-3xl md:text-4xl font-bold mb-3 leading-tight">{bookOfMonth.title}</h3>
                <p className="text-stone-300 text-sm mb-2">by {bookOfMonth.author}</p>
                <div className="flex items-center gap-1 mb-4">
                  {[1,2,3,4,5].map(s => (
                    <FiStar key={s} className={`text-sm ${s <= Math.floor(bookOfMonth.rating) ? 'text-amber-400 fill-amber-400' : 'text-stone-600'}`} style={{ fill: s <= Math.floor(bookOfMonth.rating) ? '#fbbf24' : 'none' }} />
                  ))}
                  <span className="text-stone-300 text-sm ml-1">{bookOfMonth.rating}</span>
                </div>
                <p className="text-stone-300 text-sm leading-relaxed mb-6 line-clamp-3">{bookOfMonth.summary}</p>
                <Link to="/book-of-month" className="btn-accent self-start text-sm">
                  Read Summary →
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* Top Rated */}
      <section className="bg-stone-100 dark:bg-slate-800/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="section-title">Top Rated Books</h2>
              <p className="text-stone-500 dark:text-stone-400 mt-1">Loved by thousands of readers</p>
            </div>
            <Link to="/books" className="text-emerald-700 dark:text-emerald-400 text-sm font-semibold hover:text-emerald-600 flex items-center gap-1 transition-colors">
              See All <FiArrowRight />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topRated.map((book, i) => <BookCard key={book.id} book={book} index={i} />)}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="section-title">New Arrivals</h2>
            <p className="text-stone-500 dark:text-stone-400 mt-1">Fresh titles just added</p>
          </div>
          <Link to="/books" className="text-emerald-700 dark:text-emerald-400 text-sm font-semibold hover:text-emerald-600 flex items-center gap-1 transition-colors">
            View All <FiArrowRight />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((book, i) => <BookCard key={book.id} book={book} index={i} />)}
        </div>
      </section>

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="bg-emerald-50 dark:bg-slate-800/50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="section-title">Recently Viewed</h2>
              <p className="text-stone-500 dark:text-stone-400 mt-1">Pick up where you left off</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewed.map((book, i) => <BookCard key={book.id} book={book} index={i} />)}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-emerald-800 to-emerald-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-4">
              Start Your Reading Journey Today
            </h2>
            <p className="text-emerald-100 text-lg mb-8 max-w-xl mx-auto">
              Thousands of books waiting for you. Explore, discover, and transform your life one page at a time.
            </p>
            <Link to="/books" className="btn-accent text-base px-8 py-3.5">
              Browse All Books <FiArrowRight className="inline ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
