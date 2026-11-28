import React, { useState } from 'react';
import { Calendar, Clock, User, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const BlogPage: React.FC = () => {
  const { websiteCMS } = useApp();
  const [selectedArticle, setSelectedArticle] = useState<any | null>(null);

  return (
    <div className="space-y-12 py-12 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">Architectural Journal & Insights</span>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Essays on Architecture, Stone & Spatial Craft
        </h1>
        <p className="text-sm text-slate-600">
          Perspectives on sustainable tropical residences, biophilic cooling, and European material curation.
        </p>
      </div>

      {selectedArticle ? (
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
          <button
            onClick={() => setSelectedArticle(null)}
            className="text-xs font-semibold text-amber-700 hover:underline cursor-pointer"
          >
            ← Back to All Articles
          </button>
          <div className="rounded-2xl overflow-hidden h-72 border border-slate-200">
            <img src={selectedArticle.coverImage} alt={selectedArticle.title} className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span>By {selectedArticle.author}</span>
            <span>• {selectedArticle.publishDate}</span>
            <span>• {selectedArticle.category}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">{selectedArticle.title}</h2>
          <div className="text-sm text-slate-600 leading-relaxed space-y-4">
            <p>{selectedArticle.excerpt}</p>
            <p>{selectedArticle.content}</p>
            <p>
              When detailing cantilever concrete slabs, thermal break connectors become critical to prevent thermal bridging between outdoor balconies and climatized living lounges. Our practice incorporates low-emissivity double glazing paired with custom motorized timber louvers that automatically pivot in response to solar azimuth sensors.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {websiteCMS.articles.map((art) => (
            <div
              key={art.id}
              onClick={() => setSelectedArticle(art)}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xs hover:border-amber-500/60 hover:shadow-lg transition cursor-pointer flex flex-col"
            >
              <div className="h-60 overflow-hidden relative">
                <img src={art.coverImage} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-md text-[10px] font-bold text-slate-900 rounded-md shadow-xs">
                  {art.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {art.publishDate}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {art.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                    {art.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {art.excerpt}
                  </p>
                </div>
                <div className="pt-2 text-xs font-semibold text-amber-700 flex items-center gap-1">
                  Read Article →
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
