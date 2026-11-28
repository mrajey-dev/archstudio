import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, ArrowLeft, ArrowRight, Smartphone } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { websiteCMS } = useApp();
  const branding = websiteCMS?.branding;

  const project = websiteCMS.portfolio.find(p => p.slug === slug) || websiteCMS.portfolio[0];

  return (
    <div className="bg-[#f8f4ec] text-[#2b2b2f] min-h-screen py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Back Link */}
        <div>
          <Link to="/projects" className="inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-editorial text-[#8a8d91] hover:text-[#0e0e10]">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Selected Works
          </Link>
        </div>

        {/* Project Header */}
        <div className="border-b border-[#2b2b2f]/10 pb-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="pill !bg-[#2b2b2f] !text-[#f8f4ec] !border-[#2b2b2f]">
              {project.category}
            </span>
            <span className="text-xs uppercase tracking-editorial text-[#8a8d91]">Completed {project.completionYear}</span>
            <span className="text-xs text-[#8a8d91]">·</span>
            <span className="text-xs uppercase tracking-editorial text-[#8a8d91]">{project.areaSqFt}</span>
          </div>

          <h1 className="h-display text-4xl sm:text-6xl font-light text-[#0e0e10]">
            {project.title}
          </h1>

          <p className="text-sm font-display uppercase tracking-editorial text-[#b5532a] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" /> {project.location}
          </p>
        </div>

        {/* Featured Cover Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#2b2b2f]/10 shadow-2xl">
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs bg-black/40 backdrop-blur-sm px-4 py-2 rounded-lg">
            <span className="font-editorial italic text-sm">{project.title}</span>
            <span className="font-display uppercase tracking-editorial text-[10px]">{branding?.studioName || 'Pratik Wani'} {branding?.studioSubtitle || 'Architects'} · Portfolio</span>
          </div>
        </div>

        {/* Project Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6">
          <div className="lg:col-span-8 space-y-8">
            <div>
              <p className="eyebrow">— Concept &amp; Spatial Choreography</p>
              <h2 className="font-display text-2xl sm:text-3xl font-light text-[#0e0e10] mt-2">
                A sanctuary carved for daylight and natural airflow.
              </h2>
            </div>

            <p className="text-base text-[#2b2b2f]/80 leading-relaxed font-light">
              {project.description}
            </p>

            <p className="text-sm text-[#2b2b2f]/70 leading-relaxed font-light">
              Designed to respond harmoniously to the site&#39;s microclimate and topography, this benchmark project integrates double-height volumes, cross-ventilation courtyards, and deep cantilever overhangs that shield the living spaces from intense tropical solar radiation.
            </p>

            {/* Photo Gallery */}
            {project.galleryImages && project.galleryImages.length > 0 && (
              <div className="space-y-6 pt-8 border-t border-[#2b2b2f]/10">
                <p className="eyebrow">— Plates &amp; Renderings</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {project.galleryImages.map((img, idx) => (
                    <div key={idx} className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#2b2b2f]/10 shadow-sm group">
                      <img
                        src={img}
                        alt={`${project.title} view ${idx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar Metadata */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#eee8dc]/70 rounded-2xl p-6 border border-[#2b2b2f]/10 space-y-4">
              <p className="eyebrow">— Project Data</p>

              <div className="space-y-3 text-xs divide-y divide-[#2b2b2f]/10">
                <div className="pt-2 flex justify-between">
                  <span className="text-[#8a8d91]">Typology:</span>
                  <span className="font-medium text-[#0e0e10]">{project.category}</span>
                </div>
                <div className="pt-3 flex justify-between">
                  <span className="text-[#8a8d91]">Location:</span>
                  <span className="font-medium text-[#0e0e10]">{project.location}</span>
                </div>
                <div className="pt-3 flex justify-between">
                  <span className="text-[#8a8d91]">Built Area:</span>
                  <span className="font-medium text-[#0e0e10]">{project.areaSqFt}</span>
                </div>
                <div className="pt-3 flex justify-between">
                  <span className="text-[#8a8d91]">Year of Handover:</span>
                  <span className="font-medium text-[#0e0e10]">{project.completionYear}</span>
                </div>
                <div className="pt-3 flex justify-between">
                  <span className="text-[#8a8d91]">Turnkey Execution:</span>
                  <span className="font-medium text-emerald-800">Delivered on time</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#2b2b2f]/10 space-y-3">
                <Link
                  to="/project/track/PRJ-2026-001"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-full border border-amber-600/30 bg-amber-500/10 text-amber-900 text-xs font-display uppercase tracking-editorial font-semibold hover:bg-amber-500 hover:text-white transition"
                >
                  <Smartphone className="w-3.5 h-3.5 text-amber-700" />
                  <span>Sample Client Portal ↗</span>
                </Link>

                <Link
                  to="/contact"
                  className="w-full btn-primary !py-2.5 !text-[11px] justify-center"
                >
                  <span>Inquire for Similar Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
