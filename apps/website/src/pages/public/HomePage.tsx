import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  Smartphone, 
  ShieldCheck, 
  Check, 
  MapPin, 
  Calendar,
  Layers,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

// High-resolution architectural photography matching Spacelume's refined aesthetic
const HERO_VISUAL = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85';
const MANIFESTO_IMG = 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80';
const PORTRAIT_IMG = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80';

const DISCIPLINES = [
  {
    num: '01',
    title: 'Architecture',
    desc: 'Homes, cultural institutions, and commercial buildings designed to outlast the brief. Respecting topography and microclimates.',
    types: 'Residential · Cultural · Workplaces · Masterplanning',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
  },
  {
    num: '02',
    title: 'Interiors',
    desc: 'Spatial choreography, bespoke joinery, and tactile warmth. We design interiors that quiet the mind and celebrate authentic materiality.',
    types: 'Penthouses · Luxury Apartments · Boutiques · Executive Suites',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80'
  },
  {
    num: '03',
    title: 'Landscape',
    desc: 'Biophilic courtyards, reflection pools, and native flora that blur the boundary between indoors and the natural world.',
    types: 'Courtyard Gardens · Terrace Sanctuaries · Water Features',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
  },
  {
    num: '04',
    title: 'Turnkey EPC',
    desc: 'Single-point accountability from foundation to final drapery. Structural engineering, site supervision, and milestone transparency.',
    types: 'Design-Build · Project Management · On-Site Audits',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80'
  }
];

const RECENT_ROOMS = [
  {
    id: 'PRJ-2026-001',
    title: 'Eminence Coastal Villa',
    num: '01',
    category: 'Architecture & Turnkey',
    year: '2025',
    location: 'Alibaug Coast, Mumbai',
    area: '4,800 sq.ft',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'PRJ-2026-002',
    title: 'Pristine Avenue Pavilion',
    num: '02',
    category: 'Architecture',
    year: '2025',
    location: 'Jubilee Hills, Hyderabad',
    area: '6,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'PRJ-2026-003',
    title: 'Kuwait Royal Residence',
    num: '03',
    category: 'Interior Architecture',
    year: '2024',
    location: 'Kuwait City, Gulf',
    area: '8,500 sq.ft',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'PRJ-2026-004',
    title: 'Worli Sky Penthouse',
    num: '04',
    category: 'Luxury Interior',
    year: '2024',
    location: 'Worli Sea Face, Mumbai',
    area: '3,800 sq.ft',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'PRJ-2026-005',
    title: 'Basalt Courtyard Estate',
    num: '05',
    category: 'Landscape & Villa',
    year: '2024',
    location: 'Lavelle Road, Bengaluru',
    area: '7,400 sq.ft',
    image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 'PRJ-2026-006',
    title: 'Mahagun Mazzaria Duplex',
    num: '06',
    category: 'Interior Design',
    year: '2024',
    location: 'Sector 128, Noida',
    area: '5,200 sq.ft',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80'
  }
];

const MATERIAL_SWATCHES = [
  {
    id: '01',
    name: 'Travertine Tivoli',
    origin: 'Tivoli, Italy',
    finish: 'Vein-Cut Unfilled Honed',
    specCode: 'SPEC-TRV-01',
    gradient: 'linear-gradient(135deg, #EFE3CC 0%, #E1D2B3 45%, #C9B894 100%)',
    accentColor: '#C9B894',
    image: 'https://images.unsplash.com/photo-1597200381847-30ec200eeb9a?auto=format&fit=crop&w=1200&q=85',
    application: 'Living room floor plates & bathroom slabs',
    description: 'Vein-cut Italian travertine unfilled for subtle texture, offering warm thermal mass and natural acoustic dampening.',
    attributes: ['Thermal Mass', 'Acoustic Dampening', 'Matte Honed']
  },
  {
    id: '02',
    name: 'European Oak',
    origin: 'Bordeaux, France',
    finish: 'Quarter-Sawn Matte Hardwax',
    specCode: 'SPEC-OAK-02',
    gradient: 'linear-gradient(135deg, #C28C57 0%, #A87648 40%, #7A5430 100%)',
    accentColor: '#A87648',
    image: 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=1200&q=80',
    application: 'Cantilever stairs & bespoke wall panelling',
    description: 'Quarter-sawn solid French oak treated with matte hardwax oil to preserve tactile grain and natural timber scent.',
    attributes: ['Quarter-Sawn', 'Solid Core', 'Tactile Grain']
  },
  {
    id: '03',
    name: 'Antique Brass',
    origin: 'Jaipur, India',
    finish: 'Hand-Patinated Living Alloy',
    specCode: 'SPEC-BRS-03',
    gradient: 'linear-gradient(135deg, #D4AF37 0%, #B8860B 50%, #8B6508 100%)',
    accentColor: '#B8860B',
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80',
    application: 'Hardware, cabinet pulls & custom luminaires',
    description: 'Hand-patinated solid brass crafted in Jaipur that ages gracefully over decades, developing a rich living patina.',
    attributes: ['Living Patina', 'Solid Brass Alloy', 'Hand-Crafted']
  },
  {
    id: '04',
    name: 'Lime Plaster',
    origin: 'Provence, France',
    finish: 'Slaked Venetian Stucco',
    specCode: 'SPEC-LME-04',
    gradient: 'linear-gradient(135deg, #E8E5DD 0%, #DAD6CC 50%, #C4BFB2 100%)',
    accentColor: '#DAD6CC',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80',
    application: 'Seamless wall surfaces & curved ceilings',
    description: 'Natural slaked lime and crushed marble dust, breathable and moisture-regulating, catching sunlight with velvety softness.',
    attributes: ['Zero VOC', 'Breathable Stucco', 'Sunlight Diffusing']
  },
  {
    id: '05',
    name: 'Belgian Linen',
    origin: 'Kortrijk, Belgium',
    finish: 'Heavyweight Slub Weave',
    specCode: 'SPEC-LIN-05',
    gradient: 'linear-gradient(135deg, #D9D2C3 0%, #C7BEAD 50%, #B2A895 100%)',
    accentColor: '#C7BEAD',
    image: 'https://images.unsplash.com/photo-1584589167171-541ce45f1eea?auto=format&fit=crop&w=1200&q=80',
    application: 'Acoustic drapery & low-profile upholstery',
    description: 'Heavyweight organic linen that falls in deep sculptural folds, diffusing harsh glare into calm ambient light.',
    attributes: ['100% Organic Linen', 'Deep Sculptural Fold', 'Glare Softening']
  },
  {
    id: '06',
    name: 'Black Basalt',
    origin: 'Warangal, India',
    finish: 'Flamed & Brushed Volcanic',
    specCode: 'SPEC-BST-06',
    gradient: 'linear-gradient(135deg, #4A4E53 0%, #2D3136 50%, #171A1D 100%)',
    accentColor: '#2D3136',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    application: 'Water courtyards & exterior colonnades',
    description: 'Volcanic basalt with flamed and brushed finish, remaining cool under intense sun and darkening beautifully when kissed by water.',
    attributes: ['Volcanic Rock', 'Slip Resistant', 'Water Lustre']
  }
];

