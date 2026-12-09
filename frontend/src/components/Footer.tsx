import { Link } from 'react-router-dom';
import { Clock, Flame, Mail, MapPin, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/contexts';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const { showToast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    showToast('Welcome to Nile VIP Club! Use code NILEVIP for 25% off.', 'success');
    setNewsletterEmail('');
  };

  return (
    <footer className="w-full bg-[#0B0F19] text-slate-300 border-t border-slate-800 pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          {/* Brand & Story */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 text-white shadow-md">
                <Flame size={22} className="text-amber-100" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-wider text-white uppercase">
                Nile <span className="text-amber-400 text-sm font-sans font-bold">Restaurant</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Kampala’s premier riverside culinary destination. Celebrating the bold heritage of open charcoal grills, fresh Lake Victoria catches, and royal Afro-fusion recipes.
            </p>
            <div className="flex items-center gap-2 text-xs text-amber-400">
              <Sparkles size={14} />
              <span>Michelin-Inspired African Gastronomy</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-500"></span>
              Explore Nile
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/home" className="hover:text-amber-400 transition-colors">Home & Specials</Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-amber-400 transition-colors">Complete Digital Menu</Link>
              </li>
              <li>
                <Link to="/reservations" className="hover:text-amber-400 transition-colors">Book a Riverside Table</Link>
              </li>
              <li>
                <Link to="/restaurant/REST-001" className="hover:text-amber-400 transition-colors">Our Story & Chefs</Link>
              </li>
              <li>
                <Link to="/favorites" className="hover:text-amber-400 transition-colors">Your Favorite Dishes</Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-amber-400 transition-colors">Nile VIP Club & Rewards</Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours & Dining Info */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Clock size={16} className="text-amber-500" />
              Dining Hours
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-semibold text-white">Lunch Service</p>
                <p className="text-slate-400 text-xs">Mon – Sun: 11:30 AM – 3:30 PM</p>
              </div>
              <div>
                <p className="font-semibold text-white">Sunset & Dinner</p>
                <p className="text-slate-400 text-xs">Mon – Sun: 6:00 PM – 11:30 PM</p>
              </div>
              <div>
                <p className="font-semibold text-white">Weekend River Brunch</p>
                <p className="text-slate-400 text-xs">Sat – Sun: 10:00 AM – 3:00 PM</p>
              </div>
            </div>
          </div>

          {/* Contact & Table Reservation Hotline */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-4 flex items-center gap-2">
              <MapPin size={16} className="text-amber-500" />
              Contact & Address
            </h3>
            <div className="space-y-3 text-sm">
              <p className="text-slate-400 text-xs flex items-start gap-2">
                <MapPin size={14} className="text-amber-400 shrink-0 mt-0.5" />
                <span>Plot 18 Nile Crescent & Waterfront Pier, Kampala, Uganda</span>
              </p>
              <p className="text-slate-400 text-xs flex items-center gap-2">
                <Phone size={14} className="text-amber-400 shrink-0" />
                <a href="tel:+256700123456" className="hover:text-white">+256 700 123 456</a>
              </p>
              <p className="text-slate-400 text-xs flex items-center gap-2">
                <Mail size={14} className="text-amber-400 shrink-0" />
                <a href="mailto:dining@nilerestaurant.com" className="hover:text-white">dining@nilerestaurant.com</a>
              </p>
            </div>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className="mt-5">
              <label htmlFor="footer-newsletter" className="block text-xs font-semibold text-amber-400 mb-1.5">
                Join Nile Club (Get 25% Off)
              </label>
              <div className="flex gap-1.5">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 flex-1 outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  className="bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold px-3 py-2 rounded-lg text-xs transition-colors"
                >
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="border-t border-slate-800/80 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Nile Restaurant & Charcoal Grill. All culinary rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-400">
              <ShieldCheck size={14} className="text-emerald-500" />
              100% Halal & Fresh River Catch Certified
            </span>
            <Link to="/reservations" className="text-amber-400 hover:underline">Private Dining</Link>
            <Link to="/categories" className="text-amber-400 hover:underline">Delivery Menu</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
