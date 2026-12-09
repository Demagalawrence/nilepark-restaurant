import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, useToast } from '@/contexts';
import SubHeader from '@/components/SubHeader';

export default function PersonalInfo() {
  const { state: authState, updateUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState(authState.user?.name ?? '');
  const [phone, setPhone] = useState(authState.user?.phone ?? '');
  const [address, setAddress] = useState(authState.user?.address ?? '');

  const handleSave = () => {
    if (!name.trim() || !address.trim()) {
      showToast('Please fill in all required fields', 'error');
      return;
    }
    updateUser({ name: name.trim(), phone: phone.trim(), address: address.trim() });
    showToast('Personal information updated successfully', 'success');
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-[#080808] pb-24 text-white">
      <SubHeader title="Personal Information" />
      <div className="mx-auto max-w-lg px-4 py-8">
        <div className="rounded-3xl bg-[#121212] p-6 sm:p-8 shadow-sm border border-white/10">
          <h2 className="font-serif text-xl font-bold text-white mb-6">VIP Dining Profile Details</h2>
          
          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#E5E5E5]">Full Name *</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            className="mb-5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white outline-none focus:border-amber-500 focus:bg-[#121212]"
          />

          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#E5E5E5]">Phone Number</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
            className="mb-5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white outline-none focus:border-amber-500 focus:bg-[#121212]"
          />

          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#E5E5E5]">Kampala Address *</label>
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your delivery / billing address"
            className="mb-6 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white outline-none focus:border-amber-500 focus:bg-[#121212]"
          />

          <button
            type="button"
            onClick={handleSave}
            className="w-full rounded-2xl bg-amber-600 hover:bg-amber-500 text-slate-950 py-4 text-base font-bold shadow-md transition-all hover:scale-[1.01]"
          >
            Save VIP Profile
          </button>
        </div>
      </div>
    </div>
  );
}
