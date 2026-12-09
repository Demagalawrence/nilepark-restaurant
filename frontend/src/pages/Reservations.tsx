import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Sparkles, Star, Users, Utensils, Wine } from 'lucide-react';
import { useToast } from '@/contexts';
import SubHeader from '@/components/SubHeader';

interface SeatingOption {
  id: 'Riverside Terrace' | 'Main Dining Hall' | 'VIP Lounge' | 'Private Gazebo';
  name: string;
  desc: string;
  badge: string;
  icon: any;
}

const seatingOptions: SeatingOption[] = [
  {
    id: 'Riverside Terrace',
    name: 'Riverside Terrace',
    desc: 'Al fresco dining with open water breezes and panoramic river sunset views.',
    badge: 'Most Popular',
    icon: Sparkles,
  },
  {
    id: 'Main Dining Hall',
    name: 'Main Charcoal Dining Hall',
    desc: 'Lively atmosphere with warm lighting and a view of our open wood-fire grill.',
    badge: 'Cozy & Vibrant',
    icon: Utensils,
  },
  {
    id: 'VIP Lounge',
    name: 'VIP Private Lounge',
    desc: 'Plush velvet seating, dedicated sommelier, and personalized chef attention.',
    badge: 'Luxury Experience',
    icon: Wine,
  },
  {
    id: 'Private Gazebo',
    name: 'Waterfront Gazebo',
    desc: 'Exclusive private pavilion on the water edge for anniversaries & gatherings.',
    badge: 'Exclusive',
    icon: Star,
  },
];

const timeSlots = [
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM',
  '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'
];

