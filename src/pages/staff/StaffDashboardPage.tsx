import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  HardHat, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  FolderKanban, 
  ArrowRight, 
  Plus, 
  Package, 
  ShieldCheck, 
  Sparkles,
  Phone
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatINR, formatDate, getPriorityBadgeClass, getStatusBadgeClass } from '../../utils/formatters';

export const StaffDashboardPage: React.FC = () => {
  const { currentUser, tasks, projects, siteReports, materialRequests, updateTask } = useApp();

  const [activeTab, setActiveTab] = useState<'tasks' | 'projects' | 'site_logs' | 'requests'>('tasks');

  // Always show page from top view when switching tabs
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  }, [activeTab]);

  // Tasks assigned to current user
  const myTasks = tasks.filter(t => t.assignedToId === currentUser.id);
  const myActiveTasks = myTasks.filter(t => t.status !== 'Completed');
  const myCompletedTasks = myTasks.filter(t => t.status === 'Completed');

  // Projects where user is on team
  const myProjects = projects.filter(p => 
    p.assignedTeam.teamMemberIds.includes(currentUser.id) ||
    p.assignedTeam.projectManagerId === currentUser.id ||
    p.assignedTeam.leadArchitectId === currentUser.id ||
    p.assignedTeam.supervisorId === currentUser.id
  );

  return (
    <div className="space-y-6 animate-fadeIn pb-12 max-w-5xl mx-auto">
      {/* Staff Hero Profile Card */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-500 shadow-md"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-white">{currentUser.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold uppercase tracking-wider">
                {currentUser.role.replace('_', ' ')}
              </span>
            </div>
            <p className="text-xs text-amber-200/90 mt-0.5">{currentUser.designation}</p>
            <p className="text-[11px] text-slate-400 font-mono mt-1">{currentUser.department} Division • {currentUser.email}</p>
          </div>
        </div>

        <div className="flex gap-4 border-t sm:border-t-0 sm:border-l border-slate-800 pt-4 sm:pt-0 sm:pl-6 text-center">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">My Active Tasks</span>
            <span className="text-2xl font-black text-amber-400 font-mono">{myActiveTasks.length}</span>
          </div>
          <div className="border-l border-slate-800 pl-4">
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">My Projects</span>
            <span className="text-2xl font-black text-white font-mono">{myProjects.length}</span>
          </div>
        </div>
      </div>

      {/* Staff Navigation Tabs */}
      <div className="flex overflow-x-auto gap-2 bg-white p-3 rounded-2xl border border-slate-200 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('tasks')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === 'tasks' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" /> My Assigned Tasks ({myActiveTasks.length})
        </button>
        <button
          onClick={() => setActiveTab('projects')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === 'projects' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <FolderKanban className="w-3.5 h-3.5" /> My Active Projects ({myProjects.length})
        </button>
        <button
          onClick={() => setActiveTab('site_logs')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === 'site_logs' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <HardHat className="w-3.5 h-3.5" /> Site Progress Logs
        </button>
        <button
          onClick={() => setActiveTab('requests')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === 'requests' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Package className="w-3.5 h-3.5" /> Material Requests
        </button>
      </div>

      {/* Tab: Tasks */}
      {activeTab === 'tasks' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">Tasks Requiring Your Action</h3>
            <span className="text-xs text-slate-500">{myTasks.length} total tasks assigned</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myTasks.length === 0 ? (
              <div className="col-span-2 bg-white p-12 text-center rounded-2xl border border-slate-200 text-slate-400 text-xs">
                No active tasks assigned to you right now. You can switch roles from the top menu bar to explore other views.
              </div>
            ) : (
              myTasks.map(t => (
                <div key={t.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${getPriorityBadgeClass(t.priority)}`}>
                      {t.priority} Priority
                    </span>
                    <span className="text-slate-400 font-mono">Due: {formatDate(t.dueDate)}</span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900">{t.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{t.description}</p>
                  <p className="text-xs text-blue-800 font-semibold">{t.projectName}</p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className={`px-2 py-0.5 rounded font-bold border text-[10px] ${getStatusBadgeClass(t.status)}`}>
                      {t.status} ({t.completionPercentage}%)
                    </span>

                    {t.status !== 'Completed' && (
                      <button
                        onClick={() => updateTask(t.id, { status: 'Completed', completionPercentage: 100 })}
                        className="px-3 py-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold text-xs"
                      >
                        Mark Completed ✓
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Tab: Projects */}
      {activeTab === 'projects' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {myProjects.map(proj => (
            <div key={proj.id} className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between">
              <div className="h-40 relative">
                <img src={proj.coverImage} alt={proj.name} className="w-full h-full object-cover" />
                <span className="absolute top-2 left-2 px-2 py-0.5 bg-slate-900/80 backdrop-blur-md text-white font-mono text-[10px] font-bold rounded">
                  {proj.projectCode}
                </span>
                <span className={`absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-bold border ${getStatusBadgeClass(proj.status)}`}>
                  {proj.status}
                </span>
              </div>
              <div className="p-5 space-y-3 text-xs">
                <h4 className="text-base font-bold text-slate-900">{proj.name}</h4>
                <p className="text-slate-500">Client: {proj.customerName} • {proj.location}</p>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span>Completion</span>
                    <span className="font-bold">{proj.completionPercentage}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${proj.completionPercentage}%` }} />
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-100 flex justify-end">
                  <Link to={`/admin/projects/${proj.id}`} className="text-blue-700 font-bold hover:underline flex items-center gap-1">
                    Open Workspace <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab: Site Logs */}
      {activeTab === 'site_logs' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-slate-900">Recent Site Reports Logged</h3>
            <Link to="/admin/site-reports" className="text-xs text-blue-700 font-bold hover:underline">
              Submit New Log →
            </Link>
          </div>
          <div className="space-y-3 text-xs">
            {siteReports.slice(0, 3).map(sr => (
              <div key={sr.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                <div className="flex justify-between text-slate-500">
                  <span className="font-bold text-slate-900">{sr.projectName}</span>
                  <span>{formatDate(sr.date)}</span>
                </div>
                <p className="text-slate-700">{sr.workCompletedToday}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Requests */}
      {activeTab === 'requests' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-slate-900">Material Procurement Requests</h3>
            <Link to="/admin/materials" className="text-xs text-blue-700 font-bold hover:underline">
              Go to Materials Hub →
            </Link>
          </div>
          <div className="space-y-3 text-xs">
            {materialRequests.map(mr => (
              <div key={mr.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-900">{mr.quantityRequested} {mr.unit} of {mr.materialName}</h4>
                  <p className="text-slate-500">{mr.projectName} • {mr.requestDate}</p>
                </div>
                <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                  mr.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {mr.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

