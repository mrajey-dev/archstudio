import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Compass, 
  Menu, 
  X, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight, 
  Search, 
  Smartphone, 
  CheckCircle2, 
  Mail, 
  MapPin, 
  Phone,
  Layers,
  Sparkles,
  Sliders,
  ChevronRight,
  FolderKanban,
  Building2,
  HardHat,
  Award,
  Users
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../common/Logo';
import { PublicNavbar } from '../common/PublicNavbar';

export interface AmbientSlide {
  id: string;
  key: string;
  colorScheme: 'dark' | 'light'; // 'dark' = dark text for light bg; 'light' = white text for dark bg
  bgImage?: string;
  hasPattern?: boolean;
  category?: string;
  title: string;
  subtitle: string;
  features?: { title: string; desc: string }[];
  buttons: { label: string; to: string; primary?: boolean }[];
  floatingImages?: {
    url: string;
    alt: string;
    className: string;
    style?: React.CSSProperties;
  }[];
  locations?: {
    city: string;
    address: string;
    phone: string;
    email: string;
  }[];
}

const AMBIENT_SLIDES: AmbientSlide[] = [
  // Slide 1: Hero Showcase
  {
    id: 'slide-1',
    key: '01',
    colorScheme: 'dark',
    bgImage: 'https://ambient.qodeinteractive.com/wp-content/uploads/2017/02/first-slide.jpg',
    title: 'Distinctive designs for distinctive interiors',
    subtitle: 'We sculpt timeless residences, bespoke luxury villas, and sustainable bioclimatic workplaces engineered with Italian craftsmanship.',
    buttons: [
      { label: 'VIEW FEATURES', to: '/services', primary: false },
      { label: 'EXPLORE WORKS', to: '/projects', primary: true },
    ]
  },
  // Slide 2: Always Creative
  {
    id: 'slide-2',
    key: '02',
    colorScheme: 'light',
    bgImage: 'https://ambient.qodeinteractive.com/wp-content/uploads/2017/02/second-slide.jpg',
    title: 'Always creative',
    subtitle: 'Every benchmark residence begins with deep topographical microclimate studies, double-height cantilever courtyards, and tactile authenticity.',
    buttons: [
      { label: 'VIEW FEATURES', to: '/about', primary: false },
      { label: 'CLIENT LIVE TRACKING', to: '/project/track/PRJ-2026-001', primary: true },
    ],
    floatingImages: [
      {
        url: 'https://ambient.qodeinteractive.com/wp-content/uploads/2017/02/ipad1.png',
        alt: 'Architectural tablet presentation',
        className: 'w-72 sm:w-96 md:w-[480px] drop-shadow-2xl transform hover:scale-105 transition-transform duration-700'
      },
      {
        url: 'https://ambient.qodeinteractive.com/wp-content/uploads/2017/02/pen-vs.png',
        alt: 'Architect stylus',
        className: 'w-24 sm:w-32 absolute -bottom-6 -left-8 drop-shadow-xl'
      }
    ]
  },
  // Slide 3: Some essential info
  {
    id: 'slide-3',
    key: '03',
    colorScheme: 'dark',
    hasPattern: true,
    title: 'Some essential info',
    subtitle: 'A multi-disciplinary studio integrating bioclimatic architecture, post-tensioned engineering, and turnkey construction governance.',
    features: [
      { title: 'What we do', desc: 'Concept architecture, structural BIM modeling, bespoke millwork, and turnkey execution under strict ISO 9001 audits.' },
      { title: "We're already there", desc: 'Delivering luxury private estates across Mumbai, Hyderabad, Bengaluru, and international sites.' },
      { title: 'The company you keep', desc: 'Over 28 national architectural honors and partnerships with leading South Asian developers.' },
      { title: 'Turnkey certainty', desc: 'Transparent milestone billing with live client tracking and zero contractor disputes.' },
    ],
    buttons: [
      { label: 'VIEW STUDIO DISCIPLINES', to: '/services', primary: true }
    ],
    floatingImages: [
      {
        url: 'https://ambient.qodeinteractive.com/wp-content/uploads/2017/02/arm-chair-1.png',
        alt: 'Bespoke Lounge Chair',
        className: 'w-64 sm:w-80 md:w-[440px] drop-shadow-2xl'
      }
    ]
  },
  // Slide 4: Style your space
  {
    id: 'slide-4',
    key: '04',
    colorScheme: 'dark',
    hasPattern: true,
    title: 'Style your space.',
    subtitle: 'Directly quarrying bookmatched Italian Carrara marbles, hand-carved basalt stone, and seasoning genuine Burma teakwood in dedicated kilns.',
    buttons: [
      { label: 'VIEW FEATURES', to: '/projects', primary: false },
      { label: 'COMMISSION RESIDENCE', to: '/contact', primary: true }
    ],
    floatingImages: [
      {
        url: 'https://ambient.qodeinteractive.com/wp-content/uploads/2017/02/sofa-1.png',
        alt: 'Luxury Curved Sofa',
        className: 'w-80 sm:w-[450px] md:w-[560px] drop-shadow-2xl'
      }
    ]
  },
  // Slide 5: Join the newsletter / discovery
  {
    id: 'slide-5',
    key: '05',
    colorScheme: 'dark',
    hasPattern: true,
    title: 'Join the journal',
    subtitle: 'To receive our best monthly architectural monographs, structural innovations, and interior design case studies directly from our studio.',
    buttons: [
      { label: 'READ ARCHITECTURAL JOURNAL', to: '/blog', primary: true }
    ],
    floatingImages: [
      {
        url: 'https://ambient.qodeinteractive.com/wp-content/uploads/2017/02/chair2.png',
        alt: 'Minimalist Dining Chair',
        className: 'w-48 sm:w-64 md:w-80 drop-shadow-2xl'
      },
      {
        url: 'https://ambient.qodeinteractive.com/wp-content/uploads/2017/02/phone.png',
        alt: 'Mobile tracking portal',
        className: 'w-32 sm:w-44 absolute -bottom-8 -right-6 drop-shadow-2xl'
      }
    ]
  },
  // Slide 6: Let's create something together!
  {
    id: 'slide-6',
    key: '06',
    colorScheme: 'light',
    bgImage: 'https://ambient.qodeinteractive.com/wp-content/uploads/2017/02/last.jpg',
    title: "Let's create something together!",
    subtitle: 'Meet our studio partners in Mumbai, Hyderabad, Bengaluru, or Delhi to initiate an architectural commission.',
    buttons: [
      { label: 'COMMISSION A PROJECT', to: '/contact', primary: true },
      { label: 'STAFF & ADMIN ERP', to: '/admin/dashboard', primary: false }
    ],
    locations: [
      {
        city: 'Mumbai',
        address: 'Pratik Wani House, 8th Floor, BKC, Bandra 400051',
        phone: '+91 (022) 4890 2200',
        email: 'mumbai@pratikwani.com'
      },
      {
        city: 'Hyderabad',
        address: 'Plot 44, Road No. 36, Jubilee Hills 500033',
        phone: '+91 98201 44521',
        email: 'hyderabad@pratikwani.com'
      },
      {
        city: 'Bengaluru',
        address: 'Lavelle Road, Shanthala Nagar 560001',
        phone: '+91 98450 11234',
        email: 'bengaluru@pratikwani.com'
      },
      {
        city: 'New Delhi',
        address: 'DLF Phase 5, Golf Course Road 122002',
        phone: '+91 99100 88210',
        email: 'delhi@pratikwani.com'
      }
    ]
  }
];

