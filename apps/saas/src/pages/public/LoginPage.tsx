import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Server, ShieldCheck, CheckCircle2, Award, Cloud, Cpu, Sun, Moon } from 'lucide-react';
import { LoginForm } from '../../components/common/LoginForm';
import { Logo } from '../../components/common/Logo';
import { useApp } from '../../context/AppContext';

export const LoginPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const portal = searchParams.get('portal');
  const isSaas = portal !== 'website_admin';
  const { theme, toggleTheme } = useApp();

  return (
    <div className="min-h-screen w-full bg-[#f8f4ec] dark:bg-[#0c0d10] flex flex-col justify-between text-[#2b2b2f] dark:text-[#f8f4ec] relative selection:bg-[#b5532a]/20 selection:text-[#b5532a] overflow-x-hidden transition-colors duration-300">
      {/* Architectural blueprint grid watermark */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.035] dark:opacity-[0.04]" 
        style={{ 
          backgroundImage: theme === 'dark'
            ? 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)'
            : 'radial-gradient(#2b2b2f 1px, transparent 1px)', 
          backgroundSize: '24px 24px' 
        }} 
      />

      {/* Top minimal bar */}
      <header className="relative z-10 w-full border-b border-[#2b2b2f]/10 dark:border-white/10 bg-[#f8f4ec]/85 dark:bg-[#0e0f13]/85 backdrop-blur-md px-4 sm:px-10 py-3.5 flex items-center justify-between transition-colors">
        {isSaas ? (
          <div className="flex items-center gap-2.5">
            <img 
              src="/arch-it-solution-logo.png" 
              alt="Arch IT Solution" 
              className="h-8 w-8 object-contain" 
            />
            <div className="flex flex-col">
              <span className="font-display font-bold text-xs uppercase tracking-[0.16em] text-[#141518] dark:text-white transition-colors">
                Arch IT Solutions
              </span>
              <span className="text-[9px] text-[#717378] dark:text-zinc-400 tracking-wider uppercase font-medium transition-colors">
                Enterprise Architecture Platform
              </span>
            </div>
          </div>
        ) : (
          <Logo theme={theme === 'dark' ? 'white' : 'dark'} variant="horizontal" className="h-7 sm:h-8 w-auto" to="/" />
        )}

        <div className="flex items-center gap-3 sm:gap-4">
          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-1.5 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle theme mode"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-zinc-600" />
            )}
          </button>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-display uppercase tracking-[0.14em] text-[#2b2b2f]/70 dark:text-zinc-300 hover:text-[#b5532a] dark:hover:text-[#e87a48] transition-all group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            <span>{isSaas ? 'Public Showcase' : 'Back to Site'}</span>
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-10">
        <div className="w-full max-w-5xl bg-[#fcfbf9]/95 dark:bg-[#14151a] backdrop-blur-xl rounded-3xl border border-[#2b2b2f]/10 dark:border-white/10 shadow-[0_24px_70px_-15px_rgba(20,21,24,0.14),0_0_0_1px_rgba(255,255,255,0.8)_inset] dark:shadow-[0_24px_70px_-15px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.06)_inset] overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-all">
          
          {/* Left Visual Column (lg only) */}
          <div className="hidden lg:flex lg:col-span-5 relative bg-[#111215] text-[#f8f4ec] p-9 flex-col justify-between overflow-hidden border-r border-[#2b2b2f]/10 dark:border-white/10">
            {/* Background architectural image with high-contrast duotone */}
            <div 
              className="absolute inset-0 opacity-45 mix-blend-luminosity bg-cover bg-center scale-105 hover:scale-100 transition-transform duration-1000 ease-out"
              style={{
                backgroundImage: 'url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=85&w=1400&auto=format&fit=crop")'
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0f12] via-[#111215]/85 to-[#111215]/50" />

            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[10px] font-display uppercase tracking-[0.2em] text-[#f8f4ec]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e67347] animate-pulse" />
                <span>{isSaas ? 'Arch Studio · SaaS ERP' : 'Enterprise Atelier Suite'}</span>
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-[27px] font-light text-white leading-snug tracking-tight">
                  {isSaas ? 'The Operating System for Modern Architecture Studios.' : '“Architecture is the thoughtful making of spaces.”'}
                </h3>
                <p className="text-[11px] font-display uppercase tracking-[0.16em] text-[#e67347] font-medium">
                  {isSaas ? 'Arch IT Solutions · Multi-Tenant Platform' : '— Louis I. Kahn · Master Architect'}
                </p>
              </div>
              <p className="text-xs text-[#a0a3a8] font-light leading-relaxed">
                {isSaas 
                  ? 'Empowering architecture & design practices with centralized project governance, real-time BIM revisions, site audits, and chartered financials.'
                  : 'Centralized architectural governance uniting live CAD drawings, client approvals, site supervisor audits, and chartered financial accounting in one unified atelier console.'}
              </p>
            </div>

            <div className="relative z-10 space-y-3 pt-6 border-t border-white/12">
              <div className="flex items-center gap-2.5 text-xs text-[#f8f4ec]/90">
                <span className="text-[10px] font-mono text-[#e67347] font-semibold">01</span>
                <span>Multi-Tenant Architecture Studio ERP &amp; Governance</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#f8f4ec]/90">
                <span className="text-[10px] font-mono text-[#e67347] font-semibold">02</span>
                <span>Live CAD / BIM Revisions, Milestones &amp; Site Logs</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#f8f4ec]/90">
                <span className="text-[10px] font-mono text-[#e67347] font-semibold">03</span>
                <span>Enterprise Role-Based Access Control (RBAC) &amp; Security</span>
              </div>

              {/* Arch IT Solutions SaaS Footprint */}
              <div className="pt-4 flex items-center justify-between text-[9px] font-display uppercase tracking-[0.18em] text-[#8a8d91]/80 border-t border-white/8 mt-3">
                <span className="flex items-center gap-1.5">
                  <Server className="w-3 h-3 text-[#e67347]" />
                  <span>Arch IT Solutions HQ</span>
                </span>
                <span>Global Multi-Tenant Platform</span>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center bg-white/80 dark:bg-[#18191f] backdrop-blur-md transition-colors">
            <LoginForm isModal={false} />
          </div>
        </div>
      </main>

      {/* Footer minimal info */}
      <footer className="relative z-10 w-full border-t border-[#2b2b2f]/10 dark:border-white/10 py-3.5 px-4 sm:px-8 text-center text-xs text-[#8a8d91] dark:text-zinc-500 font-display tracking-wide transition-colors">
        &copy; {new Date().getFullYear()} Arch IT Solutions &middot; Arch Studio &middot; All Rights Reserved
      </footer>
    </div>
  );
};
