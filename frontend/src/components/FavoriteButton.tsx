import { Heart } from 'lucide-react';
import { Product } from '@/types';
import { useFavorites } from '@/contexts';

interface FavoriteButtonProps {
  product: Product;
  className?: string;
  onToggle?: (product: Product) => void;
}

export default function FavoriteButton({ product, className, onToggle }: FavoriteButtonProps) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const isFav = isFavorite(product.id);

  const handleToggle = () => {
    if (onToggle) {
      onToggle(product);
    } else {
      toggleFavorite(product);
    }
  };

  return (
    <button
      type="button"
      aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
      onClick={(e) => {
        e.stopPropagation();
        handleToggle();
      }}
      className={className ?? 'flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm'}
    >
      <Heart size={16} className={isFav ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#999999]'} />
    </button>
  );
}
