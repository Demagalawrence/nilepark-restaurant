import { Plus } from 'lucide-react';
import { MouseEvent } from 'react';
import { Product } from '@/types';
import { useCart, useToast } from '@/contexts';

interface AddToCartButtonProps {
  product: Product;
  className?: string;
  onAdded?: (product: Product) => void;
  restaurantId?: string;
}

export default function AddToCartButton({ product, className, onAdded, restaurantId }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();

  const handleAdd = (e: MouseEvent) => {
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      weight: product.portion || product.weight,
      image: product.image,
      restaurantId,
    });
    showToast(`${product.name} added to your Nile order!`, 'success');
    onAdded?.(product);
  };

  return (
    <button
      type="button"
      aria-label={`Add ${product.name} to order`}
      onClick={handleAdd}
      className={
        className ??
        'flex h-9 w-9 items-center justify-center rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 shadow-md shadow-amber-600/30 transition-all hover:scale-110 active:scale-95'
      }
    >
      <Plus size={18} className="font-bold" />
    </button>
  );
}
