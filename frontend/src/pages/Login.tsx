import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Flame, Lock, Mail } from 'lucide-react';
import { useAuth, useToast } from '@/contexts';

export default function Login() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('vip@nilerestaurant.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      showToast('Please fill in your email and password', 'error');
      return;
    }
    setIsLoading(true);
    try {
      const success = await login(email, password);
      if (success) {
        showToast('Welcome back to Nile VIP Society!', 'success');
        navigate('/home');
      } else {
        showToast('Invalid email or password', 'error');
      }
    } catch (error) {
      showToast('Login failed. Please try again.', 'error');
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
          <h1 className="font-serif text-3xl font-bold text-white">Nile VIP Sign In</h1>
          <p className="mt-2 text-sm text-[#A3A3A3]">
            Sign in to access your table reservations & loyalty privileges
          </p>
        </div>

        <div className="rounded-3xl bg-[#121212] p-6 sm:p-8 shadow-sm border border-white/10">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#E5E5E5] mb-1.5">
                Email Address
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
                Password
              </label>
              <div className="flex items-center rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 focus-within:border-amber-500 focus-within:bg-[#121212]">
                <Lock size={18} className="text-slate-400 mr-2 shrink-0" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-transparent text-sm font-semibold text-white outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-[#C5C5C5]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-2xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-bold py-3.5 text-sm shadow-md transition-all hover:scale-[1.01] disabled:opacity-50 mt-2"
            >
              {isLoading ? 'Signing In...' : 'Sign In to Nile VIP'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10 text-center text-xs text-[#A3A3A3]">
            Don't have a VIP dining account?{' '}
            <Link to="/auth/register" className="font-bold text-amber-700 hover:underline">
              Join Nile VIP Society
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
