import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import { books, categories } from '../data/books';

const categoryNames = categories.map(c => c.name);

const applySort = (arr, sort) => {
  const sorted = [...arr];
  switch (sort) {
    case 'rating-high': return sorted.sort((a, b) => b.rating - a.rating);
    case 'rating-low': return sorted.sort((a, b) => a.rating - b.rating);
    case 'price-high': return sorted.sort((a, b) => b.price - a.price);
    case 'price-low': return sorted.sort((a, b) => a.price - b.price);
    case 'name-az': return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case 'name-za': return sorted.sort((a, b) => b.title.localeCompare(a.title));
    default: return sorted;
  }
};

export default function Books() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');

  const filtered = useMemo(() => {
    let result = books.filter(b => {
      const q = search.toLowerCase();
      const matchSearch = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.category.toLowerCase().includes(q);
      const matchCat = !category || b.category === category;
      return matchSearch && matchCat;
    });
    return applySort(result, sort);
  }, [search, category, sort]);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-900">
      <Navbar />
      <div className="pt-16">
        {/* Page Header */}
        <div className="bg-gradient-to-r from-emerald-900 to-emerald-700 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-3">
                All Books
              </h1>
              <p className="text-emerald-200 text-lg">
                Explore our collection of {books.length} carefully curated books
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <SearchBar
            search={search}
            onSearch={setSearch}
            category={category}
            onCategory={setCategory}
            sort={sort}
            onSort={setSort}
            categories={categoryNames}
          />

          {/* Results count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-stone-500 dark:text-stone-400 text-sm">
              Showing <span className="text-emerald-700 dark:text-emerald-400 font-semibold">{filtered.length}</span> books
              {search && <> for "<span className="font-semibold">{search}</span>"</>}
              {category && <> in <span className="font-semibold">{category}</span></>}
            </p>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((book, i) => <BookCard key={book.id} book={book} index={i} />)}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-24"
            >
              <div className="text-7xl mb-4">📚</div>
              <h3 className="font-playfair text-2xl font-bold text-slate-700 dark:text-stone-300 mb-2">No books found</h3>
              <p className="text-stone-500 dark:text-stone-400 mb-6">Try adjusting your search or filter criteria</p>
              <button
                onClick={() => { setSearch(''); setCategory(''); setSort(''); }}
                className="btn-primary"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
