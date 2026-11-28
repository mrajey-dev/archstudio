import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Search, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProjectsPage: React.FC = () => {
  const { websiteCMS } = useApp();
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Villa', 'Apartment', 'Commercial', 'Residential', 'Hospitality'];

  const filtered = websiteCMS.portfolio.filter(item => {
    const matchesCat = selectedCat === 'All' || item.category === selectedCat;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-[#f8f4ec] text-[#2b2b2f] min-h-screen py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Editorial Page Header */}
        <div className="border-b border-[#2b2b2f]/10 pb-12">
          <p className="eyebrow">— Selected Works</p>
          <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="h-display text-4xl sm:text-6xl font-light text-[#0e0e10]">
              Rooms, villas &amp;<br />
              <em className="font-editorial text-[#b5532a] italic font-normal">estates.</em>
            </h1>
            <p className="max-w-md text-sm sm:text-base text-[#2b2b2f]/70 font-light leading-relaxed">
              A curated index of residential sanctuaries, coastal pavilions, and contemporary workplaces designed across India and the Gulf.
            </p>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-4">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`pill transition cursor-pointer ${
                  selectedCat === cat 
                    ? '!bg-[#2b2b2f] !text-[#f8f4ec] !border-[#2b2b2f]' 
                    : 'hover:!bg-[#2b2b2f] hover:!text-[#f8f4ec]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-[#8a8d91] absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by project or city..."
              className="w-full pl-9 pr-4 py-2 bg-[#eee8dc]/70 border border-[#2b2b2f]/15 rounded-full text-xs text-[#0e0e10] placeholder-[#8a8d91] focus:outline-none focus:border-[#b5532a]"
            />
          </div>
        </div>

        {/* Projects Grid matching Spacelume */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filtered.map((proj, idx) => (
            <article key={proj.id} className="group">
              <Link to={`/projects/${proj.slug}`} className="block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#0e0e10]/5 border border-[#2b2b2f]/10 shadow-sm">
                  <img
                    src={proj.coverImage}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-editorial group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {/* Category Pill & Year */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] uppercase tracking-editorial text-white">
                    <span className="pill !bg-black/40 !text-white !border-white/20">
                      {proj.category}
                    </span>
                    <span>{proj.completionYear || '2025'} ↗</span>
                  </div>

                  {/* Bottom Metadata */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-display text-lg font-light group-hover:text-amber-300 transition-colors">
                        {proj.title}
                      </h3>
                      <span className="text-xs text-white/60 font-light">— 0{idx + 1}</span>
                    </div>
                    <p className="mt-1 text-[11px] uppercase tracking-editorial text-white/80">
                      {proj.location} · {proj.areaSqFt || '3,400 sq.ft'}
                    </p>
                  </div>
                </div>
              </Link>

              <div className="mt-3 flex items-center justify-between text-xs text-[#8a8d91]">
                <span className="font-light truncate max-w-[240px]">{proj.description}</span>
                <Link to={`/projects/${proj.slug}`} className="text-[10px] uppercase tracking-editorial text-[#b5532a] font-semibold hover:underline flex items-center gap-1">
                  <span>View</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Inquire Bottom Banner */}
        <div className="mt-20 border-t border-[#2b2b2f]/10 pt-16 text-center space-y-4">
          <p className="eyebrow">— Commission</p>
          <h2 className="h-display text-3xl sm:text-4xl font-light text-[#0e0e10]">
            Ready to commission your <em className="font-editorial text-[#b5532a] italic font-normal">site</em>?
          </h2>
          <p className="text-sm text-[#2b2b2f]/70 max-w-md mx-auto font-light">
            We collaborate with clients across India from land acquisition to final interior handover.
          </p>
          <div className="pt-2">
            <Link to="/contact" className="btn-primary">
              Schedule Studio Consultation
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
