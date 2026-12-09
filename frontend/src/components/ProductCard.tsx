import { Clock, Flame, Sparkles, Star } from 'lucide-react';
import { Product } from '@/types';
import { useFavorites } from '@/contexts';
import AddToCartButton from './AddToCartButton';
import FavoriteButton from './FavoriteButton';
import ProductImage from './ProductImage';

interface ProductCardProps {
  product: Product;
  restaurantId?: string;
}

export default function ProductCard({ product, restaurantId }: ProductCardProps) {
  const { toggleFavorite } = useFavorites();

  const handleToggleFavorite = () => {
    toggleFavorite(product);
  };

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#121212] p-4 shadow-xl border border-white/10 card-3d-hover hover:border-[#F97316]/50 hover:shadow-[0_0_25px_rgba(249,115,22,0.18)] transition-all duration-300">
      {/* Top badges */}
      <div className="absolute left-3.5 top-3.5 z-10 flex flex-col gap-1 items-start">
        {product.isChefSpecial && (
          <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F97316] to-[#C2410C] backdrop-blur-md px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-md">
            <Sparkles size={11} />
            Chef's Pick
          </span>
        )}
        {product.spicy && (
          <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-red-600 to-orange-600 backdrop-blur-md px-2 py-0.5 text-[10px] font-bold text-white shadow-sm">
            <Flame size={10} />
            Spicy
          </span>
        )}
      </div>

      <FavoriteButton product={product} className="absolute right-3.5 top-3.5 z-10" onToggle={handleToggleFavorite} />

      {/* Image */}
      <div className="overflow-hidden rounded-2xl bg-black/60 relative aspect-[4/3] w-full border border-white/5">
        <ProductImage
          image={product.image}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent pointer-events-none opacity-60" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-1 pt-3.5">
        <div>
          <div className="flex items-center justify-between gap-1 text-[11px] text-[#C5C5C5] mb-1.5">
            <span className="font-semibold text-[#F97316] bg-[#F97316]/10 border border-[#F97316]/20 rounded px-2 py-0.5 text-[10px] uppercase tracking-wider">
              {product.category}
            </span>
            {product.preparationTime && (
              <span className="flex items-center gap-1 text-slate-400">
                <Clock size={11} className="text-[#F97316]" />
                {product.preparationTime}
              </span>
            )}
          </div>

          <h3 className="font-serif text-base sm:text-lg font-bold text-white group-hover:text-[#F97316] transition-colors line-clamp-1">
            {product.name}
          </h3>

          <p className="mt-1 line-clamp-2 text-xs text-[#C5C5C5] leading-relaxed font-light">
            {product.description}
          </p>
        </div>

        {/* Footer info & CTA */}
        <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1 text-[11px] text-slate-400 mb-0.5">
              <Star size={11} className="fill-[#F97316] text-[#F97316]" />
              <span className="font-bold text-white">{product.rating}</span>
              <span>• {product.portion || product.weight}</span>
            </div>
            <p className="text-base font-black text-white font-serif">
              UGX {Math.round(product.price * 3800).toLocaleString('en-US')}
            </p>
          </div>

          <AddToCartButton product={product} restaurantId={restaurantId} />
        </div>
      </div>
    </div>
  );
}