const SECTIONS_CAD = [
  {
    id: '01',
    title: 'Sheet 01 — Cross Section A-A',
    desc: 'Showing passive north-light courtyards, thermal ventilation stack, and subterranean wine cellar.',
    svgType: 'villa'
  },
  {
    id: '02',
    title: 'Sheet 02 — Longitudinal Section B-B',
    desc: 'Demonstrating double-skin louver facade, cantilever infinity terrace, and 14ft living volume.',
    svgType: 'pavilion'
  },
  {
    id: '03',
    title: 'Sheet 03 — Detailed Wall Assembly',
    desc: 'Full 1:20 joinery detail showing travertine clip system, recessed drainage, and shadow reveals.',
    svgType: 'detail'
  }
];

export const HomePage: React.FC = () => {
  const { addCustomer, addContactInquiry, websiteCMS } = useApp();
  const hero = websiteCMS?.hero;
  const branding = websiteCMS?.branding;
  const stats = websiteCMS?.companyStats;
  const about = websiteCMS?.about;
  const processSteps = websiteCMS?.processSteps;

  const disciplinesList = websiteCMS?.services && websiteCMS.services.length > 0
    ? websiteCMS.services.map((s, idx) => ({
        num: `0${idx + 1}`,
        title: s.title,
        desc: s.shortDesc,
        types: s.deliverables ? s.deliverables.slice(0, 3).join(' · ') : 'Architectural Deliverables',
        image: s.featuredImage || HERO_VISUAL,
        slug: s.slug || s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      }))
    : DISCIPLINES;

  const recentWorksList = websiteCMS?.portfolio && websiteCMS.portfolio.length > 0
    ? websiteCMS.portfolio.map((p, idx) => ({
        id: p.id,
        title: p.title,
        num: `0${idx + 1}`,
        category: p.category,
        year: p.completionYear,
        location: p.location,
        area: p.areaSqFt,
        image: p.coverImage
      }))
    : RECENT_ROOMS;

  // Material Library State
  const [selectedMaterial, setSelectedMaterial] = useState(0);

  // Section drawing sheet state
  const [activeSheet, setActiveSheet] = useState(0);

  // Inquiry Form State
  const [inqName, setInqName] = useState('');
  const [inqPhone, setInqPhone] = useState('');
  const [inqEmail, setInqEmail] = useState('');
  const [inqType, setInqType] = useState('Luxury Residential Architecture');
  const [inqCity, setInqCity] = useState('Mumbai');
  const [inqMsg, setInqMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inqName) return;

    // 1. Record in dedicated Contact Form Submissions for Website Admin
    addContactInquiry({
      fullName: inqName,
      phone: inqPhone || '+91 98000 00000',
      email: inqEmail || 'lead@pratikwani.com',
      city: inqCity,
      projectType: inqType,
      budget: 'Consultation Request',
      message: inqMsg || 'Project consultation inquiry from homepage form.',
      source: 'Home Page'
    });

    // 2. Also record in CRM Customers directory
    addCustomer({
      fullName: inqName,
      mobileNumber: inqPhone || '+91 98000 00000',
      email: inqEmail || 'lead@pratikwani.com',
      address: inqCity,
      projectLocation: inqCity,
      customerRequirements: `${inqType}: ${inqMsg || 'Website project inquiry'}`,
      status: 'Lead',
      inquiryDate: new Date().toISOString().substring(0, 10),
      profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setInqName('');
      setInqPhone('');
      setInqEmail('');
      setInqMsg('');
    }, 4500);
  };

  return (
    <div className="bg-[#f8f4ec] text-[#2b2b2f] min-h-screen w-full max-w-full overflow-x-hidden">

      {/* ==================== SECTION 1: HERO STUDIO NOTE ==================== */}
      <section className="relative overflow-hidden bg-[#f8f4ec] text-[#2b2b2f] pt-4 sm:pt-10 pb-12 sm:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Hero Typography & CTA */}
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-7 lg:col-span-8 space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#b5532a]/10 border border-[#b5532a]/20 text-[#b5532a] text-[10px] sm:text-xs font-display uppercase tracking-widest font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#b5532a] animate-pulse" />
                <span>{hero?.eyebrow || 'Designing Beyond Dimensions'}</span>
              </div>
              
              <h1 className="h-display text-4xl xs:text-5xl sm:text-6xl lg:text-7xl leading-[0.98] sm:leading-[0.92] tracking-tight">
                <span className="block font-light text-[#0e0e10]">
                  {(hero?.headlineLine1 || 'Architecture').replace(/\.+$/, '')}<span className="text-[#b5532a]">.</span>
                </span>
                <span className="block font-editorial italic text-[#b5532a] font-normal my-1 sm:my-2">
                  {(hero?.headlineLine2 || 'Interiors').replace(/\.+$/, '')}<span className="text-[#b5532a]">.</span>
                </span>
                <span className="block font-light text-[#0e0e10]">
                  {(hero?.headlineLine3 || 'Turnkey Execution').replace(/\.+$/, '')}<span className="text-[#b5532a]">.</span>
                </span>
              </h1>

              <p className="max-w-xl text-pretty text-sm sm:text-lg text-[#2b2b2f]/80 font-normal leading-relaxed pt-1 sm:pt-2">
                {hero?.narrative || `${branding?.studioName || 'Pratik Wani'} ${branding?.studioSubtitle || 'Architects'} is an award-winning Indian architecture, interior, and landscape studio. We design spaces that feel inevitable — minimal, sensory, and timeless.`}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-3 sm:pt-4">
                <Link to={hero?.ctaPrimaryLink || '/contact'} className="btn-primary w-full sm:w-auto text-center justify-center py-3.5 sm:py-3 px-6 shadow-md">
                  <span>{hero?.ctaPrimaryText || 'Start a project'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 w-full sm:w-auto">
                  <Link to={hero?.ctaSecondaryLink || '/projects'} className="btn-ghost flex-1 sm:flex-initial text-center justify-center py-3 px-4 text-[10.5px] sm:text-xs">
                    <span>Selected Works</span>
                  </Link>
                  <Link 
                    to="/vertical-slider-showcase" 
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-full border border-amber-600/30 bg-amber-500/10 text-amber-900 text-[10.5px] sm:text-xs font-display uppercase tracking-editorial font-semibold hover:bg-amber-500 hover:text-white transition flex-1 sm:flex-initial"
                  >
                    <Sparkles className="w-3 h-3 text-amber-600" />
                    <span>Showcase</span>
                  </Link>
                </div>
              </div>

              {/* Three Quick Statistics: Sleek 3-column bar on mobile */}
              <div className="mt-6 sm:mt-8 bg-white/80 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-[#2b2b2f]/10 shadow-sm">
                <dl className="grid grid-cols-3 divide-x divide-[#2b2b2f]/10 text-center">
                  <div className="px-1.5 sm:px-4">
                    <dt className="font-display text-[9px] sm:text-[10px] uppercase tracking-wider text-[#8a8d91]">Projects</dt>
                    <dd className="mt-1 font-display text-base sm:text-2xl font-light text-[#0e0e10] tabular-nums">
                      {stats?.projectsCompleted || 142}<span className="text-[#b5532a] font-normal">+</span>
                    </dd>
                    <span className="hidden sm:block text-[11px] text-[#8a8d91] font-light mt-0.5">Completed</span>
                  </div>
                  <div className="px-1.5 sm:px-4">
                    <dt className="font-display text-[9px] sm:text-[10px] uppercase tracking-wider text-[#8a8d91]">Built Area</dt>
                    <dd className="mt-1 font-display text-base sm:text-2xl font-light text-[#0e0e10] tabular-nums">
                      {stats?.squareFeetBuilt || '3.8M+'}
                    </dd>
                    <span className="hidden sm:block text-[11px] text-[#8a8d91] font-light mt-0.5">Delivered</span>
                  </div>
                  <div className="px-1.5 sm:px-4">
                    <dt className="font-display text-[9px] sm:text-[10px] uppercase tracking-wider text-[#8a8d91]">Honors</dt>
                    <dd className="mt-1 font-display text-base sm:text-2xl font-light text-[#0e0e10] tabular-nums">
                      {stats?.designAwards || 28}
                    </dd>
                    <span className="hidden sm:block text-[11px] text-[#8a8d91] font-light mt-0.5">National Awards</span>
                  </div>
                </dl>
              </div>
            </div>

            {/* Hero Right Visual */}
            <div className="md:col-span-5 lg:col-span-4 mt-2 md:mt-0">
              <div className="relative aspect-[16/11] sm:aspect-[4/5] w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-[#0e0e10]/5 shadow-xl border border-[#2b2b2f]/10 group">
                <img 
                  src={hero?.heroCardImage || HERO_VISUAL} 
                  alt={`${branding?.studioName || 'Studio'} Architecture`} 
                  className="w-full h-full object-cover transition-transform duration-1000 ease-editorial group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e10]/80 via-[#0e0e10]/20 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between text-xs text-white">
                  <div>
                    <p className="font-editorial italic text-base sm:text-lg text-[#f8f4ec] leading-snug">{hero?.heroCardTitle || 'Coastal Villa Sanctuaries'}</p>
                    <p className="text-[10px] uppercase tracking-editorial text-white/75 mt-0.5">{hero?.heroCardLocation || 'Alibaug Coast · 2026'}</p>
                  </div>
                  <span className="pill !bg-white/20 !backdrop-blur-md !text-white !border-white/30 text-[9px] sm:text-[10px]">Featured Room</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 2: MANIFESTO ==================== */}
      <section className="relative border-y border-[#2b2b2f]/10 bg-[#f8f4ec] py-14 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 sm:gap-12 md:grid-cols-12 items-center">
          {/* Left Visual Quote */}
          <div className="md:col-span-5 space-y-4 sm:space-y-6">
            <p className="eyebrow">— Manifesto</p>
            <h2 className="h-display text-3xl sm:text-5xl font-light leading-tight">
              Beyond spaces,<br />
              <em className="font-editorial text-[#b5532a] italic font-normal">experience.</em>
            </h2>

            <div className="relative aspect-[16/10] sm:aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl bg-[#0e0e10]/5 border border-[#2b2b2f]/10 group shadow-md">
              <img 
                src={about?.studioImage || MANIFESTO_IMG} 
                alt={`${branding?.studioName || 'Studio'} Architecture`} 
                className="w-full h-full object-cover transition-transform duration-1000 ease-editorial group-hover:scale-105" 
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-[10px] uppercase tracking-editorial text-white bg-black/60 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10">
                <span className="font-editorial italic text-white/90 font-medium">{branding?.studioName || 'Studio'} Practice</span>
                <span className="text-white/80">— {about?.studioLocationTag || 'BKC, Mumbai HQ'}</span>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="md:col-span-7 md:col-start-6 space-y-5 sm:space-y-8">
            <p className="text-base sm:text-xl text-[#0e0e10] dark:text-white font-light leading-relaxed">
              {about?.manifesto || `${branding?.studioName || 'Pratik Wani'} ${branding?.studioSubtitle || 'Architects'} is a one-room practice, deliberately. We design at the scale of a hinge, a shadow, a step — and at the scale of a city. What never changes is the brief: make the work feel inevitable.`}
            </p>
            
            <p className="text-sm sm:text-base text-[#2b2b2f]/75 dark:text-[#dcd7ce] leading-relaxed font-light">
              We work slowly. We listen longer than is polite. And we build only what we would want to wake up inside. We believe that true luxury in Indian architecture is not superfluous gold leaf; it is the quality of daylight slipping across a travertine threshold at 4 PM, natural cross-ventilation, and materials that grow more handsome with age.
            </p>

            <div className="bg-[#eee8dc]/70 dark:bg-[#1a1c22] rounded-2xl p-5 sm:p-7 border border-[#b5532a]/20 dark:border-[#e87a48]/30 shadow-xs relative overflow-hidden">
              <div className="absolute -right-3 -bottom-5 text-7xl font-editorial italic text-[#b5532a]/10 dark:text-[#e87a48]/15 pointer-events-none select-none">
                ”
              </div>
              <p className="font-editorial italic text-xl sm:text-2xl text-[#b5532a] dark:text-[#f08a54] leading-snug relative z-10">
                “{about?.founderQuote || 'Light is our first material. Stone is our second. Memory is the rest.'}”
              </p>
              <p className="mt-3 text-[10px] sm:text-xs font-display uppercase tracking-editorial text-[#8a8d91] dark:text-[#b8bcc4] relative z-10 font-medium">
                {about?.founderName || 'Ar. Pratik Wani'} — {about?.founderRole || 'Principal Architect'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 3: DISCIPLINES GRID ==================== */}
      <section className="relative bg-[#f8f4ec] py-14 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">— Services</p>
              <h2 className="mt-2 sm:mt-3 h-display text-3xl sm:text-5xl font-light">
                What we <em className="font-editorial text-[#b5532a] italic font-normal">do</em>.
              </h2>
            </div>
            <p className="max-w-sm text-left sm:text-right text-xs sm:text-sm text-[#2b2b2f]/70 font-light">
              Six specialized interior &amp; architectural disciplines, applied with single-point studio accountability.
            </p>
          </div>

          {/* Mobile Swipe Cue */}
          <div className="sm:hidden flex items-center justify-between mt-6 text-[10px] font-display uppercase tracking-editorial text-[#8a8d91]">
            <span>0{disciplinesList.length} Services</span>
            <span className="text-[#b5532a] font-medium flex items-center gap-1">Swipe horizontally →</span>
          </div>

          <div className="mt-3 sm:mt-14 flex sm:grid sm:grid-cols-2 lg:grid-cols-3 overflow-x-auto sm:overflow-visible snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar">
            {disciplinesList.map((d: any) => (
              <Link 
                to={`/services/${d.slug || ''}`}
                key={d.num}
                className="w-[82vw] sm:w-auto shrink-0 snap-center rounded-2xl overflow-hidden bg-white sm:bg-[#f8f4ec] p-5 sm:p-6 flex flex-col justify-between border border-[#2b2b2f]/10 hover:bg-[#eee8dc] transition-all duration-300 shadow-xs hover:shadow-md group"
              >
                <div>
                  <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden rounded-xl bg-black/5 mb-4 sm:mb-6">
                    <img 
                      src={d.image} 
                      alt={d.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 ease-editorial group-hover:scale-105" 
                    />
                    <div className="absolute top-2.5 right-2.5 pill !bg-black/60 !backdrop-blur-md !text-white !border-white/20 !text-[9px]">
                      {d.num} ↗
                    </div>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-medium text-[#0e0e10] flex items-center justify-between group-hover:text-[#b5532a] transition-colors">
                    <span>{d.title}</span>
                    <span className="text-xs text-[#8a8d91] font-normal">— {d.num}</span>
                  </h3>

                  <p className="mt-2 sm:mt-3 text-xs text-[#2b2b2f]/75 leading-relaxed font-light line-clamp-3">
                    {d.desc}
                  </p>
                </div>

                <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-[#2b2b2f]/10 flex items-center justify-between">
                  <p className="text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] truncate max-w-[200px]">
                    {d.types}
                  </p>
                  <span className="text-xs text-[#b5532a] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 flex justify-end">
            <Link to="/services" className="text-xs font-display uppercase tracking-editorial text-[#2b2b2f] hover:text-[#b5532a] flex items-center gap-1">
              <span>Explore all studio capabilities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 4: SELECTED WORK ==================== */}
      <section className="relative bg-[#2b2b2f] text-[#f8f4ec] py-14 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-[0.06]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-[#f8f4ec]/50">— Selected Work</p>
              <h2 className="mt-2 sm:mt-3 h-display text-3xl sm:text-5xl font-light text-white">
                Six <em className="font-editorial text-[#b5532a] italic font-normal">recent</em> rooms.
              </h2>
            </div>
            <Link 
              to="/projects" 
              className="btn-ghost !border-[#f8f4ec]/30 !text-[#f8f4ec] hover:!border-white hover:!bg-white hover:!text-[#2b2b2f] text-[10px] sm:text-xs"
            >
              All projects ↗
            </Link>
          </div>

          {/* Mobile Swipe Cue */}
          <div className="sm:hidden flex items-center justify-between mt-6 text-[10px] font-display uppercase tracking-editorial text-white/50">
            <span>06 Selected Commissions</span>
            <span className="text-[#b5532a] font-medium flex items-center gap-1">Swipe horizontally →</span>
          </div>

          <div className="mt-3 sm:mt-14 flex sm:grid sm:grid-cols-2 lg:grid-cols-3 overflow-x-auto sm:overflow-visible snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar">
            {recentWorksList.map((proj) => (
              <article key={proj.id} className="w-[85vw] sm:w-auto shrink-0 snap-center group">
                <Link to="/projects" className="block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#0e0e10] border border-white/10 shadow-xl">
                    <img 
                      src={proj.image} 
                      alt={proj.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 ease-editorial group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                    
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between text-[10px] uppercase tracking-editorial text-white/90">
                      <span className="pill !bg-black/60 !backdrop-blur-md !text-white !border-white/20">{proj.category}</span>
                      <span className="font-mono text-white/70">{proj.year} ↗</span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-baseline justify-between text-white">
                        <h4 className="font-display text-base sm:text-lg font-light group-hover:text-amber-300 transition-colors">
                          {proj.title}
                        </h4>
                        <span className="text-xs text-white/60 font-light">— {proj.num}</span>
                      </div>
                      <p className="mt-1 text-[10.5px] uppercase tracking-editorial text-white/70 font-light">
                        {proj.location} · {proj.area}
                      </p>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 5: INFINITE MARQUEE TICKER ==================== */}
      <section className="relative w-full max-w-full overflow-hidden border-y border-[#2b2b2f]/10 bg-[#f8f4ec] py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-4 flex items-center justify-between">
          <p className="eyebrow">— Selected names</p>
          <Link to="/projects" className="text-[10px] uppercase tracking-editorial text-[#2b2b2f] hover:text-[#b5532a]">
            All work ↗
          </Link>
        </div>

        <div className="mask-fade-x relative w-full max-w-full overflow-hidden py-4">
          <div className="flex w-max items-center gap-12 sm:gap-20 whitespace-nowrap animate-marquee-slow pause-on-hover">
            {recentWorksList.concat(recentWorksList).map((item, idx) => (
              <Link 
                key={`${item.id}-${idx}`} 
                to="/projects" 
                className="flex items-center gap-4 sm:gap-6 group cursor-pointer"
              >
                <span className="text-[10px] uppercase tracking-editorial text-[#8a8d91]">{item.num}</span>
                <span className="font-display font-light text-2xl sm:text-5xl text-[#2b2b2f]/85 transition-colors group-hover:text-[#b5532a]">
                  {item.title}
                </span>
                <span className="font-editorial italic text-[#b5532a] text-xl sm:text-3xl">✦</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SECTION 6: STUDIO IN NUMBERS ==================== */}
      <section className="relative overflow-hidden bg-[#0e0e10] text-[#f8f4ec] py-14 sm:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-[0.07]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <p className="eyebrow text-[#f8f4ec]/50">— Studio in numbers</p>
          <h2 className="mt-2 sm:mt-3 max-w-3xl h-display text-3xl sm:text-5xl font-light text-white">
            Small studio, <em className="font-editorial text-[#b5532a] italic font-normal">long</em> shadow.
          </h2>

          <ul className="mt-8 sm:mt-14 grid grid-cols-2 gap-2.5 sm:gap-px sm:bg-white/10 rounded-2xl sm:overflow-hidden">
            <li className="bg-[#18191d] sm:bg-[#0e0e10] p-4 sm:p-8 rounded-xl sm:rounded-none border border-white/10 sm:border-none shadow-sm">
              <p className="font-display text-2xl sm:text-5xl font-light text-white">
                <span className="tabular-nums">{stats?.projectsCompleted || 142}</span>
                <span className="text-[#b5532a]">+</span>
              </p>
              <p className="mt-2 sm:mt-4 font-display text-[10px] sm:text-xs uppercase tracking-editorial text-[#f8f4ec]/80">Projects</p>
              <p className="mt-0.5 text-[10px] sm:text-xs text-[#f8f4ec]/55 font-light leading-snug">Completed across India &amp; abroad</p>
            </li>
            <li className="bg-[#18191d] sm:bg-[#0e0e10] p-4 sm:p-8 rounded-xl sm:rounded-none border border-white/10 sm:border-none shadow-sm">
              <p className="font-display text-2xl sm:text-5xl font-light text-white">
                <span className="tabular-nums">{stats?.squareFeetBuilt || '3.8M+'}</span>
              </p>
              <p className="mt-2 sm:mt-4 font-display text-[10px] sm:text-xs uppercase tracking-editorial text-[#f8f4ec]/80">Built Area</p>
              <p className="mt-0.5 text-[10px] sm:text-xs text-[#f8f4ec]/55 font-light leading-snug">Total square footage delivered</p>
            </li>
            <li className="bg-[#18191d] sm:bg-[#0e0e10] p-4 sm:p-8 rounded-xl sm:rounded-none border border-white/10 sm:border-none shadow-sm">
              <p className="font-display text-2xl sm:text-5xl font-light text-white">
                <span className="tabular-nums">{stats?.yearsExcellence || 18}</span>
                <span className="text-[#b5532a]">+</span>
              </p>
              <p className="mt-2 sm:mt-4 font-display text-[10px] sm:text-xs uppercase tracking-editorial text-[#f8f4ec]/80">Years</p>
              <p className="mt-0.5 text-[10px] sm:text-xs text-[#f8f4ec]/55 font-light leading-snug">Deliberate architectural practice</p>
            </li>
            <li className="bg-[#18191d] sm:bg-[#0e0e10] p-4 sm:p-8 rounded-xl sm:rounded-none border border-white/10 sm:border-none shadow-sm">
              <p className="font-display text-2xl sm:text-5xl font-light text-white">
                <span className="tabular-nums">{stats?.designAwards || 28}</span>
              </p>
              <p className="mt-2 sm:mt-4 font-display text-[10px] sm:text-xs uppercase tracking-editorial text-[#f8f4ec]/80">Design Honors</p>
              <p className="mt-0.5 text-[10px] sm:text-xs text-[#f8f4ec]/55 font-light leading-snug">National &amp; global citations</p>
            </li>
          </ul>
        </div>
      </section>

      {/* ==================== SECTION 7: PORTRAIT / THE STUDIO ==================== */}
      <section className="relative bg-[#f8f4ec] py-14 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 sm:gap-12 md:grid-cols-12 items-center">
          {/* Portrait Visual */}
          <div className="md:col-span-5">
            <div className="relative aspect-[16/11] sm:aspect-[4/5] overflow-hidden rounded-2xl bg-black/5 border border-[#2b2b2f]/10 shadow-lg group">
              <img 
                src={about?.founderPhoto || PORTRAIT_IMG} 
                alt={`${about?.founderName || 'Ar. Pratik Wani'} — ${about?.founderRole || 'Principal Architect'}`} 
                className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-1000 ease-editorial group-hover:scale-105" 
              />
              <div className="absolute left-3.5 top-3.5">
                <span className="pill !bg-[#f8f4ec]/90 !backdrop-blur-sm !text-[#2b2b2f] text-[9px] sm:text-[10px]">— Portrait</span>
              </div>
            </div>
            <p className="mt-2.5 text-[10px] uppercase tracking-editorial text-[#8a8d91]">
              Portrait — {about?.founderName || 'Ar. Pratik Wani'}, {about?.founderRole || 'Principal Architect'}
            </p>
          </div>

          {/* Studio Philosophy */}
          <div className="md:col-span-7 space-y-4 sm:space-y-6">
            <p className="eyebrow">{about?.eyebrow || '— The Studio'}</p>
            <h2 className="h-display text-3xl sm:text-5xl font-light leading-tight">
              {about?.headline ? (
                <span>{about.headline}</span>
              ) : (
                <span>A one-room<br />practice,<br /><em className="font-editorial text-[#b5532a] italic font-normal">deliberately.</em></span>
              )}
            </h2>

            <p className="text-sm sm:text-lg text-[#2b2b2f]/80 font-light leading-relaxed">
              Founded by {about?.founderName || 'Ar. Pratik Wani'}, the studio operates from {branding?.studioName ? 'India' : 'Mumbai, India'}, on projects selected for their clarity of purpose rather than their scale. We do not maintain junior drawing pools or commercial marketing desks.
            </p>

            <p className="text-xs sm:text-sm text-[#2b2b2f]/70 font-light leading-relaxed">
              When you work with us, you speak directly to the architects who draw your walls and site supervisors who pour your concrete. Every drawing that leaves our studio has been scrutinized for bioclimatic harmony, sunlight orientation, and acoustic silence.
            </p>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 pt-3 sm:pt-4 border-t border-[#2b2b2f]/10">
              <div className="bg-white/70 p-3 sm:p-4 rounded-xl border border-[#2b2b2f]/10 border-l-2 border-l-[#b5532a]">
                <p className="font-display text-[10px] sm:text-xs font-semibold uppercase tracking-editorial text-[#0e0e10]">01 The Library</p>
                <p className="text-[10.5px] sm:text-xs text-[#8a8d91] mt-1 leading-snug">Tactile swatches &amp; raw masonry prototyping</p>
              </div>
              <div className="bg-white/70 p-3 sm:p-4 rounded-xl border border-[#2b2b2f]/10 border-l-2 border-l-[#b5532a]">
                <p className="font-display text-[10px] sm:text-xs font-semibold uppercase tracking-editorial text-[#0e0e10]">02 The Studio</p>
                <p className="text-[10.5px] sm:text-xs text-[#8a8d91] mt-1 leading-snug">Parametric BIM &amp; solar azimuth study</p>
              </div>
              <div className="bg-white/70 p-3 sm:p-4 rounded-xl border border-[#2b2b2f]/10 border-l-2 border-l-[#b5532a]">
                <p className="font-display text-[10px] sm:text-xs font-semibold uppercase tracking-editorial text-[#0e0e10]">03 The Workshop</p>
                <p className="text-[10.5px] sm:text-xs text-[#8a8d91] mt-1 leading-snug">1:1 joinery mockups &amp; lighting tests</p>
              </div>
              <div className="bg-white/70 p-3 sm:p-4 rounded-xl border border-[#2b2b2f]/10 border-l-2 border-l-[#b5532a]">
                <p className="font-display text-[10px] sm:text-xs font-semibold uppercase tracking-editorial text-[#0e0e10]">04 The Site</p>
                <p className="text-[10.5px] sm:text-xs text-[#8a8d91] mt-1 leading-snug">Weekly client logs &amp; turnkey execution</p>
              </div>
            </div>

            <div className="pt-2">
              <Link to="/about" className="inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-editorial text-[#b5532a] font-semibold hover:underline">
                <span>Read our complete philosophy</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 8: THE MATERIAL LIBRARY ==================== */}
      <section className="relative w-full max-w-full overflow-hidden bg-[#eee8dc] py-10 sm:py-24 border-y border-[#2b2b2f]/10">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="grid gap-6 sm:gap-12 md:grid-cols-12 items-center w-full min-w-0">
            {/* Left Content & Material Buttons */}
            <div className="w-full min-w-0 md:col-span-5 space-y-4 sm:space-y-6">
              <p className="eyebrow">— The Archive</p>
              <h2 className="h-display text-2xl sm:text-5xl font-light">
                Six <em className="font-editorial text-[#b5532a] italic font-normal">materials</em> we keep close.
              </h2>
              <p className="text-xs sm:text-sm text-[#2b2b2f]/70 font-light leading-relaxed">
                A deliberate index of tactile finishes we specify for enduring warmth, acoustic serenity, and thermal performance — travertine, oak, brass, lime, linen, and basalt. Select any specimen to inspect.
              </p>

              {/* Mobile Specimen Swatches: Interactive Touch Carousel */}
              <div className="sm:hidden flex overflow-x-auto gap-2 pb-2 w-full no-scrollbar">
                {MATERIAL_SWATCHES.map((mat, idx) => (
                  <button
                    key={mat.name}
                    type="button"
                    onClick={() => setSelectedMaterial(idx)}
                    className={`shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-display transition cursor-pointer border ${
                      selectedMaterial === idx
                        ? 'bg-[#2b2b2f] text-white border-[#2b2b2f] shadow-md ring-2 ring-[#b5532a]/30'
                        : 'bg-white/90 text-[#2b2b2f] border-[#2b2b2f]/10 hover:bg-white'
                    }`}
                  >
                    <span 
                      className="h-3 w-3 rounded-full ring-1 ring-black/20" 
                      style={{ background: mat.gradient }} 
                    />
                    <span className="font-medium whitespace-nowrap text-[11px]">{mat.name}</span>
                  </button>
                ))}
              </div>

              {/* Desktop Specimen List */}
              <ul className="hidden sm:block space-y-1 pt-2">
                {MATERIAL_SWATCHES.map((mat, idx) => (
                  <li key={mat.name}>
                    <button
                      type="button"
                      onClick={() => setSelectedMaterial(idx)}
                      className={`group flex w-full items-baseline justify-between gap-3 border-b border-[#2b2b2f]/10 py-3 text-left transition cursor-pointer ${
                        selectedMaterial === idx ? 'text-[#0e0e10] font-semibold' : 'text-[#2b2b2f]/60 hover:text-[#0e0e10]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span 
                          className="h-4 w-4 rounded-full ring-1 ring-[#2b2b2f]/20 transition-transform group-hover:scale-110" 
                          style={{ background: mat.gradient }} 
                        />
                        <span className="font-display text-xs uppercase tracking-editorial">{mat.name}</span>
                      </span>
                      <span className="text-[10px] uppercase tracking-editorial text-[#8a8d91]">{mat.origin}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Interactive Material Card */}
            <div className="w-full min-w-0 md:col-span-7">
              {(() => {
                const currentMat = MATERIAL_SWATCHES[selectedMaterial];
                const prevIndex = (selectedMaterial - 1 + MATERIAL_SWATCHES.length) % MATERIAL_SWATCHES.length;
                const nextIndex = (selectedMaterial + 1) % MATERIAL_SWATCHES.length;

                return (
                  <div className="w-full max-w-full min-w-0 bg-[#f8f4ec] rounded-2xl sm:rounded-3xl p-3.5 sm:p-7 border border-[#2b2b2f]/10 shadow-lg relative overflow-hidden transition-all duration-300 box-border">
                    {/* Card Header with Specimen ID & Mobile Arrows */}
                    <div className="border-b border-[#2b2b2f]/10 pb-3 space-y-1.5 w-full min-w-0">
                      <div className="flex items-center justify-between gap-2 w-full">
                        <span className="eyebrow text-[#b5532a] text-[10px] sm:text-xs tracking-wider">
                          SPECIMEN · {currentMat.specCode}
                        </span>
                        
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="pill !bg-white/95 text-[9px] sm:text-[10px] font-medium px-2 py-0.5 border border-[#2b2b2f]/10">
                            {currentMat.origin}
                          </span>
                          {/* Mobile Prev / Next controls */}
                          <div className="flex sm:hidden items-center gap-1">
                            <button
                              type="button"
                              onClick={() => setSelectedMaterial(prevIndex)}
                              aria-label="Previous specimen"
                              className="p-1 rounded-md bg-white border border-[#2b2b2f]/15 text-[#2b2b2f] hover:bg-slate-100 active:scale-95 transition cursor-pointer"
                            >
                              <ChevronLeft className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setSelectedMaterial(nextIndex)}
                              aria-label="Next specimen"
                              className="p-1 rounded-md bg-white border border-[#2b2b2f]/15 text-[#2b2b2f] hover:bg-slate-100 active:scale-95 transition cursor-pointer"
                            >
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <h3 className="font-display text-lg sm:text-2xl font-normal text-[#0e0e10] leading-tight truncate">
                        {currentMat.name}
                      </h3>
                    </div>

                    {/* Specimen Visual & Architectural Details */}
                    <div className="mt-3.5 sm:mt-6 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-6 items-center w-full min-w-0">
                      {/* Realistic Architectural Macro Texture Photo */}
                      <div className="relative w-full h-44 sm:h-64 rounded-xl overflow-hidden ring-1 ring-[#2b2b2f]/15 shadow-inner group">
                        <img 
                          src={currentMat.image} 
                          alt={currentMat.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/35 pointer-events-none" />
                        
                        {/* Top Badges */}
                        <div className="absolute top-2 inset-x-2 flex items-center justify-between pointer-events-none">
                          <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-display uppercase tracking-wider bg-black/65 backdrop-blur-md text-white px-2 py-0.5 rounded-full border border-white/10">
                            <Sparkles className="w-2.5 h-2.5 text-[#e6b17e]" /> Macro Texture
                          </span>
                          <span className="text-[9px] sm:text-[10px] font-display uppercase tracking-wider bg-black/65 backdrop-blur-md text-white/90 px-2 py-0.5 rounded-full border border-white/10">
                            {currentMat.id} / 06
                          </span>
                        </div>

                        {/* Bottom Overlay Label */}
                        <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-4 text-white pointer-events-none">
                          <p className="text-xs sm:text-sm font-display font-medium text-white drop-shadow-sm leading-tight">{currentMat.finish}</p>
                          <p className="text-[9px] sm:text-[10px] font-display uppercase tracking-widest text-white/75 mt-0.5">{currentMat.origin}</p>
                        </div>
                      </div>

                      {/* Specimen Architectural Metadata */}
                      <div className="space-y-2.5 sm:space-y-4 w-full min-w-0">
                        {/* Architectural Attribute Pills */}
                        <div>
                          <p className="font-display text-[9.5px] uppercase tracking-wider text-[#8a8d91] mb-1">Material Properties</p>
                          <div className="flex flex-wrap gap-1 w-full">
                            {currentMat.attributes.map(attr => (
                              <span 
                                key={attr} 
                                className="px-2 py-0.5 rounded-md text-[9px] sm:text-[10px] font-display uppercase tracking-wider bg-[#2b2b2f]/5 text-[#2b2b2f] border border-[#2b2b2f]/10 font-medium whitespace-normal"
                              >
                                {attr}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="font-display text-[9.5px] uppercase tracking-wider text-[#8a8d91]">Application</p>
                          <p className="font-display text-xs sm:text-sm font-medium text-[#0e0e10] mt-0.5 leading-snug">{currentMat.application}</p>
                        </div>

                        <div>
                          <p className="font-display text-[9.5px] uppercase tracking-wider text-[#8a8d91]">Tactile Note</p>
                          <p className="text-xs text-[#2b2b2f]/80 leading-relaxed font-light mt-0.5">{currentMat.description}</p>
                        </div>

                        <div className="pt-0.5">
                          <Link to="/services" className="text-[10.5px] sm:text-[11px] font-display uppercase tracking-wider text-[#b5532a] font-semibold inline-flex items-center gap-1 hover:underline">
                            <span>View material specifications in ERP</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 9: ARCHITECTURAL SECTION DRAWINGS ==================== */}
      <section className="relative overflow-hidden border-y border-[#2b2b2f]/10 bg-[#f8f4ec] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 md:grid-cols-12 items-center">
          {/* Left Text */}
          <div className="md:col-span-5 space-y-6">
            <p className="eyebrow">— Section</p>
            <h2 className="h-display text-3xl sm:text-5xl font-light">
              We work in <em className="font-editorial text-[#b5532a] italic font-normal">section</em>,<br />
              not just plan.
            </h2>
            <p className="text-base text-[#2b2b2f]/75 font-light leading-relaxed">
              A section drawing tells you what a building feels like to stand inside. We draw sections early — and often. They are the studio&#39;s most honest drawing.
            </p>

            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-xs pt-2">
              <li className="flex items-center gap-2 border-t border-[#2b2b2f]/10 pt-3">
                <span className="h-1 w-3 bg-[#b5532a]" />
                <span>Three floor plates</span>
              </li>
              <li className="flex items-center gap-2 border-t border-[#2b2b2f]/10 pt-3">
                <span className="h-1 w-3 bg-[#b5532a]" />
                <span>North-light stair court</span>
              </li>
              <li className="flex items-center gap-2 border-t border-[#2b2b2f]/10 pt-3">
                <span className="h-1 w-3 bg-[#b5532a]" />
                <span>Double-skin facade</span>
              </li>
              <li className="flex items-center gap-2 border-t border-[#2b2b2f]/10 pt-3">
                <span className="h-1 w-3 bg-[#b5532a]" />
                <span>Planted cantilever edge</span>
              </li>
            </ul>

            {/* Sheet Selector Pills */}
            <div className="flex flex-wrap gap-2 pt-4">
              {SECTIONS_CAD.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSheet(idx)}
                  className={`pill transition cursor-pointer ${
                    activeSheet === idx 
                      ? '!bg-[#2b2b2f] !text-[#f8f4ec] !border-[#2b2b2f]' 
                      : 'hover:!bg-[#2b2b2f] hover:!text-[#f8f4ec]'
                  }`}
                >
                  Sheet {s.id}
                </button>
              ))}
            </div>
          </div>

          {/* Right CAD Section Diagram Display */}
          <div className="md:col-span-7">
            <div className="bg-[#0e0e10] text-[#f8f4ec] rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/10 relative overflow-hidden font-mono">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-white font-sans">{SECTIONS_CAD[activeSheet].title}</span>
                </div>
                <span className="text-white/50 text-[10px]">SCALE 1:50 · CAD 2026</span>
              </div>

              {/* Architectural CAD Blueprint illustration */}
              <div className="my-6 aspect-[16/9] w-full border border-dashed border-white/20 rounded-lg p-4 flex flex-col justify-between relative bg-black/40">
                <div className="absolute inset-0 grid-lines opacity-20 pointer-events-none" />
                
                {/* SVG Section Blueprint */}
                <svg className="w-full h-full text-amber-500/80 stroke-current fill-none stroke-[1.2]" viewBox="0 0 600 300">
                  {/* Ground Line */}
                  <line x1="20" y1="260" x2="580" y2="260" stroke="#8a8d91" strokeWidth="2" strokeDasharray="4 4" />
                  
                  {/* Foundation */}
                  <rect x="80" y="250" width="440" height="15" fill="rgba(255,255,255,0.05)" />
                  
                  {/* Floor 1, 2, 3 */}
                  <rect x="100" y="80" width="400" height="170" stroke="#f8f4ec" strokeWidth="1.5" />
                  <line x1="100" y1="140" x2="500" y2="140" stroke="#f8f4ec" strokeWidth="1.2" />
                  <line x1="100" y1="200" x2="500" y2="200" stroke="#f8f4ec" strokeWidth="1.2" />
                  
                  {/* Cantilever terrace */}
                  <line x1="500" y1="80" x2="550" y2="80" stroke="#b5532a" strokeWidth="2" />
                  <line x1="550" y1="80" x2="550" y2="140" stroke="#b5532a" strokeWidth="1.5" />
                  
                  {/* Central Light Court / Stairwell */}
                  <line x1="260" y1="60" x2="340" y2="60" stroke="#f8f4ec" strokeWidth="2" />
                  <line x1="260" y1="60" x2="260" y2="250" stroke="#b5532a" strokeDasharray="3 3" />
                  <line x1="340" y1="60" x2="340" y2="250" stroke="#b5532a" strokeDasharray="3 3" />
                  
                  {/* Louver system */}
                  <line x1="120" y1="90" x2="120" y2="130" stroke="#e8e2d4" strokeWidth="1" />
                  <line x1="135" y1="90" x2="135" y2="130" stroke="#e8e2d4" strokeWidth="1" />
                  <line x1="150" y1="90" x2="150" y2="130" stroke="#e8e2d4" strokeWidth="1" />
                  
                  {/* Dimension markers */}
                  <text x="30" y="145" fill="#8a8d91" fontSize="10" fontFamily="sans-serif">+3.60m</text>
                  <text x="30" y="85" fill="#8a8d91" fontSize="10" fontFamily="sans-serif">+7.20m</text>
                  <text x="30" y="265" fill="#8a8d91" fontSize="10" fontFamily="sans-serif">±0.00m</text>
                </svg>

                <div className="relative z-10 flex items-center justify-between text-[10px] text-white/60">
                  <span>DWG NO: PWA-2026-SEC-0{activeSheet + 1}</span>
                  <span>APPROVED FOR CONSTRUCTION</span>
                </div>
              </div>

              <p className="text-xs text-white/70 font-sans font-light">
                {SECTIONS_CAD[activeSheet].desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 10: 5-PHASE PROCESS ==================== */}
      <section id="process" className="relative overflow-hidden bg-[#0e0e10] text-[#f8f4ec] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-12 md:grid-cols-12">
          {/* Left Heading */}
          <div className="md:col-span-5 space-y-6">
            <p className="eyebrow text-[#f8f4ec]/50">— Process</p>
            <h2 className="h-display text-3xl sm:text-5xl font-light text-white leading-tight">
              We work<br />
              <em className="font-editorial text-[#b5532a] italic font-normal">slowly</em>,<br />
              on purpose.
            </h2>
            <p className="text-base text-[#f8f4ec]/70 font-light leading-relaxed">
              Five phases. No surprises. Every project is briefed, drawn, detailed, and built the same way — with the same small team, in the same room.
            </p>
            
            <div className="pt-4">
              <Link to="/project/track/PRJ-2026-001" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-300 text-xs font-display uppercase tracking-editorial hover:bg-amber-500 hover:text-black transition">
                <Smartphone className="w-3.5 h-3.5" />
                <span>See live client tracking demo</span>
              </Link>
            </div>
          </div>

          {/* Right Steps */}
          <ol className="md:col-span-7 space-y-0">
            {(processSteps && processSteps.length > 0 ? processSteps : [
              {
                step: '01',
                title: 'Climatic Interrogation & Brief',
                description: 'We begin with a long, unhurried conversation about how you live, work, and wake up. We question assumptions before touching a pencil.'
              },
              {
                step: '02',
                title: 'Spatial Choreography & 3D Prototyping',
                description: 'Topographical mapping, sun azimuth curves, seasonal wind vectors, and local soil conditions. Every design is born from its plot.'
              },
              {
                step: '03',
                title: 'Material Tactility & Mockups',
                description: 'Volumetric massing, physical chipboard models, and 3D architectural renders submitted for your review on the online portal.'
              },
              {
                step: '04',
                title: 'Turnkey Governance & Daily Site Logs',
                description: 'On-site turnkey supervision, weekly photography uploads to your private tracking portal, and key handover with zero defect punchlist.'
              }
            ]).map((p) => (
              <li 
                key={p.step}
                className="flex flex-col sm:grid sm:grid-cols-12 items-start sm:items-baseline gap-1 sm:gap-4 border-t border-white/10 py-5 sm:py-8 hover:bg-white/[0.02] transition-colors"
              >
                <span className="sm:col-span-2 font-display text-xs uppercase tracking-editorial text-[#b5532a] font-medium">
                  {p.step}
                </span>
                <div className="sm:col-span-10">
                  <h4 className="font-display text-lg font-light text-white">{p.title}</h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#f8f4ec]/70 font-light leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ==================== SECTION 11: PRESS & RECOGNITION ==================== */}
      <section className="relative bg-[#f8f4ec] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">— Press &amp; Recognition</p>
            <h2 className="mt-3 h-display text-3xl sm:text-4xl font-light">
              A few <em className="font-editorial text-[#b5532a] italic font-normal">kind</em> words.
            </h2>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <ul className="divide-y divide-[#2b2b2f]/10">
              {(websiteCMS?.pressHonors && websiteCMS.pressHonors.length > 0 ? (
                websiteCMS.pressHonors.map((hon) => (
                  <li key={hon.id} className="flex flex-col sm:grid sm:grid-cols-12 items-start sm:items-baseline gap-1 sm:gap-4 py-4 sm:py-5 hover:bg-[#eee8dc]/50 transition-colors">
                    <span className="sm:col-span-2 font-display text-xs uppercase tracking-editorial text-[#8a8d91]">
                      {hon.year}
                    </span>
                    <p className="sm:col-span-10 text-sm sm:text-base text-[#2b2b2f]/85 font-light">
                      <strong className="font-medium text-[#0e0e10]">{hon.award}</strong> — {hon.organization} ({hon.project})
                    </p>
                  </li>
                ))
              ) : (
                [
                  { year: '2025', text: 'Architectural Excellence — Luxury Villa of the Year (National Architecture Conclave)' },
                  { year: '2024', text: 'Best Sustainable Biophilic Residential Design (Council of Architecture Awards)' },
                  { year: '2023', text: 'Turnkey Design-Build Integrity Trophy (Indian Institute of Architects)' }
                ].map((item, idx) => (
                  <li key={idx} className="flex flex-col sm:grid sm:grid-cols-12 items-start sm:items-baseline gap-1 sm:gap-4 py-4 sm:py-5 hover:bg-[#eee8dc]/50 transition-colors">
                    <span className="sm:col-span-2 font-display text-xs uppercase tracking-editorial text-[#8a8d91]">
                      {item.year}
                    </span>
                    <p className="sm:col-span-10 text-sm sm:text-base text-[#2b2b2f]/85 font-light">
                      {item.text}
                    </p>
                  </li>
                ))
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 12: BEGIN / PROJECT INQUIRY FORM ==================== */}
      <section id="contact" className="relative overflow-hidden bg-[#eee8dc] py-24 sm:py-32 border-t border-[#2b2b2f]/10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-25" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="eyebrow">— Begin</p>
          <h2 className="mt-4 h-display text-3xl sm:text-6xl font-light text-[#0e0e10]">
            Have a <em className="font-editorial text-[#b5532a] italic font-normal">site</em>, a sketch, or just a feeling?
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-[#2b2b2f]/70 font-light leading-relaxed">
            We take on a small number of new projects each year. The earlier we hear from you, the more we can shape the work together.
          </p>

          {/* Interactive Consultation Form connected to CRM */}
          <div className="mt-12 bg-[#f8f4ec] rounded-2xl p-6 sm:p-10 border border-[#2b2b2f]/10 shadow-xl text-left">
            {submitted ? (
              <div className="text-center py-10 space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-medium text-[#0e0e10]">Inquiry Registered Successfully</h3>
                <p className="text-xs text-[#2b2b2f]/70 max-w-sm mx-auto">
                  Thank you, {inqName}. Your project inquiry has been logged in our Studio ERP. Ar. Pratik Wani or our team will review your site requirements within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-2">
                      Full Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Vikramaditya Singhania"
                      value={inqName}
                      onChange={(e) => setInqName(e.target.value)}
                      className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-xl px-4 py-3.5 text-xs sm:text-sm focus:outline-none focus:border-[#b5532a] text-[#0e0e10]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-2">
                      Phone / WhatsApp *
                    </label>
                    <input 
                      type="tel" 
                      required
                      placeholder="+91 98200 12345"
                      value={inqPhone}
                      onChange={(e) => setInqPhone(e.target.value)}
                      className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-xl px-4 py-3.5 text-xs sm:text-sm focus:outline-none focus:border-[#b5532a] text-[#0e0e10]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-2">
                      Email Address
                    </label>
                    <input 
                      type="email" 
                      placeholder="vikram@singhania.com"
                      value={inqEmail}
                      onChange={(e) => setInqEmail(e.target.value)}
                      className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-xl px-4 py-3.5 text-xs sm:text-sm focus:outline-none focus:border-[#b5532a] text-[#0e0e10]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-2">
                      Project Type
                    </label>
                    <select
                      value={inqType}
                      onChange={(e) => setInqType(e.target.value)}
                      className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-xl px-4 py-3.5 text-xs sm:text-sm focus:outline-none focus:border-[#b5532a] text-[#0e0e10]"
                    >
                      <option>Luxury Residential Architecture</option>
                      <option>High-End Interior Architecture</option>
                      <option>Bespoke Villa Masterplanning</option>
                      <option>Turnkey EPC Construction</option>
                      <option>Commercial Headquarters</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-2">
                      Site City / Location
                    </label>
                    <input 
                      type="text" 
                      placeholder="Mumbai / Alibaug / Goa"
                      value={inqCity}
                      onChange={(e) => setInqCity(e.target.value)}
                      className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-xl px-4 py-3.5 text-xs sm:text-sm focus:outline-none focus:border-[#b5532a] text-[#0e0e10]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-2">
                    Brief Site Details / Scope
                  </label>
                  <textarea 
                    rows={3}
                    placeholder="Plot size, expected rooms, timeline, or design preferences..."
                    value={inqMsg}
                    onChange={(e) => setInqMsg(e.target.value)}
                    className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-xl px-4 py-3.5 text-xs sm:text-sm focus:outline-none focus:border-[#b5532a] text-[#0e0e10]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <button type="submit" className="btn-primary w-full sm:w-auto py-3.5 sm:py-3 shadow-md">
                    <span>Submit Project Brief</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="text-[11px] text-[#8a8d91]">
                    Direct dispatch: <a href="mailto:contact@pratikwani.com" className="text-[#0e0e10] hover:text-[#b5532a]">contact@pratikwani.com</a>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Floating Quick Action Bar (Mobile Only) */}
      <div className="sm:hidden fixed bottom-4 inset-x-4 z-40">
        <div className="bg-[#141518]/92 backdrop-blur-md text-[#f8f4ec] p-2 pl-4 pr-2 rounded-full border border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.35)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#b5532a] animate-pulse" />
            <span className="text-[11px] font-display uppercase tracking-widest text-[#f8f4ec]/90 font-medium">
              Studio Inquiry
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <a 
              href="tel:+919820011223" 
              className="h-8 px-3 rounded-full bg-white/10 hover:bg-white/20 text-[10px] font-display uppercase tracking-wider text-white flex items-center justify-center transition"
            >
              Call
            </a>
            <a 
              href="#contact" 
              className="h-8 px-3.5 rounded-full bg-[#b5532a] text-white text-[10px] font-display uppercase tracking-wider font-semibold flex items-center gap-1 hover:bg-[#c66035] transition shadow-xs"
            >
              <span>Inquire</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

    </div>
  );
};
