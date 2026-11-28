import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AboutPage: React.FC = () => {
  const { websiteCMS } = useApp();
  const about = websiteCMS?.about;
  const branding = websiteCMS?.branding;

  return (
    <div className="bg-[#f8f4ec] text-[#2b2b2f] min-h-screen py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Editorial Header */}
        <div className="border-b border-[#2b2b2f]/10 pb-12">
          <p className="eyebrow">{about?.eyebrow || '— The Studio'}</p>
          <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="h-display text-4xl sm:text-6xl font-light text-[#0e0e10]">
              {about?.headline ? (
                <span>{about.headline}</span>
              ) : (
                <span>A one-room practice,<br /><em className="font-editorial text-[#b5532a] italic font-normal">deliberately.</em></span>
              )}
            </h1>
            <p className="max-w-md text-sm sm:text-base text-[#2b2b2f]/70 font-light leading-relaxed">
              Founded by {about?.founderName || 'Ar. Pratik Wani'}, the studio operates from {branding?.studioName || 'Mumbai'}, on projects selected for their clarity of purpose rather than their scale.
            </p>
          </div>
        </div>

        {/* Philosophy & Large Architectural Image */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6 space-y-6">
            <p className="eyebrow">— Manifesto &amp; Approach</p>
            <h2 className="font-display text-2xl sm:text-4xl font-light text-[#0e0e10]">
              {about?.founderQuote || 'We design spaces that feel inevitable.'}
            </h2>
            <p className="text-sm sm:text-base text-[#2b2b2f]/75 font-light leading-relaxed">
              {about?.manifesto || 'We do not impose a preconceived stylistic stamp onto a landscape. Instead, we interrogate the plot: where the prevailing monsoon wind blows, how the afternoon sun strikes the limestone, and how human bodies will naturally move between light and shade.'}
            </p>
            
            <div className="space-y-4 pt-2">
              {about?.corePillars && about.corePillars.length > 0 ? (
                about.corePillars.map((p, idx) => (
                  <div key={idx} className="border-l-2 border-[#b5532a] pl-4">
                    <h4 className="font-display text-xs font-semibold uppercase tracking-editorial text-[#0e0e10]">{p.title}</h4>
                    <p className="text-xs text-[#2b2b2f]/70 mt-1 font-light">{p.description}</p>
                  </div>
                ))
              ) : (
                <>
                  <div className="border-l-2 border-[#b5532a] pl-4">
                    <h4 className="font-display text-xs font-semibold uppercase tracking-editorial text-[#0e0e10]">Bioclimatic Daylight</h4>
                    <p className="text-xs text-[#2b2b2f]/70 mt-1 font-light">Shadow studies and internal courtyards that draw fresh breezes, naturally cooling spaces without artificial noise.</p>
                  </div>
                  <div className="border-l-2 border-[#b5532a] pl-4">
                    <h4 className="font-display text-xs font-semibold uppercase tracking-editorial text-[#0e0e10]">Tactile Material Authenticity</h4>
                    <p className="text-xs text-[#2b2b2f]/70 mt-1 font-light">Vein-cut travertine, quarter-sawn oak, slaked lime plaster, and solid hand-patinated brass that develop character over generations.</p>
                  </div>
                  <div className="border-l-2 border-[#b5532a] pl-4">
                    <h4 className="font-display text-xs font-semibold uppercase tracking-editorial text-[#0e0e10]">1:1 Millimeter Precision</h4>
                    <p className="text-xs text-[#2b2b2f]/70 mt-1 font-light">Single-point turnkey governance with weekly photographic progress logs accessible via our client tracking portal.</p>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-[#2b2b2f]/10 shadow-xl group">
              <img
                src={about?.studioImage || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"}
                alt={`${branding?.studioName || 'Studio'} Architecture`}
                className="w-full h-full object-cover transition-transform duration-1000 ease-editorial group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs bg-black/40 backdrop-blur-sm p-3 rounded-md">
                <span className="font-editorial italic">{branding?.studioName || 'Studio'} Practice</span>
                <span className="text-[10px] uppercase tracking-editorial text-white/80">{about?.studioLocationTag || 'BKC, Mumbai HQ'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Team Principals */}
        <div className="space-y-10 pt-10 border-t border-[#2b2b2f]/10">
          <div>
            <p className="eyebrow">— People</p>
            <h2 className="mt-2 h-display text-3xl sm:text-4xl font-light text-[#0e0e10]">
              Principals &amp; Studio Collaborators
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {websiteCMS.teamMembers.map((member) => (
              <div key={member.id} className="bg-[#eee8dc]/70 rounded-2xl p-6 border border-[#2b2b2f]/10 space-y-4 hover:bg-[#eee8dc] transition-colors">
                <div className="aspect-square w-28 h-28 rounded-full overflow-hidden mx-auto border-2 border-[#2b2b2f]/20">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale contrast-125"
                  />
                </div>
                <div className="text-center">
                  <h3 className="font-display text-base font-medium text-[#0e0e10]">{member.name}</h3>
                  <p className="text-xs font-editorial italic text-[#b5532a] mt-0.5">{member.role}</p>
                  <p className="text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mt-1">{member.credentials}</p>
                </div>
                <p className="text-xs text-[#2b2b2f]/70 leading-relaxed text-center font-light pt-2 border-t border-[#2b2b2f]/10">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center space-y-4 pt-12 border-t border-[#2b2b2f]/10">
          <p className="eyebrow">— Start</p>
          <h3 className="h-display text-2xl sm:text-4xl font-light text-[#0e0e10]">
            Speak directly with {about?.founderName || 'Ar. Pratik Wani'}
          </h3>
          <div className="pt-2">
            <Link to="/contact" className="btn-primary">
              Begin a conversation
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
