import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, ArrowRight, X, ChevronDown, ChevronRight, Globe, Building2, Moon, Sun, Sparkles, Layers } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from './Logo';

export interface PublicNavbarProps {
  variant?: 'slider' | 'standard';
  isDarkTheme?: boolean;
  onToggleClassic?: () => void;
  onGoToSlide?: (index: number) => void;
}

export const PublicNavbar: React.FC<PublicNavbarProps> = ({
  variant = 'standard',
  isDarkTheme = true,
}) => {
  const { currentTenant, theme, toggleTheme, websiteCMS } = useApp();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [loginDropdownOpen, setLoginDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isInactive = currentTenant?.status === 'inactive';

  // Close mobile drawer & dropdowns on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setMobileServicesOpen(false);
    setLoginDropdownOpen(false);
  }, [location.pathname, location.hash, location.search]);

  // Track scroll position for subtle shadow enhancement
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Standard fallback services if none defined
  const fallbackServices = [
    { label: 'Residential Interiors', slug: 'residential-interiors' },
    { label: 'Hotel Interiors', slug: 'hotel-interiors' },
    { label: 'Office Interiors', slug: 'office-interiors' },
    { label: 'Architectural Interiors', slug: 'architectural-interiors' },
    { label: 'Restaurant Interiors', slug: 'restaurant-interiors' },
    { label: 'Landscape Design', slug: 'landscape-design' }
  ];

  // Dynamic services pulled directly from WebsiteCMS
  const servicesList = (websiteCMS?.services && websiteCMS.services.length > 0)
    ? websiteCMS.services.map(s => ({
        label: s.title,
        slug: s.slug || s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        desc: s.shortDesc
      }))
    : fallbackServices;

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/' && !location.hash;
    if (to.startsWith('/#')) return location.pathname === '/' && location.hash === to.substring(1);
    return location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
  };

  const isServicesActive = location.pathname.startsWith('/services');

  const handleMouseEnterServices = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setServicesDropdownOpen(true);
  };

  const handleMouseLeaveServices = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 150);
  };

  return (
    <header
      className={`fixed inset-x-0 ${isInactive ? 'top-8.5 sm:top-8' : 'top-0'} z-[60] w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#f8f4ec]/95 dark:bg-[#0f1013]/95 backdrop-blur-md shadow-[0_1px_12px_rgba(43,43,47,0.05)] border-b border-[#2b2b2f]/10 dark:border-white/10'
          : 'bg-[#f8f4ec]/90 dark:bg-[#0f1013]/90 backdrop-blur-sm border-b border-[#2b2b2f]/10 dark:border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-14 sm:h-16 items-center justify-between gap-4">

        {/* Left: Brand Logo */}
        <div className="flex items-center shrink-0">
          <Logo
            theme={theme === 'dark' ? 'white' : 'dark'}
            variant="horizontal"
            className="h-7 sm:h-8 w-auto"
            to="/"
          />
        </div>

        {/* Center: Clean Editorial Navigation Links (Desktop: lg+) */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary Navigation">
          {/* 1. Home */}
          <Link
            to="/"
            className={`group relative text-xs font-display uppercase tracking-[0.16em] py-1 transition-colors flex items-center gap-1 ${
              isActive('/')
                ? 'text-[#0e0e10] dark:text-white font-bold'
                : 'text-[#2b2b2f]/70 dark:text-[#f8f4ec]/70 hover:text-[#0e0e10] dark:hover:text-white'
            }`}
          >
            <span>Home</span>
            <span
              className={`absolute -bottom-1 left-0 h-[1.5px] bg-[#0e0e10] dark:bg-white transition-all duration-300 ease-editorial ${
                isActive('/') ? 'w-full' : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>

          {/* 2. Portfolio */}
          <Link
            to="/projects"
            className={`group relative text-xs font-display uppercase tracking-[0.16em] py-1 transition-colors flex items-center gap-1 ${
              isActive('/projects') || isActive('/portfolio')
                ? 'text-[#0e0e10] dark:text-white font-bold'
                : 'text-[#2b2b2f]/70 dark:text-[#f8f4ec]/70 hover:text-[#0e0e10] dark:hover:text-white'
            }`}
          >
            <span>Portfolio</span>
            <span
              className={`absolute -bottom-1 left-0 h-[1.5px] bg-[#0e0e10] dark:bg-white transition-all duration-300 ease-editorial ${
                isActive('/projects') || isActive('/portfolio') ? 'w-full' : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>

          {/* 3. Services with Hover Submenu */}
          <div
            className="relative"
            onMouseEnter={handleMouseEnterServices}
            onMouseLeave={handleMouseLeaveServices}
          >
            <Link
              to="/services"
              className={`group relative text-xs font-display uppercase tracking-[0.16em] py-1 transition-colors flex items-center gap-1 cursor-pointer ${
                isServicesActive
                  ? 'text-[#0e0e10] dark:text-white font-bold'
                  : 'text-[#2b2b2f]/70 dark:text-[#f8f4ec]/70 hover:text-[#0e0e10] dark:hover:text-white'
              }`}
            >
              <span>Services</span>
              <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-[#b5532a]' : 'text-zinc-400'}`} />
              <span
                className={`absolute -bottom-1 left-0 h-[1.5px] bg-[#0e0e10] dark:bg-white transition-all duration-300 ease-editorial ${
                  isServicesActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>

            {/* Desktop Services Submenu Dropdown */}
            {servicesDropdownOpen && (
              <div 
                className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-72 sm:w-80 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                onMouseEnter={handleMouseEnterServices}
                onMouseLeave={handleMouseLeaveServices}
              >
                <div className="bg-[#f8f4ec] dark:bg-[#18191e] rounded-2xl shadow-2xl border border-[#2b2b2f]/15 dark:border-white/15 p-3 backdrop-blur-xl">
                  <div className="px-3 py-1.5 border-b border-[#2b2b2f]/10 dark:border-white/10 mb-2 flex items-center justify-between">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#b5532a] font-semibold">
                      Studio Disciplines
                    </span>
                    <span className="text-[9px] font-mono text-[#8a8d91] dark:text-zinc-400">
                      {servicesList.length} Practices
                    </span>
                  </div>

                  <div className="space-y-1">
                    {servicesList.map((service, idx) => {
                      const isCurrent = location.pathname === `/services/${service.slug}`;
                      return (
                        <Link
                          key={idx}
                          to={`/services/${service.slug}`}
                          onClick={() => setServicesDropdownOpen(false)}
                          className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-display tracking-wider transition group ${
                            isCurrent
                              ? 'bg-[#1c1d21] dark:bg-[#b5532a] text-white font-semibold'
                              : 'text-[#2b2b2f] dark:text-[#f8f4ec] hover:bg-black/5 dark:hover:bg-white/5 hover:text-[#b5532a] dark:hover:text-[#b5532a]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className={`w-1.5 h-1.5 rounded-full transition-colors ${
                              isCurrent ? 'bg-[#b5532a]' : 'bg-[#b5532a]/40 group-hover:bg-[#b5532a]'
                            }`} />
                            <span>{service.label}</span>
                          </div>
                          <ChevronRight className="w-3 h-3 text-[#8a8d91] opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                        </Link>
                      );
                    })}
                  </div>

                  {/* All Services link footer */}
                  <div className="mt-2 pt-2 border-t border-[#2b2b2f]/10 dark:border-white/10">
                    <Link
                      to="/services"
                      onClick={() => setServicesDropdownOpen(false)}
                      className="flex items-center justify-between px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider text-[#8a8d91] dark:text-zinc-400 hover:text-[#0e0e10] dark:hover:text-white transition"
                    >
                      <span>Explore All Services Overview</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 4. About the Studio */}
          <Link
            to="/about"
            className={`group relative text-xs font-display uppercase tracking-[0.16em] py-1 transition-colors flex items-center gap-1 ${
              isActive('/about') || isActive('/studio')
                ? 'text-[#0e0e10] dark:text-white font-bold'
                : 'text-[#2b2b2f]/70 dark:text-[#f8f4ec]/70 hover:text-[#0e0e10] dark:hover:text-white'
            }`}
          >
            <span>About the Studio</span>
            <span
              className={`absolute -bottom-1 left-0 h-[1.5px] bg-[#0e0e10] dark:bg-white transition-all duration-300 ease-editorial ${
                isActive('/about') || isActive('/studio') ? 'w-full' : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>

          {/* 5. Contact */}
          <Link
            to="/contact"
            className={`group relative text-xs font-display uppercase tracking-[0.16em] py-1 transition-colors flex items-center gap-1 ${
              isActive('/contact')
                ? 'text-[#0e0e10] dark:text-white font-bold'
                : 'text-[#2b2b2f]/70 dark:text-[#f8f4ec]/70 hover:text-[#0e0e10] dark:hover:text-white'
            }`}
          >
            <span>Contact</span>
            <span
              className={`absolute -bottom-1 left-0 h-[1.5px] bg-[#0e0e10] dark:bg-white transition-all duration-300 ease-editorial ${
                isActive('/contact') ? 'w-full' : 'w-0 group-hover:w-full'
              }`}
            />
          </Link>
        </nav>

        {/* Right: Actions & Login */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">

          {/* Theme Mode Toggle (Moon / Sun) */}
          <button
            type="button"
            onClick={toggleTheme}
            className="group inline-flex items-center justify-center h-8 w-8 rounded-full border border-[#2b2b2f]/20 dark:border-white/20 bg-transparent text-[#2b2b2f] dark:text-[#f8f4ec] hover:border-[#0e0e10] hover:bg-[#0e0e10]/5 dark:hover:border-white/40 dark:hover:bg-white/10 transition-all duration-200 cursor-pointer shrink-0"
            title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-[#2b2b2f] group-hover:-rotate-12 transition-transform duration-300" />
            )}
          </button>

          {/* Login Dropdown Option for Website Login & SAAS Portal */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLoginDropdownOpen(!loginDropdownOpen)}
              className={`group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] sm:text-[11px] font-display uppercase tracking-[0.14em] font-medium transition-all duration-200 cursor-pointer shadow-2xs ${
                loginDropdownOpen
                  ? 'border-[#0e0e10] bg-[#0e0e10] text-white dark:border-[#b5532a] dark:bg-[#b5532a] dark:text-white'
                  : 'border-[#2b2b2f]/20 dark:border-white/20 bg-transparent text-[#2b2b2f] dark:text-[#f8f4ec] hover:border-[#0e0e10] hover:bg-[#0e0e10] hover:text-white dark:hover:border-[#b5532a] dark:hover:bg-[#b5532a] dark:hover:text-white'
              }`}
              title="Select Studio Login Gateway"
            >
              <ShieldCheck className="w-3 h-3 text-[#2b2b2f]/60 dark:text-[#f8f4ec]/70 group-hover:text-white dark:group-hover:text-white transition-colors shrink-0" />
              <span>Login</span>
              <ChevronDown className="w-3 h-3 text-[#2b2b2f]/50 dark:text-[#f8f4ec]/60 group-hover:text-white dark:group-hover:text-white transition-colors" />
            </button>

            {/* Dropdown Menu for Website Login & SAAS Portal */}
            {loginDropdownOpen && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setLoginDropdownOpen(false)} 
                />
                <div className="absolute right-0 mt-2 w-64 bg-[#f8f4ec] dark:bg-[#18191e] rounded-2xl shadow-xl border border-[#2b2b2f]/15 dark:border-white/15 p-2 z-50 animate-fadeIn">
                  <p className="px-3 py-1.5 text-[9px] font-display uppercase tracking-widest text-[#8a8d91] font-semibold border-b border-[#2b2b2f]/10 dark:border-white/10 mb-1">
                    Select Gateway
                  </p>

                  {/* Option 1: Website Login */}
                  <Link
                    to="/login?portal=website_admin"
                    onClick={() => setLoginDropdownOpen(false)}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition group/item"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#b5532a]/10 border border-[#b5532a]/20 flex items-center justify-center text-[#b5532a] shrink-0 mt-0.5 group-hover/item:bg-[#b5532a] group-hover/item:text-white transition">
                      <Globe className="w-3.5 h-3.5" />
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-display font-semibold text-[#0e0e10] dark:text-[#f3efe6] tracking-wide">
                        Website Login
                      </p>
                      <p className="text-[10.5px] text-[#8a8d91] font-light leading-tight">
                        Content, images, &amp; text CMS
                      </p>
                    </div>
                  </Link>

                  {/* Option 2: SAAS Portal */}
                  <Link
                    to="/login?portal=saas_portal"
                    onClick={() => setLoginDropdownOpen(false)}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition group/item"
                  >
                    <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 shrink-0 mt-0.5 group-hover/item:bg-blue-600 group-hover/item:text-white transition">
                      <Building2 className="w-3.5 h-3.5" />
                    </div>
                    <div className="truncate">
                      <p className="text-xs font-display font-semibold text-[#0e0e10] dark:text-[#f3efe6] tracking-wide">
                        Arch Studio (SaaS)
                      </p>
                      <p className="text-[10.5px] text-[#8a8d91] font-light leading-tight">
                        Architecture ERP &amp; Site Logs
                      </p>
                    </div>
                  </Link>
                </div>
              </>
            )}
          </div>

          {/* Start a project Button (Visible on sm+) */}
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#1c1d21] hover:bg-[#0e0e10] text-[#f8f4ec] dark:bg-[#b5532a] dark:hover:bg-[#c75e32] dark:text-white text-[10px] sm:text-[11px] font-display uppercase tracking-[0.14em] font-medium transition-all duration-200 shadow-2xs whitespace-nowrap"
          >
            <span>Start a project</span>
            <ArrowRight className="w-3 h-3" />
          </Link>

          {/* Mobile / Tablet Menu Button (visible below lg) */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden h-8 w-8 sm:h-8.5 sm:w-8.5 rounded-full border border-[#2b2b2f]/20 dark:border-white/20 text-[#2b2b2f] dark:text-[#f8f4ec] flex items-center justify-center cursor-pointer transition hover:bg-[#2b2b2f] hover:text-white dark:hover:bg-[#b5532a] dark:hover:text-white dark:hover:border-[#b5532a] shrink-0 ml-1"
          >
            {mobileMenuOpen ? (
              <X className="w-3.5 h-3.5" />
            ) : (
              <div className="flex flex-col gap-1 w-3.5 items-center">
                <span className="block h-[1.5px] w-3.5 bg-current transition-all" />
                <span className="block h-[1.5px] w-2.5 bg-current transition-all" />
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      <div
        className={`lg:hidden overflow-hidden bg-[#f8f4ec] dark:bg-[#0f1013] border-t border-[#2b2b2f]/10 dark:border-white/10 transition-all duration-300 ease-editorial ${
          mobileMenuOpen ? 'max-h-[640px] opacity-100 py-5 shadow-lg overflow-y-auto' : 'max-h-0 opacity-0 py-0 pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 flex flex-col gap-1">
          {/* 1. Home */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between border-b border-[#2b2b2f]/10 dark:border-white/10 py-2.5 text-xs sm:text-sm font-display uppercase tracking-editorial text-[#2b2b2f] dark:text-[#f8f4ec] hover:text-[#b5532a] transition-colors"
          >
            <span>Home</span>
            <span className="text-[10px] text-[#8a8d91]">↗</span>
          </Link>

          {/* 2. Portfolio */}
          <Link
            to="/projects"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between border-b border-[#2b2b2f]/10 dark:border-white/10 py-2.5 text-xs sm:text-sm font-display uppercase tracking-editorial text-[#2b2b2f] dark:text-[#f8f4ec] hover:text-[#b5532a] transition-colors"
          >
            <span>Portfolio</span>
            <span className="text-[10px] text-[#8a8d91]">↗</span>
          </Link>

          {/* 3. Services with Expandable Submenu Accordion */}
          <div className="border-b border-[#2b2b2f]/10 dark:border-white/10 py-2">
            <div className="flex items-center justify-between py-1">
              <Link
                to="/services"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs sm:text-sm font-display uppercase tracking-editorial text-[#2b2b2f] dark:text-[#f8f4ec] hover:text-[#b5532a] transition-colors"
              >
                Services
              </Link>
              <button
                type="button"
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="p-1 rounded-md text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition cursor-pointer"
                title="Expand Services"
              >
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180 text-[#b5532a]' : ''}`} />
              </button>
            </div>

            {/* Submenu Items List */}
            {mobileServicesOpen && (
              <div className="mt-2 ml-3 pl-3 border-l-2 border-[#b5532a]/30 space-y-2 py-1">
                {servicesList.map((service, idx) => (
                  <Link
                    key={idx}
                    to={`/services/${service.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between text-[11px] sm:text-xs font-display uppercase tracking-wider text-[#2b2b2f]/80 dark:text-[#f8f4ec]/80 hover:text-[#b5532a] py-1 transition-colors"
                  >
                    <span>{service.label}</span>
                    <span className="text-[9px] text-[#8a8d91]">→</span>
                  </Link>
                ))}
                <Link
                  to="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-[10px] font-mono text-[#b5532a] hover:underline pt-1"
                >
                  View All Services Overview →
                </Link>
              </div>
            )}
          </div>

          {/* 4. About the Studio */}
          <Link
            to="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between border-b border-[#2b2b2f]/10 dark:border-white/10 py-2.5 text-xs sm:text-sm font-display uppercase tracking-editorial text-[#2b2b2f] dark:text-[#f8f4ec] hover:text-[#b5532a] transition-colors"
          >
            <span>About the Studio</span>
            <span className="text-[10px] text-[#8a8d91]">↗</span>
          </Link>

          {/* 5. Contact */}
          <Link
            to="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between border-b border-[#2b2b2f]/10 dark:border-white/10 py-2.5 text-xs sm:text-sm font-display uppercase tracking-editorial text-[#2b2b2f] dark:text-[#f8f4ec] hover:text-[#b5532a] transition-colors"
          >
            <span>Contact</span>
            <span className="text-[10px] text-[#8a8d91]">↗</span>
          </Link>

          {/* Mobile Drawer Actions */}
          <div className="mt-4 pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1c1d21] hover:bg-[#0e0e10] text-[#f8f4ec] dark:bg-[#b5532a] dark:hover:bg-[#c75e32] dark:text-white text-xs font-display uppercase tracking-[0.14em] font-medium transition"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <div className="grid grid-cols-2 gap-2 w-full sm:w-auto">
              <Link
                to="/login?portal=website_admin"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full border border-[#2b2b2f]/20 dark:border-white/20 text-[#2b2b2f] dark:text-[#f8f4ec] text-[11px] font-display uppercase tracking-[0.12em] font-medium hover:bg-black/5 dark:hover:bg-white/5"
              >
                <Globe className="w-3 h-3 text-[#b5532a]" />
                <span>Website Login</span>
              </Link>
              <Link
                to="/login?portal=saas_portal"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full border border-[#2b2b2f]/20 dark:border-white/20 text-[#2b2b2f] dark:text-[#f8f4ec] text-[11px] font-display uppercase tracking-[0.12em] font-medium hover:bg-black/5 dark:hover:bg-white/5"
              >
                <Building2 className="w-3 h-3 text-blue-600" />
                <span>Arch Studio</span>
              </Link>
            </div>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-[#2b2b2f]/10 dark:border-white/10 pt-3 text-xs text-[#8a8d91] gap-1">
            <span className="eyebrow">Studio · Mumbai HQ</span>
            <a href="mailto:contact@pratikwani.com" className="text-xs text-[#2b2b2f] dark:text-[#f8f4ec] hover:text-[#b5532a]">
              contact@pratikwani.com
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
