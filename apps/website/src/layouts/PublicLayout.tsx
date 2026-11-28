import React, { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { ShieldCheck, Smartphone, ArrowRight, Globe, AlertTriangle, Power } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Logo } from '../components/common/Logo';
import { PublicNavbar } from '../components/common/PublicNavbar';
import { BackgroundAudioPlayer } from '../components/common/BackgroundAudioPlayer';

export const PublicLayout: React.FC = () => {
  const { websiteCMS, currentTenant, updateTenantStatus } = useApp();
  const location = useLocation();

  // Always show page from top view when switching menu/route
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      if (document.documentElement) document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;
    }
  }, [location.pathname]);

  // If on the vertical slider showcase, let it manage its full-viewport canvas
  const isShowcase = location.pathname === '/vertical-slider-showcase' || 
                     location.pathname === '/showcase';

  if (isShowcase) {
    return (
      <div className="w-full h-screen overflow-hidden bg-[#f8f4ec] font-sans">
        <Outlet />
        <BackgroundAudioPlayer />
      </div>
    );
  }

  const isInactive = currentTenant?.status === 'inactive';

  return (
    <div className={`min-h-screen w-full max-w-full overflow-x-hidden bg-[#f8f4ec] text-[#2b2b2f] flex flex-col font-sans selection:bg-[#2b2b2f] selection:text-[#f8f4ec] ${
      isInactive ? 'pt-9' : ''
    }`}>
      {/* SuperAdmin Controlled Website Inactive Notice Bar */}
      {isInactive && (
        <div className="fixed top-0 inset-x-0 z-[70] bg-red-600 text-white px-3 sm:px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2 shadow-lg">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span className="font-bold tracking-wider uppercase font-mono text-[11px]">WEBSITE INACTIVE:</span>
            <span className="text-[11px] sm:text-xs">
              {currentTenant?.companyName || 'This studio'} has been marked <strong>INACTIVE</strong> by the SaaS SuperAdmin.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateTenantStatus(currentTenant.id, 'active')}
              className="px-2.5 py-1 rounded bg-white text-red-700 hover:bg-zinc-100 font-semibold cursor-pointer text-[11px] transition shadow-xs"
            >
              Reactivate Website
            </button>
            <Link
              to="/superadmin"
              className="px-2.5 py-1 rounded border border-white/40 hover:bg-white/10 text-white font-medium text-[11px] transition"
            >
              SuperAdmin Control ↗
            </Link>
          </div>
        </div>
      )}

      {/* Unified Master Architectural Navbar - Single header matching Spacelume */}
      <PublicNavbar variant="standard" />

      {/* Main Page Content */}
      <main className="flex-1 w-full max-w-full overflow-x-hidden pt-14 sm:pt-16">
        <Outlet />
      </main>

      {/* Spacelume Signature Editorial Footer */}
      <footer className="relative mt-24 overflow-hidden bg-[#0e0e10] text-[#f8f4ec]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid gap-12 md:grid-cols-12">
          {/* Main Statement */}
          <div className="md:col-span-6 space-y-4">
            <p className="eyebrow text-[#f8f4ec]/50">{websiteCMS.footer?.locationHeader || 'Mumbai · BKC Headquarters, India'}</p>
            <h3 className="h-display text-3xl sm:text-5xl font-light leading-tight text-balance">
              {websiteCMS.footer?.tagline ? (
                <span>
                  {websiteCMS.footer.tagline.replace(websiteCMS.footer.taglineEmphasized || 'something', '')}
                  <em className="font-editorial text-[#b5532a] italic"> {websiteCMS.footer.taglineEmphasized || 'something'} </em>
                </span>
              ) : (
                <span>Let&#39;s design <em className="font-editorial text-[#b5532a] italic">something</em> quiet.</span>
              )}
            </h3>
            <p className="text-sm text-[#f8f4ec]/70 max-w-md leading-relaxed pt-2">
              {websiteCMS.footer?.description || `${websiteCMS.branding?.studioName || 'Pratik Wani'} ${websiteCMS.branding?.studioSubtitle || 'Architects'} is an award-winning Indian architecture, interior design, and turnkey practice. Designing spaces that feel inevitable — minimal, sensory, and timeless.`}
            </p>
            <div className="pt-4 flex flex-wrap gap-3">
              <Link 
                to="/contact" 
                className="btn-primary !bg-[#f8f4ec] !text-[#0e0e10] hover:!bg-[#e8e2d4]"
              >
                Start a project
              </Link>
              <a 
                href={`mailto:${websiteCMS.contactInfo?.email || 'contact@pratikwani.com'}`} 
                className="btn-ghost !border-[#f8f4ec]/30 !text-[#f8f4ec] hover:!border-[#f8f4ec] hover:!bg-[#f8f4ec] hover:!text-[#0e0e10]"
              >
                Write to us
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:col-span-6">
            {/* Col 1: Studio */}
            <div>
              <p className="eyebrow text-[#f8f4ec]/50">Studio</p>
              <ul className="mt-4 space-y-2.5 text-xs font-display uppercase tracking-editorial">
                <li><Link to="/" className="hover:text-[#b5532a] transition">Home</Link></li>
                <li><Link to="/projects" className="hover:text-[#b5532a] transition">Portfolio</Link></li>
                <li><Link to="/services" className="hover:text-[#b5532a] transition">Services</Link></li>
                <li><Link to="/about" className="hover:text-[#b5532a] transition">About the Studio</Link></li>
                <li><Link to="/contact" className="hover:text-[#b5532a] transition">Contact</Link></li>
              </ul>
            </div>

            {/* Col 2: Reach */}
            <div>
              <p className="eyebrow text-[#f8f4ec]/50">Reach</p>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <a href={`mailto:${websiteCMS.contactInfo?.email || 'contact@pratikwani.com'}`} className="hover:text-[#b5532a] transition font-sans">
                    {websiteCMS.contactInfo?.email || 'contact@pratikwani.com'}
                  </a>
                </li>
                <li>
                  <a href={`tel:${websiteCMS.contactInfo?.phone?.split('/')[0]?.trim() || '+919820011223'}`} className="hover:text-[#b5532a] transition font-sans">
                    {websiteCMS.contactInfo?.phone || '+91 (022) 4890 2200'}
                  </a>
                </li>
                <li className="text-[#f8f4ec]/60 font-sans">
                  {websiteCMS.contactInfo?.address || 'Pratik Wani House, BKC, Mumbai'}
                </li>
                <li className="pt-2">
                  <Link to="/project/track/PRJ-2026-001" className="text-amber-400 hover:underline font-bold flex items-center gap-1">
                    <Smartphone className="w-3 h-3" /> Live Project Tracking
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Management */}
            <div>
              <p className="eyebrow text-[#f8f4ec]/50">Platform</p>
              <ul className="mt-4 space-y-2.5 text-xs font-display uppercase tracking-editorial">
                <li>
                  <Link to="/admin/dashboard" className="text-blue-300 hover:text-white flex items-center gap-1 transition">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-400" /> Admin ERP
                  </Link>
                </li>
                <li><Link to="/website-admin" className="text-amber-300 hover:text-white transition">Website Admin CMS</Link></li>
                <li><Link to="/staff/dashboard" className="hover:text-[#b5532a] transition">Staff Portal ↗</Link></li>
                <li><Link to="/admin/projects" className="hover:text-[#b5532a] transition">Projects ERP ↗</Link></li>
                <li><Link to="/admin/materials" className="hover:text-[#b5532a] transition">Inventory ERP ↗</Link></li>
                <li><Link to="/admin/accounts" className="hover:text-[#b5532a] transition">Finance ERP ↗</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="border-t border-[#f8f4ec]/10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#f8f4ec]/50 gap-3 text-center sm:text-left">
          <p>{websiteCMS.footer?.copyright || '© 2026 Pratik Wani Architects Pvt Ltd. All rights reserved.'}</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 sm:gap-6 text-[11px] sm:text-xs">
            <span className="max-w-xs sm:max-w-none leading-relaxed">{websiteCMS.footer?.registrationNote || 'ISO 9001:2015 & ISO/IEC 27001:2022 Certified Enterprise IT Solutions Provider'}</span>
            <span className="hidden sm:inline text-[#f8f4ec]/20">|</span>
            <Link to="/login" className="text-[#f8f4ec]/80 hover:text-white transition underline sm:no-underline font-medium">
              Staff &amp; ERP Login ↗
            </Link>
          </div>
        </div>
      </footer>

      {/* Persistent Background Ambient Audio Player */}
      <BackgroundAudioPlayer />
    </div>
  );
};
