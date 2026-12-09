import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Flame, Filter, Sparkles, UtensilsCrossed } from 'lucide-react';
import { mockProducts, CATEGORIES } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function Categories() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Chef' | 'Spicy' | 'Seafood'>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const filteredProducts = useMemo(() => {
    return mockProducts.filter((p) => {
      // Category filter
      if (selectedCategory !== 'All' && p.category !== selectedCategory) {
        return false;
      }
      // Special tag filter
      if (selectedFilter === 'Chef' && !p.isChefSpecial) return false;
      if (selectedFilter === 'Spicy' && !p.spicy) return false;
      if (selectedFilter === 'Seafood' && !p.dietary?.includes('Seafood')) return false;

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(query);
        const matchesDesc = p.description?.toLowerCase().includes(query);
        const matchesCat = p.category.toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesCat) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
      return 0;
    });
  }, [selectedCategory, selectedFilter, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-[#080808] pb-24">
      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Course Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`shrink-0 rounded-2xl px-5 py-2.5 text-xs sm:text-sm font-bold transition-all ${
              selectedCategory === 'All'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-md shadow-orange-500/20'
                : 'bg-[#121212] text-[#E5E5E5] border border-white/10 hover:bg-white/5'
            }`}
          >
            All Courses ({mockProducts.length})
          </button>
          {CATEGORIES.map((cat) => {
            const count = mockProducts.filter((p) => p.category === cat).length;
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-bold transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-md shadow-orange-500/20'
                    : 'bg-[#121212] text-[#E5E5E5] border border-white/10 hover:bg-white/5'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Filters and Sorting bar */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-[#121212] p-4 shadow-sm border border-white/10">
          {/* Dietary / Feature Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#A3A3A3] mr-1 flex items-center gap-1">
              <Filter size={13} />
              Filter:
            </span>
            <button
              type="button"
              onClick={() => setSelectedFilter('All')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                selectedFilter === 'All' ? 'bg-slate-900 text-white' : 'bg-black/40 text-[#C5C5C5] hover:bg-slate-200'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter('Chef')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold flex items-center gap-1 ${
                selectedFilter === 'Chef' ? 'bg-amber-500 text-slate-950 font-bold' : 'bg-black/40 text-[#C5C5C5] hover:bg-slate-200'
              }`}
            >
              <Sparkles size={12} />
              Chef's Pick
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter('Spicy')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold flex items-center gap-1 ${
                selectedFilter === 'Spicy' ? 'bg-red-600 text-white' : 'bg-black/40 text-[#C5C5C5] hover:bg-slate-200'
              }`}
            >
              <Flame size={12} />
              Spicy
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter('Seafood')}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                selectedFilter === 'Seafood' ? 'bg-blue-600 text-white' : 'bg-black/40 text-[#C5C5C5] hover:bg-slate-200'
              }`}
            >
              River Seafood
            </button>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2">
            <label htmlFor="menu-sort" className="text-xs font-bold text-[#A3A3A3]">Sort by:</label>
            <select
              id="menu-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white outline-none"
            >
              <option value="featured">Featured / Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="mt-8">
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl bg-[#121212] p-16 text-center shadow-sm border border-white/10">
              <UtensilsCrossed size={48} className="mx-auto text-slate-300 mb-4" />
              <h3 className="font-serif text-xl font-bold text-white">No dishes match your selection</h3>
              <p className="mt-2 text-sm text-[#A3A3A3]">
                Try selecting another course or resetting your search filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedFilter('All');
                  setSearchQuery('');
                }}
                className="mt-6 rounded-xl bg-amber-600 px-6 py-2.5 text-xs font-bold text-white shadow-md"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} restaurantId="REST-001" />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
