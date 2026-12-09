import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Flame, Lock, Mail, Phone, User } from 'lucide-react';
import { useAuth, useToast } from '@/contexts';

export default function Register() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('Kampala, Uganda');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      showToast('Please fill in all required fields', 'error');
      return;
    }
    setIsLoading(true);
    try {
      const success = await register({ name, email, password, address, phone });
      if (success) {
        showToast('Welcome to Nile VIP Society! Enjoy 25% off with NILEVIP.', 'success');
        navigate('/home');
      } else {
        showToast('Registration failed', 'error');
      }
    } catch (error) {
      showToast('Error registering account', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] pb-24 text-white">
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="text-center mb-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 text-white shadow-lg mb-4">
            <Flame size={28} />
          </div>
          <h1 className="font-serif text-3xl font-bold text-white">Join Nile VIP Society</h1>
          <p className="mt-2 text-sm text-[#A3A3A3]">
            Enjoy complimentary chef treats, loyalty pearls, and priority waterfront seating
          </p>
        </div>

        <div className="rounded-3xl bg-[#121212] p-6 sm:p-8 shadow-sm border border-white/10">
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-1.5">
                Full Name *
              </label>
              <div className="flex items-center rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 focus-within:border-amber-500 focus-within:bg-[#121212]">
                <User size={18} className="text-slate-400 mr-2 shrink-0" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Grace Namubiru"
                  className="w-full bg-transparent text-sm font-semibold text-white outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-1.5">
                Email Address *
              </label>
              <div className="flex items-center rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 focus-within:border-amber-500 focus-within:bg-[#121212]">
                <Mail size={18} className="text-slate-400 mr-2 shrink-0" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-transparent text-sm font-semibold text-white outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-1.5">
                Phone Number
              </label>
              <div className="flex items-center rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 focus-within:border-amber-500 focus-within:bg-[#121212]">
                <Phone size={18} className="text-slate-400 mr-2 shrink-0" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+256 700 000 000"
                  className="w-full bg-transparent text-sm font-semibold text-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-1.5">
                Delivery Address
              </label>
              <div className="flex items-center rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 focus-within:border-amber-500 focus-within:bg-[#121212]">
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Kololo, Kampala"
                  className="w-full bg-transparent text-sm font-semibold text-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-1.5">
                Password *
              </label>
              <div className="flex items-center rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 focus-within:border-amber-500 focus-within:bg-[#121212]">
                <Lock size={18} className="text-slate-400 mr-2 shrink-0" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full bg-transparent text-sm font-semibold text-white outline-none"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-2xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold py-3.5 text-sm shadow-md transition-all hover:scale-[1.01] disabled:opacity-50 mt-2"
            >
              {isLoading ? 'Creating Account...' : 'Join VIP Society Free'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10 text-center text-xs text-[#A3A3A3]">
            Already have a membership?{' '}
            <Link to="/auth/login" className="font-bold text-amber-700 hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
