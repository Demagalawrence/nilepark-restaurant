import { Clock, Mail, MapPin, Phone, Sparkles } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen bg-[#080808] pb-24 text-white">
      {/* Header */}
      <section className="bg-[#0F172A] text-white py-14 px-4 sm:px-6 lg:px-8 border-b border-amber-900/30">
        <div className="mx-auto max-w-7xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 px-3.5 py-1 text-xs font-semibold text-amber-400 mb-3">
            <Sparkles size={14} />
            <span>We&apos;re Here to Serve</span>
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Contact <span className="text-amber-400">Us</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            All inquiries about dining, private events and catering — reach the Nile Restaurant team directly.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Address */}
          <div className="rounded-3xl bg-[#121212] border border-white/10 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30">
                <MapPin size={20} className="text-amber-400" />
              </div>
              <h2 className="font-serif text-xl font-bold text-white">Address</h2>
            </div>
            <p className="text-sm text-[#C5C5C5] leading-relaxed">
              Plot 18 Nile Crescent &amp; Waterfront Pier, Kampala, Uganda
            </p>
          </div>

          {/* Phone */}
          <div className="rounded-3xl bg-[#121212] border border-white/10 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30">
                <Phone size={20} className="text-amber-400" />
              </div>
              <h2 className="font-serif text-xl font-bold text-white">Phone</h2>
            </div>
            <p className="text-sm text-[#C5C5C5] leading-relaxed">
              For reservations and general dining, call our hotline at{' '}
              <a href="tel:+256700123456" className="text-amber-400 hover:text-amber-300 font-semibold">
                +256 700 123 456
              </a>
              .
            </p>
          </div>

          {/* Email */}
          <div className="rounded-3xl bg-[#121212] border border-white/10 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30">
                <Mail size={20} className="text-amber-400" />
              </div>
              <h2 className="font-serif text-xl font-bold text-white">Email</h2>
            </div>
            <p className="text-sm text-[#C5C5C5] leading-relaxed">
              For menu inquiries, private dining and catering, email us at{' '}
              <a href="mailto:dining@nilerestaurant.com" className="text-amber-400 hover:text-amber-300 font-semibold">
                dining@nilerestaurant.com
              </a>
              .
            </p>
          </div>

          {/* Opening Hours */}
          <div className="rounded-3xl bg-[#121212] border border-white/10 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/30">
                <Clock size={20} className="text-amber-400" />
              </div>
              <h2 className="font-serif text-xl font-bold text-white">Opening Hours</h2>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-semibold text-white">Lunch Service</p>
                <p className="text-slate-400 text-xs">Mon – Sun: 11:30 AM – 3:30 PM</p>
              </div>
              <div>
                <p className="font-semibold text-white">Sunset &amp; Dinner</p>
                <p className="text-slate-400 text-xs">Mon – Sun: 6:00 PM – 11:30 PM</p>
              </div>
              <div>
                <p className="font-semibold text-white">Weekend River Brunch</p>
                <p className="text-slate-400 text-xs">Sat – Sun: 10:00 AM – 3:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
