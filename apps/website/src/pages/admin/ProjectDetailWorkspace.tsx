import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate, useSearchParams } from 'react-router-dom';
import { 
  FolderKanban, 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Share2, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Users, 
  Package, 
  Wallet, 
  Receipt, 
  FileText, 
  CheckSquare, 
  HardHat, 
  Sparkles, 
  ShieldCheck, 
  BarChart3, 
  History, 
  Settings as SettingsIcon, 
  Plus, 
  ExternalLink,
  ChevronRight,
  Download,
  Printer,
  X,
  MessageSquare,
  Lock,
  Unlock,
  AlertOctagon,
  Image as ImageIcon
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatINR, formatDate, getStatusBadgeClass, getPriorityBadgeClass } from '../../utils/formatters';
import { ProjectStatus, ProjectPriority, ApprovalStatus } from '../../types';

export const ProjectDetailWorkspace: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const { 
    projects, 
    updateProject,
    deleteProject,
    customers, 
    employees, 
    milestones, 
    addMilestone,
    tasks, 
    addTask,
    updateTask,
    designs, 
    uploadDesign,
    submitCustomerDecision,
    siteReports, 
    addDailySiteReport,
    projectAllocations, 
    materialRequests,
    createMaterialRequest,
    expenses, 
    addExpense,
    invoices, 
    createInvoice,
    payments, 
    recordPayment,
    documents, 
    addDocument,
    activityLogs,
    generateTrackingToken,
    revokeTrackingToken
  } = useApp();

  const project = projects.find(p => p.id === id) || projects[0];

  const activeTabQuery = searchParams.get('tab') || 'overview';
  const [activeTab, setActiveTab] = useState<string>(activeTabQuery);

  // Always show page from top view when switching tabs
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  }, [activeTab]);

  const setTab = (tabName: string) => {
    setActiveTab(tabName);
    setSearchParams({ tab: tabName });
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  };

  // State for modals
  const [copiedLink, setCopiedLink] = useState(false);
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [milestoneModalOpen, setMilestoneModalOpen] = useState(false);
  const [designModalOpen, setDesignModalOpen] = useState(false);
  const [expenseModalOpen, setExpenseModalOpen] = useState(false);
  const [siteReportModalOpen, setSiteReportModalOpen] = useState(false);
  const [materialReqModalOpen, setMaterialReqModalOpen] = useState(false);
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [noteModalOpen, setNoteModalOpen] = useState(false);

  // Form states for modals
  // Task
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState('emp-4');
  const [newTaskPriority, setNewTaskPriority] = useState<any>('High');
  const [newTaskDue, setNewTaskDue] = useState('2026-12-15');

  // Milestone
  const [newMsTitle, setNewMsTitle] = useState('');
  const [newMsDesc, setNewMsDesc] = useState('');
  const [newMsTarget, setNewMsTarget] = useState('2026-12-20');

  // Design
  const [newDesTitle, setNewDesTitle] = useState('');
  const [newDesCategory, setNewDesCategory] = useState<any>('2D Floor Plan');
  const [newDesVersion, setNewDesVersion] = useState('v1.0');
  const [newDesUrl, setNewDesUrl] = useState('');

  // Expense
  const [newExpAmount, setNewExpAmount] = useState('50000');
  const [newExpCat, setNewExpCat] = useState<any>('Material');
  const [newExpDesc, setNewExpDesc] = useState('');
  const [newExpVendor, setNewExpVendor] = useState('Vendor');

  // Customer Note
  const [newNoteText, setNewNoteText] = useState('');

  // Filtered project entities
  const projectMilestones = milestones.filter(m => m.projectId === project.id).sort((a, b) => a.order - b.order);
  const projectTasks = tasks.filter(t => t.projectId === project.id);
  const projectDesigns = designs.filter(d => d.projectId === project.id);
  const projectSiteReports = siteReports.filter(r => r.projectId === project.id);
  const projectMaterials = projectAllocations.filter(p => p.projectId === project.id);
  const projectMatRequests = materialRequests.filter(r => r.projectId === project.id);
  const projectExpenses = expenses.filter(e => e.projectId === project.id);
  const projectInvoices = invoices.filter(i => i.projectId === project.id);
  const projectPayments = payments.filter(p => p.projectId === project.id);
  const projectDocuments = documents.filter(d => d.projectId === project.id);
  const projectLogs = activityLogs.filter(a => a.projectId === project.id);

  // Customer
  const customer = customers.find(c => c.id === project.customerId) || customers[0];

  // Team
  const pm = employees.find(e => e.id === project.assignedTeam.projectManagerId) || employees[1];
  const architect = employees.find(e => e.id === project.assignedTeam.leadArchitectId) || employees[2];
  const supervisor = employees.find(e => e.id === project.assignedTeam.supervisorId) || employees[3];
  const accountant = employees.find(e => e.id === project.assignedTeam.accountantId) || employees[4];

  // Financial calculations
  const actualMaterialExpense = projectExpenses.filter(e => e.category === 'Material').reduce((a, c) => a + c.amount, 0);
  const actualLaborExpense = projectExpenses.filter(e => e.category === 'Labor').reduce((a, c) => a + c.amount, 0);
  const actualOtherExpense = projectExpenses.filter(e => e.category !== 'Material' && e.category !== 'Labor').reduce((a, c) => a + c.amount, 0);
  const totalActualExpense = actualMaterialExpense + actualLaborExpense + actualOtherExpense;

  const handleCopyLink = () => {
    const link = `${window.location.origin}/project/track/${project.trackingToken || project.id}`;
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle) return;
    const assignedEmp = employees.find(emp => emp.id === newTaskAssignee) || employees[3];
    addTask({
      projectId: project.id,
      projectName: project.name,
      title: newTaskTitle,
      assignedToId: assignedEmp.id,
      assignedToName: assignedEmp.fullName,
      assignedToAvatar: assignedEmp.profilePhoto,
      assignedDepartment: assignedEmp.department,
      priority: newTaskPriority,
      dueDate: newTaskDue,
      status: 'Pending',
      completionPercentage: 0
    });
    setTaskModalOpen(false);
    setNewTaskTitle('');
  };

  const handleCreateMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMsTitle) return;
    addMilestone({
      projectId: project.id,
      title: newMsTitle,
      description: newMsDesc,
      targetDate: newMsTarget,
      status: 'Pending',
      order: projectMilestones.length + 1,
      completionPercentage: 0
    });
    setMilestoneModalOpen(false);
    setNewMsTitle('');
    setNewMsDesc('');
  };

  const handleUploadDesign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDesTitle) return;
    uploadDesign({
      projectId: project.id,
      title: newDesTitle,
      category: newDesCategory,
      version: newDesVersion || 'v1.0',
      imageUrl: newDesUrl || 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      description: `Architectural design submission version ${newDesVersion}`
    });
    setDesignModalOpen(false);
    setNewDesTitle('');
    setNewDesUrl('');
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(newExpAmount) || 25000;
    addExpense({
      projectId: project.id,
      projectName: project.name,
      amount: amt,
      category: newExpCat,
      description: newExpDesc || `${newExpCat} procurement expense`,
      vendorName: newExpVendor
    });
    setExpenseModalOpen(false);
    setNewExpDesc('');
  };

  const tabs = [
    { id: 'overview', label: '1. Overview' },
    { id: 'timeline', label: '2. Timeline' },
    { id: 'tasks', label: '3. Tasks', count: projectTasks.length },
    { id: 'site_progress', label: '4. Site Progress', count: projectSiteReports.length },
    { id: 'team', label: '5. Staff & Team' },
    { id: 'materials', label: '6. Materials' },
    { id: 'budget', label: '7. Expenses & Budget' },
    { id: 'customer', label: '8. Customer Details' },
    { id: 'designs', label: '9. Designs & Documents', count: projectDesigns.length },
    { id: 'approvals', label: '10. Customer Approvals' },
    { id: 'payments', label: '11. Payments & Invoices' },
    { id: 'reports', label: '12. Reports' },
    { id: 'history', label: '13. Activity History' },
    { id: 'settings', label: '14. Settings' },
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs">
          <Link to="/admin/projects" className="text-slate-500 hover:text-slate-900 flex items-center gap-1 font-medium">
            <ArrowLeft className="w-3.5 h-3.5" /> All Projects
          </Link>
          <span className="text-slate-300">/</span>
          <span className="font-mono text-slate-500">{project.projectCode}</span>
          <span className="text-slate-300">/</span>
          <span className="font-bold text-slate-900 truncate max-w-xs">{project.name}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Client Live Tracking Link Button */}
          <button
            onClick={handleCopyLink}
            className="px-3.5 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-amber-600" />
            <span>{copiedLink ? 'Link Copied!' : 'Copy Client Tracking Link'}</span>
          </button>

          <Link
            to={`/project/track/${project.trackingToken || project.id}`}
            target="_blank"
            className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
          >
            <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
            <span>Open Client Portal</span>
          </Link>
        </div>
      </div>

      {/* Project Workspace Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="relative h-44 sm:h-56 bg-slate-900">
          <img
            src={project.coverImage}
            alt={project.name}
            className="w-full h-full object-cover brightness-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Floating Info on Cover */}
          <div className="absolute bottom-4 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-blue-600 text-white text-xs font-mono font-bold">
                  {project.projectCode}
                </span>
                <span className={`px-2.5 py-0.5 rounded text-xs font-bold border ${getStatusBadgeClass(project.status)}`}>
                  {project.status}
                </span>
                <span className="px-2 py-0.5 rounded bg-slate-800/80 text-amber-400 text-xs font-semibold">
                  {project.category}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">{project.name}</h1>
              <p className="text-xs text-slate-300 flex items-center gap-2">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-amber-400" /> {project.location}</span>
                <span>• Client: <strong className="text-white">{project.customerName}</strong></span>
                <span>• Area: <strong className="text-white">{project.totalAreaSqFt?.toLocaleString('en-IN') || '9,500'} Sq.Ft</strong></span>
              </p>
            </div>

            {/* Completion Percentage Badge */}
            <div className="text-right bg-slate-900/80 backdrop-blur-md p-3 rounded-xl border border-white/10 shrink-0">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Overall Progress</span>
              <span className="text-2xl font-black text-emerald-400 font-mono">{project.completionPercentage}%</span>
              <div className="w-24 bg-slate-700 h-1.5 rounded-full overflow-hidden mt-1">
                <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${project.completionPercentage}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* 14 Workspace Navigation Tabs */}
        <div className="px-4 border-b border-slate-200 overflow-x-auto flex gap-1 bg-white">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setTab(tab.id)}
              className={`py-3 px-3 text-xs font-bold border-b-2 transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                activeTab === tab.id
                  ? 'border-blue-900 text-blue-900 bg-blue-50/50'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  activeTab === tab.id ? 'bg-blue-900 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Executive Summary */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-slate-900">Project Narrative & Architectural Scope</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-light">
                {project.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Start Date</span>
                  <p className="text-xs font-bold text-slate-800 mt-0.5">{formatDate(project.startDate)}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Target Delivery</span>
                  <p className="text-xs font-bold text-slate-800 mt-0.5">{formatDate(project.expectedCompletionDate)}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Priority</span>
                  <p className="text-xs font-bold text-amber-700 mt-0.5">{project.priority}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Site Address</span>
                  <p className="text-xs font-bold text-slate-800 mt-0.5 truncate">{project.siteAddress}</p>
                </div>
              </div>
            </div>

            {/* Financial Health Summary */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">Financial Budget vs Incurred Expenses</h3>
                <button onClick={() => setTab('budget')} className="text-xs text-blue-600 hover:underline">Full Budget →</button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Committed Budget</span>
                  <p className="text-lg font-black text-slate-900 font-mono">{formatINR(project.finance.totalBudget)}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Client Received</span>
                  <p className="text-lg font-black text-emerald-700 font-mono">{formatINR(project.finance.amountReceived)}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Incurred Actual Expenses</span>
                  <p className="text-lg font-black text-blue-700 font-mono">{formatINR(totalActualExpense)}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Client Balance Due</span>
                  <p className="text-lg font-black text-amber-700 font-mono">{formatINR(project.finance.remainingAmount)}</p>
                </div>
              </div>

              {/* Progress Utilization Bar */}
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Budget Consumed: {Math.round((totalActualExpense / project.finance.totalBudget) * 100)}%</span>
                  <span>Payment Realized: {Math.round((project.finance.amountReceived / project.finance.totalBudget) * 100)}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden flex">
                  <div
                    className="bg-blue-600 h-full"
                    style={{ width: `${Math.min(100, Math.round((totalActualExpense / project.finance.totalBudget) * 100))}%` }}
                    title="Actual Incurred"
                  />
                </div>
              </div>
            </div>

            {/* Key Milestones Snapshot */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900">Milestone Roadmap Progress</h3>
                <button onClick={() => setTab('timeline')} className="text-xs text-blue-600 hover:underline">All Milestones →</button>
              </div>

              <div className="space-y-3">
                {projectMilestones.slice(0, 4).map(ms => (
                  <div key={ms.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[11px] ${
                        ms.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                        ms.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {ms.order}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{ms.title}</p>
                        <p className="text-slate-400 text-[11px]">Target: {formatDate(ms.targetDate)}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold border ${getStatusBadgeClass(ms.status)}`}>
                      {ms.status} ({ms.completionPercentage}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Column */}
          <div className="space-y-6">
            {/* Assigned Project Team */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">Assigned Project Leads</h3>
                <button onClick={() => setTab('team')} className="text-xs text-blue-600 hover:underline">Manage Team</button>
              </div>

              <div className="space-y-3 text-xs">
                {/* PM */}
                <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <img src={pm.profilePhoto} alt={pm.fullName} className="w-9 h-9 rounded-full object-cover" />
                  <div className="truncate">
                    <span className="text-[10px] text-blue-700 font-bold uppercase">Project Manager</span>
                    <p className="font-bold text-slate-900 truncate">{pm.fullName}</p>
                    <p className="text-[11px] text-slate-500">{pm.mobileNumber}</p>
                  </div>
                </div>

                {/* Architect */}
                <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <img src={architect.profilePhoto} alt={architect.fullName} className="w-9 h-9 rounded-full object-cover" />
                  <div className="truncate">
                    <span className="text-[10px] text-amber-700 font-bold uppercase">Lead Architect</span>
                    <p className="font-bold text-slate-900 truncate">{architect.fullName}</p>
                    <p className="text-[11px] text-slate-500">{architect.email}</p>
                  </div>
                </div>

                {/* Supervisor */}
                <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <img src={supervisor.profilePhoto} alt={supervisor.fullName} className="w-9 h-9 rounded-full object-cover" />
                  <div className="truncate">
                    <span className="text-[10px] text-indigo-700 font-bold uppercase">Site Supervisor</span>
                    <p className="font-bold text-slate-900 truncate">{supervisor.fullName}</p>
                    <p className="text-[11px] text-slate-500">{supervisor.mobileNumber}</p>
                  </div>
                </div>

                {/* Accountant */}
                <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <img src={accountant.profilePhoto} alt={accountant.fullName} className="w-9 h-9 rounded-full object-cover" />
                  <div className="truncate">
                    <span className="text-[10px] text-emerald-700 font-bold uppercase">Accountant</span>
                    <p className="font-bold text-slate-900 truncate">{accountant.fullName}</p>
                    <p className="text-[11px] text-slate-500">{accountant.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Details Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-sm font-bold text-slate-900">Client Information</h3>
              <div className="flex items-center gap-3">
                <img src={customer.profilePhoto} alt={customer.fullName} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{customer.fullName}</h4>
                  <p className="text-xs text-slate-500">{customer.companyName || customer.projectLocation}</p>
                </div>
              </div>
              <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <p>Phone: <span className="font-medium text-slate-800">{customer.mobileNumber}</span></p>
                <p>Email: <span className="font-medium text-slate-800">{customer.email}</span></p>
                <p>Address: <span className="font-medium text-slate-800">{customer.address}</span></p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Project Timeline */}
      {activeTab === 'timeline' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Architectural & Construction Milestones</h3>
              <p className="text-xs text-slate-500">Scheduled sequence of phases, customer review gates, and completion deadlines.</p>
            </div>
            <button
              onClick={() => setMilestoneModalOpen(true)}
              className="px-3.5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> + Add Milestone
            </button>
          </div>

          <div className="space-y-6 relative before:absolute before:inset-0 before:left-5 before:w-0.5 before:bg-slate-200">
            {projectMilestones.map((ms, idx) => (
              <div key={ms.id} className="relative flex items-start gap-4 pl-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center font-mono font-bold text-xs z-10 shrink-0 ${
                  ms.status === 'Completed' ? 'bg-emerald-600 text-white shadow-xs' :
                  ms.status === 'In Progress' ? 'bg-blue-600 text-white ring-4 ring-blue-100' :
                  'bg-white border-2 border-slate-300 text-slate-500'
                }`}>
                  {ms.status === 'Completed' ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                </div>

                <div className="flex-1 bg-slate-50 p-4 rounded-2xl border border-slate-200/80 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="text-sm font-bold text-slate-900">{ms.title}</h4>
                    <span className={`px-2 py-0.5 rounded text-[11px] font-bold border self-start ${getStatusBadgeClass(ms.status)}`}>
                      {ms.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{ms.description}</p>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-200/60">
                    <span>Target: {formatDate(ms.targetDate)}</span>
                    {ms.completedDate && <span className="text-emerald-700 font-medium">Completed on {formatDate(ms.completedDate)}</span>}
                    <span className="font-bold text-slate-700 font-mono">Progress: {ms.completionPercentage}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Tasks */}
      {activeTab === 'tasks' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="text-base font-bold text-slate-900">Project Tasks & Schedulers</h3>
              <p className="text-xs text-slate-500">Assign, track status, priorities, deadlines, and staff comments.</p>
            </div>
            <button
              onClick={() => setTaskModalOpen(true)}
              className="px-3.5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> + Create Task
            </button>
          </div>

          {/* Kanban / Task Columns */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {(['Pending', 'In Progress', 'Under Review', 'Completed'] as const).map(colStatus => {
              const colTasks = projectTasks.filter(t => t.status === colStatus);

              return (
                <div key={colStatus} className="bg-slate-100/70 p-4 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">{colStatus}</span>
                    <span className="text-xs font-mono font-bold bg-white px-2 py-0.5 rounded-full text-slate-600 shadow-xs">
                      {colTasks.length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {colTasks.length === 0 ? (
                      <div className="py-8 text-center text-slate-400 text-xs">No tasks in this lane</div>
                    ) : (
                      colTasks.map(t => (
                        <div key={t.id} className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs space-y-2 hover:border-blue-400 transition">
                          <div className="flex items-center justify-between">
                            <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${getPriorityBadgeClass(t.priority)}`}>
                              {t.priority}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">Due: {formatDate(t.dueDate)}</span>
                          </div>
                          <h4 className="text-xs font-bold text-slate-900 leading-snug">{t.title}</h4>
                          <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{t.description}</p>
                          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px]">
                            <div className="flex items-center gap-1.5">
                              <img src={t.assignedToAvatar} alt={t.assignedToName} className="w-5 h-5 rounded-full object-cover" />
                              <span className="text-slate-700 font-medium truncate max-w-[100px]">{t.assignedToName.split(' ')[0]}</span>
                            </div>
                            <span className="font-mono text-slate-600 font-bold">{t.completionPercentage}%</span>
                          </div>

                          {/* Quick Status Shift */}
                          <div className="pt-1 flex justify-end gap-1">
                            {colStatus !== 'Completed' && (
                              <button
                                onClick={() => updateTask(t.id, { status: colStatus === 'Pending' ? 'In Progress' : 'Completed', completionPercentage: 100 })}
                                className="text-[10px] text-blue-700 hover:underline font-semibold"
                              >
                                Mark Done →
                              </button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 4: Site Progress & Daily Reports */}
      {activeTab === 'site_progress' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="text-base font-bold text-slate-900">Site Daily Progress Logs</h3>
              <p className="text-xs text-slate-500">Supervisor updates with weather conditions, labor headcounts, and verified site photos.</p>
            </div>
            <button
              onClick={() => setSiteReportModalOpen(true)}
              className="px-3.5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <HardHat className="w-3.5 h-3.5" /> + New Daily Site Log
            </button>
          </div>

          <div className="space-y-6">
            {projectSiteReports.length === 0 ? (
              <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 text-slate-400 text-xs">
                No site reports recorded yet for this project.
              </div>
            ) : (
              projectSiteReports.map(report => (
                <div key={report.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-lg text-xs font-bold font-mono">
                        Date: {formatDate(report.date)}
                      </span>
                      <span className="text-xs font-semibold text-slate-600">Weather: {report.weatherCondition}</span>
                      <span className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-bold">
                        Supervisor Approved
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 font-medium">Logged by {report.supervisorName}</span>
                  </div>

                  {/* Labor Attendance */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Labor Headcount On-Site</span>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {report.laborAttendance.map((lab, i) => (
                        <div key={i} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium">
                          {lab.category}: <strong className="text-slate-900 font-mono">{lab.count}</strong>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Work details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                      <strong className="text-slate-800">Work Completed Today:</strong>
                      <p className="text-slate-600 leading-relaxed">{report.workCompletedToday}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                      <strong className="text-slate-800">Work Planned Tomorrow:</strong>
                      <p className="text-slate-600 leading-relaxed">{report.workPlannedTomorrow}</p>
                    </div>
                  </div>

                  {/* Photos */}
                  {report.sitePhotos && report.sitePhotos.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Site Photographs</span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {report.sitePhotos.map((photo, i) => (
                          <div key={i} className="space-y-1">
                            <div className="rounded-xl overflow-hidden h-40 border border-slate-200">
                              <img src={photo.url} alt={photo.caption} className="w-full h-full object-cover" />
                            </div>
                            <p className="text-[11px] text-slate-500">{photo.caption}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Tab 5: Staff & Team */}
      {activeTab === 'team' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Project Staff Allocation & Roles</h3>
              <p className="text-xs text-slate-500">Every project can have unique role assignments for staff (e.g. Supervisor in Project A, PM in Project B).</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[pm, architect, supervisor, accountant].map((emp, i) => (
              <div key={i} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                <img src={emp.profilePhoto} alt={emp.fullName} className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-xs" />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                    {i === 0 ? 'Project Manager' : i === 1 ? 'Lead Architect' : i === 2 ? 'Site Supervisor' : 'Cost Accountant'}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900">{emp.fullName}</h4>
                  <p className="text-xs text-slate-500">{emp.designation}</p>
                </div>
                <div className="text-[11px] text-slate-600 space-y-1 pt-2 border-t border-slate-200">
                  <p>Mobile: {emp.mobileNumber}</p>
                  <p>Dept: {emp.department}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 6: Materials & Inventory */}
      {activeTab === 'materials' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="text-base font-bold text-slate-900">Project Material Allocation & Consumption</h3>
              <p className="text-xs text-slate-500">Track allocated vs used quantities and material requests from site supervisors.</p>
            </div>
            <button
              onClick={() => setMaterialReqModalOpen(true)}
              className="px-3.5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Package className="w-3.5 h-3.5" /> + Request Site Materials
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Material Name & Brand</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Allocated</th>
                  <th className="py-3 px-4">Consumed / Used</th>
                  <th className="py-3 px-4">Remaining</th>
                  <th className="py-3 px-4">Total Cost (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {projectMaterials.map(mat => (
                  <tr key={mat.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-slate-900">{mat.materialName}</td>
                    <td className="py-3 px-4">{mat.category}</td>
                    <td className="py-3 px-4 font-mono font-semibold">{mat.allocatedQuantity} {mat.unit}</td>
                    <td className="py-3 px-4 font-mono text-blue-700 font-bold">{mat.usedQuantity} {mat.unit}</td>
                    <td className="py-3 px-4 font-mono text-emerald-700 font-bold">{mat.remainingQuantity} {mat.unit}</td>
                    <td className="py-3 px-4 font-mono font-bold">{formatINR(mat.totalCost)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 7: Expenses & Budget */}
      {activeTab === 'budget' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="text-base font-bold text-slate-900">Project Financials & Expense Ledger</h3>
              <p className="text-xs text-slate-500">Record vendor expenses, labor muster payouts, equipment rentals, and margin calculation.</p>
            </div>
            <button
              onClick={() => setExpenseModalOpen(true)}
              className="px-3.5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> + Log Expense
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Budget</span>
              <p className="text-xl font-black text-slate-900 font-mono">{formatINR(project.finance.totalBudget)}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Actual Expenses</span>
              <p className="text-xl font-black text-blue-700 font-mono">{formatINR(totalActualExpense)}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Client Inflows</span>
              <p className="text-xl font-black text-emerald-700 font-mono">{formatINR(project.finance.amountReceived)}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Estimated Gross Profit</span>
              <p className="text-xl font-black text-amber-700 font-mono">{formatINR(project.finance.totalBudget - totalActualExpense)}</p>
            </div>
          </div>

          {/* Expenses Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-4 border-b border-slate-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Expense Audit Records</h4>
            </div>
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Description</th>
                  <th className="py-3 px-4">Vendor / Payee</th>
                  <th className="py-3 px-4">Amount (₹)</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {projectExpenses.map(exp => (
                  <tr key={exp.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4">{formatDate(exp.expenseDate)}</td>
                    <td className="py-3 px-4 font-semibold">{exp.category}</td>
                    <td className="py-3 px-4">{exp.description}</td>
                    <td className="py-3 px-4 font-medium">{exp.vendorName}</td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">{formatINR(exp.amount)}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[10px]">
                        {exp.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 8: Customer Details */}
      {activeTab === 'customer' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">Client CRM 360° Profile</h3>
            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-lg">Active VIP Client</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Contact Details</h4>
              <p className="text-base font-bold text-slate-900">{customer.fullName}</p>
              <p className="text-xs text-slate-600">Company: {customer.companyName || 'Private Residence'}</p>
              <p className="text-xs text-slate-600">Mobile: {customer.mobileNumber}</p>
              <p className="text-xs text-slate-600">Email: {customer.email}</p>
              <p className="text-xs text-slate-600">Billing Address: {customer.address}</p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Design Requirements & Preferences</h4>
              <p className="text-xs text-slate-700 leading-relaxed">{customer.customerRequirements}</p>
              <div className="pt-2 text-xs">
                <p className="text-slate-500">Assigned PM: <strong>{pm.fullName}</strong></p>
                <p className="text-slate-500">Total Portfolio Value: <strong>{formatINR(customer.totalProjectValue)}</strong></p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 9: Designs & Documents */}
      {activeTab === 'designs' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="text-base font-bold text-slate-900">Architectural Drawings, 3D Renders & Blueprints</h3>
              <p className="text-xs text-slate-500">Upload 2D working drawings, high-definition 3D elevations, and structural CAD files for client sign-off.</p>
            </div>
            <button
              onClick={() => setDesignModalOpen(true)}
              className="px-3.5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> + Upload Design Version
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projectDesigns.map(des => (
              <div key={des.id} className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative h-48 bg-slate-100">
                    <img src={des.imageUrl} alt={des.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 px-2 py-0.5 bg-slate-900/80 backdrop-blur-md text-white rounded text-[10px] font-mono font-bold">
                      {des.version}
                    </span>
                    <span className={`absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold border ${getStatusBadgeClass(des.approvalStatus)}`}>
                      {des.approvalStatus}
                    </span>
                  </div>
                  <div className="p-4 space-y-2">
                    <span className="text-[10px] font-bold text-amber-700 uppercase">{des.category}</span>
                    <h4 className="text-xs font-bold text-slate-900">{des.title}</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-2">{des.description}</p>
                    <p className="text-[10px] text-slate-400">Uploaded by {des.uploadedByName} on {formatDate(des.submissionDate)}</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    {des.locked ? <Lock className="w-3 h-3 text-emerald-600" /> : <Unlock className="w-3 h-3 text-slate-400" />}
                    {des.locked ? 'Locked (Approved)' : 'Pending Decision'}
                  </span>
                  <button
                    onClick={() => setTab('approvals')}
                    className="text-xs text-blue-700 font-bold hover:underline"
                  >
                    View Approvals →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 10: Customer Approvals */}
      {activeTab === 'approvals' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Customer Design & Change Approval System</h3>
              <p className="text-xs text-slate-500">Auditable log of customer approvals, rejections, change requests, and annotations.</p>
            </div>
            <span className="text-xs px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 rounded-lg font-bold">
              Legal Baseline Control
            </span>
          </div>

          <div className="space-y-6">
            {projectDesigns.map(des => (
              <div key={des.id} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-amber-700 uppercase">{des.category} • Version {des.version}</span>
                    <h4 className="text-sm font-bold text-slate-900">{des.title}</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-1 rounded text-xs font-bold border ${getStatusBadgeClass(des.approvalStatus)}`}>
                      Status: {des.approvalStatus}
                    </span>
                    {des.locked && (
                      <span className="px-2 py-1 rounded bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1">
                        <Lock className="w-3 h-3 text-slate-700" /> Locked Baseline
                      </span>
                    )}
                  </div>
                </div>

                {/* Feedback notes */}
                {des.customerDecisionComment && (
                  <div className="p-3 bg-white rounded-xl border border-slate-200 text-xs space-y-1">
                    <div className="flex justify-between text-slate-400 text-[11px]">
                      <span className="font-semibold text-slate-700">Client Feedback Note:</span>
                      <span>{des.customerDecisionDate}</span>
                    </div>
                    <p className="text-slate-800 italic">"{des.customerDecisionComment}"</p>
                  </div>
                )}

                {/* Direct Action for Tester */}
                {!des.locked && (
                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200 text-xs">
                    <span className="text-slate-500 mr-2">Simulate Client Decision:</span>
                    <button
                      onClick={() => submitCustomerDecision(des.id, 'Approved', 'Design approved. Proceed to site execution.')}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold transition"
                    >
                      Approve Design
                    </button>
                    <button
                      onClick={() => submitCustomerDecision(des.id, 'Changes Requested', 'Please adjust window proportions.')}
                      className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-bold transition"
                    >
                      Request Changes
                    </button>
                    <button
                      onClick={() => submitCustomerDecision(des.id, 'Rejected', 'Plan rejected. Revise concept.')}
                      className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-bold transition"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 11: Payments & Invoices */}
      {activeTab === 'payments' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div>
              <h3 className="text-base font-bold text-slate-900">Invoices & Milestone Billing (₹ INR)</h3>
              <p className="text-xs text-slate-500">Generate milestone tax invoices, log NEFT/RTGS payments, and download receipts.</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setInvoiceModalOpen(true)}
                className="px-3.5 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" /> + Create Invoice
              </button>
              <button
                onClick={() => setPaymentModalOpen(true)}
                className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
              >
                <Receipt className="w-3.5 h-3.5" /> + Record Payment
              </button>
            </div>
          </div>

          {/* Invoices List */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Invoice #</th>
                  <th className="py-3 px-4">Issue Date</th>
                  <th className="py-3 px-4">Description</th>
                  <th className="py-3 px-4">Subtotal</th>
                  <th className="py-3 px-4">GST (18%)</th>
                  <th className="py-3 px-4">Total Amount (₹)</th>
                  <th className="py-3 px-4">Paid</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {projectInvoices.map(inv => (
                  <tr key={inv.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-mono font-bold text-blue-900">{inv.invoiceNumber}</td>
                    <td className="py-3 px-4">{formatDate(inv.issueDate)}</td>
                    <td className="py-3 px-4 max-w-xs truncate">{inv.items[0]?.description || 'Milestone Billing'}</td>
                    <td className="py-3 px-4 font-mono">{formatINR(inv.subtotal)}</td>
                    <td className="py-3 px-4 font-mono text-slate-500">{formatINR(inv.taxAmount)}</td>
                    <td className="py-3 px-4 font-mono font-bold text-slate-900">{formatINR(inv.totalAmount)}</td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-700">{formatINR(inv.amountPaid)}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getStatusBadgeClass(inv.status)}`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 12: Reports */}
      {activeTab === 'reports' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Project Performance & Handover Audit</h3>
              <p className="text-xs text-slate-500">Comprehensive summary of budget health, milestones velocity, and material logs.</p>
            </div>
            <button
              onClick={() => window.print()}
              className="px-3.5 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" /> Print / Export PDF
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl">
              <span className="text-slate-400 font-semibold uppercase">Total Budget</span>
              <p className="text-lg font-black text-slate-900 font-mono mt-1">{formatINR(project.finance.totalBudget)}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl">
              <span className="text-slate-400 font-semibold uppercase">Actual Cost</span>
              <p className="text-lg font-black text-blue-700 font-mono mt-1">{formatINR(totalActualExpense)}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl">
              <span className="text-slate-400 font-semibold uppercase">Budget Variance</span>
              <p className="text-lg font-black text-emerald-700 font-mono mt-1">+{formatINR(project.finance.totalBudget - totalActualExpense)}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl">
              <span className="text-slate-400 font-semibold uppercase">Completion Velocity</span>
              <p className="text-lg font-black text-slate-900 font-mono mt-1">{project.completionPercentage}%</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 13: Activity History */}
      {activeTab === 'history' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4 animate-fadeIn">
          <h3 className="text-base font-bold text-slate-900">Project Audit History</h3>
          <div className="divide-y divide-slate-100 text-xs">
            {projectLogs.length === 0 ? (
              <p className="py-8 text-center text-slate-400">No activity logged for this project yet.</p>
            ) : (
              projectLogs.map(log => (
                <div key={log.id} className="py-3 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-bold text-slate-900">{log.action}</p>
                    <p className="text-slate-600 mt-0.5">{log.details}</p>
                    <span className="text-[11px] text-slate-400">By {log.userName} ({log.userRole})</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 whitespace-nowrap">{log.timestamp}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Tab 14: Settings */}
      {activeTab === 'settings' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6 animate-fadeIn">
          <h3 className="text-base font-bold text-slate-900">Project Workspace Settings & Access Control</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Project Name</label>
              <input
                type="text"
                defaultValue={project.name}
                onBlur={e => updateProject(project.id, { name: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
              <select
                value={project.status}
                onChange={e => updateProject(project.id, { status: e.target.value as ProjectStatus })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
              >
                <option value="Enquiry">Enquiry</option>
                <option value="Planning">Planning</option>
                <option value="Design">Design</option>
                <option value="Design Approval">Design Approval</option>
                <option value="In Progress">In Progress</option>
                <option value="On Hold">On Hold</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          {/* Token Security */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold text-slate-800">Customer Live Tracking Token Security</h4>
            <div className="flex items-center gap-3">
              <input
                type="text"
                readOnly
                value={project.trackingToken}
                className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-mono text-slate-700 w-64"
              />
              <button
                onClick={() => generateTrackingToken(project.id)}
                className="px-3 py-2 bg-blue-900 text-white rounded-lg text-xs font-bold"
              >
                Regenerate Token
              </button>
              <button
                onClick={() => revokeTrackingToken(project.id)}
                className="px-3 py-2 bg-rose-600 text-white rounded-lg text-xs font-bold"
              >
                Revoke Link
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Task Creation Modal */}
      {taskModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">Create New Project Task</h3>
              <button onClick={() => setTaskModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleCreateTask} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Task Title *</label>
                <input
                  type="text"
                  required
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                  placeholder="e.g. Italian Statuario Marble Dry Lay & Pattern Matching"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Assignee</label>
                  <select
                    value={newTaskAssignee}
                    onChange={e => setNewTaskAssignee(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  >
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>{emp.fullName} ({emp.department})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Priority</label>
                  <select
                    value={newTaskPriority}
                    onChange={e => setNewTaskPriority(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Due Date</label>
                <input
                  type="date"
                  value={newTaskDue}
                  onChange={e => setNewTaskDue(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setTaskModalOpen(false)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-blue-900 text-white rounded-lg font-bold">Create Task</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Milestone Modal */}
      {milestoneModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">Add Project Milestone</h3>
              <button onClick={() => setMilestoneModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleCreateMilestone} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Milestone Name *</label>
                <input
                  type="text"
                  required
                  value={newMsTitle}
                  onChange={e => setNewMsTitle(e.target.value)}
                  placeholder="e.g. Electrical Automation & Glazing Installation"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Scope Description</label>
                <textarea
                  rows={2}
                  value={newMsDesc}
                  onChange={e => setNewMsDesc(e.target.value)}
                  placeholder="Key deliverables and inspection criteria..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Target Completion Date</label>
                <input
                  type="date"
                  value={newMsTarget}
                  onChange={e => setNewMsTarget(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setMilestoneModalOpen(false)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-blue-900 text-white rounded-lg font-bold">Add Milestone</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Design Upload Modal */}
      {designModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">Upload Design Version for Client Approval</h3>
              <button onClick={() => setDesignModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleUploadDesign} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Design Title *</label>
                <input
                  type="text"
                  required
                  value={newDesTitle}
                  onChange={e => setNewDesTitle(e.target.value)}
                  placeholder="e.g. Double-Height Living Lounge Concept"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <select
                    value={newDesCategory}
                    onChange={e => setNewDesCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  >
                    <option value="2D Floor Plan">2D Floor Plan</option>
                    <option value="3D Exterior Render">3D Exterior Render</option>
                    <option value="3D Interior Render">3D Interior Render</option>
                    <option value="Structural Drawing">Structural Drawing</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Version Tag</label>
                  <input
                    type="text"
                    value={newDesVersion}
                    onChange={e => setNewDesVersion(e.target.value)}
                    placeholder="v1.0"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Image URL / High-Res Preview</label>
                <input
                  type="text"
                  value={newDesUrl}
                  onChange={e => setNewDesUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setDesignModalOpen(false)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-blue-900 text-white rounded-lg font-bold">Submit for Review</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Expense Logging Modal */}
      {expenseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">Record Project Expense</h3>
              <button onClick={() => setExpenseModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleAddExpense} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Amount (₹ INR) *</label>
                  <input
                    type="number"
                    required
                    value={newExpAmount}
                    onChange={e => setNewExpAmount(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <select
                    value={newExpCat}
                    onChange={e => setNewExpCat(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  >
                    <option value="Material">Material</option>
                    <option value="Labor">Labor</option>
                    <option value="Equipment">Equipment Hire</option>
                    <option value="Transportation">Transportation</option>
                    <option value="Permits & Approvals">Permits & Approvals</option>
                    <option value="Miscellaneous">Miscellaneous</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Vendor / Payee</label>
                <input
                  type="text"
                  value={newExpVendor}
                  onChange={e => setNewExpVendor(e.target.value)}
                  placeholder="e.g. Deccan Infra Ltd"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Description / Bill Notes</label>
                <input
                  type="text"
                  value={newExpDesc}
                  onChange={e => setNewExpDesc(e.target.value)}
                  placeholder="e.g. 50 bags UltraTech cement for plunge pool retaining wall"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setExpenseModalOpen(false)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-blue-900 text-white rounded-lg font-bold">Save Expense</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