export default function Reservations() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('7:00 PM');
  const [guests, setGuests] = useState(2);
  const [seatingArea, setSeatingArea] = useState<SeatingOption['id']>('Riverside Terrace');
  const [occasion, setOccasion] = useState('Casual Dining');
  const [specialRequest, setSpecialRequest] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<{
    id: string;
    name: string;
    date: string;
    time: string;
    guests: number;
    seatingArea: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) {
      showToast('Please provide your name, phone, and email to confirm', 'error');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const bookingId = `NILE-RES-${Math.floor(100000 + Math.random() * 900000)}`;
      const booking = {
        id: bookingId,
        name,
        date,
        time,
        guests,
        seatingArea,
      };
      setConfirmedBooking(booking);
      setIsLoading(false);
      showToast('Table successfully reserved at Nile Restaurant!', 'success');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#080808] pb-24">
      {/* Mobile SubHeader */}
      <div className="md:hidden">
        <SubHeader title="Reserve a Table" />
      </div>

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-[#0F172A] text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-amber-900/30">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-500/30 px-3 py-1 text-xs font-semibold text-amber-400 mb-4">
            <Sparkles size={14} />
            <span>Guaranteed Waterfront Seating Available</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Reserve Your Experience at <span className="text-amber-400">Nile</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Indulge in artisanal charcoal-grilled delicacies, fresh Lake Victoria catches, and bespoke hospitality along the tranquil Nile River.
          </p>
        </div>
      </section>

      {/* Form Container */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="rounded-3xl bg-[#121212] p-6 sm:p-10 shadow-xl border border-amber-100">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step 1: Date & Time & Guests */}
            <div>
              <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2 mb-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 text-slate-950 text-xs font-black">1</span>
                Date, Time & Party Size
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="res-date" className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-1.5">
                    Dining Date
                  </label>
                  <div className="relative">
                    <input
                      id="res-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white outline-none focus:border-amber-500 focus:bg-[#121212]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="res-guests" className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-1.5">
                    Number of Guests
                  </label>
                  <div className="flex items-center rounded-xl border border-white/15 bg-white/5 px-4 py-2.5">
                    <Users size={18} className="text-slate-400 mr-2" />
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full bg-transparent text-sm font-semibold text-white outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 16, 20].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest (Solo Dining)' : `Guests (${num} People)`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="res-occasion" className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-1.5">
                    Occasion
                  </label>
                  <select
                    id="res-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white outline-none focus:border-amber-500 focus:bg-[#121212]"
                  >
                    <option value="Casual Dining">Casual Dining</option>
                    <option value="Romantic Date">Romantic Date / Anniversary</option>
                    <option value="Birthday Celebration">Birthday Celebration</option>
                    <option value="Business Dinner">Business / Corporate Dinner</option>
                    <option value="Family Gathering">Family Gathering</option>
                  </select>
                </div>
              </div>

              {/* Time Slots */}
              <div className="mt-5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-2">
                  Select Seating Time Slot
                </label>
                <div className="flex flex-wrap gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                        time === slot
                          ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30 scale-105'
                          : 'bg-black/40 text-[#E5E5E5] hover:bg-slate-200'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <hr className="border-white/10" />

            {/* Step 2: Seating Area */}
            <div>
              <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2 mb-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 text-slate-950 text-xs font-black">2</span>
                Choose Your Preferred Seating Area
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {seatingOptions.map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = seatingArea === opt.id;
                  return (
                    <div
                      key={opt.id}
                      onClick={() => setSeatingArea(opt.id)}
                      className={`cursor-pointer rounded-2xl p-4 border-2 transition-all ${
                        isSelected
                          ? 'border-amber-500 bg-amber-50/50 shadow-md ring-2 ring-amber-400/20'
                          : 'border-white/10 bg-[#121212] hover:border-white/15 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                            isSelected ? 'bg-amber-500 text-white' : 'bg-black/40 text-[#C5C5C5]'
                          }`}>
                            <Icon size={18} />
                          </div>
                          <div>
                            <h3 className="font-bold text-sm text-white">{opt.name}</h3>
                            <span className="inline-block text-[10px] font-semibold text-amber-700 bg-amber-100 rounded-full px-2 py-0.5 mt-0.5">
                              {opt.badge}
                            </span>
                          </div>
                        </div>
                        <input
                          type="radio"
                          name="seatingArea"
                          checked={isSelected}
                          onChange={() => setSeatingArea(opt.id)}
                          className="h-4 w-4 text-amber-600 focus:ring-amber-500 mt-1"
                        />
                      </div>
                      <p className="mt-2.5 text-xs text-[#C5C5C5] leading-relaxed">
                        {opt.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <hr className="border-white/10" />

            {/* Step 3: Guest Details & Notes */}
            <div>
              <h2 className="font-serif text-xl font-bold text-white flex items-center gap-2 mb-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 text-slate-950 text-xs font-black">3</span>
                Guest Information & Special Notes
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="res-name" className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. David Mukasa"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white outline-none focus:border-amber-500 focus:bg-[#121212]"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="res-phone" className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+256 700 000 000"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white outline-none focus:border-amber-500 focus:bg-[#121212]"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="res-email" className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white outline-none focus:border-amber-500 focus:bg-[#121212]"
                    required
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="res-notes" className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-1.5">
                  Special Dining Requests / Allergies / Table Notes
                </label>
                <textarea
                  id="res-notes"
                  rows={3}
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  placeholder="e.g., Anniversary flowers setup requested, shellfish allergy, preferring table by the river railing."
                  className="w-full rounded-xl border border-white/15 bg-white/5 p-4 text-sm font-normal text-white outline-none focus:border-amber-500 focus:bg-[#121212]"
                />
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-2xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-500 py-4 text-base font-bold text-slate-950 shadow-lg shadow-amber-600/30 transition-all hover:scale-[1.01] disabled:opacity-50"
              >
                {isLoading ? 'Reserving Your Table...' : 'Confirm Table Reservation'}
              </button>
              <p className="mt-3 text-center text-xs text-[#A3A3A3]">
                Instant confirmation sent via SMS & Email. Free cancellation up to 2 hours before dining time.
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-[#121212] p-6 sm:p-8 shadow-2xl text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
              <CheckCircle2 size={36} />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
              Reservation Confirmed
            </span>
            <h3 className="font-serif text-2xl font-bold text-white mt-3">
              We Look Forward to Welcoming You!
            </h3>
            <p className="mt-1 text-sm text-[#C5C5C5]">
              Your table at <strong className="text-white">Nile Restaurant</strong> has been successfully booked.
            </p>

            <div className="mt-6 rounded-2xl bg-white/5 border border-white/10 p-4 text-left space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-[#A3A3A3]">Booking Reference:</span>
                <span className="font-mono font-bold text-amber-700">{confirmedBooking.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A3A3A3]">Guest Name:</span>
                <span className="font-semibold text-white">{confirmedBooking.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A3A3A3]">Date & Time:</span>
                <span className="font-semibold text-white">{confirmedBooking.date} at {confirmedBooking.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A3A3A3]">Party Size:</span>
                <span className="font-semibold text-white">{confirmedBooking.guests} Guests</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A3A3A3]">Seating Area:</span>
                <span className="font-semibold text-amber-600">{confirmedBooking.seatingArea}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A3A3A3]">Location:</span>
                <span className="font-semibold text-white">Plot 18 Nile Crescent, Kampala</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => navigate('/categories')}
                className="flex-1 rounded-xl bg-amber-600 hover:bg-amber-500 py-3 text-sm font-bold text-white transition-colors"
              >
                Browse Menu Dishes
              </button>
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="flex-1 rounded-xl bg-black/40 hover:bg-slate-200 py-3 text-sm font-bold text-white transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
