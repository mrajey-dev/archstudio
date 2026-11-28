import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  Check, 
  AlertCircle, 
  Smartphone, 
  Building2, 
  HardHat, 
  Calculator,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from './Logo';

export interface LoginFormProps {
  onSuccess?: () => void;
  isModal?: boolean;
}

type UserRole = 'admin' | 'pm' | 'supervisor' | 'accountant' | 'client';

interface RolePreset {
  role: UserRole;
  label: string;
  name: string;
  email: string;
  badge: string;
  redirectUrl: string;
  icon: React.ReactNode;
}

const PRESETS: RolePreset[] = [
  {
    role: 'admin',
    label: 'Admin',
    name: 'Admin',
    email: 'admin@architsolutions.com',
    badge: 'Full Architectural Governance',
    redirectUrl: '/admin/dashboard',
    icon: <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
  },
  {
    role: 'pm',
    label: 'Project PM',
    name: 'Project PM',
    email: 'pm@architsolutions.com',
    badge: 'CAD & Milestones',
    redirectUrl: '/admin/projects',
    icon: <Building2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
  },
  {
    role: 'supervisor',
    label: 'Site Supv',
    name: 'Site Supervisor',
    email: 'site@architsolutions.com',
    badge: 'Daily Site Logs',
    redirectUrl: '/admin/site-reports',
    icon: <HardHat className="w-3.5 h-3.5 text-amber-600 shrink-0" />
  },
  {
    role: 'accountant',
    label: 'Accounts',
    name: 'Accountant',
    email: 'accounts@architsolutions.com',
    badge: 'Invoicing & P&L',
    redirectUrl: '/admin/accounts',
    icon: <Calculator className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
  },
  {
    role: 'client',
    label: 'Client',
    name: 'Client',
    email: 'client@architsolutions.com',
    badge: 'Project Tracking',
    redirectUrl: '/project/track/PRJ-2026-001',
    icon: <Smartphone className="w-3.5 h-3.5 text-rose-600 shrink-0" />
  }
];

export type LoginPortalOption = 'website_admin' | 'saas_portal';

