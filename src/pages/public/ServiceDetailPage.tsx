import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  Smartphone, 
  Layers, 
  Building2, 
  Home, 
  Hotel, 
  Building, 
  Compass, 
  Utensils, 
  Trees 
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { websiteCMS } = useApp();

  const services = websiteCMS.services || [];

  // Match service by slug or id or title slugified
  const currentService = services.find(s => {
    const sSlug = s.slug || s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return sSlug === slug || s.id === slug || s.slug === `srv-${slug}`;
  });

  if (!currentService) {
    return (
      <div className="bg-[#f8f4ec] dark:bg-[#0e0e10] text-[#2b2b2f] dark:text-[#f8f4ec] min-h-[70vh] flex items-center justify-center py-20 px-4">
        <div className="max-w-md w-full bg-white dark:bg-[#18191e] p-8 rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 text-center shadow-lg space-y-4">
          <Layers className="w-10 h-10 text-[#b5532a] mx-auto" />
          <h2 className="font-display text-2xl font-light text-[#0e0e10] dark:text-white">Service Not Found</h2>
          <p className="text-xs text-[#8a8d91] dark:text-zinc-400">
            The requested service capability "{slug}" is not currently available or has been updated.
          </p>
          <div className="pt-2">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1c1d21] dark:bg-[#b5532a] text-white text-xs font-display uppercase tracking-wider font-medium hover:bg-[#0e0e10] dark:hover:bg-[#c75e32] transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Services</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Related or other services
  const otherServices = services.filter(s => s.id !== currentService.id);

  // Split title for editorial styling
  const titleWords = currentService.title.split(' ');
  const mainTitlePart = titleWords[0];
  const restTitlePart = titleWords.slice(1).join(' ');

  return (
    <div className="bg-[#f8f4ec] dark:bg-[#0e0e10] text-[#2b2b2f] dark:text-[#f8f4ec] min-h-screen py-12 sm:py-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        
        {/* Navigation Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-mono text-[#8a8d91] dark:text-zinc-400 uppercase tracking-wider">
          <Link to="/" className="hover:text-[#b5532a] transition">Home</Link>
          <span>/</span>
          <Link to="/services" className="hover:text-[#b5532a] transition">Services</Link>
          <span>/</span>
          <span className="text-[#0e0e10] dark:text-white font-medium">{currentService.title}</span>
        </div>

        {/* Hero Header */}
        <div className="border-b border-[#2b2b2f]/10 dark:border-white/10 pb-10 sm:pb-14">
          <div className="flex items-center gap-2 text-[#b5532a] text-xs font-mono uppercase tracking-widest font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Studio Specialized Practice</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-10">
            <div className="max-w-3xl">
              <h1 className="h-display text-4xl sm:text-6xl font-light text-[#0e0e10] dark:text-white leading-[1.1]">
                {mainTitlePart}{' '}
                <em className="font-editorial text-[#b5532a] italic font-normal">
                  {restTitlePart || 'Service'}
                </em>
              </h1>
              <p className="mt-4 sm:mt-6 text-base sm:text-lg text-[#2b2b2f]/80 dark:text-[#f8f4ec]/80 font-light leading-relaxed">
                {currentService.shortDesc}
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to={`/contact?service=${encodeURIComponent(currentService.title)}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1c1d21] dark:bg-[#b5532a] text-white hover:bg-[#0e0e10] dark:hover:bg-[#c75e32] text-xs font-display uppercase tracking-wider font-medium transition shadow-md"
              >
                <span>Commission Brief</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/project/track/PRJ-2026-001"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#2b2b2f]/20 dark:border-white/20 text-[#2b2b2f] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 text-xs font-display uppercase tracking-wider font-medium transition"
              >
                <Smartphone className="w-3.5 h-3.5 text-amber-500" />
                <span>Live Tracking ↗</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Featured Image & Detailed Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          {/* Main Visual */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-2xl overflow-hidden border border-[#2b2b2f]/10 dark:border-white/10 shadow-xl group bg-black/5 dark:bg-white/5">
              <img
                src={currentService.featuredImage}
                alt={currentService.title}
                className="w-full h-full object-cover transition-transform duration-1000 ease-editorial group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <span className="text-[11px] font-display uppercase tracking-wider bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
                  {currentService.title} · Studio Curation
                </span>
                <span className="text-[11px] font-mono text-white/80">
                  BKC · Mumbai
                </span>
              </div>
            </div>
          </div>

          {/* Detailed Narrative & Core Philosophy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <span className="eyebrow text-[#b5532a]">Architectural Scope &amp; Methodology</span>
              <h3 className="font-display text-2xl sm:text-3xl font-light text-[#0e0e10] dark:text-white">
                Designing spaces with enduring materiality and emotional calm.
              </h3>
              <p className="text-sm sm:text-base text-[#2b2b2f]/75 dark:text-zinc-300 font-light leading-relaxed">
                {currentService.detailedDesc}
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-[#eee8dc]/70 dark:bg-[#18191e] border border-[#2b2b2f]/10 dark:border-white/10 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#b5532a] font-semibold block">
                Standard Turnkey Commitment
              </span>
              <p className="text-xs text-[#2b2b2f]/80 dark:text-zinc-400 leading-relaxed font-light">
                Every project under {currentService.title} includes dedicated project director oversight, digital milestone verification, and live daily site reporting through our client portal.
              </p>
            </div>
          </div>
        </div>

        {/* Deliverables & Milestones */}
        <div className="bg-white dark:bg-[#141519] rounded-2xl sm:rounded-3xl border border-[#2b2b2f]/10 dark:border-white/10 p-6 sm:p-10 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2b2b2f]/10 dark:border-white/10 pb-5">
            <div>
              <p className="eyebrow text-[#b5532a]">Deliverables &amp; Specifications</p>
              <h3 className="font-display text-xl sm:text-2xl font-light text-[#0e0e10] dark:text-white mt-1">
                Included Documentation &amp; Execution Milestones
              </h3>
            </div>
            <span className="text-xs font-mono text-[#8a8d91] dark:text-zinc-400">
              {currentService.deliverables?.length || 0} Key Milestones
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(currentService.deliverables || []).map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 rounded-xl bg-[#f8f4ec]/60 dark:bg-[#1a1b20] border border-[#2b2b2f]/5 dark:border-white/5 hover:border-[#b5532a]/30 transition group"
              >
                <div className="w-6 h-6 rounded-full bg-[#b5532a]/10 dark:bg-[#b5532a]/20 flex items-center justify-center text-[#b5532a] shrink-0 mt-0.5 group-hover:bg-[#b5532a] group-hover:text-white transition">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#8a8d91] dark:text-zinc-500 block mb-0.5">
                    Stage 0{idx + 1}
                  </span>
                  <h4 className="text-xs sm:text-sm font-display font-medium text-[#0e0e10] dark:text-white">
                    {item}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Explore Other Services */}
        {otherServices.length > 0 && (
          <div className="space-y-6 pt-6">
            <div className="flex items-center justify-between border-b border-[#2b2b2f]/10 dark:border-white/10 pb-4">
              <div>
                <p className="eyebrow text-[#b5532a]">Explore Capabilities</p>
                <h3 className="font-display text-xl sm:text-2xl font-light text-[#0e0e10] dark:text-white mt-1">
                  Other Specialized Studio Services
                </h3>
              </div>
              <Link
                to="/services"
                className="text-xs font-display uppercase tracking-wider text-[#2b2b2f] dark:text-white hover:text-[#b5532a] flex items-center gap-1"
              >
                <span>View All Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {otherServices.map((srv) => {
                const sSlug = srv.slug || srv.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                return (
                  <Link
                    key={srv.id}
                    to={`/services/${sSlug}`}
                    className="group bg-white dark:bg-[#18191e] rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-black/5 dark:bg-white/5">
                      <img
                        src={srv.featuredImage}
                        alt={srv.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <span className="absolute bottom-2.5 left-3 text-[10px] font-mono uppercase tracking-wider text-white">
                        {srv.title}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                      <p className="text-xs text-[#2b2b2f]/70 dark:text-zinc-400 line-clamp-2 font-light">
                        {srv.shortDesc}
                      </p>
                      <div className="pt-2 border-t border-[#2b2b2f]/5 dark:border-white/5 flex items-center justify-between text-xs font-display uppercase tracking-wider text-[#0e0e10] dark:text-white group-hover:text-[#b5532a] transition">
                        <span>Explore Discipline</span>
                        <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom CTA Banner */}
        <div className="rounded-2xl sm:rounded-3xl bg-[#2b2b2f] dark:bg-[#1a1b20] text-[#f8f4ec] p-8 sm:p-14 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
          <div className="max-w-xl space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#e07a4a]">
              Direct Architect Engagement
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-light text-white">
              Planning a <em className="font-editorial text-[#e07a4a] italic">{currentService.title}</em> commission?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
              We accept a limited number of commissions each year to ensure personal partner oversight from initial sketch to final turnkey handover.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              to={`/contact?service=${encodeURIComponent(currentService.title)}`}
              className="px-6 py-3 rounded-full bg-[#f8f4ec] text-[#0e0e10] hover:bg-white text-xs font-display uppercase tracking-wider font-semibold transition text-center"
            >
              Start Your Project
            </Link>
            <Link
              to="/about"
              className="px-5 py-3 rounded-full border border-white/20 hover:bg-white/10 text-white text-xs font-display uppercase tracking-wider font-medium transition text-center"
            >
              About the Studio
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
