import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { Header } from '../components/common/Header';
import { Sidebar, ROLE_ALLOWED_PATHS, ROLE_DEFAULT_PATH } from '../components/common/Sidebar';
import { useApp } from '../context/AppContext';
import { ShieldAlert, ArrowRight } from 'lucide-react';

export const AdminLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('archistudio_sidebar_collapsed');
      return saved ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });

  const toggleCollapse = () => {
    setIsCollapsed(prev => {
      const next = !prev;
      try {
        localStorage.setItem('archistudio_sidebar_collapsed', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const { currentUser } = useApp();
  const location = useLocation();

  // Always show page from top view when switching admin menu/route
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  }, [location.pathname]);

  const roleKey = currentUser?.role || 'admin';
  const allowedPaths = ROLE_ALLOWED_PATHS[roleKey] || ROLE_ALLOWED_PATHS.admin;
  const defaultPath = ROLE_DEFAULT_PATH[roleKey] || '/admin/dashboard';

  // Check if current route is allowed
  const currentPath = location.pathname;
  
  // Allow root admin redirect and notifications
  const isBaseAdmin = currentPath === '/admin' || currentPath === '/admin/';
  const isAllowed = isBaseAdmin || allowedPaths.some(p => {
    if (p === currentPath) return true;
    if (p !== '/admin' && p !== '/' && currentPath.startsWith(p)) return true;
    return false;
  }) || currentPath === '/admin/notifications';

  return (
    <div className="min-h-screen bg-slate-50/70 dark:bg-[#0c0d10] text-slate-900 dark:text-slate-100 flex transition-colors duration-300">
      {/* Sidebar Navigation */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        isCollapsed={isCollapsed}
        onToggleCollapse={toggleCollapse}
      />

      {/* Main Content Area */}
      <div className={`flex-1 transition-all duration-300 ease-in-out flex flex-col min-h-screen ${
        isCollapsed ? 'lg:pl-20' : 'lg:pl-64'
      }`}>
        <Header 
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          isCollapsed={isCollapsed}
          onToggleCollapse={toggleCollapse}
        />
        
        <main className="flex-1 p-3.5 sm:p-5 md:p-6 max-w-7xl w-full mx-auto">
          {isAllowed ? (
            <Outlet />
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center shadow-xs max-w-xl mx-auto my-12 animate-fadeIn">
              <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mx-auto mb-4">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <span className="inline-block px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[10px] font-mono uppercase tracking-wider font-bold mb-2">
                RBAC Access Control
              </span>
              <h2 className="text-xl font-bold text-slate-900 mb-2">
                Tab Restricted for {currentUser.role.replace('_', ' ').toUpperCase()}
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto mb-6">
                You are signed in as <strong>{currentUser.name}</strong> ({currentUser.email}).
                This section (<code className="bg-slate-100 px-1 py-0.5 rounded text-slate-700 font-mono text-[11px]">{currentPath}</code>) is restricted. Your role only has access to authorized tabs in the sidebar.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to={defaultPath}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition"
                >
                  <span>Go to My Role Workspace</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition"
                >
                  <span>Switch Role</span>
                </Link>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
