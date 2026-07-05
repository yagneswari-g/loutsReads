import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BookCard from '../components/BookCard';
import { books, categories } from '../data/books';
import { FiArrowLeft } from 'react-icons/fi';

export default function Categories() {
  const [searchParams] = useSearchParams();
  const [selectedCat, setSelectedCat] = useState(searchParams.get('cat') || '');

  useEffect(() => {
    const cat = searchParams.get('cat');
    if (cat) setSelectedCat(cat);
  }, [searchParams]);

  const filteredBooks = selectedCat ? books.filter(b => b.category === selectedCat) : [];

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-900">
      <Navbar />
      <div className="pt-16">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 to-emerald-700 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-3">
                {selectedCat ? selectedCat : 'Book Categories'}
              </h1>
              <p className="text-emerald-200 text-lg">
                {selectedCat
                  ? `${filteredBooks.length} books in this category`
                  : 'Choose a category to explore curated books'}
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Category Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 mb-14">
            {categories.map((cat, i) => {
              const count = books.filter(b => b.category === cat.name).length;
              const isSelected = selectedCat === cat.name;
              return (
                <motion.button
                  key={cat.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedCat(isSelected ? '' : cat.name)}
                  className={`group relative overflow-hidden rounded-2xl p-6 text-center text-white transition-all duration-300 ${
                    isSelected ? 'ring-4 ring-amber-400 ring-offset-2 scale-105' : 'hover:-translate-y-1 hover:shadow-xl'
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${cat.color}`} />
                  {isSelected && (
                    <div className="absolute inset-0 bg-black/20" />
                  )}
                  <div className="relative z-10">
                    <div className="text-4xl mb-2">{cat.icon}</div>
                    <h3 className="font-bold text-sm mb-0.5">{cat.name}</h3>
                    <p className="text-white/80 text-xs">{count} books</p>
                    {isSelected && (
                      <div className="mt-2">
                        <span className="bg-amber-400 text-emerald-900 text-xs font-bold px-2 py-0.5 rounded-full">Selected ✓</span>
                      </div>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Books in selected category */}
          <AnimatePresence mode="wait">
            {selectedCat && (
              <motion.div
                key={selectedCat}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="section-title">{selectedCat} Books</h2>
                    <p className="text-stone-500 dark:text-stone-400 mt-1">{filteredBooks.length} titles available</p>
                  </div>
                  <button
                    onClick={() => setSelectedCat('')}
                    className="flex items-center gap-2 text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200 text-sm font-medium transition-colors"
                  >
                    <FiArrowLeft /> All Categories
                  </button>
                </div>
                {filteredBooks.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredBooks.map((book, i) => <BookCard key={book.id} book={book} index={i} />)}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <p className="text-stone-500 text-lg">No books found in this category.</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Prompt if none selected */}
          {!selectedCat && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="text-6xl mb-4">👆</div>
              <p className="text-stone-400 dark:text-stone-500 text-lg font-medium">Click a category above to see its books</p>
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
