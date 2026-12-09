import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Calendar, Flame, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === '/' || location.pathname === '/home';

  // Listen to window scroll to toggle transparent vs solid background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { label: 'Home', path: '/home' },
    { label: 'Our Menu', path: '/categories' },
    { label: 'Our Story', path: '/restaurant/REST-001' },
    { label: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string, label: string) => {
    if (label === 'Home' && (location.pathname === '/' || location.pathname === '/home')) {
      return true;
    }
    if (label === 'Our Menu' && (location.pathname === '/categories' || location.pathname === '/menu' || location.pathname.startsWith('/category/'))) {
      return true;
    }
    if (location.pathname === path || (path !== '/' && path !== '/home' && location.pathname.startsWith(path))) {
      return true;
    }
    return false;
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-20 transition-all duration-300 ease-in-out ${
          isScrolled || !isHomePage || isMobileMenuOpen
            ? 'bg-[rgba(8,8,8,0.92)] backdrop-blur-md border-b border-[rgba(255,255,255,0.10)] shadow-2xl'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1300px] items-center justify-between px-4 sm:px-8 lg:px-10">
          
          {/* LEFT: BRAND IDENTITY */}
          <Link
            to="/home"
            aria-label="Nile Park Restaurant Home"
            className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-xl shrink-0"
          >
            {/* Glowing Brand Icon Badge */}
            <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F97316] to-[#C2410C] text-white shadow-[0_0_16px_rgba(249,115,22,0.4)] group-hover:shadow-[0_0_24px_rgba(249,115,22,0.65)] group-hover:scale-105 transition-all duration-300">
              <Flame size={21} className="text-white fill-white/20" />
            </div>

            {/* Typography */}
            <div className="flex flex-col text-left">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-serif text-lg sm:text-2xl font-black tracking-wider text-white uppercase">
                  NILE
                </span>
                <span className="font-serif text-lg sm:text-2xl font-black tracking-wider text-[#F97316] uppercase">
                  PARK
                </span>
              </div>
              <span className="text-[8px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#C5C5C5] font-medium mt-1">
                Waterfront Fine Dining
              </span>
            </div>
          </Link>

          {/* CENTER: DESKTOP NAVIGATION LINKS */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {navLinks.map((link) => {
              const active = isActive(link.path, link.label);
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  className="relative group py-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F97316] rounded"
                >
                  <span
                    className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                      active ? 'text-white font-semibold' : 'text-[#C5C5C5] group-hover:text-white'
                    }`}
                  >
                    {link.label}
                  </span>

                  {/* Active / Hover subtle orange underline accent */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-[#F97316] shadow-[0_0_8px_rgba(249,115,22,0.8)] transition-all duration-300 ${
                      active ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: PRIMARY RESERVATION ACTION + MOBILE TOGGLE */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {/* Desktop / Tablet: Full BOOK A TABLE button */}
            <Link
              to="/reservations"
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#F97316] hover:bg-[#ea580c] active:bg-[#c2410c] text-white px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold tracking-wider uppercase shadow-[0_0_20px_rgba(249,115,22,0.35)] hover:shadow-[0_0_28px_rgba(249,115,22,0.6)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 shrink-0"
            >
              <Calendar size={16} className="text-white" />
              <span>Book a Table</span>
            </Link>

            {/* Mobile-only compact Reservation icon button */}
            <Link
              to="/reservations"
              aria-label="Book a Table"
              className="flex sm:hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F97316] active:bg-[#ea580c] text-white shadow-[0_0_15px_rgba(249,115,22,0.4)] transition-all active:scale-95"
            >
              <Calendar size={16} className="text-white" />
            </Link>

            {/* Mobile Menu Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white hover:text-[#F97316] hover:bg-white/10 transition-colors lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </header>

      {/* Spacer for non-home pages so page content starts cleanly beneath the 80px fixed header */}
      {!isHomePage && <div className="h-20 shrink-0" aria-hidden="true" />}

      {/* MOBILE NAVIGATION DRAWER */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 top-20 bottom-0 z-40 bg-[#080808]/98 backdrop-blur-xl border-t border-white/10 px-6 py-8 flex flex-col justify-between overflow-y-auto lg:hidden"
        >
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const active = isActive(link.path, link.label);
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-3.5 px-4 rounded-xl text-base font-medium tracking-wide transition-colors ${
                    active
                      ? 'text-white bg-white/10 font-semibold'
                      : 'text-[#C5C5C5] hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-[#F97316] shadow-[0_0_8px_#F97316]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="pt-8 border-t border-white/10 space-y-4">
            <Link
              to="/reservations"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#F97316] hover:bg-[#ea580c] text-white py-4 text-sm font-bold tracking-wider uppercase shadow-[0_0_25px_rgba(249,115,22,0.45)] transition-all"
            >
              <Calendar size={18} />
              <span>Book a Table</span>
            </Link>

            <div className="text-center text-xs text-[#C5C5C5] space-y-1">
              <p className="tracking-widest uppercase text-[10px] text-white/50">Waterfront Fine Dining & Charcoal Grills</p>
              <p>
                Hotline:{' '}
                <a href="tel:+256700123456" className="text-[#F97316] hover:underline font-semibold">
                  +256 700 123 456
                </a>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
