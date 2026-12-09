import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Bike, 
  ChefHat, 
  Minus, 
  Plus, 
  ShoppingBag, 
  Sparkles, 
  Tag, 
  Trash2, 
  Utensils 
} from 'lucide-react';
import { useCart, useToast } from '@/contexts';
import { apiService } from '@/services/api';
import { formatUGX } from '@/utils';
import { mockProducts } from '@/data/products';

export default function Cart() {
  const { state: cartState, updateQuantity, removeItem, addItem } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [orderType, setOrderType] = useState<'delivery' | 'dine-in' | 'pickup'>('delivery');
  const [tableNumber, setTableNumber] = useState('Table 4');
  const [chefNotes, setChefNotes] = useState('');
  const [promoCode, setPromoCode] = useState('NILEVIP');
  const [discount, setDiscount] = useState(25);
  const [needCutlery, setNeedCutlery] = useState(true);

  const deliveryFee = orderType === 'delivery' ? 2.5 : 0;
  const subtotal = cartState.total;
  const discountAmount = subtotal * (discount / 100);
  const total = subtotal - discountAmount + deliveryFee;

  // Suggested pairings (beverages or sides)
  const suggestedAddons = mockProducts
    .filter((p) => (p.category === 'Beverages' || p.category === 'Artisan Sides') && !cartState.items.some((i) => i.id === p.id))
    .slice(0, 3);

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) {
      showToast('Please enter a promo code', 'error');
      return;
    }
    const response = await apiService.validatePromoCode(promoCode);
    if (response.success) {
      setDiscount(response.data.discount);
      showToast(response.data.message, 'success');
    } else {
      setDiscount(0);
      showToast(response.message || 'Invalid promo code', 'error');
    }
  };

  const handleCheckout = () => {
    if (cartState.items.length === 0) {
      showToast('Your order is empty. Add some delicious dishes first!', 'error');
      return;
    }
    // Store order preferences for checkout
    sessionStorage.setItem('nile_order_type', orderType);
    sessionStorage.setItem('nile_table_number', tableNumber);
    sessionStorage.setItem('nile_chef_notes', chefNotes);
    sessionStorage.setItem('nile_discount', discount.toString());
    navigate('/checkout');
  };

  return (
    <div className="min-h-screen bg-[#080808] pb-24 text-white">
      {/* Header */}
      <section className="bg-[#0F172A] text-white py-10 px-4 sm:px-6 lg:px-8 border-b border-amber-900/30">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 px-3 py-0.5 text-xs font-semibold text-amber-400 mb-2">
              <ShoppingBag size={12} />
              <span>Nile Restaurant Online Ordering</span>
            </span>
            <h1 className="font-serif text-2xl sm:text-4xl font-bold">Your Dining Order</h1>
          </div>
          <Link
            to="/categories"
            className="text-xs sm:text-sm font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1"
          >
            <span>+ Add More Dishes</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {cartState.items.length === 0 ? (
          <div className="mx-auto max-w-md rounded-3xl bg-[#121212] p-10 text-center shadow-sm border border-white/10">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-amber-50 text-amber-600 mb-4">
              <ShoppingBag size={36} />
            </div>
            <h2 className="font-serif text-2xl font-bold text-white">Your Order is Empty</h2>
            <p className="mt-2 text-sm text-[#A3A3A3]">
              Explore our chef's charcoal steaks, flame-grilled Nile tilapia, and authentic stews.
            </p>
            <Link
              to="/categories"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-600 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-md hover:bg-amber-500 transition-colors w-full"
            >
              <Utensils size={16} />
              <span>Explore Nile Menu</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Cart Items & Customization */}
            <div className="lg:col-span-7 space-y-6">
              {/* Order Type Selector */}
              <div className="rounded-3xl bg-[#121212] p-5 sm:p-6 shadow-sm border border-white/10">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#A3A3A3] mb-3">
                  Dining Mode
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setOrderType('delivery')}
                    className={`rounded-2xl p-3 text-center border-2 transition-all ${
                      orderType === 'delivery'
                        ? 'border-amber-500 bg-amber-50/50 text-slate-950 font-bold shadow-sm'
                        : 'border-white/10 bg-white/5 text-[#C5C5C5] font-semibold hover:bg-black/40'
                    }`}
                  >
                    <Bike size={20} className="mx-auto mb-1 text-amber-600" />
                    <span className="text-xs sm:text-sm block">Express Delivery</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType('dine-in')}
                    className={`rounded-2xl p-3 text-center border-2 transition-all ${
                      orderType === 'dine-in'
                        ? 'border-amber-500 bg-amber-50/50 text-slate-950 font-bold shadow-sm'
                        : 'border-white/10 bg-white/5 text-[#C5C5C5] font-semibold hover:bg-black/40'
                    }`}
                  >
                    <Utensils size={20} className="mx-auto mb-1 text-amber-600" />
                    <span className="text-xs sm:text-sm block">Dine-In Table</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType('pickup')}
                    className={`rounded-2xl p-3 text-center border-2 transition-all ${
                      orderType === 'pickup'
                        ? 'border-amber-500 bg-amber-50/50 text-slate-950 font-bold shadow-sm'
                        : 'border-white/10 bg-white/5 text-[#C5C5C5] font-semibold hover:bg-black/40'
                    }`}
                  >
                    <ShoppingBag size={20} className="mx-auto mb-1 text-amber-600" />
                    <span className="text-xs sm:text-sm block">Pier Pickup</span>
                  </button>
                </div>

                {orderType === 'dine-in' && (
                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-3">
                    <label htmlFor="cart-table" className="text-xs font-bold text-[#E5E5E5] whitespace-nowrap">
                      Select Table #:
                    </label>
                    <select
                      id="cart-table"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold text-white outline-none"
                    >
                      {Array.from({ length: 25 }, (_, i) => `Table ${i + 1} (Riverside Terrace)`).map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Items List */}
              <div className="rounded-3xl bg-[#121212] p-5 sm:p-6 shadow-sm border border-white/10 divide-y divide-slate-100">
                <h2 className="font-serif text-lg font-bold text-white pb-4">
                  Selected Dishes ({cartState.items.reduce((s, i) => s + i.quantity, 0)})
                </h2>

                {cartState.items.map((item) => (
                  <div key={item.id} className="py-4 flex gap-4 items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 rounded-2xl object-cover bg-black/40 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-serif font-bold text-white text-sm sm:text-base truncate">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-slate-400 hover:text-red-500 transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      {item.weight && (
                        <p className="text-xs text-[#A3A3A3]">{item.weight}</p>
                      )}

                      <div className="mt-3 flex items-center justify-between">
                        <span className="font-serif font-bold text-white text-sm sm:text-base">
                          {formatUGX(item.price * 3800 * item.quantity)}
                        </span>

                        {/* Quantity Counter */}
                        <div className="flex items-center rounded-xl border border-white/10 bg-white/5 p-1">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#121212] text-[#E5E5E5] hover:bg-slate-200 shadow-xs"
                          >
                            <Minus size={13} />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-white">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#121212] text-[#E5E5E5] hover:bg-slate-200 shadow-xs"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chef Notes & Cutlery */}
              <div className="rounded-3xl bg-[#121212] p-5 sm:p-6 shadow-sm border border-white/10 space-y-4">
                <div>
                  <label htmlFor="cart-notes" className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-1.5 flex items-center gap-1.5">
                    <ChefHat size={15} className="text-amber-600" />
                    Kitchen Notes & Special Instructions
                  </label>
                  <input
                    id="cart-notes"
                    value={chefNotes}
                    onChange={(e) => setChefNotes(e.target.value)}
                    placeholder="e.g. Medium spice, dressing on the side, extra garlic chapati"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs sm:text-sm text-white outline-none focus:border-amber-500 focus:bg-[#121212]"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    id="cart-cutlery"
                    type="checkbox"
                    checked={needCutlery}
                    onChange={(e) => setNeedCutlery(e.target.checked)}
                    className="h-4 w-4 rounded text-amber-600 focus:ring-amber-500"
                  />
                  <label htmlFor="cart-cutlery" className="text-xs text-[#C5C5C5] cursor-pointer">
                    Include eco-friendly napkins, toothpicks, and cutlery
                  </label>
                </div>
              </div>

              {/* Suggested Add-ons */}
              {suggestedAddons.length > 0 && (
                <div className="rounded-3xl bg-[#121212] p-5 sm:p-6 shadow-sm border border-white/10">
                  <h3 className="font-serif text-sm font-bold text-white mb-3 flex items-center gap-1.5">
                    <Sparkles size={14} className="text-amber-600" />
                    Complete Your Meal (Pairings & Sides)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {suggestedAddons.map((addon) => (
                      <div key={addon.id} className="flex items-center gap-2.5 rounded-2xl border border-white/10 p-2.5 bg-white/5">
                        <img src={addon.image} alt={addon.name} className="h-12 w-12 rounded-xl object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-white truncate">{addon.name}</p>
                          <p className="text-[11px] font-semibold text-amber-700">{formatUGX(addon.price * 3800)}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            addItem({
                              id: addon.id,
                              name: addon.name,
                              price: addon.price,
                              image: addon.image,
                              weight: addon.weight,
                            });
                            showToast(`Added ${addon.name}!`, 'success');
                          }}
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-600 text-slate-950 hover:bg-amber-500"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Order Summary & Checkout Action */}
            <div className="lg:col-span-5 space-y-6">
              {/* Promo Code Card */}
              <div className="rounded-3xl bg-[#121212] p-5 sm:p-6 shadow-sm border border-white/10">
                <label htmlFor="cart-promo" className="block text-xs font-bold uppercase tracking-wider text-[#A3A3A3] mb-2 flex items-center gap-1.5">
                  <Tag size={14} className="text-amber-600" />
                  VIP Voucher / Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    id="cart-promo"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter code (e.g. NILEVIP)"
                    className="flex-1 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-white outline-none uppercase tracking-wider focus:border-amber-500"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold px-4 py-2.5 text-xs transition-colors"
                  >
                    Apply
                  </button>
                </div>
                <p className="mt-2 text-[11px] text-[#A3A3A3]">
                  Tip: Use code <strong className="text-amber-700">NILEVIP</strong> for 25% dining discount.
                </p>
              </div>

              {/* Bill Details */}
              <div className="rounded-3xl bg-[#121212] p-6 shadow-sm border border-white/10 space-y-3">
                <h3 className="font-serif text-lg font-bold text-white pb-3 border-b border-white/10">
                  Order Summary
                </h3>

                <div className="flex justify-between text-sm text-[#C5C5C5]">
                  <span>Course Subtotal:</span>
                  <span className="font-semibold text-white">{formatUGX(subtotal * 3800)}</span>
                </div>

                <div className="flex justify-between text-sm text-[#C5C5C5]">
                  <span>
                    {orderType === 'delivery' ? 'Express Delivery:' : orderType === 'dine-in' ? 'Table Service Fee:' : 'Pickup Service:'}
                  </span>
                  <span className="font-semibold text-white">
                    {deliveryFee > 0 ? formatUGX(deliveryFee * 3800) : 'FREE'}
                  </span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-sm text-emerald-600 font-bold">
                    <span>VIP Discount ({discount}%):</span>
                    <span>- {formatUGX(discountAmount * 3800)}</span>
                  </div>
                )}

                <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
                  <div>
                    <span className="font-serif text-base font-bold text-white block">Total Due:</span>
                    <span className="text-[11px] text-slate-400">Includes all local taxes & service charge</span>
                  </div>
                  <span className="font-serif text-2xl font-black text-slate-950">
                    {formatUGX(total * 3800)}
                  </span>
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="w-full rounded-2xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-500 py-4 text-base font-bold text-slate-950 shadow-lg shadow-amber-600/30 transition-all hover:scale-[1.01] flex items-center justify-center gap-2"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
