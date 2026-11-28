import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Menu, 
  Search, 
  Globe, 
  Smartphone, 
  ChevronDown, 
  Sparkles,
  ShieldCheck,
  Compass,
  LogOut,
  PanelLeftClose,
  PanelLeft,
  Moon,
  Sun
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NotificationDropdown } from './NotificationDropdown';
import { GlobalSearchModal } from './GlobalSearchModal';

interface HeaderProps {
  onToggleSidebar: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onToggleSidebar,
  isCollapsed = false,
  onToggleCollapse
}) => {
  const navigate = useNavigate();
  const { currentUser, users, switchUser, theme, toggleTheme } = useApp();
  const [searchOpen, setSearchOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/90 dark:bg-[#18191e]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-white/10 shadow-xs h-14 flex items-center justify-between px-3 sm:px-5">
        {/* Left Section: Mobile toggle & Search */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onToggleSidebar}
            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg lg:hidden"
            title="Toggle Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Desktop Sidebar Shrink / Expand Button */}
          {onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              className="hidden lg:flex p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
              title={isCollapsed ? "Expand Sidebar (Wider View)" : "Collapse Sidebar (Compact View)"}
            >
              {isCollapsed ? (
                <PanelLeft className="w-4 h-4 text-slate-600" />
              ) : (
                <PanelLeftClose className="w-4 h-4 text-slate-600" />
              )}
            </button>
          )}

          {/* Mobile Search Button */}
          <button
            onClick={() => setSearchOpen(true)}
            className="sm:hidden p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
            title="Quick Search"
          >
            <Search className="w-4 h-4 text-slate-500" />
          </button>

          {/* Quick Search Bar */}
          <button
            onClick={() => setSearchOpen(true)}
            className="hidden sm:flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-white/10 hover:bg-slate-200/80 dark:hover:bg-white/15 text-slate-500 dark:text-slate-300 rounded-lg text-xs transition border border-slate-200/60 dark:border-white/10 w-52 md:w-64"
          >
            <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-400" />
            <span className="truncate text-[11px]">Search projects, tasks, CAD...</span>
            <kbd className="ml-auto bg-white dark:bg-white/10 px-1.5 py-0.2 rounded border border-slate-200 dark:border-white/10 text-[9px] font-mono text-slate-400 dark:text-slate-300">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right Section: Actions & Profiles */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dark / Light Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-1.5 text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 rounded-lg transition cursor-pointer"
            title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle theme mode"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>

          {/* Notification Center */}
          <NotificationDropdown />

          {/* User & Role Switcher */}
          <div className="relative">
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="flex items-center gap-2 p-1 hover:bg-slate-100 dark:hover:bg-white/10 rounded-lg transition text-left cursor-pointer"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-7 h-7 rounded-full object-cover border border-slate-300 dark:border-white/20"
              />
              <div className="hidden xl:block">
                <p className="text-xs font-bold text-slate-800 dark:text-white leading-tight">{currentUser.name}</p>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[9px] font-semibold text-blue-900 dark:text-blue-400 uppercase tracking-wider">
                    {currentUser.role.replace('_', ' ')}
                  </span>
                </div>
              </div>
              <ChevronDown className="w-3 h-3 text-slate-400 hidden xl:block" />
            </button>

            {userDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setUserDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-[#18191e] rounded-2xl shadow-2xl border border-slate-200 dark:border-white/10 z-50 p-2 animate-fadeIn">
                  <div className="p-3 border-b border-slate-100 dark:border-white/10 bg-slate-50 dark:bg-white/5 rounded-xl mb-1">
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{currentUser.name}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{currentUser.email}</p>
                    <span className="inline-block mt-1 text-[10px] font-bold px-2 py-0.5 bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 rounded">
                      Role: {currentUser.role.toUpperCase()}
                    </span>
                  </div>

                  <div className="pt-1 space-y-1">
                    {/* Mobile-only portal links */}
                    <div className="md:hidden pb-1 border-b border-slate-100 space-y-1">
                      <Link
                        to="/"
                        target="_blank"
                        onClick={() => setUserDropdownOpen(false)}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs text-slate-700 hover:text-blue-900 hover:bg-slate-50 rounded-lg text-left cursor-pointer transition font-medium"
                      >
                        <Globe className="w-4 h-4 text-slate-400" />
                        <span>Public Website</span>
                      </Link>
                      <Link
                        to="/project/track/PRJ-2026-001"
                        target="_blank"
                        onClick={() => setUserDropdownOpen(false)}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs text-slate-700 hover:text-blue-900 hover:bg-slate-50 rounded-lg text-left cursor-pointer transition font-medium"
                      >
                        <Smartphone className="w-4 h-4 text-amber-500" />
                        <span>Client Tracking Portal</span>
                      </Link>
                    </div>

                    {currentUser.role === 'admin' && (
                      <button
                        onClick={() => {
                          navigate('/admin/roles');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs text-slate-700 hover:text-blue-900 hover:bg-slate-50 rounded-lg text-left cursor-pointer transition font-medium"
                      >
                        <ShieldCheck className="w-4 h-4 text-slate-400" />
                        <span>Manage Roles &amp; Permissions</span>
                      </button>
                    )}
                    <Link
                      to="/login"
                      onClick={() => setUserDropdownOpen(false)}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 rounded-lg text-left cursor-pointer transition font-medium"
                    >
                      <LogOut className="w-4 h-4 text-rose-500" />
                      <span>Log Out</span>
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Modals */}
      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