export const LoginForm: React.FC<LoginFormProps> = ({ onSuccess, isModal = false }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { currentTenant, users, switchUser, switchRole, theme } = useApp();

  const urlPortal = searchParams.get('portal');
  const initialPortal: LoginPortalOption = urlPortal === 'website_admin' ? 'website_admin' : 'saas_portal';

  const [portalOption, setPortalOption] = useState<LoginPortalOption>(initialPortal);
  const [activeRole, setActiveRole] = useState<UserRole>('admin');
  const [email, setEmail] = useState(initialPortal === 'website_admin' ? 'webadmin@pratikwani.com' : 'admin@architsolutions.com');
  const [password, setPassword] = useState(initialPortal === 'website_admin' ? 'webmaster2026' : 'archstudio2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedPreset = PRESETS.find(p => p.role === activeRole) || PRESETS[0];

  const handlePortalSwitch = (option: LoginPortalOption) => {
    setPortalOption(option);
    setError(null);
    if (option === 'website_admin') {
      setEmail('webadmin@pratikwani.com');
      setPassword('webmaster2026');
    } else {
      setEmail('admin@architsolutions.com');
      setPassword('archstudio2026');
      setActiveRole('admin');
    }
  };

  // Sync when URL query changes (?portal=website_admin vs ?portal=saas_portal)
  useEffect(() => {
    const p = searchParams.get('portal');
    if (p === 'website_admin' && portalOption !== 'website_admin') {
      handlePortalSwitch('website_admin');
    } else if (p === 'saas_portal' && portalOption !== 'saas_portal') {
      handlePortalSwitch('saas_portal');
    }
  }, [searchParams]);

  const handleRoleSelect = (preset: RolePreset) => {
    setActiveRole(preset.role);
    setEmail(preset.email);
    const rolePasswords: Record<UserRole, string> = {
      admin: 'archstudio2026',
      pm: 'pm2026',
      supervisor: 'site2026',
      accountant: 'accounts2026',
      client: 'client2026'
    };
    setPassword(rolePasswords[preset.role] || 'archstudio2026');
    setError(null);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your work email');
      return;
    }

    setLoading(true);
    setError(null);

    // Apply role in AppContext state
    const roleMapping: Record<string, string> = {
      admin: 'admin',
      pm: 'project_manager',
      supervisor: 'supervisor',
      accountant: 'accountant',
      client: 'client'
    };

    if (portalOption === 'website_admin') {
      switchRole('admin');
    } else {
      const cleanEmail = email.toLowerCase().trim();
      let targetRole = roleMapping[activeRole] || 'admin';
      
      if (cleanEmail.includes('account') || cleanEmail.includes('finance')) {
        targetRole = 'accountant';
      } else if (cleanEmail.includes('site@') || cleanEmail.includes('supervisor')) {
        targetRole = 'supervisor';
      } else if (cleanEmail.includes('pm@') || cleanEmail.includes('project')) {
        targetRole = 'project_manager';
      } else if (cleanEmail.includes('client')) {
        targetRole = 'client';
      } else if (cleanEmail.includes('admin@')) {
        targetRole = 'admin';
      }

      const matchingUser = users.find(u => u.role === targetRole || u.email.toLowerCase() === cleanEmail);
      if (matchingUser) {
        switchUser(matchingUser.id);
      } else {
        switchRole(targetRole as any);
      }
    }

    // Realistic authentication flow
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);

      setTimeout(() => {
        if (onSuccess) onSuccess();
        if (portalOption === 'website_admin') {
          navigate('/website-admin');
        } else {
          navigate(selectedPreset.redirectUrl);
        }
      }, 450);
    }, 550);
  };

  const handleQuickDemoClick = (preset: RolePreset) => {
    handleRoleSelect(preset);
    setLoading(true);
    setError(null);

    const roleMapping: Record<string, string> = {
      admin: 'admin',
      pm: 'project_manager',
      supervisor: 'supervisor',
      accountant: 'accountant',
      client: 'client'
    };
    const targetRole = roleMapping[preset.role] || 'admin';
    const matchingUser = users.find(u => u.role === targetRole || u.email === preset.email);
    if (matchingUser) {
      switchUser(matchingUser.id);
    } else {
      switchRole(targetRole as any);
    }

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        if (onSuccess) onSuccess();
        navigate(preset.redirectUrl);
      }, 450);
    }, 500);
  };

  const handleQuickWebsiteAdminClick = () => {
    setEmail('webadmin@pratikwani.com');
    setPassword('webmaster2026');
    setLoading(true);
    setError(null);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        if (onSuccess) onSuccess();
        navigate('/website-admin');
      }, 450);
    }, 500);
  };

  return (
    <div className="w-full text-[#2b2b2f] dark:text-[#f8f4ec] transition-colors">
      {/* Header Info - Clean & Minimal */}
      <div className={`text-center space-y-1 ${isModal ? 'mb-4' : 'mb-6'}`}>
        {!isModal && (
          <div className="flex justify-center mb-2">
            {portalOption === 'website_admin' ? (
              <Logo theme={theme === 'dark' ? 'white' : 'dark'} variant="horizontal" className="h-8 w-auto" to="" />
            ) : (
              <img 
                src="/arch-it-solution-logo.png" 
                alt="Arch IT Solution" 
                className="h-16 sm:h-18 w-auto object-contain transition-transform duration-300 hover:scale-105" 
              />
            )}
          </div>
        )}
        <h2 className="font-serif text-2xl sm:text-[28px] font-normal text-[#121316] dark:text-white tracking-tight transition-colors">
          {portalOption === 'website_admin' ? 'Website CMS' : 'Arch Studio'}
        </h2>
        <p className="text-xs text-[#787a7f] dark:text-zinc-400 font-light max-w-xs mx-auto transition-colors">
          {portalOption === 'website_admin' 
            ? 'Sign in to manage website contents and imagery'
            : 'Sign in to your architecture workspace'}
        </p>
      </div>

      {/* Inactive Studio Status Notice (Only if tenant blocked) */}
      {currentTenant?.status === 'inactive' && (
        <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl text-red-900 dark:text-red-200 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600 dark:text-red-400 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-red-800 dark:text-red-300">
              Workspace Inactive
            </p>
            <p className="text-[11px] text-red-700 dark:text-red-400 leading-relaxed">
              This tenant workspace has been paused in the SuperAdmin console.
            </p>
            <Link to="/superadmin" className="inline-block text-[10px] uppercase tracking-wider font-bold text-red-800 dark:text-red-300 hover:underline">
              Manage in SuperAdmin ↗
            </Link>
          </div>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleLoginSubmit} className="space-y-4">
        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 rounded-xl text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600 dark:text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Email */}
        <div>
          <label className="block text-[10px] font-display uppercase tracking-[0.14em] text-[#63666b] dark:text-zinc-300 font-medium mb-1.5 transition-colors">
            Work Email
          </label>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8a8d91] dark:text-zinc-400 group-focus-within:text-[#b5532a] dark:group-focus-within:text-[#e87a48] transition-colors">
              <Mail className="w-4 h-4" />
            </div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@architsolutions.com"
              className="w-full bg-white dark:bg-[#22242b] border border-[#2b2b2f]/15 dark:border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#0e0e10] dark:text-white placeholder:text-[#9ea0a5] dark:placeholder:text-zinc-500 focus:outline-none focus:border-[#b5532a] dark:focus:border-[#e87a48] focus:ring-2 focus:ring-[#b5532a]/10 dark:focus:ring-[#e87a48]/20 shadow-2xs transition-all duration-200"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-[10px] font-display uppercase tracking-[0.14em] text-[#63666b] dark:text-zinc-300 font-medium transition-colors">
              Password
            </label>
            <button
              type="button"
              onClick={() => alert('Demo password is pre-filled. You can also click any demo role below.')}
              className="text-[10px] font-display text-[#b5532a] dark:text-[#e87a48] hover:underline transition-colors cursor-pointer"
            >
              Forgot?
            </button>
          </div>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#8a8d91] dark:text-zinc-400 group-focus-within:text-[#b5532a] dark:group-focus-within:text-[#e87a48] transition-colors">
              <Lock className="w-4 h-4" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full bg-white dark:bg-[#22242b] border border-[#2b2b2f]/15 dark:border-white/15 rounded-xl pl-10 pr-11 py-2.5 text-xs text-[#0e0e10] dark:text-white placeholder:text-[#9ea0a5] dark:placeholder:text-zinc-500 focus:outline-none focus:border-[#b5532a] dark:focus:border-[#e87a48] focus:ring-2 focus:ring-[#b5532a]/10 dark:focus:ring-[#e87a48]/20 shadow-2xs transition-all duration-200 font-mono tracking-wider"
            />
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowPassword((prev) => !prev);
              }}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#8a8d91] dark:text-zinc-400 hover:text-[#0e0e10] dark:hover:text-white cursor-pointer transition-colors z-10"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              title={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4 text-[#b5532a] dark:text-[#e87a48]" />
              ) : (
                <Eye className="w-4 h-4 text-[#8a8d91] dark:text-zinc-400 hover:text-[#0e0e10] dark:hover:text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Remember me & Secure badge */}
        <div className="flex items-center justify-between text-xs text-[#63666b] dark:text-zinc-300 pt-0.5 transition-colors">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-3.5 h-3.5 rounded border-[#2b2b2f]/30 dark:border-white/30 accent-[#b5532a] cursor-pointer"
            />
            <span className="text-[11px]">Remember me</span>
          </label>
          <span className="text-[10px] uppercase tracking-wider text-emerald-800 dark:text-emerald-400 font-medium">
            SSL Secured
          </span>
        </div>

        {/* Submit button - Clean & Direct */}
        <button
          type="submit"
          disabled={loading || success}
          className={`w-full group flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-xs font-display uppercase tracking-[0.16em] font-medium transition-all duration-300 shadow-sm cursor-pointer ${
            success
              ? 'bg-emerald-600 text-white'
              : 'bg-gradient-to-r from-[#1c1d21] via-[#24262b] to-[#1c1d21] dark:from-[#262830] dark:via-[#2e313b] dark:to-[#262830] text-[#f8f4ec] dark:text-white border border-transparent dark:border-white/10 hover:from-[#0e0e10] hover:to-[#141518] dark:hover:from-[#353945] dark:hover:to-[#2b2e37] hover:shadow-md active:scale-[0.99]'
          }`}
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Authenticating...</span>
            </span>
          ) : success ? (
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-300" />
              <span>Signing in...</span>
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <span>Sign In</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform text-[#e67347]" />
            </span>
          )}
        </button>
      </form>

      {/* Simple Role Selector */}
      <div className="mt-6 pt-4 border-t border-[#2b2b2f]/10 dark:border-white/10 space-y-2">
        <p className="text-[10px] font-display uppercase tracking-[0.16em] text-[#8a8d91] dark:text-zinc-400 font-medium text-center transition-colors">
          Select Role
        </p>

        {portalOption === 'website_admin' ? (
          <button
            type="button"
            onClick={() => {
              setEmail('webadmin@pratikwani.com');
              setPassword('webmaster2026');
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-display uppercase tracking-wider bg-white hover:bg-[#faf8f5] dark:bg-[#22242b] dark:hover:bg-[#2b2e36] text-[#1c1d21] dark:text-white border border-[#2b2b2f]/15 dark:border-white/15 shadow-2xs hover:shadow-xs transition duration-200 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#b5532a] dark:text-[#e87a48]" />
            <span>Fill Website CMS Credentials</span>
          </button>
        ) : (
          <div className="grid grid-cols-5 gap-1 sm:gap-1.5">
            {PRESETS.map((preset) => {
              const isSelected = activeRole === preset.role;
              return (
                <button
                  key={preset.role}
                  type="button"
                  onClick={() => handleRoleSelect(preset)}
                  className={`flex items-center justify-center gap-1 py-2 px-1 rounded-lg text-[9px] sm:text-[10px] font-display uppercase tracking-tight sm:tracking-wider transition-all duration-200 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#1c1d21] dark:bg-[#b5532a] text-white border-[#1c1d21] dark:border-[#b5532a] shadow-xs font-semibold ring-1 ring-[#1c1d21] dark:ring-[#b5532a]'
                      : 'bg-white hover:bg-[#faf8f5] dark:bg-[#22242b] dark:hover:bg-[#2b2e36] text-[#4a4d53] dark:text-zinc-300 hover:text-[#0e0e10] dark:hover:text-white border-[#2b2b2f]/12 dark:border-white/10 hover:border-[#2b2b2f]/25 dark:hover:border-white/20 shadow-2xs'
                  }`}
                  title={`Select ${preset.label} role`}
                >
                  {preset.icon}
                  <span className="whitespace-nowrap">{preset.label}</span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#e67347] shrink-0" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