export const AmbientVerticalSlider: React.FC<{ onToggleClassic?: () => void }> = ({ onToggleClassic }) => {
  const navigate = useNavigate();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSent, setNewsletterSent] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef<number>(0);
  const lastScrollTime = useRef<number>(0);

  const totalSlides = AMBIENT_SLIDES.length;
  const currentSlide = AMBIENT_SLIDES[currentIdx];

  const goToSlide = useCallback((index: number) => {
    if (index < 0 || index >= totalSlides || isAnimating) return;
    setIsAnimating(true);
    setCurrentIdx(index);
    setTimeout(() => {
      setIsAnimating(false);
    }, 900); // 900ms matches transition duration
  }, [totalSlides, isAnimating]);

  const nextSlide = useCallback(() => {
    if (currentIdx < totalSlides - 1) {
      goToSlide(currentIdx + 1);
    }
  }, [currentIdx, totalSlides, goToSlide]);

  const prevSlide = useCallback(() => {
    if (currentIdx > 0) {
      goToSlide(currentIdx - 1);
    }
  }, [currentIdx, goToSlide]);

  // Handle Wheel Scroll with Cooldown (DO NOT block wheel if menu or search is open)
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // If modal menu or search is open, let the user scroll inside the modal!
      if (document.body.classList.contains('menu-modal-open')) return;

      e.preventDefault();

      const now = Date.now();
      if (now - lastScrollTime.current < 850) return; // Throttled scroll
      lastScrollTime.current = now;

      if (e.deltaY > 20) {
        nextSlide();
      } else if (e.deltaY < -20) {
        prevSlide();
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
      }
    };
  }, [nextSlide, prevSlide]);

  // Handle Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.body.classList.contains('menu-modal-open')) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'Space') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Handle Touch Gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    if (document.body.classList.contains('menu-modal-open')) return;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (document.body.classList.contains('menu-modal-open')) return;
    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchStartY.current - touchEndY;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSent(true);
    setTimeout(() => {
      setNewsletterSent(false);
      setNewsletterEmail('');
    }, 3500);
  };

  // Determine header color styles based on current slide colorScheme
  const isDarkTheme = currentSlide.colorScheme === 'dark';
  const textColorClass = isDarkTheme ? 'text-[#373737]' : 'text-white';
  const mutedTextColorClass = isDarkTheme ? 'text-[#808285]' : 'text-slate-300';
  const headerBorderClass = isDarkTheme ? 'border-black/10' : 'border-white/20';

  return (
    <div 
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-screen overflow-hidden select-none font-sans bg-[#f7f6f2]"
      style={{
        backgroundImage: 'url(https://ambient.qodeinteractive.com/wp-content/uploads/2017/03/patern-ambient.png)',
        backgroundRepeat: 'repeat'
      }}
    >
      {/* ============================================================ */}
      {/* 1. MASTER UNIFIED NAVBAR (Adaptive Contrast Mode)            */}
      {/* ============================================================ */}
      <PublicNavbar
        variant="slider"
        isDarkTheme={isDarkTheme}
        onToggleClassic={onToggleClassic}
        onGoToSlide={goToSlide}
      />

      {/* ============================================================ */}
      {/* 2. RIGHT-SIDE VERTICAL BULLETS NAVIGATION (Ambient Style)    */}
      {/* ============================================================ */}
      <div className="fixed right-6 sm:right-10 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-5">
        {AMBIENT_SLIDES.map((slide, idx) => {
          const isActive = currentIdx === idx;
          return (
            <button
              key={slide.id}
              onClick={() => goToSlide(idx)}
              className="group relative flex items-center justify-center p-1.5 cursor-pointer outline-none"
              title={`Slide ${idx + 1}`}
            >
              {/* Tooltip slide number */}
              <span className={`absolute right-7 text-[10px] font-mono tracking-wider transition-all duration-300 opacity-0 group-hover:opacity-100 uppercase pointer-events-none ${textColorClass}`}>
                0{idx + 1}
              </span>

              {/* Bullet circle with outer pulse ring */}
              <div className="relative flex items-center justify-center">
                <span 
                  className={`w-2 h-2 rounded-full transition-all duration-500 ${
                    isActive 
                      ? (isDarkTheme ? 'bg-[#373737] scale-125' : 'bg-white scale-125') 
                      : (isDarkTheme ? 'bg-[#373737]/35 group-hover:bg-[#373737]' : 'bg-white/40 group-hover:bg-white')
                  }`} 
                />
                {isActive && (
                  <span 
                    className={`absolute w-5 h-5 rounded-full border transition-all duration-500 animate-ping opacity-75 ${
                      isDarkTheme ? 'border-[#373737]' : 'border-white'
                    }`} 
                  />
                )}
                {isActive && (
                  <span 
                    className={`absolute w-5 h-5 rounded-full border transition-all duration-500 ${
                      isDarkTheme ? 'border-[#373737]' : 'border-white'
                    }`} 
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* ============================================================ */}
      {/* 3. BOTTOM SCROLL INDICATOR & SLIDE COUNTER                   */}
      {/* ============================================================ */}
      <div className="fixed bottom-8 left-0 right-0 z-30 px-6 sm:px-12 flex items-center justify-between pointer-events-none">
        {/* Left: Slide Counter (01 / 06) */}
        <div className={`pointer-events-auto flex items-baseline gap-1 font-mono text-xs tracking-widest ${textColorClass}`}>
          <span className="font-bold text-base">0{currentIdx + 1}</span>
          <span className="opacity-40">/</span>
          <span className="opacity-60">0{totalSlides}</span>
        </div>

        {/* Center: Ambient Scroll Prompt */}
        <button
          onClick={nextSlide}
          className={`pointer-events-auto flex flex-col items-center gap-1.5 transition-all hover:translate-y-1 cursor-pointer ${textColorClass}`}
        >
          <span className="text-[9px] uppercase tracking-[0.3em] font-semibold">Scroll</span>
          <div className={`w-0.5 h-6 rounded-full overflow-hidden ${isDarkTheme ? 'bg-black/15' : 'bg-white/20'}`}>
            <div className={`w-full h-1/2 rounded-full animate-bounce ${isDarkTheme ? 'bg-[#373737]' : 'bg-white'}`} />
          </div>
        </button>

        {/* Right: Next / Prev Arrows */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={prevSlide}
            disabled={currentIdx === 0}
            className={`p-2 rounded-full border transition-opacity cursor-pointer ${headerBorderClass} ${textColorClass} ${currentIdx === 0 ? 'opacity-20 cursor-not-allowed' : 'hover:opacity-70'}`}
          >
            <ChevronUp className="w-4 h-4" />
          </button>
          <button
            onClick={nextSlide}
            disabled={currentIdx === totalSlides - 1}
            className={`p-2 rounded-full border transition-opacity cursor-pointer ${headerBorderClass} ${textColorClass} ${currentIdx === totalSlides - 1 ? 'opacity-20 cursor-not-allowed' : 'hover:opacity-70'}`}
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 4. VERTICAL SLIDER CONTAINER (900ms cubic-bezier transition) */}
      {/* ============================================================ */}
      <div 
        className="w-full h-full transition-transform duration-900 ease-[cubic-bezier(0.65,0,0.35,1)]"
        style={{ transform: `translateY(-${currentIdx * 100}vh)` }}
      >
        {AMBIENT_SLIDES.map((slide, idx) => {
          const isActive = currentIdx === idx;

          return (
            <section
              key={slide.id}
              className="relative w-full h-screen overflow-hidden flex items-center justify-center px-6 sm:px-12 lg:px-20"
            >
              {/* Slide Background Image */}
              {slide.bgImage && (
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={slide.bgImage}
                    alt={slide.title}
                    className={`w-full h-full object-cover transition-transform duration-1000 ${isActive ? 'scale-100' : 'scale-105'}`}
                  />
                  {/* Subtle darkening vignette on dark images */}
                  {slide.colorScheme === 'light' && (
                    <div className="absolute inset-0 bg-black/40" />
                  )}
                </div>
              )}

              {/* Pattern Texture on Light Slides */}
              {slide.hasPattern && (
                <div 
                  className="absolute inset-0 z-0 pointer-events-none opacity-80"
                  style={{
                    backgroundImage: 'url(https://ambient.qodeinteractive.com/wp-content/uploads/2017/03/patern-ambient.png)',
                    backgroundRepeat: 'repeat'
                  }}
                />
              )}

              {/* Slide Content Layer */}
              <div className="relative z-10 max-w-6xl w-full mx-auto">
                {/* ---------------- SLIDE 1 LAYOUT: CENTER HERO ---------------- */}
                {idx === 0 && (
                  <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h1 
                      className={`text-4xl sm:text-6xl md:text-7xl lg:text-[80px] font-light tracking-tight leading-[1.08] transition-all duration-700 delay-200 ${textColorClass} ${
                        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                      }`}
                      style={{ fontFamily: '"Titillium Web", sans-serif' }}
                    >
                      {slide.title}
                    </h1>

                    <p 
                      className={`text-base sm:text-xl font-light max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-350 ${mutedTextColorClass} ${
                        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                      }`}
                    >
                      {slide.subtitle}
                    </p>

                    <div 
                      className={`flex flex-wrap items-center justify-center gap-5 pt-4 transition-all duration-700 delay-500 ${
                        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                      }`}
                    >
                      {slide.buttons.map((btn, bIdx) => (
                        <Link
                          key={bIdx}
                          to={btn.to}
                          className={`px-8 py-3.5 rounded-none text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 border ${
                            btn.primary
                              ? 'bg-[#373737] text-white border-[#373737] hover:bg-amber-600 hover:border-amber-600'
                              : 'bg-transparent text-[#373737] border-[#7a7675] hover:bg-[#373737] hover:text-white'
                          }`}
                        >
                          {btn.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* ---------------- SLIDE 2 LAYOUT: SPLIT WITH CUTOUT ---------------- */}
                {idx === 1 && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                      <h2 
                        className={`text-4xl sm:text-6xl md:text-7xl font-light tracking-tight leading-none transition-all duration-700 delay-200 text-white ${
                          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                        }`}
                        style={{ fontFamily: '"Titillium Web", sans-serif' }}
                      >
                        {slide.title}
                      </h2>

                      <p 
                        className={`text-sm sm:text-base font-light text-slate-200 max-w-lg leading-relaxed transition-all duration-700 delay-350 ${
                          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                      >
                        {slide.subtitle}
                      </p>

                      <div 
                        className={`flex flex-wrap gap-4 pt-4 transition-all duration-700 delay-500 ${
                          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                        }`}
                      >
                        {slide.buttons.map((btn, bIdx) => (
                          <Link
                            key={bIdx}
                            to={btn.to}
                            className={`px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 border ${
                              btn.primary
                                ? 'bg-amber-500 text-slate-950 border-amber-500 hover:bg-amber-400 font-bold'
                                : 'bg-transparent text-white border-white/60 hover:bg-white hover:text-slate-950'
                            }`}
                          >
                            {btn.label}
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Floating Render / iPad Cutout */}
                    <div 
                      className={`relative flex justify-center items-center transition-all duration-1000 delay-400 ${
                        isActive ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-16 scale-95'
                      }`}
                    >
                      {slide.floatingImages?.map((img, iIdx) => (
                        <img
                          key={iIdx}
                          src={img.url}
                          alt={img.alt}
                          className={img.className}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* ---------------- SLIDE 3 LAYOUT: EDITORIAL 4-GRID ---------------- */}
                {idx === 2 && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    {/* Left: Floating Armchair Cutout */}
                    <div 
                      className={`lg:col-span-5 flex justify-center transition-all duration-1000 delay-300 ${
                        isActive ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-16 scale-95'
                      }`}
                    >
                      {slide.floatingImages?.map((img, iIdx) => (
                        <img
                          key={iIdx}
                          src={img.url}
                          alt={img.alt}
                          className={img.className}
                        />
                      ))}
                    </div>

                    {/* Right: Editorial & 4 Blocks */}
                    <div className="lg:col-span-7 space-y-6">
                      <div>
                        <h2 
                          className={`text-3xl sm:text-5xl font-light tracking-tight text-[#373737] transition-all duration-700 delay-200 ${
                            isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                          }`}
                          style={{ fontFamily: '"Titillium Web", sans-serif' }}
                        >
                          {slide.title}
                        </h2>
                        <p 
                          className={`text-xs sm:text-sm font-light text-[#808285] mt-2 transition-all duration-700 delay-300 ${
                            isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                          }`}
                        >
                          {slide.subtitle}
                        </p>
                      </div>

                      {/* 4 Feature Columns */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        {slide.features?.map((feat, fIdx) => (
                          <div 
                            key={fIdx} 
                            className={`p-3 bg-white/70 backdrop-blur-xs rounded-xl border border-slate-200/80 transition-all duration-700 ${
                              isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                            }`}
                            style={{ transitionDelay: `${400 + fIdx * 80}ms` }}
                          >
                            <h4 className="text-xs font-bold uppercase tracking-wider text-[#373737]">
                              {feat.title}
                            </h4>
                            <p className="text-[11px] text-[#808285] leading-relaxed mt-1 font-light">
                              {feat.desc}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div 
                        className={`pt-2 transition-all duration-700 delay-600 ${
                          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                      >
                        <Link
                          to="/services"
                          className="inline-block px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] bg-[#373737] text-white hover:bg-amber-600 transition-colors"
                        >
                          VIEW STUDIO DISCIPLINES
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {/* ---------------- SLIDE 4 LAYOUT: STYLE YOUR SPACE ---------------- */}
                {idx === 3 && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-6 space-y-6">
                      <h2 
                        className={`text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-[#373737] transition-all duration-700 delay-200 ${
                          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                        style={{ fontFamily: '"Titillium Web", sans-serif' }}
                      >
                        {slide.title}
                      </h2>

                      <p 
                        className={`text-sm sm:text-base font-light text-[#808285] max-w-lg leading-relaxed transition-all duration-700 delay-350 ${
                          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                        }`}
                      >
                        {slide.subtitle}
                      </p>

                      <div 
                        className={`flex flex-wrap gap-4 pt-4 transition-all duration-700 delay-500 ${
                          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                      >
                        {slide.buttons.map((btn, bIdx) => (
                          <Link
                            key={bIdx}
                            to={btn.to}
                            className={`px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 border ${
                              btn.primary
                                ? 'bg-[#373737] text-white border-[#373737] hover:bg-amber-600 hover:border-amber-600'
                                : 'bg-transparent text-[#373737] border-[#7a7675] hover:bg-[#373737] hover:text-white'
                            }`}
                          >
                            {btn.label}
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Right: Floating Sofa Cutout */}
                    <div 
                      className={`lg:col-span-6 flex justify-center transition-all duration-1000 delay-300 ${
                        isActive ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-20 scale-90'
                      }`}
                    >
                      {slide.floatingImages?.map((img, iIdx) => (
                        <img
                          key={iIdx}
                          src={img.url}
                          alt={img.alt}
                          className={img.className}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* ---------------- SLIDE 5 LAYOUT: NEWSLETTER & DIAGRAMS ---------------- */}
                {idx === 4 && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    {/* Left: Floating Chair & Phone */}
                    <div 
                      className={`lg:col-span-5 relative flex justify-center transition-all duration-1000 delay-300 ${
                        isActive ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-16 scale-95'
                      }`}
                    >
                      {slide.floatingImages?.map((img, iIdx) => (
                        <img
                          key={iIdx}
                          src={img.url}
                          alt={img.alt}
                          className={img.className}
                        />
                      ))}
                    </div>

                    {/* Right: Newsletter Signup & Journal */}
                    <div className="lg:col-span-7 space-y-6">
                      <h2 
                        className={`text-4xl sm:text-6xl font-light tracking-tight text-[#373737] transition-all duration-700 delay-200 ${
                          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                        }`}
                        style={{ fontFamily: '"Titillium Web", sans-serif' }}
                      >
                        {slide.title}
                      </h2>

                      <p 
                        className={`text-sm sm:text-base font-light text-[#808285] max-w-lg leading-relaxed transition-all duration-700 delay-350 ${
                          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                        }`}
                      >
                        {slide.subtitle}
                      </p>

                      {/* Interactive Minimalist Email Form */}
                      <div 
                        className={`transition-all duration-700 delay-500 max-w-md ${
                          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                      >
                        {newsletterSent ? (
                          <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-lg flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>Thank you. You have been subscribed to the architectural journal.</span>
                          </div>
                        ) : (
                          <form onSubmit={handleNewsletterSubmit} className="flex border-b border-[#373737] pb-2">
                            <input
                              type="email"
                              required
                              value={newsletterEmail}
                              onChange={e => setNewsletterEmail(e.target.value)}
                              placeholder="YOUR EMAIL ADDRESS"
                              className="w-full bg-transparent text-xs uppercase tracking-widest text-[#373737] placeholder-[#808285] outline-none"
                            />
                            <button
                              type="submit"
                              className="px-3 text-xs font-bold uppercase tracking-wider text-[#373737] hover:text-amber-600 transition-colors cursor-pointer"
                            >
                              Subscribe
                            </button>
                          </form>
                        )}
                      </div>

                      <div 
                        className={`pt-2 transition-all duration-700 delay-600 ${
                          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                      >
                        <Link
                          to="/blog"
                          className="inline-block px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] bg-[#373737] text-white hover:bg-amber-600 transition-colors"
                        >
                          EXPLORE ESSAYS & JOURNAL
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {/* ---------------- SLIDE 6 LAYOUT: GLOBAL STUDIOS & CONTACT ---------------- */}
                {idx === 5 && (
                  <div className="space-y-10 text-white">
                    <div className="space-y-3">
                      <h2 
                        className={`text-4xl sm:text-6xl md:text-7xl font-light tracking-tight transition-all duration-700 delay-200 text-white ${
                          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                        style={{ fontFamily: '"Titillium Web", sans-serif' }}
                      >
                        {slide.title}
                      </h2>
                      <p 
                        className={`text-sm sm:text-base font-light text-slate-300 max-w-xl transition-all duration-700 delay-350 ${
                          isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                        }`}
                      >
                        {slide.subtitle}
                      </p>
                    </div>

                    {/* 4 Studio Locations Columns (Ambient Contact Format) */}
                    <div 
                      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700 delay-450 ${
                        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                      }`}
                    >
                      {slide.locations?.map((loc, lIdx) => (
                        <div key={lIdx} className="space-y-2 border-l border-white/20 pl-4">
                          <h4 className="text-lg font-light tracking-wider text-white" style={{ fontFamily: '"Titillium Web", sans-serif' }}>
                            {loc.city}
                          </h4>
                          <p className="text-xs text-slate-300 font-light leading-relaxed">
                            {loc.address}
                          </p>
                          <p className="text-xs text-amber-300 font-mono">
                            {loc.phone}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Buttons & Direct Links */}
                    <div 
                      className={`flex flex-wrap gap-4 pt-4 transition-all duration-700 delay-600 ${
                        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                      }`}
                    >
                      <Link
                        to="/contact"
                        className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-[0.2em] transition-colors"
                      >
                        Commission A Project
                      </Link>
                      <Link
                        to="/admin/dashboard"
                        className="px-8 py-3.5 bg-white/10 hover:bg-white text-white hover:text-slate-950 font-semibold text-xs uppercase tracking-[0.2em] transition-colors border border-white/30 backdrop-blur-xs"
                      >
                        Enter Staff & Admin ERP
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
