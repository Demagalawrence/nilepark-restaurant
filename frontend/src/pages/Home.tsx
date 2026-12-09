import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Calendar, 
  Flame, 
  Sparkles, 
  Star 
} from 'lucide-react';
import { mockProducts, MENU_3D_CATEGORIES } from '@/data/products';
import { RESTAURANTS } from '@/data/restaurants';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const nileRestaurant = RESTAURANTS[0];
  const signatureDishes = mockProducts.filter((p) => p.isChefSpecial).slice(0, 8);

  return (
    <div className="min-h-screen bg-[#080808] text-white overflow-x-hidden">
      {/* CINEMATIC FULL-BLEED LUXURY RESTAURANT HERO */}
      <section className="relative w-full h-screen min-h-[640px] max-h-[1200px] bg-[#080808] text-white overflow-hidden select-none">
        
        {/* LAYER 1: AMBIENT RESTAURANT WARM LIGHTING & RADIAL GLOW */}
        <div className="absolute top-1/2 right-[15%] -translate-y-1/2 w-[600px] lg:w-[800px] h-[600px] lg:h-[800px] rounded-full bg-[#FF6B00]/28 blur-[150px] pointer-events-none animate-pulse-glow" />
        <div className="absolute top-[48%] right-[24%] -translate-y-1/2 w-[400px] lg:w-[550px] h-[400px] lg:h-[550px] rounded-full bg-amber-500/20 blur-[110px] pointer-events-none" />

        {/* LAYER 2: SEAMLESS LUXURY CULINARY SHOWPIECE */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[64%] xl:w-[60%] h-full flex items-center justify-end z-10 pointer-events-none overflow-hidden">
          <div 
            className="relative h-full w-full"
            style={{
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.3) 12%, rgba(0,0,0,0.85) 30%, black 50%, black 100%)',
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.3) 12%, rgba(0,0,0,0.85) 30%, black 50%, black 100%)',
            }}
          >
            <img
              src="/images/hero_culinary.jpg"
              alt="Nile Royal Charcoal Wagyu Burger and Glazed BBQ Ribs"
              className="h-full w-full object-cover object-right lg:object-[80%_center] scale-100 lg:scale-[1.02] hover:scale-105 transition-transform duration-1000 ease-out"
            />
            {/* Left horizontal gradient overlay: seamlessly fades into the dark canvas behind the left text */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/30 via-35% to-transparent pointer-events-none" />

            {/* Top vertical gradient overlay: blends smoothly under the fixed navbar */}
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#080808] via-[#080808]/60 to-transparent pointer-events-none" />

            {/* Bottom vertical gradient overlay: dissolves seamlessly into the next section */}
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* LAYER 3: MOBILE CONTRAST VEIL */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/50 to-[#080808]/80 lg:hidden pointer-events-none z-10" />

        {/* LAYER 4: LEFT-SIDE TEXT CONTENT OVER CONTINUOUS CANVAS */}
        <div className="relative z-20 h-full w-full flex items-center">
          <div className="w-full max-w-2xl pl-[6%] sm:pl-[7%] lg:pl-[8%] pr-6 py-8 sm:py-10 flex flex-col justify-center">
            
            {/* Elegant Cursive Script Intro */}
            <p className="font-['Dancing_Script',cursive] text-2xl sm:text-3xl lg:text-4xl text-amber-300 font-semibold tracking-wide mb-2 sm:mb-4">
              Experience the extraordinary
            </p>

            {/* Massive 2-Line Bold Headline (Strictly 2 lines on desktop) */}
            <h1 className="font-black text-white text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] xl:text-[6.2rem] tracking-tight uppercase leading-[0.94] select-none">
              <span className="block whitespace-nowrap">GOOD FOOD</span>
              <span className="block whitespace-nowrap">GOOD <span className="text-[#FF6B00]">MOOD</span></span>
            </h1>

            {/* Short Description */}
            <p className="mt-3.5 sm:mt-6 text-[#C5C5C5] text-sm sm:text-base lg:text-xl font-light leading-relaxed max-w-md lg:max-w-lg">
              Delicious meals made with fresh ingredients, served with love.
            </p>

            {/* Two Beautiful Pill-Shaped CTA Buttons */}
            <div className="mt-6 sm:mt-10 flex flex-wrap items-center gap-3.5 sm:gap-5">
              <Link
                to="/categories"
                className="inline-flex items-center justify-center rounded-full bg-[#FF6B00] hover:bg-[#ff5500] text-white font-bold px-7 sm:px-10 py-3.5 sm:py-4.5 text-xs sm:text-base tracking-wider uppercase transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_28px_rgba(255,107,0,0.5)] hover:shadow-[0_0_42px_rgba(255,107,0,0.75)]"
              >
                VIEW MENU →
              </Link>

              <Link
                to="/reservations"
                className="inline-flex items-center justify-center rounded-full bg-transparent border-2 border-white/60 hover:border-white text-white font-bold px-7 sm:px-10 py-3.5 sm:py-4.5 text-xs sm:text-base tracking-wider uppercase hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95"
              >
                RESERVE NOW
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 3D MENU CATEGORIES: Interactive 3D Food Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-600 to-orange-600 px-3.5 py-1 text-xs font-bold text-white mb-2 shadow-sm">
              <Sparkles size={13} />
              <span>3D Food Types & Courses</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-1">
              Explore Every Menu Category in 3D
            </h2>
          </div>

          <Link
            to="/categories"
            className="mt-4 sm:mt-0 inline-flex items-center gap-2 text-sm font-bold text-[#F97316] hover:text-amber-800 transition-colors"
          >
            <span>View Full Interactive Menu</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* 3D Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MENU_3D_CATEGORIES.map((cat) => {
            const itemCount = mockProducts.filter((p) => p.category === cat.category).length;
            return (
              <Link
                key={cat.id}
                to={`/category/${encodeURIComponent(cat.category)}`}
                className="group relative flex flex-col justify-between rounded-3xl bg-[#121212] p-5 shadow-sm border border-white/10 card-3d-hover hover:border-amber-300 hover:shadow-2xl overflow-hidden"
              >
                {/* Background gradient flare on hover */}
                <div className={`absolute top-0 right-0 h-32 w-32 rounded-full bg-gradient-to-br ${cat.gradient} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500`} />

                <div>
                  {/* Category Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`rounded-full bg-gradient-to-r ${cat.gradient} px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white shadow-sm`}>
                      {cat.badge}
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      {itemCount} Dishes
                    </span>
                  </div>

                  {/* 3D Food Showcase Image */}
                  <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-black/60 shadow-inner mb-4">
                    <img
                      src={cat.image3D}
                      alt={cat.title}
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  </div>

                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#F97316] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#C5C5C5] font-light line-clamp-2">
                    {cat.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-bold text-[#F97316] group-hover:text-amber-600">
                  <span>Browse Dishes</span>
                  <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-amber-50 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CHEF'S SIGNATURE CREATIONS */}
      <section className="bg-[#0B0F19] py-16 sm:py-20 border-y border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold text-amber-800 mb-2">
                <Flame size={13} className="text-[#F97316]" />
                <span>Wood-Fired Masterpieces</span>
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-1">
                Chef's Signature Creations
              </h2>
              <p className="text-sm text-[#C5C5C5] mt-1 max-w-xl font-light">
                Handcrafted recipes flame-grilled to perfection with our secret River Nile herb seasonings.
              </p>
            </div>

            <Link
              to="/categories"
              className="mt-4 sm:mt-0 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#F97316] transition-colors"
            >
              <span>See All {mockProducts.length} Dishes</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {signatureDishes.map((product) => (
              <ProductCard key={product.id} product={product} restaurantId={nileRestaurant.id} />
            ))}
          </div>
        </div>
      </section>

      {/* THE NILE RIVERSIDE EXPERIENCE & STORY */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-amber-900/10">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000&auto=format&fit=crop&q=80"
              alt="Dining on the Nile"
              className="h-[400px] sm:h-[480px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Riverside Serenity</span>
              <h3 className="font-serif text-2xl font-bold mt-1">Waterfront Serenity & Charcoal Radiance</h3>
              <p className="text-xs text-slate-200 mt-1">Plot 18 Nile Crescent & Waterfront Pier, Kampala</p>
            </div>
          </div>

          <div className="space-y-6 text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold text-amber-800">
              <Sparkles size={13} />
              <span>Our Culinary Heritage</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              Where Ancient River Traditions Meet Modern Fine Dining
            </h2>
            <p className="text-[#C5C5C5] leading-relaxed text-sm sm:text-base font-light">
              At Nile Restaurant, dining is a sensory journey along the storied waters of the River Nile. Our kitchens preserve time-honored slow-cooking methods in banana leaf parcels (Luwombo) while elevating prime Wagyu steaks and whole Lake Victoria tilapia over searing indigenous Acacia charcoal.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl bg-[#121212] p-4 border border-white/10 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-[#F97316] mb-2">
                  <Flame size={20} />
                </div>
                <h4 className="font-bold text-sm text-white">Charcoal Fire Cookery</h4>
                <p className="text-xs text-[#C5C5C5] mt-1">Smoked over seasoned hardwood for unmatched juiciness.</p>
              </div>

              <div className="rounded-2xl bg-[#121212] p-4 border border-white/10 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-700 mb-2">
                  <Sparkles size={20} />
                </div>
                <h4 className="font-bold text-sm text-white">Lake Victoria Wild Catch</h4>
                <p className="text-xs text-[#C5C5C5] mt-1">Sourced daily from local artisanal Lake Victoria fishermen.</p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/restaurant/REST-001"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white px-6 py-3.5 text-sm font-bold transition-colors"
              >
                <span>Read Full Story</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/reservations"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 px-6 py-3.5 text-sm font-bold shadow-md transition-all hover:scale-105"
              >
                <Calendar size={16} />
                <span>Book Waterfront Table</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* GUEST REVIEWS */}
      <section className="bg-slate-950 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 h-80 w-80 rounded-full bg-amber-600/10 blur-[130px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 px-3.5 py-1 text-xs font-bold text-amber-400 mb-3">
              <Star size={13} className="fill-amber-400" />
              <span>Guest Experiences</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Praised by Food Lovers & Critics
            </h2>
            <p className="text-sm text-slate-400 mt-2 font-light">
              Here is what diners say about their evenings at Nile Restaurant.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Julian Ssebaggala',
                role: 'Culinary Columnist',
                rating: 5,
                comment: 'The Nile Royal Charcoal Wagyu Burger and whole roasted tilapia are sensational. The charcoal smoke aroma combined with the waterfront breeze is unmatched in East Africa.',
              },
              {
                name: 'Grace Namubiru',
                role: 'VIP Club Member',
                rating: 5,
                comment: 'We celebrated our wedding anniversary at the Waterfront Gazebo. The team treated us like royalty, and the Nile Ribeye Steak was seared to absolute perfection.',
              },
              {
                name: 'Chef Marcus L.',
                role: 'Guest Executive Chef',
                rating: 5,
                comment: 'Remarkable authenticity in their Royal Luwombo and modern presentation on the spiced chocolate lava cake. Easily the best fine dining destination along the Nile.',
              },
            ].map((review, i) => (
              <div key={i} className="rounded-3xl bg-slate-900/90 p-6 border border-slate-800 flex flex-col justify-between shadow-xl">
                <div>
                  <div className="flex gap-1 text-amber-400 mb-3">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} size={16} className="fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-300 italic leading-relaxed font-light">
                    "{review.comment}"
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800">
                  <p className="font-bold text-white text-sm">{review.name}</p>
                  <p className="text-xs text-amber-400">{review.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIP DINING SOCIETY BANNER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/40 px-3.5 py-1 text-xs font-bold text-amber-200 mb-3">
              <Sparkles size={13} />
              <span>Exclusive Privileges</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Join the Nile VIP Dining Society
            </h2>
            <p className="mt-3 text-sm sm:text-base text-amber-50/90 leading-relaxed font-light">
              Become a privileged member today. Earn Nile Pearls on every dine-in and online order, receive invitations to private wine cellar tastings, and enjoy 25% off with promo code <strong>NILEVIP</strong>.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/auth/register"
                className="rounded-2xl bg-slate-950 hover:bg-slate-900 text-amber-300 font-bold px-7 py-3.5 text-sm transition-all shadow-xl hover:scale-105"
              >
                Join Free VIP Society
              </Link>
              <Link
                to="/categories"
                className="rounded-2xl bg-[#121212]/20 hover:bg-[#121212]/30 text-white font-bold px-7 py-3.5 text-sm transition-all backdrop-blur-md"
              >
                Order Online Takeaway
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
