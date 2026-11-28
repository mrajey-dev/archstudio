import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  CalendarClock, 
  Package, 
  Users, 
  UserCheck, 
  Truck, 
  Receipt, 
  Wallet, 
  ShieldAlert, 
  FolderLock, 
  BarChart3, 
  Globe, 
  Settings, 
  Smartphone, 
  HardHat, 
  ChevronRight, 
  ShieldCheck, 
  Building2, 
  Lock, 
  ChevronDown,
  PanelLeftClose,
  PanelLeft
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from './Logo';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

// Strict RBAC permissions mapping: path to authorized roles
export const ROLE_ALLOWED_PATHS: Record<string, string[]> = {
  admin: [
    '/admin/dashboard',
    '/admin/projects',
    '/admin/tasks',
    '/admin/site-reports',
    '/admin/materials',
    '/admin/suppliers',
    '/admin/customers',
    '/admin/employees',
    '/admin/accounts',
    '/admin/invoices',
    '/admin/roles',
    '/admin/documents',
    '/admin/reports',
    '/website-admin',
    '/admin/website',
    '/admin/settings',
    '/project/track/PRJ-2026-001',
    '/staff/dashboard',
    '/'
  ],
  superadmin: [
    '/admin/dashboard',
    '/admin/projects',
    '/admin/tasks',
    '/admin/site-reports',
    '/admin/materials',
    '/admin/suppliers',
    '/admin/customers',
    '/admin/employees',
    '/admin/accounts',
    '/admin/invoices',
    '/admin/roles',
    '/admin/documents',
    '/admin/reports',
    '/website-admin',
    '/admin/website',
    '/admin/settings',
    '/superadmin',
    '/project/track/PRJ-2026-001',
    '/staff/dashboard',
    '/'
  ],
  project_manager: [
    '/admin/dashboard',
    '/admin/projects',
    '/admin/tasks',
    '/admin/site-reports',
    '/admin/materials',
    '/admin/suppliers',
    '/admin/documents',
    '/project/track/PRJ-2026-001',
    '/staff/dashboard',
    '/'
  ],
  architect: [
    '/admin/dashboard',
    '/admin/projects',
    '/admin/tasks',
    '/admin/documents',
    '/admin/materials',
    '/project/track/PRJ-2026-001',
    '/'
  ],
  supervisor: [
    '/admin/site-reports',
    '/admin/tasks',
    '/admin/materials',
    '/staff/dashboard',
    '/project/track/PRJ-2026-001'
  ],
  accountant: [
    '/admin/accounts',
    '/admin/invoices',
    '/admin/suppliers',
    '/admin/reports'
  ],
  client: [
    '/project/track/PRJ-2026-001',
    '/'
  ]
};

export const ROLE_DEFAULT_PATH: Record<string, string> = {
  admin: '/admin/dashboard',
  superadmin: '/admin/dashboard',
  project_manager: '/admin/projects',
  architect: '/admin/projects',
  supervisor: '/admin/site-reports',
  accountant: '/admin/accounts',
  client: '/project/track/PRJ-2026-001'
};

