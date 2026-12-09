import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, UtensilsCrossed } from 'lucide-react';
import { mockProducts } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function CategoryDetail() {
  const { category } = useParams<{ category: string }>();
  const decodedCategory = decodeURIComponent(category || '');
  const products = mockProducts.filter((p) => p.category.toLowerCase() === decodedCategory.toLowerCase());

  return (
    <div className="min-h-screen bg-[#080808] pb-24">
      {/* Category Hero */}
      <section className="bg-[#0F172A] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-amber-900/30">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/categories"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 mb-4"
          >
            <ArrowLeft size={16} />
            Back to Full Menu
          </Link>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {decodedCategory}
          </h1>
          <p className="mt-2 text-sm text-slate-300 max-w-xl">
            Signature Nile Restaurant creations for {decodedCategory.toLowerCase()}. Prepared fresh to order by our kitchen team.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {products.length === 0 ? (
          <div className="rounded-3xl bg-[#121212] p-16 text-center shadow-sm border border-white/10">
            <UtensilsCrossed size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="font-serif text-xl font-bold text-white">No dishes in this category</h3>
            <Link
              to="/categories"
              className="mt-6 inline-block rounded-xl bg-amber-600 px-6 py-2.5 text-xs font-bold text-white shadow-md"
            >
              Return to Menu
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} restaurantId="REST-001" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
