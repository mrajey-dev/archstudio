import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FolderKanban, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  PauseCircle, 
  Users, 
  UserCheck, 
  IndianRupee, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  Package, 
  AlertOctagon, 
  Plus, 
  ExternalLink, 
  Compass, 
  Calendar,
  Share2,
  HardHat,
  ChevronRight,
  ShieldCheck,
  Building
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatINR, formatDate, getStatusBadgeClass } from '../../utils/formatters';
import { 
  ProjectStatusDonut, 
  MonthlyCompletionChart, 
  RevenueVsExpensesChart, 
  WorkloadBarChart 
} from '../../components/charts/InteractiveCharts';
import { QuickActionsModal } from '../../components/common/QuickActionsModal';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { 
    projects, 
    customers, 
    employees, 
    tasks, 
    materials, 
    invoices, 
    payments, 
    activityLogs, 
    materialRequests,
    designs,
    siteReports
  } = useApp();

  const [quickActionModal, setQuickActionModal] = useState<any | null>(null);

  // Metrics Calculations
  const totalProjects = projects.length;
  const completedProjects = projects.filter(p => p.status === 'Completed').length;
  const inProgressProjects = projects.filter(p => p.status === 'In Progress').length;
  const planningProjects = projects.filter(p => p.status === 'Planning' || p.status === 'Design').length;
  const onHoldProjects = projects.filter(p => p.status === 'On Hold').length;
  const overdueProjects = projects.filter(p => {
    if (p.status === 'Completed') return false;
    return new Date(p.expectedCompletionDate).getTime() < new Date().getTime();
  }).length;

  const totalContractValue = projects.reduce((acc, curr) => acc + curr.finance.totalBudget, 0);
  const avgCompletion = projects.length > 0 
    ? Math.round(projects.reduce((acc, curr) => acc + curr.completionPercentage, 0) / projects.length) 
    : 0;

  const totalArchitects = employees.filter(e => e.department === 'Architecture' || e.designation.includes('Architect')).length;
  const totalSupervisors = employees.filter(e => e.department === 'Construction' || e.department === 'Site Management' || e.designation.includes('Supervisor')).length;

  const totalRevenue = payments.reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpenses = projects.reduce((acc, curr) => acc + (curr.finance.materialExpenseActual + curr.finance.laborExpenseActual + curr.finance.otherExpenseActual), 0);
  const totalOutstanding = customers.reduce((acc, curr) => acc + curr.outstandingBalance, 0);
  const totalMaterialExpenses = projects.reduce((acc, curr) => acc + curr.finance.materialExpenseActual, 0);

  // Status chart data
  const statusChartData = [
    { label: 'In Progress', count: inProgressProjects, color: '#2563EB' },
    { label: 'Completed', count: completedProjects, color: '#10B981' },
    { label: 'Planning & Design', count: planningProjects, color: '#F59E0B' },
    { label: 'On Hold', count: onHoldProjects, color: '#64748B' },
    { label: 'Overdue / Delayed', count: overdueProjects, color: '#EF4444' }
  ];

  // Monthly completion data
  const monthlyCompletionData = [
    { month: 'Jun', completed: 1, started: 2 },
    { month: 'Jul', completed: 2, started: 1 },
    { month: 'Aug', completed: 1, started: 3 },
    { month: 'Sep', completed: 3, started: 2 },
    { month: 'Oct', completed: 2, started: 1 },
    { month: 'Nov', completed: 1, started: 2 }
  ];

  // Financial chart data
  const financialData = [
    { month: 'Jun', revenue: 7500000, expense: 3200000 },
    { month: 'Jul', revenue: 6490000, expense: 2800000 },
    { month: 'Aug', revenue: 8900000, expense: 4100000 },
    { month: 'Sep', revenue: 5200000, expense: 3400000 },
    { month: 'Oct', revenue: 4110000, expense: 2100000 },
    { month: 'Nov', revenue: 9500000, expense: 4800000 }
  ];

  // Low stock materials
  const lowStockMaterials = materials.filter(m => m.stockQuantity <= m.minimumStock);

  // Pending design approvals
  const pendingApprovals = designs.filter(d => d.approvalStatus === 'Pending');

  // Employee workload data
  const workloadData = employees.map(emp => ({
    name: emp.fullName,
    department: emp.department,
    activeTasks: tasks.filter(t => t.assignedToId === emp.id && t.status !== 'Completed').length,
    activeProjects: emp.assignedProjectIds.length
  }));

  return (
    <div className="space-y-4 sm:space-y-5 animate-fadeIn">
      {/* Top Banner / Welcome & Quick Actions (Modern Architectural Executive Card) */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-[#131b2e] to-slate-900 text-white p-4 sm:p-5 rounded-2xl border border-slate-800 shadow-md">
        {/* Subtle Ambient Glow */}
        <div className="absolute right-0 top-0 w-96 h-full bg-gradient-to-l from-indigo-500/15 via-blue-500/5 to-transparent pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Studio Governance
              </span>
              <span className="text-[11px] text-slate-400 hidden sm:inline">•</span>
              <span className="text-[11px] text-slate-300 font-medium">
                Pratik Wani Architects ERP
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-black text-white tracking-tight">
              Executive Governance &amp; Studio Operations
            </h1>
            <p className="text-xs text-slate-300/80 font-light max-w-xl leading-relaxed">
              Centralized architectural commissions governance, real-time BIM revisions, site audits, and chartered financials.
            </p>
          </div>

          {/* Action Buttons: Vibrant & High Contrast */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => setQuickActionModal('project')}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-indigo-950/40 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Project</span>
            </button>
            <button
              onClick={() => setQuickActionModal('tracking')}
              className="px-3.5 py-2 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 border border-amber-400/30 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer backdrop-blur-xs"
            >
              <Share2 className="w-3.5 h-3.5 text-amber-300" />
              <span>Client Tracking Link</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary Executive Financial & Delivery KPIs (Vibrant, Colorful 4-Card Hero Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        
        {/* Total Projects & Committed Value */}
        <div
          onClick={() => navigate('/admin/projects')}
          className="relative overflow-hidden bg-gradient-to-br from-blue-50/70 via-white to-indigo-50/30 p-4 rounded-2xl border border-blue-100 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 group cursor-pointer flex flex-col justify-between space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-900/70">
              Active Commissions
            </span>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/25 group-hover:scale-105 transition-transform">
              <FolderKanban className="w-4 h-4" />
            </div>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-black text-slate-900 font-mono tracking-tight">{totalProjects}</p>
            <p className="text-[11px] text-slate-500 mt-1 font-mono">
              Committed Value: <strong className="text-slate-800 font-bold">{formatINR(totalContractValue)}</strong>
            </p>
          </div>
          <div className="pt-2 border-t border-blue-100/60 flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100/80 text-blue-900 font-semibold text-[10px]">
              {inProgressProjects} In Execution
            </span>
            <span className="text-slate-400 group-hover:text-blue-700 font-medium transition-colors">
              View Portfolio →
            </span>
          </div>
        </div>

        {/* Live Site Turnkey Progress */}
        <div
          onClick={() => navigate('/admin/site-reports')}
          className="relative overflow-hidden bg-gradient-to-br from-amber-50/70 via-white to-orange-50/30 p-4 rounded-2xl border border-amber-100 hover:border-amber-300 hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-300 group cursor-pointer flex flex-col justify-between space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900/70">
              Turnkey Site Delivery
            </span>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-orange-500 text-white flex items-center justify-center shadow-md shadow-amber-500/25 group-hover:scale-105 transition-transform">
              <HardHat className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <p className="text-2xl sm:text-3xl font-black text-slate-900 font-mono tracking-tight">{avgCompletion}%</p>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                Avg Progress
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-1 font-mono">
              Logged Daily Reports: <strong className="text-slate-800 font-bold">{siteReports?.length || 0} Logs</strong>
            </p>
          </div>
          <div className="pt-2 border-t border-amber-100/60 flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100/80 text-amber-900 font-semibold text-[10px]">
              ISO 9001 Audited
            </span>
            <span className="text-slate-400 group-hover:text-amber-800 font-medium transition-colors">
              Daily Reports →
            </span>
          </div>
        </div>

        {/* Total Cleared Revenue */}
        <div
          onClick={() => navigate('/admin/accounts')}
          className="relative overflow-hidden bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/30 p-4 rounded-2xl border border-emerald-100 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300 group cursor-pointer flex flex-col justify-between space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-900/70">
              Cleared Client Revenue
            </span>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/25 group-hover:scale-105 transition-transform">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-black text-emerald-700 font-mono tracking-tight">{formatINR(totalRevenue)}</p>
            <p className="text-[11px] text-emerald-800/80 mt-1 font-medium">
              Realized receipts into studio escrow
            </p>
          </div>
          <div className="pt-2 border-t border-emerald-100/60 flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100/80 text-emerald-800 font-semibold text-[10px]">
              100% Tax Compliant
            </span>
            <span className="text-slate-400 group-hover:text-emerald-700 font-medium transition-colors">
              P&amp;L Statements →
            </span>
          </div>
        </div>

        {/* Outstanding Receivables */}
        <div
          onClick={() => navigate('/admin/invoices')}
          className="relative overflow-hidden bg-gradient-to-br from-rose-50/70 via-white to-pink-50/30 p-4 rounded-2xl border border-rose-100 hover:border-rose-300 hover:shadow-lg hover:shadow-rose-500/5 transition-all duration-300 group cursor-pointer flex flex-col justify-between space-y-3"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-900/70">
              Outstanding Invoices
            </span>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-600 to-pink-500 text-white flex items-center justify-center shadow-md shadow-rose-500/25 group-hover:scale-105 transition-transform">
              <AlertOctagon className="w-4 h-4" />
            </div>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-black text-rose-600 font-mono tracking-tight">{formatINR(totalOutstanding)}</p>
            <p className="text-[11px] text-rose-800/80 mt-1 font-medium">
              Due against milestone stage claims
            </p>
          </div>
          <div className="pt-2 border-t border-rose-100/60 flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100/80 text-rose-800 font-semibold text-[10px]">
              {invoices.filter(i => i.status !== 'Paid').length} Invoices Pending
            </span>
            <span className="text-slate-400 group-hover:text-rose-700 font-medium transition-colors">
              Billing Ledger →
            </span>
          </div>
        </div>
      </div>

      {/* Secondary Operational Counters (6 Colorful Modern Cards) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        
        {/* Concept/Design */}
        <div 
          onClick={() => navigate('/admin/projects')}
          className="bg-amber-50/70 hover:bg-amber-100/80 p-3 rounded-xl border border-amber-200/80 flex items-center justify-between cursor-pointer transition-all shadow-2xs group"
        >
          <div>
            <span className="text-[10px] text-amber-900/80 uppercase font-bold tracking-wider">Concept/Design</span>
            <p className="text-base sm:text-lg font-black text-amber-950 font-mono mt-0.5">{planningProjects}</p>
          </div>
          <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Compass className="w-4 h-4" />
          </div>
        </div>

        {/* Handed Over */}
        <div 
          onClick={() => navigate('/admin/projects?status=completed')}
          className="bg-emerald-50/70 hover:bg-emerald-100/80 p-3 rounded-xl border border-emerald-200/80 flex items-center justify-between cursor-pointer transition-all shadow-2xs group"
        >
          <div>
            <span className="text-[10px] text-emerald-900/80 uppercase font-bold tracking-wider">Handed Over</span>
            <p className="text-base sm:text-lg font-black text-emerald-800 font-mono mt-0.5">{completedProjects}</p>
          </div>
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>

        {/* Client Accounts */}
        <div 
          onClick={() => navigate('/admin/customers')}
          className="bg-blue-50/70 hover:bg-blue-100/80 p-3 rounded-xl border border-blue-200/80 flex items-center justify-between cursor-pointer transition-all shadow-2xs group"
        >
          <div>
            <span className="text-[10px] text-blue-900/80 uppercase font-bold tracking-wider">Client Accounts</span>
            <p className="text-base sm:text-lg font-black text-blue-950 font-mono mt-0.5">{customers.length}</p>
          </div>
          <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Users className="w-4 h-4" />
          </div>
        </div>

        {/* Studio Leads */}
        <div 
          onClick={() => navigate('/admin/employees')}
          className="bg-indigo-50/70 hover:bg-indigo-100/80 p-3 rounded-xl border border-indigo-200/80 flex items-center justify-between cursor-pointer transition-all shadow-2xs group"
        >
          <div>
            <span className="text-[10px] text-indigo-900/80 uppercase font-bold tracking-wider">Studio Leads</span>
            <p className="text-base sm:text-lg font-black text-indigo-950 font-mono mt-0.5">{totalArchitects + totalSupervisors}</p>
          </div>
          <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center group-hover:scale-110 transition-transform">
            <UserCheck className="w-4 h-4" />
          </div>
        </div>

        {/* Material Expense */}
        <div 
          onClick={() => navigate('/admin/materials')}
          className="bg-purple-50/70 hover:bg-purple-100/80 p-3 rounded-xl border border-purple-200/80 flex items-center justify-between cursor-pointer transition-all shadow-2xs group"
        >
          <div>
            <span className="text-[10px] text-purple-900/80 uppercase font-bold tracking-wider">Material Expense</span>
            <p className="text-base sm:text-lg font-black text-purple-950 font-mono truncate mt-0.5">{formatINR(totalMaterialExpenses)}</p>
          </div>
          <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Package className="w-4 h-4" />
          </div>
        </div>

        {/* Low Stock Warning */}
        <div 
          onClick={() => navigate('/admin/materials')}
          className="bg-rose-50/70 hover:bg-rose-100/80 p-3 rounded-xl border border-rose-200/80 flex items-center justify-between cursor-pointer transition-all shadow-2xs group"
        >
          <div>
            <span className="text-[10px] text-rose-900/80 uppercase font-bold tracking-wider">Low Stock Warning</span>
            <p className={`text-base sm:text-lg font-black font-mono mt-0.5 ${lowStockMaterials.length > 0 ? 'text-rose-600' : 'text-slate-800'}`}>
              {lowStockMaterials.length} Items
            </p>
          </div>
          <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center group-hover:scale-110 transition-transform">
            <AlertOctagon className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Row 3: Interactive Visual Charts (Modern Card Styling with Color Accents) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
        
        {/* Project Status Donut Chart */}
        <div className="relative overflow-hidden bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-sm transition-shadow flex flex-col justify-between before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-gradient-to-r before:from-blue-600 before:to-indigo-500">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">Project Status Distribution</h3>
              <p className="text-[11px] text-slate-500">Live breakdown by delivery stages</p>
            </div>
            <Link to="/admin/projects" className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 hover:underline">View All →</Link>
          </div>
          <ProjectStatusDonut data={statusChartData} />
        </div>

        {/* Monthly Project Completion Chart */}
        <div className="relative overflow-hidden bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-sm transition-shadow flex flex-col justify-between before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-gradient-to-r before:from-amber-500 before:to-orange-500">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">Project Velocity &amp; Deliveries</h3>
              <p className="text-[11px] text-slate-500">Started vs Completed milestones</p>
            </div>
            <span className="text-[10px] font-mono font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200/60">
              2026 Season
            </span>
          </div>
          <MonthlyCompletionChart data={monthlyCompletionData} />
        </div>

        {/* Revenue vs Expenses Chart */}
        <div className="relative overflow-hidden bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-sm transition-shadow flex flex-col justify-between before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-gradient-to-r before:from-emerald-500 before:to-teal-500">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">Revenue vs Project Expenses</h3>
              <p className="text-[11px] text-slate-500">P&amp;L cashflow comparison (₹ INR)</p>
            </div>
            <Link to="/admin/accounts" className="text-[11px] font-semibold text-emerald-600 hover:text-emerald-800 hover:underline">Financials →</Link>
          </div>
          <RevenueVsExpensesChart data={financialData} />
        </div>
      </div>

      {/* Row 4: Budget Utilization & Employee Workload */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {/* Project-Wise Budget Utilization */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">Project Budget Utilization</h3>
              <p className="text-[11px] text-slate-500">Committed Budget vs Incurred Expenses</p>
            </div>
            <Link to="/admin/projects" className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 hover:underline">Details →</Link>
          </div>

          <div className="space-y-3">
            {projects.slice(0, 4).map(p => {
              const actual = p.finance.materialExpenseActual + p.finance.laborExpenseActual + p.finance.otherExpenseActual;
              const percent = Math.min(100, Math.round((actual / p.finance.totalBudget) * 100));

              return (
                <div key={p.id} className="space-y-1.5 p-3 rounded-xl bg-slate-50/70 border border-slate-100 hover:bg-slate-50 transition">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900 truncate max-w-[200px]">{p.name}</span>
                    <span className="text-slate-600 font-mono text-[11px]">
                      {formatINR(actual)} / {formatINR(p.finance.totalBudget)} <strong className={percent > 90 ? 'text-rose-600' : 'text-blue-700'}>({percent}%)</strong>
                    </span>
                  </div>
                  <div className="w-full bg-slate-200/80 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        percent > 90 
                          ? 'bg-gradient-to-r from-orange-500 to-rose-600' 
                          : percent > 60 
                          ? 'bg-gradient-to-r from-blue-500 to-indigo-600' 
                          : 'bg-gradient-to-r from-emerald-500 to-teal-600'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10.5px] text-slate-500">
                    <span>Progress: <strong className="text-slate-700 font-semibold">{p.completionPercentage}%</strong></span>
                    <span>Received: <strong className="text-emerald-700 font-semibold">{formatINR(p.finance.amountReceived)}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Staff Workload Chart */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">Employee &amp; Architect Workload</h3>
              <p className="text-[11px] text-slate-500">Active tasks and assigned projects per lead</p>
            </div>
            <Link to="/admin/employees" className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 hover:underline">Roster →</Link>
          </div>

          <WorkloadBarChart employees={workloadData} />
        </div>
      </div>

      {/* Row 5: Actionable Operational Widgets (Approvals, Alerts, Activities) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
        
        {/* Pending Customer Approvals */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-xs shadow-amber-500/50" />
              Pending Approvals ({pendingApprovals.length})
            </h3>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
              Action Required
            </span>
          </div>

          <div className="space-y-2">
            {pendingApprovals.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">All design submissions are reviewed</p>
            ) : (
              pendingApprovals.map(des => (
                <div
                  key={des.id}
                  onClick={() => navigate(`/admin/projects/${des.projectId}?tab=approvals`)}
                  className="p-2.5 bg-amber-50/50 hover:bg-amber-100/70 rounded-xl border border-amber-200/60 cursor-pointer transition space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold px-1.5 py-0.2 bg-amber-200 text-amber-900 rounded-md">
                      {des.category}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">Due: {formatDate(des.approvalDeadline)}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 truncate">{des.title} ({des.version})</h4>
                  <p className="text-[10.5px] text-slate-500">Submitted by {des.uploadedByName}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Low Stock Material Alerts */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
              <AlertOctagon className="w-3.5 h-3.5 text-rose-500" />
              Low Stock Alerts ({lowStockMaterials.length})
            </h3>
            <Link to="/admin/materials" className="text-[11px] font-semibold text-rose-600 hover:text-rose-800 hover:underline">Procure →</Link>
          </div>

          <div className="space-y-2">
            {lowStockMaterials.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">All materials are well-stocked</p>
            ) : (
              lowStockMaterials.map(mat => (
                <div
                  key={mat.id}
                  onClick={() => navigate('/admin/materials')}
                  className="p-2.5 bg-rose-50/50 hover:bg-rose-100/70 rounded-xl border border-rose-200/60 cursor-pointer transition flex items-center justify-between"
                >
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-slate-800 truncate max-w-[180px]">{mat.name}</h4>
                    <p className="text-[10px] text-slate-500">{mat.warehouseLocation}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black text-rose-700 font-mono">
                      {mat.stockQuantity} {mat.unit}
                    </span>
                    <p className="text-[9px] text-rose-500 font-mono">Min: {mat.minimumStock}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Activity Log */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">Recent System Activity</h3>
            <span className="text-[9px] font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
              Audited
            </span>
          </div>

          <div className="space-y-2">
            {activityLogs.slice(0, 4).map(log => (
              <div key={log.id} className="text-xs border-b border-slate-100 pb-2 last:border-0 last:pb-0 space-y-0.5">
                <div className="flex items-center justify-between text-slate-500 text-[10px]">
                  <span className="font-semibold text-slate-800">{log.userName}</span>
                  <span className="font-mono">{log.timestamp.split(' ')[1] || log.timestamp}</span>
                </div>
                <p className="text-slate-800 font-medium text-[11.5px]">{log.action}</p>
                <p className="text-[10px] text-slate-500 line-clamp-1">{log.details}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Action Modal */}
      {quickActionModal && (
        <QuickActionsModal
          isOpen={true}
          onClose={() => setQuickActionModal(null)}
          initialTab={quickActionModal}
        />
      )}
    </div>
  );
};