export const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  onClose,
  isCollapsed = false,
  onToggleCollapse
}) => {
  const navigate = useNavigate();
  const { projects, materialRequests, currentUser } = useApp();

  const pendingRequestsCount = materialRequests.filter(r => r.status === 'Pending').length;
  const inProgressProjectsCount = projects.filter(p => p.status === 'In Progress').length;

  interface NavLinkItem {
    to: string;
    icon: any;
    label: string;
    badge?: string | number;
    badgeColor?: string;
  }
  interface NavCategory {
    title: string;
    links: NavLinkItem[];
  }

  const allNavCategories: NavCategory[] = [
    {
      title: 'Operations',
      links: [
        { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { 
          to: '/admin/projects', 
          icon: FolderKanban, 
          label: 'Projects', 
          badge: inProgressProjectsCount > 0 ? inProgressProjectsCount : undefined 
        },
        { to: '/admin/tasks', icon: CalendarClock, label: 'Timeline & Tasks' },
        { to: '/admin/site-reports', icon: HardHat, label: 'Site Daily Reports' },
      ]
    },
    {
      title: 'Supply & Procurement',
      links: [
        { 
          to: '/admin/materials', 
          icon: Package, 
          label: 'Materials & Stock',
          badge: pendingRequestsCount > 0 ? `${pendingRequestsCount} Req` : undefined,
          badgeColor: 'bg-amber-500 text-white'
        },
        { to: '/admin/suppliers', icon: Truck, label: 'Vendors & Suppliers' },
      ]
    },
    {
      title: 'People & CRM',
      links: [
        { to: '/admin/customers', icon: Users, label: 'Customers (CRM)' },
        { to: '/admin/employees', icon: UserCheck, label: 'Employees & Staff' },
      ]
    },
    {
      title: 'Financials',
      links: [
        { to: '/admin/accounts', icon: Wallet, label: 'Accounts & P&L' },
        { to: '/admin/invoices', icon: Receipt, label: 'Invoices & Billing' },
      ]
    },
    {
      title: 'Governance & Media',
      links: [
        { to: '/admin/roles', icon: ShieldAlert, label: 'Roles & RBAC' },
        { to: '/admin/documents', icon: FolderLock, label: 'Documents & CAD' },
        { to: '/admin/reports', icon: BarChart3, label: 'Reports & Analytics' },
        { to: '/website-admin', icon: Globe, label: 'Website Admin Panel' },
        { to: '/admin/settings', icon: Settings, label: 'Settings' },
      ]
    }
  ];

  // Dynamic RBAC Filter: Only show allowed paths for current role
  const roleKey = currentUser?.role || 'admin';
  const allowedPaths = ROLE_ALLOWED_PATHS[roleKey] || ROLE_ALLOWED_PATHS.admin;

  const filteredNavCategories = allNavCategories
    .map(cat => ({
      ...cat,
      links: cat.links.filter(link => allowedPaths.includes(link.to))
    }))
    .filter(cat => cat.links.length > 0);

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed top-0 bottom-0 left-0 z-40 bg-slate-950 text-slate-300 flex flex-col transition-all duration-300 ease-in-out border-r border-slate-800
        ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'}
        ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}
      `}>
        {/* Studio Branding & Collapse Button */}
        <div className={`h-14 border-b border-slate-800/90 flex items-center ${
          isCollapsed ? 'justify-center px-2' : 'justify-between px-4'
        }`}>
          {isCollapsed ? (
            <Logo 
              theme="white" 
              variant="mark" 
              className="h-7 w-auto mx-auto" 
              to={ROLE_DEFAULT_PATH[roleKey] || '/admin/dashboard'} 
            />
          ) : (
            <>
              <Logo theme="white" className="h-7 w-auto" to={ROLE_DEFAULT_PATH[roleKey] || '/admin/dashboard'} />
              {onToggleCollapse && (
                <button
                  onClick={onToggleCollapse}
                  className="hidden lg:flex p-1.5 text-slate-400 hover:text-white hover:bg-slate-800/80 rounded-lg transition"
                  title="Collapse Sidebar"
                >
                  <PanelLeftClose className="w-4 h-4" />
                </button>
              )}
            </>
          )}
        </div>

        {/* Client Restricted Notice (expanded only) */}
        {roleKey === 'client' && !isCollapsed && (
          <div className="mx-2.5 mt-2.5 p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-300 text-xs space-y-1.5">
            <p className="font-semibold flex items-center gap-1.5 text-amber-200">
              <Smartphone className="w-3.5 h-3.5 text-amber-400" />
              <span>Client Portal Access</span>
            </p>
            <p className="text-[11px] text-amber-300/80 leading-relaxed">
              Internal studio ERP operational tabs are hidden for client accounts.
            </p>
            <NavLink
              to="/project/track/PRJ-2026-001"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold text-[9px] uppercase tracking-wider hover:bg-amber-400 transition"
            >
              <span>View Singhania Villa</span>
              <ChevronRight className="w-3 h-3" />
            </NavLink>
          </div>
        )}

        {/* Navigation list (Filtered dynamically by role) */}
        <div className={`flex-1 overflow-y-auto ${isCollapsed ? 'px-2 py-3 space-y-2' : 'px-2.5 py-3 space-y-3.5'}`}>
          {filteredNavCategories.map((cat, i) => (
            <div key={i} className="space-y-0.5">
              {isCollapsed ? (
                <div className="h-px bg-slate-800/60 my-2 mx-1" />
              ) : (
                <p className="px-2.5 py-0.5 text-[9px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                  <span>{cat.title}</span>
                  <span className="text-[8px] font-normal text-slate-600 lowercase">{cat.links.length} tab{cat.links.length > 1 ? 's' : ''}</span>
                </p>
              )}

              {cat.links.map((link) => {
                const Icon = link.icon;
                return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => {
                      if (window.innerWidth < 1024) onClose();
                    }}
                    className={({ isActive }) => `
                      group relative flex items-center rounded-xl text-xs font-medium transition-all
                      ${isCollapsed ? 'justify-center p-2.5 my-1' : 'justify-between px-2.5 py-1.5'}
                      ${isActive 
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-md shadow-indigo-950/50' 
                        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/90'}
                    `}
                  >
                    <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-2'}`}>
                      <Icon className={`w-4 h-4 transition-colors ${
                        link.badge ? 'text-amber-400' : 'text-slate-400 group-hover:text-amber-300'
                      }`} />
                      {!isCollapsed && (
                        <span className="text-[11.5px] truncate">{link.label}</span>
                      )}
                    </div>

                    {/* Badge */}
                    {link.badge && !isCollapsed && (
                      <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full ${link.badgeColor || 'bg-slate-800 text-slate-300'}`}>
                        {link.badge}
                      </span>
                    )}

                    {/* Small notification dot when collapsed */}
                    {link.badge && isCollapsed && (
                      <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-amber-400 ring-2 ring-slate-950 animate-pulse" />
                    )}

                    {/* Floating Tooltip when collapsed */}
                    {isCollapsed && (
                      <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-slate-900 border border-slate-700/90 text-white text-xs font-semibold rounded-lg shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none flex items-center gap-2">
                        <span>{link.label}</span>
                        {link.badge && (
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-amber-500 text-slate-950">
                            {link.badge}
                          </span>
                        )}
                      </div>
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}

          {/* Quick External Views (Filtered by role permissions) */}
          <div className="pt-2 border-t border-slate-800/80 space-y-0.5">
            {!isCollapsed && (
              <p className="px-2.5 py-0.5 text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                Live Portals
              </p>
            )}

            {allowedPaths.includes('/project/track/PRJ-2026-001') && (
              <NavLink
                to="/project/track/PRJ-2026-001"
                target="_blank"
                className={`group relative flex items-center rounded-xl text-xs font-medium text-amber-300/90 hover:bg-amber-500/10 transition ${
                  isCollapsed ? 'justify-center p-2.5' : 'justify-between px-2.5 py-1.5'
                }`}
              >
                <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-2'}`}>
                  <Smartphone className="w-4 h-4 text-amber-400" />
                  {!isCollapsed && <span className="text-[11.5px]">Customer Tracking</span>}
                </div>
                {!isCollapsed && <ChevronRight className="w-3 h-3 text-amber-500/60" />}
                {isCollapsed && (
                  <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-slate-900 border border-slate-700 text-amber-300 text-xs font-semibold rounded-lg shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none">
                    Customer Tracking
                  </div>
                )}
              </NavLink>
            )}

            {allowedPaths.includes('/staff/dashboard') && (
              <NavLink
                to="/staff/dashboard"
                className={`group relative flex items-center rounded-xl text-xs font-medium text-blue-300/90 hover:bg-blue-500/10 transition ${
                  isCollapsed ? 'justify-center p-2.5' : 'justify-between px-2.5 py-1.5'
                }`}
              >
                <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-2'}`}>
                  <HardHat className="w-4 h-4 text-blue-400" />
                  {!isCollapsed && <span className="text-[11.5px]">Staff Mobile Portal</span>}
                </div>
                {!isCollapsed && <ChevronRight className="w-3 h-3 text-blue-500/60" />}
                {isCollapsed && (
                  <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-slate-900 border border-slate-700 text-blue-300 text-xs font-semibold rounded-lg shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none">
                    Staff Mobile Portal
                  </div>
                )}
              </NavLink>
            )}

            {allowedPaths.includes('/') && (
              <a
                href="http://localhost:5173"
                target="_blank"
                rel="noreferrer"
                className={`group relative flex items-center rounded-xl text-xs font-medium text-slate-400 hover:bg-slate-900 transition ${
                  isCollapsed ? 'justify-center p-2.5' : 'justify-between px-2.5 py-1.5'
                }`}
              >
                <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-2'}`}>
                  <Globe className="w-4 h-4 text-slate-400" />
                  {!isCollapsed && <span className="text-[11.5px]">Public Website</span>}
                </div>
                {!isCollapsed && <ChevronRight className="w-3 h-3 text-slate-600" />}
                {isCollapsed && (
                  <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-slate-900 border border-slate-700 text-white text-xs font-semibold rounded-lg shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none">
                    Public Website
                  </div>
                )}
              </a>
            )}
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-2 border-t border-slate-800/80 bg-slate-950">
          {isCollapsed ? (
            <button
              onClick={onToggleCollapse}
              className="w-full flex items-center justify-center p-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition"
              title="Expand Sidebar"
            >
              <PanelLeft className="w-4 h-4 text-slate-400" />
            </button>
          ) : (
            <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-semibold text-slate-300">RBAC Active</span>
              </div>
              <span className="text-[9px] font-mono text-slate-500">
                {filteredNavCategories.reduce((acc, c) => acc + c.links.length, 0)} Tabs
              </span>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};
