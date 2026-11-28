import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Building2, 
  ShieldCheck, 
  Plus, 
  Search, 
  Power, 
  KeyRound, 
  ExternalLink, 
  CheckCircle2, 
  XCircle, 
  Copy, 
  Check, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Globe, 
  UserCheck, 
  BarChart3, 
  Layers, 
  DollarSign, 
  X,
  AlertTriangle,
  History,
  Lock,
  Mail,
  Phone,
  Sparkles,
  Server
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { TenantCompany, TenantPlan, TenantStatus } from '../../types';

export const SuperAdminPage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    tenants, 
    currentTenant, 
    addTenant, 
    updateTenantStatus, 
    deleteTenant, 
    switchCurrentTenant,
    switchUser,
    users,
    activityLogs
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [planFilter, setPlanFilter] = useState<'all' | TenantPlan>('all');
  const [activeTab, setActiveTab] = useState<'tenants' | 'audit'>('tenants');

  // Always show page from top view when switching tabs
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  }, [activeTab]);

  // Modal State for Onboarding New Tenant
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newCompany, setNewCompany] = useState({
    companyName: '',
    slug: '',
    domain: '',
    ownerName: '',
    ownerEmail: '',
    ownerPassword: 'arch' + Math.floor(1000 + Math.random() * 9000) + '!',
    ownerPhone: '+91 ',
    plan: 'Professional' as TenantPlan,
    status: 'active' as TenantStatus,
    monthlyFee: 9999
  });

  const [copiedTenantId, setCopiedTenantId] = useState<string | null>(null);
  const [showPasswordMap, setShowPasswordMap] = useState<Record<string, boolean>>({});
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  // Filter tenants
  const filteredTenants = tenants.filter((t) => {
    const matchesSearch = 
      t.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.ownerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.domain.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    const matchesPlan = planFilter === 'all' || t.plan === planFilter;
    return matchesSearch && matchesStatus && matchesPlan;
  });

  // Calculate SaaS KPIs
  const totalTenants = tenants.length;
  const activeTenants = tenants.filter(t => t.status === 'active').length;
  const inactiveTenants = tenants.filter(t => t.status === 'inactive').length;
  const totalMRR = tenants.reduce((acc, t) => acc + (t.status === 'active' ? t.monthlyFee : 0), 0);
  const totalProjectsAcrossAll = tenants.reduce((acc, t) => acc + t.projectsCount, 0);

  // Handle auto-slug on company name typing
  const handleCompanyNameChange = (name: string) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
    setNewCompany(prev => ({
      ...prev,
      companyName: name,
      slug,
      domain: `${slug || 'studio'}.archistudio.com`
    }));
  };

  // Plan pricing sync
  const handlePlanChange = (plan: TenantPlan) => {
    let fee = 4999;
    if (plan === 'Professional') fee = 9999;
    if (plan === 'Enterprise') fee = 14999;
    setNewCompany(prev => ({ ...prev, plan, monthlyFee: fee }));
  };

  // Create new tenant & company owner login
  const handleCreateTenant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany.companyName || !newCompany.ownerEmail || !newCompany.ownerName) {
      alert('Please fill all required fields');
      return;
    }

    const created = addTenant({
      companyName: newCompany.companyName,
      slug: newCompany.slug || 'studio-' + Date.now(),
      domain: newCompany.domain || 'studio.archistudio.com',
      ownerName: newCompany.ownerName,
      ownerEmail: newCompany.ownerEmail,
      ownerPassword: newCompany.ownerPassword,
      ownerPhone: newCompany.ownerPhone,
      status: newCompany.status,
      plan: newCompany.plan,
      subscriptionRenewalDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      monthlyFee: newCompany.monthlyFee,
      storageLimitGB: newCompany.plan === 'Enterprise' ? 200 : newCompany.plan === 'Professional' ? 100 : 50
    });

    setIsAddModalOpen(false);
    setSuccessBanner(`Successfully provisioned "${created.companyName}". Owner login credentials created: ${created.ownerEmail}`);
    setTimeout(() => setSuccessBanner(null), 8000);

    // Reset form
    setNewCompany({
      companyName: '',
      slug: '',
      domain: '',
      ownerName: '',
      ownerEmail: '',
      ownerPassword: 'arch' + Math.floor(1000 + Math.random() * 9000) + '!',
      ownerPhone: '+91 ',
      plan: 'Professional',
      status: 'active',
      monthlyFee: 9999
    });
  };

  // 1-Click Copy Credentials
  const handleCopyCredentials = (tenant: TenantCompany) => {
    const text = `Company: ${tenant.companyName}\nLogin URL: http://localhost:5173/login\nEmail: ${tenant.ownerEmail}\nPassword: ${tenant.ownerPassword || 'architect2026'}\nDomain: ${tenant.domain}`;
    navigator.clipboard.writeText(text);
    setCopiedTenantId(tenant.id);
    setTimeout(() => setCopiedTenantId(null), 2500);
  };

  // Toggle password visibility
  const togglePasswordVisibility = (id: string) => {
    setShowPasswordMap(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Impersonate / Log In as Company Owner
  const handleImpersonateOwner = (tenant: TenantCompany) => {
    // Switch active simulated tenant
    switchCurrentTenant(tenant.id);

    // Switch current user to this owner if exists or admin
    const ownerUser = users.find(u => u.email.toLowerCase() === tenant.ownerEmail.toLowerCase());
    if (ownerUser) {
      switchUser(ownerUser.id);
    }
    navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#0d0e12] text-[#e2e4e9] font-sans selection:bg-[#3b82f6] selection:text-white pb-20">
      
      {/* SuperAdmin Top Master Nav */}
      <header className="sticky top-0 z-50 bg-[#121318]/90 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <Server className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-sm sm:text-base font-bold tracking-tight text-white">
                ArchiCloud SaaS Engine
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase bg-blue-500/15 border border-blue-500/30 text-blue-400 font-semibold">
                SuperAdmin v2.8
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 font-light">
              Master Multi-Tenant Provisioning &amp; Website Status Control
            </p>
          </div>
        </div>

        {/* Quick Nav actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/"
            target="_blank"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 text-xs text-zinc-300 hover:text-white hover:bg-white/10 transition"
          >
            <Globe className="w-3.5 h-3.5 text-blue-400" />
            <span>Visit Active Studio Site</span>
            <ExternalLink className="w-3 h-3 text-zinc-400" />
          </Link>
          <Link
            to="/admin/dashboard"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 text-xs text-zinc-300 hover:text-white hover:bg-white/10 transition"
          >
            <Building2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Studio ERP</span>
          </Link>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium shadow-md shadow-blue-600/30 transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Onboard Architecture Studio</span>
          </button>
        </div>
      </header>

      {/* Main SuperAdmin Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">

        {/* Success Alert Banner */}
        {successBanner && (
          <div className="p-4 bg-emerald-950/70 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs sm:text-sm flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{successBanner}</span>
            </div>
            <button onClick={() => setSuccessBanner(null)} className="text-emerald-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Current Active Studio Live Controller Banner */}
        <div className="bg-[#161821] border border-white/10 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-40 bg-gradient-to-bl from-blue-500/10 to-transparent pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                  Current Selected Studio (Public Domain)
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-800 text-zinc-300">
                  {currentTenant.domain}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-semibold text-white flex items-center gap-2">
                <span>{currentTenant.companyName}</span>
                <span className="text-xs font-normal text-zinc-400">
                  (Owner: <strong>{currentTenant.ownerName}</strong>)
                </span>
              </h2>
              <p className="text-xs text-zinc-400 max-w-2xl">
                SuperAdmin controls whether this architecture company's website is public &amp; accessible or inactive/suspended.
              </p>
            </div>

            {/* Quick Toggle Website Status */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-black/40 border border-white/10">
                <span className="text-xs text-zinc-400">Website Status:</span>
                {currentTenant.status === 'active' ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>ACTIVE (LIVE)</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-500/20 text-red-400 border border-red-500/30">
                    <span className="w-2 h-2 rounded-full bg-red-400" />
                    <span>INACTIVE (PAUSED)</span>
                  </span>
                )}
              </div>

              {/* Instant Toggle Button */}
              <button
                type="button"
                onClick={() => updateTenantStatus(currentTenant.id, currentTenant.status === 'active' ? 'inactive' : 'active')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer shadow-lg ${
                  currentTenant.status === 'active'
                    ? 'bg-red-600/90 hover:bg-red-600 text-white border border-red-500/40 shadow-red-600/20'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-500/40 shadow-emerald-600/20'
                }`}
              >
                <Power className="w-3.5 h-3.5" />
                <span>
                  {currentTenant.status === 'active' ? 'Set Website INACTIVE' : 'Activate Website (Go Live)'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Global SaaS Platform KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#161821] border border-white/10 rounded-2xl p-4 sm:p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs mb-2">
              <span>Total Architecture Tenants</span>
              <Building2 className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-white">
              {totalTenants}
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              {tenants.filter(t => t.plan === 'Enterprise').length} Enterprise · {tenants.filter(t => t.plan === 'Professional').length} Pro
            </p>
          </div>

          <div className="bg-[#161821] border border-white/10 rounded-2xl p-4 sm:p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs mb-2">
              <span>Active vs Inactive Websites</span>
              <Power className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-emerald-400 flex items-center gap-2">
              <span>{activeTenants}</span>
              <span className="text-sm font-normal text-zinc-400">Active</span>
              <span className="text-zinc-600">/</span>
              <span className="text-red-400">{inactiveTenants}</span>
              <span className="text-sm font-normal text-zinc-400">Inactive</span>
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              Controlled by SuperAdmin
            </p>
          </div>

          <div className="bg-[#161821] border border-white/10 rounded-2xl p-4 sm:p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs mb-2">
              <span>SaaS Monthly Revenue (MRR)</span>
              <DollarSign className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-white">
              ₹{totalMRR.toLocaleString('en-IN')}
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              ARR: ₹{(totalMRR * 12).toLocaleString('en-IN')}/yr
            </p>
          </div>

          <div className="bg-[#161821] border border-white/10 rounded-2xl p-4 sm:p-5">
            <div className="flex items-center justify-between text-zinc-400 text-xs mb-2">
              <span>Projects Managed Across Studios</span>
              <Layers className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-white">
              {totalProjectsAcrossAll}
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              Live construction milestones
            </p>
          </div>
        </div>

        {/* Tabs: Tenants Directory vs Audit History */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('tenants')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display uppercase tracking-wider font-semibold transition cursor-pointer ${
                activeTab === 'tenants'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Architecture Tenants Directory ({filteredTenants.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('audit')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-display uppercase tracking-wider font-semibold transition cursor-pointer ${
                activeTab === 'audit'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span>SuperAdmin Audit Logs</span>
            </button>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Company Owner Login</span>
          </button>
        </div>

        {/* Tab 1: Tenants Directory Table */}
        {activeTab === 'tenants' && (
          <div className="space-y-4">
            
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#161821] p-3 rounded-xl border border-white/10">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by architecture firm name, owner name, email or domain..."
                  className="w-full bg-black/40 border border-white/10 rounded-lg pl-9 pr-4 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 transition"
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-zinc-300 focus:outline-none focus:border-blue-500"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active Only</option>
                  <option value="inactive">Inactive Only</option>
                </select>

                <select
                  value={planFilter}
                  onChange={(e) => setPlanFilter(e.target.value as any)}
                  className="bg-black/40 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-zinc-300 focus:outline-none focus:border-blue-500"
                >
                  <option value="all">All Plans</option>
                  <option value="Enterprise">Enterprise</option>
                  <option value="Professional">Professional</option>
                  <option value="Starter">Starter</option>
                </select>
              </div>
            </div>

            {/* Tenants Data Table */}
            <div className="bg-[#161821] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-black/30 text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                      <th className="py-3 px-4">Architecture Studio</th>
                      <th className="py-3 px-4">Owner Login Credentials</th>
                      <th className="py-3 px-4">Website Status (SuperAdmin Control)</th>
                      <th className="py-3 px-4">SaaS Tier</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-xs">
                    {filteredTenants.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-zinc-500">
                          No architecture tenants match your filter criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredTenants.map((tenant) => {
                        const isCurrent = tenant.id === currentTenant.id;
                        const isPasswordVisible = showPasswordMap[tenant.id] || false;
                        const isCopied = copiedTenantId === tenant.id;

                        return (
                          <tr 
                            key={tenant.id} 
                            className={`transition hover:bg-white/[0.02] ${
                              isCurrent ? 'bg-blue-500/[0.04]' : ''
                            }`}
                          >
                            {/* Company & Domain */}
                            <td className="py-4 px-4 align-top">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-white text-sm">
                                    {tenant.companyName}
                                  </span>
                                  {isCurrent && (
                                    <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-blue-500/20 text-blue-300 border border-blue-500/30">
                                      CURRENT
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 font-mono">
                                  <Globe className="w-3 h-3 text-zinc-500" />
                                  <span>{tenant.domain}</span>
                                </div>
                                <div className="text-[10px] text-zinc-500">
                                  {tenant.projectsCount} Projects · {tenant.staffCount} Staff · Created {tenant.createdAt}
                                </div>
                              </div>
                            </td>

                            {/* Owner Credentials */}
                            <td className="py-4 px-4 align-top">
                              <div className="space-y-1.5">
                                <div className="font-medium text-white flex items-center gap-1.5">
                                  <UserCheck className="w-3.5 h-3.5 text-blue-400" />
                                  <span>{tenant.ownerName}</span>
                                </div>
                                
                                {/* Email */}
                                <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-300">
                                  <Mail className="w-3 h-3 text-zinc-500" />
                                  <span>{tenant.ownerEmail}</span>
                                </div>

                                {/* Password with reveal & copy */}
                                <div className="flex items-center gap-2">
                                  <div className="flex items-center gap-1.5 font-mono text-[11px] bg-black/40 px-2 py-0.5 rounded border border-white/10 text-zinc-300">
                                    <Lock className="w-3 h-3 text-zinc-500" />
                                    <span>
                                      {isPasswordVisible ? (tenant.ownerPassword || 'architect2026') : '••••••••••••'}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => togglePasswordVisibility(tenant.id)}
                                      className="text-zinc-400 hover:text-white ml-1 cursor-pointer"
                                      title={isPasswordVisible ? 'Hide Password' : 'Show Password'}
                                    >
                                      {isPasswordVisible ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                                    </button>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => handleCopyCredentials(tenant)}
                                    className="p-1 rounded bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition cursor-pointer"
                                    title="Copy full owner credentials"
                                  >
                                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                                  </button>
                                </div>
                              </div>
                            </td>

                            {/* Status & SuperAdmin Control Switch */}
                            <td className="py-4 px-4 align-top">
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  {tenant.status === 'active' ? (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                      <span>ACTIVE</span>
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-red-500/20 text-red-400 border border-red-500/30">
                                      <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                                      <span>INACTIVE</span>
                                    </span>
                                  )}
                                </div>

                                {/* Instant Switch Button */}
                                <button
                                  type="button"
                                  onClick={() => updateTenantStatus(tenant.id, tenant.status === 'active' ? 'inactive' : 'active')}
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase tracking-wider font-medium transition cursor-pointer border ${
                                    tenant.status === 'active'
                                      ? 'border-red-500/30 text-red-400 hover:bg-red-500/10'
                                      : 'border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10'
                                  }`}
                                >
                                  <Power className="w-3 h-3" />
                                  <span>{tenant.status === 'active' ? 'Deactivate Site' : 'Activate Site'}</span>
                                </button>
                              </div>
                            </td>

                            {/* Plan & Pricing */}
                            <td className="py-4 px-4 align-top">
                              <div className="space-y-1">
                                <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-display uppercase tracking-wider font-semibold ${
                                  tenant.plan === 'Enterprise'
                                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                                    : tenant.plan === 'Professional'
                                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                                    : 'bg-zinc-800 text-zinc-300'
                                }`}>
                                  {tenant.plan}
                                </span>
                                <div className="text-[11px] text-zinc-300 font-mono">
                                  ₹{tenant.monthlyFee.toLocaleString('en-IN')}/mo
                                </div>
                                <div className="text-[10px] text-zinc-500">
                                  Renews {tenant.subscriptionRenewalDate}
                                </div>
                              </div>
                            </td>

                            {/* Actions */}
                            <td className="py-4 px-4 align-top text-right">
                              <div className="flex items-center justify-end gap-2">
                                {/* Make Current Simulated Tenant */}
                                {!isCurrent && (
                                  <button
                                    type="button"
                                    onClick={() => switchCurrentTenant(tenant.id)}
                                    className="px-2.5 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-xs text-zinc-300 hover:text-white transition cursor-pointer"
                                    title="Set as active public studio"
                                  >
                                    Select Studio
                                  </button>
                                )}

                                {/* Log in as Owner (Impersonation) */}
                                <button
                                  type="button"
                                  onClick={() => handleImpersonateOwner(tenant)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/90 hover:bg-blue-600 text-white text-xs font-medium shadow-sm transition cursor-pointer"
                                  title="Log in directly to ERP as this Architecture Company Owner"
                                >
                                  <ShieldCheck className="w-3.5 h-3.5" />
                                  <span>Log In as Owner</span>
                                </button>

                                {/* Delete */}
                                {tenants.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (confirm(`Are you sure you want to delete ${tenant.companyName}?`)) {
                                        deleteTenant(tenant.id);
                                      }
                                    }}
                                    className="p-1.5 rounded-lg text-zinc-500 hover:text-red-400 hover:bg-red-500/10 transition cursor-pointer"
                                    title="Delete Tenant"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: SuperAdmin Audit Logs */}
        {activeTab === 'audit' && (
          <div className="bg-[#161821] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
            <h3 className="font-display text-base font-semibold text-white flex items-center gap-2">
              <History className="w-4 h-4 text-blue-400" />
              <span>SuperAdmin Platform Activity &amp; Governance Trail</span>
            </h3>
            <div className="divide-y divide-white/5">
              {activityLogs.slice(0, 15).map((log) => (
                <div key={log.id} className="py-3 flex items-start justify-between gap-4 text-xs">
                  <div className="space-y-0.5">
                    <p className="font-medium text-white">{log.action}</p>
                    <p className="text-zinc-400 text-[11px]">{log.details}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-[10px] text-zinc-500">{log.timestamp}</span>
                    <p className="text-[10px] text-blue-400">{log.userName}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Modal: Onboard Architecture Company (SuperAdmin creates Owner Login) */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setIsAddModalOpen(false)}
          />

          {/* Dialog Container */}
          <div className="relative my-auto w-full max-w-2xl bg-[#161821] border border-white/15 rounded-2xl shadow-2xl p-6 sm:p-8 z-10 text-white max-h-[92vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 h-8 w-8 rounded-full border border-white/15 text-zinc-400 hover:text-white flex items-center justify-center hover:bg-white/10 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1 mb-6">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-mono uppercase bg-blue-500/20 text-blue-300 border border-blue-500/30">
                <Sparkles className="w-3 h-3" />
                <span>SuperAdmin Tenant Provisioning</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                Onboard Architecture Studio
              </h3>
              <p className="text-xs text-zinc-400">
                SuperAdmin creates the company login for the Architecture Company Owner. The owner can then immediately sign in to their Studio ERP.
              </p>
            </div>

            <form onSubmit={handleCreateTenant} className="space-y-5">
              {/* Studio Details */}
              <div className="space-y-3 pb-4 border-b border-white/10">
                <h4 className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold">
                  1. Architecture Studio Profile
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      Architecture Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newCompany.companyName}
                      onChange={(e) => handleCompanyNameChange(e.target.value)}
                      placeholder="e.g. Studio Lotus Architects"
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      Subdomain / Studio Gateway
                    </label>
                    <input
                      type="text"
                      value={newCompany.domain}
                      onChange={(e) => setNewCompany(prev => ({ ...prev, domain: e.target.value }))}
                      placeholder="e.g. studiolotus.archistudio.com"
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white font-mono placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Owner Credentials Created by SuperAdmin */}
              <div className="space-y-3 pb-4 border-b border-white/10">
                <h4 className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>2. Company Owner Login Credentials (Created by SuperAdmin)</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      Owner Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newCompany.ownerName}
                      onChange={(e) => setNewCompany(prev => ({ ...prev, ownerName: e.target.value }))}
                      placeholder="e.g. Ar. Ambrish Arora"
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      Owner Work Email (Login ID) *
                    </label>
                    <input
                      type="email"
                      required
                      value={newCompany.ownerEmail}
                      onChange={(e) => setNewCompany(prev => ({ ...prev, ownerEmail: e.target.value }))}
                      placeholder="e.g. ambrish@studiolotus.in"
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      Temporary / Initial Password *
                    </label>
                    <input
                      type="text"
                      required
                      value={newCompany.ownerPassword}
                      onChange={(e) => setNewCompany(prev => ({ ...prev, ownerPassword: e.target.value }))}
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white font-mono placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                    />
                    <span className="text-[10px] text-zinc-500">Auto-generated or custom secure password</span>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      Owner Phone
                    </label>
                    <input
                      type="text"
                      value={newCompany.ownerPhone}
                      onChange={(e) => setNewCompany(prev => ({ ...prev, ownerPhone: e.target.value }))}
                      placeholder="+91 98110 ..."
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* SaaS Subscription & Website Active Status */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold">
                  3. SaaS Subscription &amp; Website Status
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      SaaS Plan Tier
                    </label>
                    <select
                      value={newCompany.plan}
                      onChange={(e) => handlePlanChange(e.target.value as TenantPlan)}
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="Starter">Starter — ₹4,999/mo (5 Projects, 4 Staff)</option>
                      <option value="Professional">Professional — ₹9,999/mo (20 Projects, 15 Staff)</option>
                      <option value="Enterprise">Enterprise — ₹14,999/mo (Unlimited, 200 GB)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1">
                      Initial Website Status (SuperAdmin Controlled)
                    </label>
                    <select
                      value={newCompany.status}
                      onChange={(e) => setNewCompany(prev => ({ ...prev, status: e.target.value as TenantStatus }))}
                      className="w-full bg-black/40 border border-white/10 rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="active">Active (Website LIVE &amp; Owner can log in)</option>
                      <option value="inactive">Inactive (Website Paused / Under Review)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-white/15 bg-white/5 text-xs text-zinc-300 hover:text-white transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 transition cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Provision Studio &amp; Enable Owner Login</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

