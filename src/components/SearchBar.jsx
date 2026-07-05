import { FiSearch, FiFilter, FiX } from 'react-icons/fi';

export default function SearchBar({ search, onSearch, category, onCategory, sort, onSort, categories }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-book p-4 md:p-6 mb-8">
      <div className="flex flex-col md:flex-row gap-3">
        {/* Search input */}
        <div className="flex-1 relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 dark:text-stone-500 text-lg" />
          <input
            type="text"
            value={search}
            onChange={e => onSearch(e.target.value)}
            placeholder="Search by title, author, or category..."
            className="input-field pl-11 pr-10"
            id="book-search"
          />
          {search && (
            <button
              onClick={() => onSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-stone-100 dark:bg-slate-700 flex items-center justify-center text-stone-400 hover:text-stone-600 transition-colors"
            >
              <FiX className="text-xs" />
            </button>
          )}
        </div>

        {/* Category filter */}
        {categories && (
          <div className="relative">
            <FiFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 dark:text-stone-500 text-sm" />
            <select
              value={category}
              onChange={e => onCategory(e.target.value)}
              className="input-field pl-10 pr-8 cursor-pointer min-w-[180px] appearance-none"
              id="category-filter"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        )}

        {/* Sort */}
        {onSort && (
          <select
            value={sort}
            onChange={e => onSort(e.target.value)}
            className="input-field cursor-pointer min-w-[200px] appearance-none"
            id="sort-select"
          >
            <option value="">Sort By</option>
            <option value="rating-high">Rating: High to Low</option>
            <option value="rating-low">Rating: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="price-low">Price: Low to High</option>
            <option value="name-az">Name: A → Z</option>
            <option value="name-za">Name: Z → A</option>
          </select>
        )}
      </div>
    </div>
  );
}
