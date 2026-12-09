import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Banknote, 
  Bike, 
  CheckCircle2, 
  CreditCard, 
  ShieldCheck 
} from 'lucide-react';
import { useCart, useToast } from '@/contexts';
import { formatUGX } from '@/utils';

export default function Checkout() {
  const { state: cartState, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const savedOrderType = (sessionStorage.getItem('nile_order_type') || 'delivery') as 'delivery' | 'dine-in' | 'pickup';
  const savedTableNumber = sessionStorage.getItem('nile_table_number') || 'Table 4';
  const savedDiscount = Number(sessionStorage.getItem('nile_discount') || '25');

  const [orderType] = useState(savedOrderType);
  const [name, setName] = useState('Alex Mugisha');
  const [phone, setPhone] = useState('+256 701 234 567');
  const [deliveryAddress, setDeliveryAddress] = useState('Plot 42, Kololo Terrace, Kampala');
  const [paymentMethod, setPaymentMethod] = useState<'momo' | 'airtel' | 'card' | 'cash'>('momo');
  const [mobileNumber, setMobileNumber] = useState('0771234567');
  const [isLoading, setIsLoading] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    id: string;
    total: number;
    paymentMethod: string;
    status: string;
  } | null>(null);

  const deliveryFee = orderType === 'delivery' ? 2.5 : 0;
  const subtotal = cartState.total;
  const discountAmount = subtotal * (savedDiscount / 100);
  const total = subtotal - discountAmount + deliveryFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      showToast('Please provide your name and phone number', 'error');
      return;
    }
    if (orderType === 'delivery' && !deliveryAddress.trim()) {
      showToast('Please provide your delivery address in Kampala', 'error');
      return;
    }

    setIsLoading(true);
    const orderId = `NILE-ORD-${Math.floor(100000 + Math.random() * 900000)}`;

    setTimeout(() => {
      setConfirmedOrder({
        id: orderId,
        total: total * 3800,
        paymentMethod: paymentMethod === 'momo' ? 'MTN Mobile Money' : paymentMethod === 'airtel' ? 'Airtel Money' : paymentMethod === 'card' ? 'Credit Card' : 'Pay at Table / Cash',
        status: 'Preparing in Nile Kitchen',
      });
      clearCart();
      setIsLoading(false);
      showToast('Order received by Nile Restaurant kitchen!', 'success');
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#080808] pb-24 text-white">
      {/* Header */}
      <section className="bg-[#0F172A] text-white py-10 px-4 sm:px-6 lg:px-8 border-b border-amber-900/30">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 mb-3"
          >
            <ArrowLeft size={16} />
            Back to Cart
          </Link>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold">Checkout & Payment</h1>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Delivery Details & Payment */}
          <div className="lg:col-span-7 space-y-6">
            {/* Contact Details */}
            <div className="rounded-3xl bg-[#121212] p-6 shadow-sm border border-white/10">
              <h2 className="font-serif text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-slate-950 text-xs font-black">1</span>
                Guest Contact Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="chk-name" className="block text-xs font-bold uppercase tracking-wider text-[#A3A3A3] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="chk-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-white outline-none focus:border-amber-500 focus:bg-[#121212]"
                  />
                </div>
                <div>
                  <label htmlFor="chk-phone" className="block text-xs font-bold uppercase tracking-wider text-[#A3A3A3] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="chk-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-white outline-none focus:border-amber-500 focus:bg-[#121212]"
                  />
                </div>
              </div>
            </div>

            {/* Service Destination */}
            <div className="rounded-3xl bg-[#121212] p-6 shadow-sm border border-white/10">
              <h2 className="font-serif text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-slate-950 text-xs font-black">2</span>
                Order Destination
              </h2>

              {orderType === 'delivery' && (
                <div>
                  <label htmlFor="chk-addr" className="block text-xs font-bold uppercase tracking-wider text-[#A3A3A3] mb-1.5">
                    Kampala Delivery Address *
                  </label>
                  <input
                    id="chk-addr"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Street name, apartment, area (e.g. Kololo, Nakasero, Jinja Rd)"
                    required
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-white outline-none focus:border-amber-500 focus:bg-[#121212]"
                  />
                  <p className="mt-1.5 text-xs text-[#A3A3A3] flex items-center gap-1">
                    <Bike size={13} className="text-amber-600" />
                    Delivered in warm thermal packaging within 30-45 minutes.
                  </p>
                </div>
              )}

              {orderType === 'dine-in' && (
                <div className="rounded-2xl bg-amber-50 p-4 border border-amber-200 text-sm">
                  <p className="font-bold text-amber-900">Dine-In Serving: {savedTableNumber}</p>
                  <p className="text-xs text-amber-700 mt-1">
                    Your dishes will be served hot directly to your table by our waterfront serving team.
                  </p>
                </div>
              )}

              {orderType === 'pickup' && (
                <div className="rounded-2xl bg-white/5 p-4 border border-white/10 text-sm">
                  <p className="font-bold text-white">Pier Pickup: Nile Restaurant Front Desk</p>
                  <p className="text-xs text-[#C5C5C5] mt-1">
                    Plot 18 Nile Crescent, Kampala. Ready in approx 20-30 minutes.
                  </p>
                </div>
              )}
            </div>

            {/* Payment Methods */}
            <div className="rounded-3xl bg-[#121212] p-6 shadow-sm border border-white/10">
              <h2 className="font-serif text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-slate-950 text-xs font-black">3</span>
                Select Payment Method
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('momo')}
                  className={`rounded-2xl p-3 text-center border-2 transition-all ${
                    paymentMethod === 'momo'
                      ? 'border-amber-500 bg-amber-50/50 shadow-sm font-bold text-slate-950'
                      : 'border-white/10 bg-white/5 text-[#C5C5C5] font-semibold'
                  }`}
                >
                  <span className="block text-xs uppercase tracking-wider text-amber-700 font-black">MTN</span>
                  <span className="text-xs">MoMo Pay</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('airtel')}
                  className={`rounded-2xl p-3 text-center border-2 transition-all ${
                    paymentMethod === 'airtel'
                      ? 'border-red-500 bg-red-50/50 shadow-sm font-bold text-slate-950'
                      : 'border-white/10 bg-white/5 text-[#C5C5C5] font-semibold'
                  }`}
                >
                  <span className="block text-xs uppercase tracking-wider text-red-600 font-black">Airtel</span>
                  <span className="text-xs">Money</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`rounded-2xl p-3 text-center border-2 transition-all ${
                    paymentMethod === 'card'
                      ? 'border-blue-500 bg-blue-50/50 shadow-sm font-bold text-slate-950'
                      : 'border-white/10 bg-white/5 text-[#C5C5C5] font-semibold'
                  }`}
                >
                  <CreditCard size={16} className="mx-auto mb-0.5 text-blue-600" />
                  <span className="text-xs">Card / Visa</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash')}
                  className={`rounded-2xl p-3 text-center border-2 transition-all ${
                    paymentMethod === 'cash'
                      ? 'border-emerald-500 bg-emerald-50/50 shadow-sm font-bold text-slate-950'
                      : 'border-white/10 bg-white/5 text-[#C5C5C5] font-semibold'
                  }`}
                >
                  <Banknote size={16} className="mx-auto mb-0.5 text-emerald-600" />
                  <span className="text-xs">Pay on Arrival</span>
                </button>
              </div>

              {(paymentMethod === 'momo' || paymentMethod === 'airtel') && (
                <div>
                  <label htmlFor="chk-momo" className="block text-xs font-bold uppercase tracking-wider text-[#A3A3A3] mb-1.5">
                    Mobile Money Number for Prompt
                  </label>
                  <input
                    id="chk-momo"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="e.g. 0771234567"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-semibold text-white outline-none focus:border-amber-500"
                  />
                  <p className="mt-1 text-[11px] text-[#A3A3A3]">
                    A secure USSD PIN prompt will be sent to your phone to authorize payment.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Side: Order Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#121212] p-6 shadow-sm border border-white/10 space-y-4">
              <h3 className="font-serif text-lg font-bold text-white pb-3 border-b border-white/10">
                Receipt Summary
              </h3>

              <div className="max-h-60 overflow-y-auto space-y-2 pr-1 divide-y divide-slate-100">
                {cartState.items.map((i) => (
                  <div key={i.id} className="pt-2 flex justify-between text-xs">
                    <div>
                      <span className="font-bold text-white">{i.name}</span>
                      <span className="text-[#A3A3A3]"> x {i.quantity}</span>
                    </div>
                    <span className="font-semibold text-white">{formatUGX(i.price * 3800 * i.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between text-[#C5C5C5]">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-white">{formatUGX(subtotal * 3800)}</span>
                </div>
                <div className="flex justify-between text-[#C5C5C5]">
                  <span>Service & Delivery:</span>
                  <span className="font-semibold text-white">
                    {deliveryFee > 0 ? formatUGX(deliveryFee * 3800) : 'FREE'}
                  </span>
                </div>
                {savedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>VIP Dining Discount ({savedDiscount}%):</span>
                    <span>- {formatUGX(discountAmount * 3800)}</span>
                  </div>
                )}
                <div className="pt-3 border-t border-white/10 flex justify-between items-baseline font-bold text-base text-slate-950">
                  <span>Total Amount:</span>
                  <span className="font-serif text-2xl font-black text-amber-700">
                    {formatUGX(total * 3800)}
                  </span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full rounded-2xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-500 py-4 text-base font-bold text-slate-950 shadow-lg shadow-amber-600/30 transition-all hover:scale-[1.01] disabled:opacity-50"
                >
                  {isLoading ? 'Sending Order to Nile Kitchen...' : 'Place Order & Pay'}
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-xs text-[#A3A3A3] pt-2">
                <ShieldCheck size={14} className="text-emerald-600" />
                <span>Encrypted 256-bit Secure Transaction</span>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Confirmation Modal */}
      {confirmedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-[#121212] p-6 sm:p-8 shadow-2xl text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
              <CheckCircle2 size={36} />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
              Order Dispatched to Kitchen
            </span>
            <h3 className="font-serif text-2xl font-bold text-white mt-3">
              Order Received at Nile Restaurant!
            </h3>
            <p className="mt-1 text-sm text-[#C5C5C5]">
              Chef Samuel Kigozi and the brigade have fired up the charcoal grills.
            </p>

            <div className="mt-6 rounded-2xl bg-white/5 border border-white/10 p-4 text-left space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-[#A3A3A3]">Order Reference:</span>
                <span className="font-mono font-bold text-amber-700">{confirmedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A3A3A3]">Total Paid:</span>
                <span className="font-serif font-bold text-white">{formatUGX(confirmedOrder.total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A3A3A3]">Payment Method:</span>
                <span className="font-semibold text-white">{confirmedOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A3A3A3]">Estimated Serving / Arrival:</span>
                <span className="font-semibold text-emerald-600">30 – 40 minutes</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => navigate('/home')}
                className="flex-1 rounded-xl bg-amber-600 hover:bg-amber-500 py-3 text-sm font-bold text-slate-950 transition-colors"
              >
                Return to Home
              </button>
              <button
                type="button"
                onClick={() => navigate('/reservations')}
                className="flex-1 rounded-xl bg-black/40 hover:bg-slate-200 py-3 text-sm font-bold text-white transition-colors"
              >
                Book a Future Table
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
