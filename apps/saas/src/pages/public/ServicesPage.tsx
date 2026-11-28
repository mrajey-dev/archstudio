import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Smartphone, Sparkles, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ServicesPage: React.FC = () => {
  const { websiteCMS } = useApp();
  const services = websiteCMS.services || [];

  return (
    <div className="bg-[#f8f4ec] dark:bg-[#0e0e10] text-[#2b2b2f] dark:text-[#f8f4ec] min-h-screen py-16 sm:py-24 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="border-b border-[#2b2b2f]/10 dark:border-white/10 pb-12">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#b5532a] font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Studio Specialized Services</span>
          </div>
          <div className="mt-2 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="h-display text-4xl sm:text-6xl font-light text-[#0e0e10] dark:text-white leading-[1.1]">
              Six specialized<br />
              <em className="font-editorial text-[#b5532a] italic font-normal">architectural services.</em>
            </h1>
            <p className="max-w-md text-sm sm:text-base text-[#2b2b2f]/70 dark:text-zinc-400 font-light leading-relaxed">
              Applied with the same level of care to private luxury residences, boutique hotels, commercial headquarters, and contemplative landscapes. Single-point architectural accountability.
            </p>
          </div>
        </div>

        {/* Services Detailed Cards */}
        <div className="space-y-16">
          {services.map((srv, idx) => {
            const sSlug = srv.slug || srv.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
            return (
              <div
                key={srv.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center p-6 sm:p-12 bg-[#eee8dc]/60 dark:bg-[#18191e] rounded-2xl sm:rounded-3xl border border-[#2b2b2f]/10 dark:border-white/10 transition-all duration-300 hover:bg-[#eee8dc] dark:hover:bg-[#1f2027] shadow-xs"
              >
                <div className="lg:col-span-6 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="pill !bg-[#2b2b2f] dark:!bg-white !text-[#f8f4ec] dark:!text-[#0e0e10] !border-transparent font-mono text-[10px]">
                      0{idx + 1}
                    </span>
                    <span className="eyebrow text-[#b5532a]">Specialized Discipline</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-4xl font-light text-[#0e0e10] dark:text-white">
                    {srv.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#2b2b2f]/75 dark:text-zinc-300 font-light leading-relaxed">
                    {srv.detailedDesc || srv.shortDesc}
                  </p>

                  {srv.deliverables && srv.deliverables.length > 0 && (
                    <div className="pt-2">
                      <h4 className="text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] dark:text-zinc-400 mb-3">
                        Deliverables &amp; Milestones:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {srv.deliverables.map((d, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-[#2b2b2f]/85 dark:text-zinc-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#b5532a] shrink-0" />
                            <span className="truncate">{d}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-4 flex flex-wrap items-center gap-3 sm:gap-4">
                    <Link
                      to={`/services/${sSlug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1c1d21] dark:bg-[#b5532a] text-white hover:bg-[#0e0e10] dark:hover:bg-[#c75e32] text-xs font-display uppercase tracking-wider font-medium transition shadow-xs"
                    >
                      <span>Explore {srv.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to={`/contact?service=${encodeURIComponent(srv.title)}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#2b2b2f]/20 dark:border-white/20 text-[#2b2b2f] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 text-xs font-display uppercase tracking-wider font-medium transition"
                    >
                      <span>Commission Brief</span>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <Link to={`/services/${sSlug}`} className="block relative aspect-[4/3] rounded-xl overflow-hidden border border-[#2b2b2f]/10 dark:border-white/10 shadow-lg group">
                    <img
                      src={srv.featuredImage}
                      alt={srv.title}
                      className="w-full h-full object-cover transition-transform duration-1000 ease-editorial group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[10px] font-display uppercase tracking-editorial text-white bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-md">
                      <span>{websiteCMS.branding?.studioName || 'Pratik Wani'} · {srv.title}</span>
                      <span className="font-mono text-white/80">View Page ↗</span>
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
