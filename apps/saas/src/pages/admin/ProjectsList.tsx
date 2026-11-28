import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { 
  FolderKanban, 
  LayoutGrid, 
  List, 
  Plus, 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Share2, 
  ExternalLink,
  ChevronRight,
  IndianRupee,
  MoreVertical,
  Building
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ProjectCategory, ProjectPriority, ProjectStatus, Project } from '../../types';
import { formatINR, formatDate, getStatusBadgeClass, getPriorityBadgeClass } from '../../utils/formatters';
import { QuickActionsModal } from '../../components/common/QuickActionsModal';

export const ProjectsList: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialStatusFilter = searchParams.get('status');

  const { projects, customers, employees, generateTrackingToken } = useApp();

  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [activeTab, setActiveTab] = useState<string>(
    initialStatusFilter === 'in-progress' ? 'In Progress' :
    initialStatusFilter === 'completed' ? 'Completed' : 'All'
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  // Status Filter Tabs
  const statusTabs = [
    { label: 'All', count: projects.length },
    { label: 'In Progress', count: projects.filter(p => p.status === 'In Progress').length },
    { label: 'Planning', count: projects.filter(p => p.status === 'Planning').length },
    { label: 'Design Approval', count: projects.filter(p => p.status === 'Design Approval').length },
    { label: 'Completed', count: projects.filter(p => p.status === 'Completed').length },
    { label: 'On Hold', count: projects.filter(p => p.status === 'On Hold').length },
  ];

  const categories = ['All', 'Villa', 'Apartment', 'Residential', 'Commercial', 'Hospitality', 'Interior Design', 'Renovation'];

  const filteredProjects = projects.filter(p => {
    const matchesTab = activeTab === 'All' || p.status === activeTab;
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesQuery = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         p.projectCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         p.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesCat && matchesQuery;
  });

  const handleCopyTrackingLink = (p: Project) => {
    const link = `${window.location.origin}/project/track/${p.trackingToken || p.id}`;
    navigator.clipboard.writeText(link);
    setCopiedToken(p.id);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#18191e] p-6 rounded-2xl border border-slate-200 dark:border-white/10 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <FolderKanban className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            Architectural Projects Directory
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage comprehensive project workspaces, budgets, design approvals, site progress, and live customer tracking.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* View Mode Toggle */}
          <div className="flex items-center p-1 bg-slate-100 dark:bg-white/10 rounded-xl border border-slate-200 dark:border-white/10">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer ${
                viewMode === 'grid' ? 'bg-white dark:bg-white/20 text-slate-900 dark:text-white shadow-xs' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer ${
                viewMode === 'table' ? 'bg-white dark:bg-white/20 text-slate-900 dark:text-white shadow-xs' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setCreateModalOpen(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Project</span>
          </button>
        </div>
      </div>

      {/* Tabs and Filters */}
      <div className="bg-white dark:bg-[#18191e] p-4 rounded-2xl border border-slate-200 dark:border-white/10 shadow-xs space-y-4">
        {/* Status Tabs */}
        <div className="flex overflow-x-auto gap-2 border-b border-slate-100 dark:border-white/10 pb-3">
          {statusTabs.map(tab => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(tab.label)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                activeTab === tab.label 
                  ? 'bg-blue-600 text-white shadow-xs' 
                  : 'bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/15'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                activeTab === tab.label ? 'bg-blue-700 text-blue-100' : 'bg-slate-200 dark:bg-white/20 text-slate-600 dark:text-slate-200'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Filter bar: Search + Category */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search projects by code, client, city..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-[#101216] border border-slate-200 dark:border-white/15 rounded-xl text-xs text-slate-800 dark:text-white placeholder-slate-400 focus:bg-white dark:focus:bg-[#14161b] focus:border-blue-600 outline-none"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
            <span className="text-xs text-slate-400 font-medium">Category:</span>
            {categories.slice(0, 5).map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                  selectedCategory === cat ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-300 font-bold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects List Content: Grid vs Table */}
      {filteredProjects.length === 0 ? (
        <div className="bg-white dark:bg-[#18191e] p-12 text-center rounded-2xl border border-slate-200 dark:border-white/10 space-y-3">
          <FolderKanban className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-slate-800 dark:text-white">No Projects Found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            No projects match the selected status or search filter. Try clearing filters or create a new project.
          </p>
          <button
            onClick={() => { setActiveTab('All'); setSelectedCategory('All'); setSearchQuery(''); }}
            className="text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(proj => {
            const actualExpense = proj.finance.materialExpenseActual + proj.finance.laborExpenseActual + proj.finance.otherExpenseActual;

            return (
              <div
                key={proj.id}
                className="bg-white dark:bg-[#18191e] rounded-2xl border border-slate-200 dark:border-white/10 shadow-xs hover:border-blue-400/80 transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* Image Cover */}
                <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={proj.coverImage}
                    alt={proj.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="px-2.5 py-0.5 bg-slate-900/80 backdrop-blur-md text-white rounded text-[11px] font-mono font-bold">
                      {proj.projectCode}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold border ${getStatusBadgeClass(proj.status)}`}>
                      {proj.status}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getPriorityBadgeClass(proj.priority)}`}>
                      {proj.priority} Priority
                    </span>
                  </div>
                  <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[11px] text-white/90 bg-slate-950/60 backdrop-blur-xs px-2.5 py-1 rounded-lg">
                    <span className="flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 text-amber-400 shrink-0" /> {proj.location}
                    </span>
                    <span className="font-mono">{proj.totalAreaSqFt?.toLocaleString('en-IN') || '8,500'} Sq.Ft</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <h3 
                        onClick={() => navigate(`/admin/projects/${proj.id}`)}
                        className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 cursor-pointer transition line-clamp-1"
                      >
                        {proj.name}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Client: <span className="font-semibold text-slate-700 dark:text-slate-200">{proj.customerName}</span></p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {proj.description}
                    </p>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-slate-600 dark:text-slate-400">Completion</span>
                      <span className="font-bold text-slate-900 dark:text-white font-mono">{proj.completionPercentage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                        style={{ width: `${proj.completionPercentage}%` }}
                      />
                    </div>
                  </div>

                  {/* Financial Quick View */}
                  <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">Budget</span>
                      <p className="font-bold text-slate-800 dark:text-white font-mono">{formatINR(proj.finance.totalBudget)}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">Received</span>
                      <p className="font-bold text-emerald-700 dark:text-emerald-400 font-mono">{formatINR(proj.finance.amountReceived)}</p>
                    </div>
                  </div>

                  {/* Footer Action Buttons */}
                  <div className="pt-2 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleCopyTrackingLink(proj)}
                      className="px-2.5 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                      title="Copy Customer Tracking Link"
                    >
                      <Share2 className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>{copiedToken === proj.id ? 'Copied!' : 'Client Link'}</span>
                    </button>

                    <Link
                      to={`/admin/projects/${proj.id}`}
                      className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold flex items-center gap-1 transition"
                    >
                      <span>Workspace</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Table View */
        <div className="bg-white dark:bg-[#18191e] rounded-2xl border border-slate-200 dark:border-white/10 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-[#121316] border-b border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="py-3 px-4">Project</th>
                  <th className="py-3 px-4">Client</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Progress</th>
                  <th className="py-3 px-4">Total Budget</th>
                  <th className="py-3 px-4">Received</th>
                  <th className="py-3 px-4">Timeline</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-white/10 text-slate-700 dark:text-slate-200">
                {filteredProjects.map(proj => (
                  <tr key={proj.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img src={proj.coverImage} alt={proj.name} className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <Link to={`/admin/projects/${proj.id}`} className="font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400">
                            {proj.name}
                          </Link>
                          <p className="text-[11px] text-slate-400 font-mono">{proj.projectCode} • {proj.location}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200">{proj.customerName}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 font-medium">
                        {proj.category}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${proj.completionPercentage}%` }} />
                        </div>
                        <span className="font-mono font-semibold">{proj.completionPercentage}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-900 dark:text-white">{formatINR(proj.finance.totalBudget)}</td>
                    <td className="py-3 px-4 font-mono font-medium text-emerald-700 dark:text-emerald-400">{formatINR(proj.finance.amountReceived)}</td>
                    <td className="py-3 px-4 text-slate-500 dark:text-slate-400 text-[11px]">
                      {formatDate(proj.startDate)} → {formatDate(proj.expectedCompletionDate)}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-bold border ${getStatusBadgeClass(proj.status)}`}>
                        {proj.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleCopyTrackingLink(proj)}
                          className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 rounded"
                          title="Copy Customer Tracking Link"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                        <Link
                          to={`/admin/projects/${proj.id}`}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-[11px] font-bold"
                        >
                          Workspace
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Creation Modal */}
      {createModalOpen && (
        <QuickActionsModal
          isOpen={true}
          onClose={() => setCreateModalOpen(false)}
          initialTab="project"
        />
      )}
    </div>
  );
};

