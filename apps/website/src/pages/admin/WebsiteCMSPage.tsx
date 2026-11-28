import React, { useState } from 'react';
import { 
  Globe, 
  Save, 
  Sparkles, 
  CheckCircle2, 
  ExternalLink, 
  Compass, 
  Plus, 
  Trash2, 
  Edit3, 
  Layers, 
  Star,
  Users,
  Image as ImageIcon
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const WebsiteCMSPage: React.FC = () => {
  const { websiteCMS, updateWebsiteCMS, publishWebsiteCMS } = useApp();

  const [activeTab, setActiveTab] = useState<'hero' | 'services' | 'portfolio' | 'team' | 'testimonials' | 'articles'>('hero');
  const [publishedAlert, setPublishedAlert] = useState(false);

  // Local editable copies
  const [heroTitle, setHeroTitle] = useState(websiteCMS.heroTitle);
  const [heroSubtitle, setHeroSubtitle] = useState(websiteCMS.heroSubtitle);
  const [projectsCount, setProjectsCount] = useState(websiteCMS.companyStats.projectsCompleted);
  const [builtSpace, setBuiltSpace] = useState(websiteCMS.companyStats.squareFeetBuilt);
  const [awardsCount, setAwardsCount] = useState(websiteCMS.companyStats.designAwards);

  const handleSaveHero = (e: React.FormEvent) => {
    e.preventDefault();
    updateWebsiteCMS({
      ...websiteCMS,
      heroTitle,
      heroSubtitle,
      companyStats: {
        ...websiteCMS.companyStats,
        projectsCompleted: Number(projectsCount),
        squareFeetBuilt: builtSpace,
        designAwards: Number(awardsCount)
      }
    });
    setPublishedAlert(true);
    setTimeout(() => setPublishedAlert(false), 3000);
  };

  const handlePublishAll = () => {
    publishWebsiteCMS();
    setPublishedAlert(true);
    setTimeout(() => setPublishedAlert(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Globe className="w-6 h-6 text-blue-900" />
            Website Content Management System (CMS)
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Edit public portal headlines, featured projects, services, team bios, and testimonials with instant live publishing.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-2 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <ExternalLink className="w-3.5 h-3.5" /> View Live Public Site
          </a>

          <button
            onClick={handlePublishAll}
            className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-700 hover:brightness-110 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-300" /> Publish Updates Live
          </button>
        </div>
      </div>

      {publishedAlert && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Website content published live! All changes are instantly visible to public visitors at apexstudio.in.
        </div>
      )}

      {/* CMS Navigation Tabs */}
      <div className="flex overflow-x-auto gap-2 bg-white p-3 rounded-2xl border border-slate-200 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('hero')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap ${
            activeTab === 'hero' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Hero Banner & Company Stats
        </button>
        <button
          onClick={() => setActiveTab('portfolio')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap ${
            activeTab === 'portfolio' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Featured Portfolio ({websiteCMS.portfolio.length})
        </button>
        <button
          onClick={() => setActiveTab('services')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap ${
            activeTab === 'services' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Services & Deliverables ({websiteCMS.services.length})
        </button>
        <button
          onClick={() => setActiveTab('team')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap ${
            activeTab === 'team' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Leadership & Team Showcase
        </button>
        <button
          onClick={() => setActiveTab('testimonials')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap ${
            activeTab === 'testimonials' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Client Testimonials ({websiteCMS.testimonials.length})
        </button>
        <button
          onClick={() => setActiveTab('articles')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap ${
            activeTab === 'articles' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Journal & Blog ({websiteCMS.articles.length})
        </button>
      </div>

      {/* Tab 1: Hero & Stats */}
      {activeTab === 'hero' && (
        <form onSubmit={handleSaveHero} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">Hero Section & Front-Page Metrics</h3>
            <span className="text-xs text-slate-400 font-mono">Last Published: {websiteCMS.lastPublishedAt}</span>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Hero Main Headline</label>
              <input
                type="text"
                value={heroTitle}
                onChange={e => setHeroTitle(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-800"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Hero Subtitle & Practice Narrative</label>
              <textarea
                rows={3}
                value={heroSubtitle}
                onChange={e => setHeroSubtitle(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800 leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Projects Completed Counter</label>
                <input
                  type="number"
                  value={projectsCount}
                  onChange={e => setProjectsCount(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Delivered Built Area Label</label>
                <input
                  type="text"
                  value={builtSpace}
                  onChange={e => setBuiltSpace(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Design Awards Won</label>
                <input
                  type="number"
                  value={awardsCount}
                  onChange={e => setAwardsCount(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-2"
            >
              <Save className="w-4 h-4" /> Save & Preview Hero
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: Portfolio CMS */}
      {activeTab === 'portfolio' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900">Featured Portfolio Projects on Homepage</h3>
            <span className="text-xs text-slate-500">Changes reflect instantly in the public gallery</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {websiteCMS.portfolio.map(proj => (
              <div key={proj.id} className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="relative h-44">
                  <img src={proj.coverImage} alt={proj.title} className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 bg-slate-900/80 backdrop-blur-md text-amber-400 font-bold text-[10px] rounded">
                    {proj.category}
                  </span>
                </div>
                <div className="p-4 space-y-2 text-xs">
                  <h4 className="font-bold text-slate-900">{proj.title}</h4>
                  <p className="text-slate-500">{proj.location} • {proj.areaSqFt}</p>
                  <p className="text-slate-600 line-clamp-2 leading-relaxed">{proj.description}</p>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-emerald-700 font-bold text-[10px]">● Published on Site</span>
                    <a href={`/projects/${proj.slug}`} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                      Live Preview →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Services CMS */}
      {activeTab === 'services' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900">Services & Turnkey Offerings</h3>
            <span className="text-xs text-slate-500">Displayed on the Public Services page</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {websiteCMS.services.map(srv => (
              <div key={srv.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm">{srv.title}</h4>
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 text-[10px] font-bold rounded">Active</span>
                </div>
                <p className="text-slate-600 leading-relaxed">{srv.detailedDesc}</p>
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Deliverables List:</span>
                  <div className="flex flex-wrap gap-1">
                    {srv.deliverables.map((d, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[11px]">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Team CMS */}
      {activeTab === 'team' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900">Leadership Showcase on Public About & Team Pages</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {websiteCMS.teamMembers.map(tm => (
              <div key={tm.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3 text-center text-xs">
                <img src={tm.photo} alt={tm.name} className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-amber-500/50" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{tm.name}</h4>
                  <p className="text-amber-800 font-medium">{tm.role}</p>
                  <p className="text-[10px] text-slate-400 font-mono">{tm.credentials}</p>
                </div>
                <p className="text-slate-600 leading-relaxed text-left">{tm.bio}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Testimonials CMS */}
      {activeTab === 'testimonials' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900">Client Reviews & Endorsements</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {websiteCMS.testimonials.map(t => (
              <div key={t.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3 text-xs">
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.clientName} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-slate-900">{t.clientName}</h4>
                    <p className="text-slate-500">{t.projectTitle}</p>
                  </div>
                </div>
                <p className="text-slate-700 italic leading-relaxed">"{t.review}"</p>
                <div className="flex gap-1 text-amber-500">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

