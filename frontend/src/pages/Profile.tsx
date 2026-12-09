import { useNavigate, Link } from 'react-router-dom';
import { 
  Award, 
  Calendar, 
  ChevronRight, 
  CreditCard, 
  Flame, 
  LifeBuoy, 
  LogOut, 
  MapPin, 
  Package, 
  Sparkles, 
  User as UserIcon 
} from 'lucide-react';
import { useAuth, useToast } from '@/contexts';

export default function Profile() {
  const { state: authState, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const menuItems = [
    { id: 1, title: 'Personal Information & Preferences', icon: UserIcon, onPress: () => navigate('/profile/personal-info') },
    { id: 2, title: 'Table Reservations History', icon: Calendar, onPress: () => navigate('/reservations') },
    { id: 3, title: 'Takeaway & Dining Orders', icon: Package, onPress: () => showToast('Order history synced with your phone number', 'info') },
    { id: 4, title: 'Saved Delivery Addresses', icon: MapPin, onPress: () => showToast('Kampala delivery address: Plot 42 Kololo Terrace', 'info') },
    { id: 5, title: 'Payment Methods & Mobile Money', icon: CreditCard, onPress: () => showToast('Saved MoMo: 0771234567', 'info') },
    { id: 6, title: 'Nile Concierge & VIP Helpdesk', icon: LifeBuoy, onPress: () => showToast('Concierge desk: +256 700 123 456', 'info') },
  ];

  const handleLogout = () => {
    logout();
    showToast('Logged out of Nile VIP Club', 'info');
    navigate('/');
  };

  if (!authState.isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#080808] pb-24 text-white">
        <section className="bg-[#0F172A] text-white py-12 px-4 text-center border-b border-amber-900/30">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-600 text-slate-950 mb-4 shadow-lg">
            <Flame size={28} />
          </div>
          <h1 className="font-serif text-3xl font-bold">Nile VIP Dining Society</h1>
          <p className="mt-2 text-sm text-slate-300 max-w-md mx-auto">
            Sign in to access your dining reservations, Nile Pearl loyalty rewards, and exclusive waterfront privileges.
          </p>
        </section>

        <div className="mx-auto max-w-md px-4 py-10">
          <div className="rounded-3xl bg-[#121212] p-8 shadow-sm border border-white/10 text-center space-y-4">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-black/40 text-slate-400">
              <UserIcon size={40} />
            </div>
            <h2 className="font-serif text-2xl font-bold text-white">Welcome to Nile Restaurant</h2>
            <p className="text-sm text-[#A3A3A3]">
              Join free today to get 25% off your dining experience and priority table bookings.
            </p>
            <div className="pt-4 flex flex-col gap-3">
              <Link
                to="/auth/login"
                className="w-full rounded-2xl bg-amber-600 hover:bg-amber-500 py-3.5 text-sm font-bold text-slate-950 shadow-md transition-colors text-center"
              >
                Sign In to VIP Account
              </Link>
              <Link
                to="/auth/register"
                className="w-full rounded-2xl border-2 border-slate-900 hover:bg-slate-900 hover:text-white py-3.5 text-sm font-bold text-white transition-colors text-center"
              >
                Create VIP Membership
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] pb-24 text-white">
      {/* VIP Profile Header */}
      <section className="bg-[#0F172A] text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-amber-900/30">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-500 to-amber-700 text-slate-950 shadow-xl border-2 border-amber-400/40">
              <UserIcon size={44} />
            </div>

            <div className="text-center sm:text-left flex-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 px-3 py-0.5 text-xs font-bold text-amber-400 mb-2">
                <Sparkles size={12} />
                <span>Nile Gold Member</span>
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                {authState.user?.name || 'Alex Mugisha'}
              </h1>
              <p className="text-sm text-slate-300">{authState.user?.email || 'alex.mugisha@example.com'}</p>

              {/* VIP Pearls and Stats */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-slate-900/80 border border-slate-700 p-3 text-center">
                  <p className="text-[11px] text-slate-400">Nile Pearls</p>
                  <p className="font-serif text-lg font-bold text-amber-400">1,450</p>
                </div>
                <div className="rounded-2xl bg-slate-900/80 border border-slate-700 p-3 text-center">
                  <p className="text-[11px] text-slate-400">Tables Reserved</p>
                  <p className="font-serif text-lg font-bold text-white">6</p>
                </div>
                <div className="rounded-2xl bg-slate-900/80 border border-slate-700 p-3 text-center">
                  <p className="text-[11px] text-slate-400">Dining Tier</p>
                  <p className="font-serif text-lg font-bold text-emerald-400">Gold</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Profile Content */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* VIP Privileges Card */}
        <div className="rounded-3xl bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 p-6 text-white shadow-md">
          <div className="flex items-center gap-2 mb-2 font-bold text-sm text-amber-100">
            <Award size={18} />
            <span>Active VIP Privileges</span>
          </div>
          <ul className="text-xs sm:text-sm space-y-1.5 text-amber-50">
            <li>• 25% discount applied automatically with code <strong>NILEVIP</strong></li>
            <li>• Priority waterfront terrace table booking guarantee</li>
            <li>• Complimentary artisanal amuse-bouche on every visit</li>
          </ul>
        </div>

        {/* Menu list */}
        <div className="rounded-3xl bg-[#121212] shadow-sm border border-white/10 overflow-hidden divide-y divide-slate-100">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onPress}
                className="w-full flex items-center justify-between p-4 sm:p-5 hover:bg-white/5 transition-colors text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black/40 text-[#E5E5E5]">
                    <Icon size={18} />
                  </div>
                  <span className="text-sm sm:text-base font-bold text-white">{item.title}</span>
                </div>
                <ChevronRight size={18} className="text-slate-400" />
              </button>
            );
          })}
        </div>

        {/* Log Out */}
        <button
          type="button"
          onClick={handleLogout}
          className="w-full rounded-2xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 font-bold py-3.5 text-sm flex items-center justify-center gap-2 transition-colors"
        >
          <LogOut size={16} />
          <span>Log Out of VIP Account</span>
        </button>
      </div>
    </div>
  );
}
