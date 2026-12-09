import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Flame, ShieldCheck, Utensils } from 'lucide-react';
import { apiService } from '@/services/api';
import { Product, Restaurant } from '@/types';
import ProductCard from '@/components/ProductCard';
import { ProductCardSkeleton } from '@/components/skeleton';

export default function RestaurantDetail() {
  const { id } = useParams<{ id: string }>();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCourse, setActiveCourse] = useState('All');

  useEffect(() => {
    const loadRestaurant = async (restaurantId: string) => {
      try {
        setIsLoading(true);
        const response = await apiService.getRestaurantById(restaurantId);
        if (response.success) {
          setRestaurant(response.data);
        }
      } catch (error) {
        console.error('Failed to load restaurant:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadRestaurant(id || 'REST-001');
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#080808] p-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="h-64 rounded-3xl bg-slate-200 animate-pulse" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-[#080808] px-4 py-20 text-center">
        <h2 className="font-serif text-2xl font-bold text-white">Experience Not Found</h2>
        <Link to="/home" className="mt-4 inline-block rounded-xl bg-amber-600 px-6 py-2.5 text-xs font-bold text-white">
          Return to Home
        </Link>
      </div>
    );
  }

  const menuGroups = restaurant.menu.reduce<Record<string, Product[]>>((acc, item) => {
    const key = item.category || 'Menu';
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(item);
    return acc;
  }, {});

  const categories = Object.keys(menuGroups);
  const displayedSections = activeCourse === 'All' 
    ? Object.entries(menuGroups)
    : Object.entries(menuGroups).filter(([cat]) => cat === activeCourse);

  return (
    <div className="min-h-screen bg-[#080808] pb-24 text-white">
      {/* Ambiance & Chef Introduction */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-3xl bg-[#121212] p-6 sm:p-10 shadow-sm border border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-100 rounded-full px-3 py-1">
              Executive Chef Samuel Kigozi
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              "Honoring the Nile River with Every Ember & Spiced Secret"
            </h2>
            <p className="text-sm text-[#C5C5C5] leading-relaxed">
              With 18 years of experience spanning luxury African lodges and Mediterranean charcoal bistros, Chef Kigozi brings a philosophy of respect for local fishermen, aged beef, and authentic clay pot Luwombo techniques. Each dish is cooked over indigenous timber coals for unparalleled smokiness.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#E5E5E5] pt-2">
              <span className="flex items-center gap-1 text-emerald-700 bg-emerald-50 rounded-lg px-2.5 py-1">
                <ShieldCheck size={14} /> 100% Halal
              </span>
              <span className="flex items-center gap-1 text-amber-700 bg-amber-50 rounded-lg px-2.5 py-1">
                <Flame size={14} /> Acacia Charcoal Wood
              </span>
              <span className="flex items-center gap-1 text-blue-700 bg-blue-50 rounded-lg px-2.5 py-1">
                <Utensils size={14} /> Lake Victoria Wild Catch
              </span>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-md">
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&auto=format&fit=crop&q=80"
              alt="Executive Chef"
              className="h-64 w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Menu Sections with Course Tabs */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Explore Our Dishes
            </h2>
            <p className="text-xs sm:text-sm text-[#A3A3A3] mt-1">Available for dine-in table ordering and express delivery.</p>
          </div>
        </div>

        {/* Course Filter buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveCourse('All')}
            className={`shrink-0 rounded-2xl px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
              activeCourse === 'All'
                ? 'bg-amber-600 text-slate-950 shadow-md'
                : 'bg-[#121212] text-[#E5E5E5] border border-white/10 hover:bg-white/5'
            }`}
          >
            All Courses
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCourse(cat)}
              className={`shrink-0 rounded-2xl px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
                activeCourse === cat
                  ? 'bg-amber-600 text-slate-950 shadow-md'
                  : 'bg-[#121212] text-[#E5E5E5] border border-white/10 hover:bg-white/5'
              }`}
            >
              {cat} ({menuGroups[cat]?.length || 0})
            </button>
          ))}
        </div>

        {/* Grouped Courses */}
        <div className="space-y-12">
          {displayedSections.map(([category, items]) => (
            <section key={category}>
              <div className="flex items-center gap-3 mb-6">
                <span className="h-6 w-1 rounded-full bg-amber-500" />
                <h3 className="font-serif text-2xl font-bold text-white">{category}</h3>
                <span className="text-xs font-semibold text-slate-400">({items.length} items)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {items.map((item) => (
                  <ProductCard key={item.id} product={item} restaurantId={restaurant.id} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
