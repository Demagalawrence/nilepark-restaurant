import { Heart, Sparkles, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFavorites } from '@/contexts';
import ProductCard from '@/components/ProductCard';

export default function Favorites() {
  const { state: favoritesState } = useFavorites();
  
  return (
    <div className="min-h-screen bg-[#080808] pb-24 text-white">
      {/* Header */}
      <section className="bg-[#0F172A] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-amber-900/30">
        <div className="mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 px-3.5 py-1 text-xs font-semibold text-amber-400 mb-3">
            <Sparkles size={14} />
            <span>Personal Culinary Collection</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Your Favorite <span className="text-amber-400">Nile Dishes</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Dishes you have saved for quick 1-click reordering or during your next riverside dining visit.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {favoritesState.items.length === 0 ? (
          <div className="mx-auto max-w-md rounded-3xl bg-[#121212] p-12 text-center shadow-sm border border-white/10">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 text-amber-500 mb-4">
              <Heart size={36} />
            </div>
            <h2 className="font-serif text-2xl font-bold text-white">No Saved Dishes Yet</h2>
            <p className="mt-2 text-sm text-[#A3A3A3] leading-relaxed">
              Explore our menu and click the heart icon on any charcoal steak, roasted tilapia, or cocktail to save it here.
            </p>
            <Link
              to="/categories"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-md hover:bg-amber-500 transition-colors w-full"
            >
              <UtensilsCrossed size={16} />
              <span>Explore Restaurant Menu</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {favoritesState.items.map((product) => (
              <ProductCard key={product.id} product={product} restaurantId="REST-001" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
