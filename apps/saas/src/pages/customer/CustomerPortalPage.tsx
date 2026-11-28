import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Smartphone, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Image as ImageIcon, 
  Layers, 
  IndianRupee, 
  FileText, 
  Check, 
  X, 
  AlertTriangle, 
  Download, 
  Lock, 
  Unlock, 
  Eye, 
  Share2, 
  Compass, 
  Award,
  ChevronRight,
  ShieldCheck,
  Send
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/common/Logo';
import { formatINR, formatDate, getStatusBadgeClass } from '../../utils/formatters';
import { ApprovalStatus } from '../../types';

export const CustomerPortalPage: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const { 
    projects, 
    milestones, 
    designs, 
    siteReports, 
    projectAllocations, 
    invoices, 
    payments, 
    employees, 
    submitCustomerDecision 
  } = useApp();

  // Find project by token or project ID fallback
  const project = projects.find(p => p.trackingToken === token || p.id === token) || projects[0];

  const [activeTab, setActiveTab] = useState<'progress' | 'designs' | 'site_photos' | 'materials' | 'finance' | 'contact'>('progress');

  // Always show page from top view when switching tabs
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  }, [activeTab]);
  const [selectedDesignForReview, setSelectedDesignForReview] = useState<any | null>(null);
  const [reviewDecision, setReviewDecision] = useState<ApprovalStatus>('Approved');
  const [reviewComment, setReviewComment] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');

  // PM Contact
  const pm = employees.find(e => e.id === project.assignedTeam.projectManagerId) || employees[1];

  // Milestones, designs, reports, materials, invoices for this project
  const projectMilestones = milestones.filter(m => m.projectId === project.id).sort((a, b) => a.order - b.order);
  const projectDesigns = designs.filter(d => d.projectId === project.id);
  const projectSiteReports = siteReports.filter(r => r.projectId === project.id);
  const projectMaterials = projectAllocations.filter(p => p.projectId === project.id);
  const projectInvoices = invoices.filter(i => i.projectId === project.id);
  const projectPayments = payments.filter(p => p.projectId === project.id);

  const completedMilestones = projectMilestones.filter(m => m.status === 'Completed');
  const currentMilestone = projectMilestones.find(m => m.status === 'In Progress') || projectMilestones[0];

  const handleDecisionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDesignForReview) return;

    submitCustomerDecision(
      selectedDesignForReview.id,
      reviewDecision,
      reviewComment || (reviewDecision === 'Approved' ? 'Approved for construction execution.' : 'Changes requested.')
    );

    setActionSuccess(`Design ${selectedDesignForReview.title} marked as "${reviewDecision}". Feedback recorded in project audit history.`);
    setTimeout(() => {
      setActionSuccess('');
      setSelectedDesignForReview(null);
      setReviewComment('');
    }, 2800);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-16">
      {/* Top Mobile-First Luxury Client Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 shadow-xs">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Logo theme="dark" className="h-8 sm:h-9 w-auto" to="/" />
            <span className="text-[10px] tracking-wider text-amber-700 font-semibold uppercase hidden sm:inline border-l border-slate-200 pl-2">
              Client Live Tracking
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded-full text-emerald-700 text-[10px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              Live Site Feed
            </span>
            <Link to="/admin/dashboard" className="text-[10px] text-slate-600 hover:text-slate-900 px-2 py-1 rounded border border-slate-200 hidden sm:inline hover:bg-slate-50">
              Admin View
            </Link>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl mx-auto px-4 pt-6 space-y-6">
        {/* Project Hero Card */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl">
          <div className="relative h-56 sm:h-72">
            <img
              src={project.coverImage}
              alt={project.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />

            {/* Overlaid Badges */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-amber-800 text-xs font-mono font-bold border border-amber-300 shadow-xs">
                {project.projectCode}
              </span>
              <span className="px-3 py-1 rounded-full bg-blue-900/90 backdrop-blur-md text-white text-xs font-bold shadow-xs">
                {project.status}
              </span>
            </div>

            {/* Title & Location on Cover */}
            <div className="absolute bottom-4 left-4 right-4 space-y-1">
              <span className="text-[10px] uppercase font-bold text-amber-300 tracking-wider">
                Private Client Residence
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-white">{project.name}</h1>
              <p className="text-xs text-slate-200 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                {project.location}
              </p>
            </div>
          </div>

          {/* Progress Bar & Key Numbers */}
          <div className="p-5 bg-white border-t border-slate-200 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 uppercase font-semibold tracking-wider">Overall Project Completion</span>
                <span className="text-amber-700 font-mono font-black text-base">{project.completionPercentage}%</span>
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden p-0.5 border border-slate-200">
                <div
                  className="bg-gradient-to-r from-amber-500 to-amber-600 h-full rounded-full transition-all duration-700 shadow-xs"
                  style={{ width: `${project.completionPercentage}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-semibold">Commencement</span>
                <p className="font-bold text-slate-900 mt-0.5">{formatDate(project.startDate)}</p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-semibold">Estimated Handover</span>
                <p className="font-bold text-slate-900 mt-0.5">{formatDate(project.expectedCompletionDate)}</p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-semibold">Built Area</span>
                <p className="font-bold text-slate-900 mt-0.5">{project.totalAreaSqFt?.toLocaleString('en-IN') || '9,500'} Sq.Ft</p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-semibold">Current Phase</span>
                <p className="font-bold text-amber-700 mt-0.5 truncate">{currentMilestone?.title.split(' ')[0]} Work</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Project Manager Contact Bar */}
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={pm.profilePhoto} alt={pm.fullName} className="w-12 h-12 rounded-xl object-cover border-2 border-amber-400/50" />
            <div>
              <span className="text-[10px] text-amber-700 uppercase font-bold tracking-wider">Your Assigned Project Manager</span>
              <h3 className="text-sm font-bold text-slate-900">{pm.fullName} (PMP)</h3>
              <p className="text-[11px] text-slate-500">Available 9:00 AM - 7:00 PM for client consultation</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${pm.mobileNumber}`}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition border border-slate-200"
            >
              <Phone className="w-3.5 h-3.5 text-amber-600" /> Call PM
            </a>
            <a
              href={`https://wa.me/${pm.mobileNumber.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
            </a>
          </div>
        </div>

        {/* Client Navigation Tabs (Mobile-Scrollable) */}
        <div className="flex overflow-x-auto gap-2 bg-white p-2 rounded-2xl border border-slate-200 text-xs font-semibold scrollbar-none shadow-xs">
          <button
            onClick={() => setActiveTab('progress')}
            className={`px-3.5 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'progress' ? 'bg-blue-900 text-white font-bold shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Clock className="w-3.5 h-3.5" /> 1. Live Milestones
          </button>
          <button
            onClick={() => setActiveTab('designs')}
            className={`px-3.5 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'designs' ? 'bg-blue-900 text-white font-bold shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> 2. Design Approvals ({projectDesigns.length})
          </button>
          <button
            onClick={() => setActiveTab('site_photos')}
            className={`px-3.5 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'site_photos' ? 'bg-blue-900 text-white font-bold shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" /> 3. Daily Site Photos
          </button>
          <button
            onClick={() => setActiveTab('materials')}
            className={`px-3.5 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'materials' ? 'bg-blue-900 text-white font-bold shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" /> 4. Genuine Materials
          </button>
          <button
            onClick={() => setActiveTab('finance')}
            className={`px-3.5 py-2 rounded-xl transition whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'finance' ? 'bg-blue-900 text-white font-bold shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <IndianRupee className="w-3.5 h-3.5" /> 5. Payments & Invoices
          </button>
        </div>

        {actionSuccess && (
          <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fadeIn shadow-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            {actionSuccess}
          </div>
        )}

        {/* Tab 1: Live Milestones Roadmap */}
        {activeTab === 'progress' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">Project Milestone Roadmap</h3>
                <p className="text-xs text-slate-500">Step-by-step verified construction & interior phases.</p>
              </div>
              <span className="text-xs font-mono font-bold text-amber-700">
                {completedMilestones.length} / {projectMilestones.length} Delivered
              </span>
            </div>

            <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 before:w-0.5 before:bg-slate-200">
              {projectMilestones.map((ms, idx) => (
                <div key={ms.id} className="relative flex items-start gap-4 pl-1">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center font-mono font-bold text-xs z-10 shrink-0 ${
                    ms.status === 'Completed' ? 'bg-emerald-600 text-white shadow-xs' :
                    ms.status === 'In Progress' ? 'bg-amber-600 text-white ring-4 ring-amber-100 animate-pulse' :
                    'bg-slate-100 text-slate-400 border border-slate-300'
                  }`}>
                    {ms.status === 'Completed' ? <Check className="w-4 h-4 stroke-[3]" /> : idx + 1}
                  </div>

                  <div className={`flex-1 p-4 rounded-2xl border transition-all ${
                    ms.status === 'In Progress' 
                      ? 'bg-amber-50/50 border-amber-300' 
                      : 'bg-slate-50/80 border-slate-200'
                  }`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h4 className="text-sm font-bold text-slate-900">{ms.title}</h4>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border self-start ${
                        ms.status === 'Completed' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' :
                        ms.status === 'In Progress' ? 'bg-amber-100 text-amber-800 border-amber-300' :
                        'bg-slate-100 text-slate-500 border-slate-300'
                      }`}>
                        {ms.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed font-light">{ms.description}</p>
                    <div className="flex justify-between items-center text-[10px] text-slate-500 pt-2 border-t border-slate-200/80 mt-2">
                      <span>Target: {formatDate(ms.targetDate)}</span>
                      {ms.completedDate && <span className="text-emerald-700 font-semibold">Completed on {formatDate(ms.completedDate)}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Design Approvals System */}
        {activeTab === 'designs' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex justify-between items-center">
              <div>
                <h3 className="text-base font-bold text-slate-900">Client Design Sign-Off Center</h3>
                <p className="text-xs text-slate-500">Review 2D CAD floor plans, photorealistic 3D elevations, approve or request modifications.</p>
              </div>
              <span className="px-2.5 py-1 bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold rounded-lg hidden sm:inline">
                Decision Audit Stamp
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projectDesigns.map(des => (
                <div key={des.id} className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="relative h-60 bg-slate-100 border-b border-slate-200">
                      <img src={des.imageUrl} alt={des.title} className="w-full h-full object-cover" />
                      <div className="absolute top-3 left-3 flex gap-1.5">
                        <span className="px-2.5 py-0.5 bg-white/90 backdrop-blur-md text-amber-800 font-mono font-bold text-[11px] rounded shadow-xs">
                          {des.version}
                        </span>
                        <span className="px-2.5 py-0.5 bg-white/90 backdrop-blur-md text-slate-800 font-bold text-[11px] rounded shadow-xs">
                          {des.category}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold border shadow-xs ${
                          des.approvalStatus === 'Approved' ? 'bg-emerald-50 text-emerald-800 border-emerald-300' :
                          des.approvalStatus === 'Pending' ? 'bg-amber-50 text-amber-800 border-amber-300' :
                          'bg-rose-50 text-rose-800 border-rose-300'
                        }`}>
                          {des.approvalStatus}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 space-y-2 text-xs">
                      <h4 className="text-base font-bold text-slate-900 leading-snug">{des.title}</h4>
                      <p className="text-slate-600 leading-relaxed font-light">{des.description}</p>
                      
                      {des.customerDecisionComment && (
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1 mt-2">
                          <span className="text-[10px] text-amber-800 uppercase font-semibold">Your Decision Comment:</span>
                          <p className="text-slate-700 italic">"{des.customerDecisionComment}"</p>
                          <p className="text-[10px] text-slate-400">{des.customerDecisionDate}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
                    <span className="text-slate-600 flex items-center gap-1.5">
                      {des.locked ? <Lock className="w-3.5 h-3.5 text-emerald-600" /> : <Unlock className="w-3.5 h-3.5 text-amber-600" />}
                      {des.locked ? 'Locked (Approved Version)' : 'Review Required'}
                    </span>

                    {!des.locked ? (
                      <button
                        onClick={() => setSelectedDesignForReview(des)}
                        className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold rounded-xl text-xs transition shadow-xs cursor-pointer"
                      >
                        Review & Approve
                      </button>
                    ) : (
                      <span className="text-emerald-700 font-bold text-xs flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Approved
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Daily Site Photos */}
        {activeTab === 'site_photos' && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <h3 className="text-base font-bold text-slate-900">Daily Photographic Site Logs</h3>
              <p className="text-xs text-slate-500">Captured and verified daily by Chief Site Supervisor Rajesh Kumar.</p>
            </div>

            <div className="space-y-6">
              {projectSiteReports.map(report => (
                <div key={report.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="px-3 py-1 bg-amber-50 text-amber-800 rounded-lg font-mono font-bold text-xs border border-amber-200">
                        {formatDate(report.date)}
                      </span>
                      <span className="text-xs text-slate-500">Weather: {report.weatherCondition}</span>
                    </div>
                    <span className="text-xs text-emerald-700 font-medium">Supervisor Verified ✓</span>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed font-light">
                    {report.workCompletedToday}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    {report.sitePhotos.map((p, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="rounded-2xl overflow-hidden h-48 border border-slate-200 shadow-xs">
                          <img src={p.url} alt={p.caption} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                        </div>
                        <p className="text-[11px] text-slate-600 leading-snug">{p.caption}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Genuine Material Transparency */}
        {activeTab === 'materials' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <h3 className="text-base font-bold text-slate-900">Material Authenticity & Quality Transparency</h3>
              <p className="text-xs text-slate-500">We disclose all premium brands, Italian quarry sources, and test-certified reinforcement steels installed on your site.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {projectMaterials.map(mat => (
                <div key={mat.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                  <img src={mat.imageUrl} alt={mat.materialName} className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0" />
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-amber-700 uppercase font-bold">{mat.category}</span>
                    <h4 className="text-xs font-bold text-slate-900">{mat.materialName}</h4>
                    <p className="text-[11px] text-slate-500">Grade: <strong className="text-slate-700">{mat.brand}</strong></p>
                    <p className="text-[11px] text-emerald-700 font-mono font-semibold">Installed: {mat.usedQuantity} {mat.unit}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Payments & Invoices */}
        {activeTab === 'finance' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <h3 className="text-base font-bold text-slate-900">Client Financial Statement & Tax Invoices (₹ INR)</h3>
              <p className="text-xs text-slate-500">Track all paid milestones, cleared NEFT receipts, and upcoming progress installments.</p>
            </div>

            <div className="grid grid-cols-3 gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center text-xs">
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Sanctioned Project Cost</span>
                <p className="text-base sm:text-lg font-black text-slate-900 font-mono mt-0.5">{formatINR(project.finance.totalBudget)}</p>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Total Paid to Date</span>
                <p className="text-base sm:text-lg font-black text-emerald-700 font-mono mt-0.5">{formatINR(project.finance.amountReceived)}</p>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase font-semibold">Remaining Milestone Due</span>
                <p className="text-base sm:text-lg font-black text-amber-700 font-mono mt-0.5">{formatINR(project.finance.remainingAmount)}</p>
              </div>
            </div>

            {/* Invoices List */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Issued Milestone Tax Invoices:</h4>
              {projectInvoices.map(inv => (
                <div key={inv.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-amber-800">{inv.invoiceNumber}</span>
                      <span className={`px-2 py-0.2 rounded text-[10px] font-bold ${
                        inv.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {inv.status}
                      </span>
                    </div>
                    <p className="font-bold text-slate-900 mt-1">{inv.items[0]?.description || 'Milestone Billing'}</p>
                    <p className="text-slate-500 text-[11px]">Issued: {formatDate(inv.issueDate)} • Due: {formatDate(inv.dueDate)}</p>
                  </div>

                  <div className="text-right flex sm:flex-col items-center sm:items-end justify-between gap-2">
                    <span className="text-base font-black text-slate-900 font-mono">{formatINR(inv.totalAmount)}</span>
                    <button
                      onClick={() => alert(`Downloading Tax Invoice ${inv.invoiceNumber}...`)}
                      className="px-3 py-1 bg-white hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 border border-slate-200 cursor-pointer shadow-xs"
                    >
                      <Download className="w-3.5 h-3.5 text-amber-600" /> Invoice PDF
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Review & Decision Modal */}
      {selectedDesignForReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white text-slate-900 w-full max-w-lg rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">{selectedDesignForReview.title}</h3>
                <span className="text-xs text-amber-700 font-mono font-semibold">Version {selectedDesignForReview.version}</span>
              </div>
              <button onClick={() => setSelectedDesignForReview(null)} className="cursor-pointer text-slate-400 hover:text-slate-700"><X className="w-5 h-5" /></button>
            </div>

            <div className="rounded-2xl overflow-hidden h-56 border border-slate-200">
              <img src={selectedDesignForReview.imageUrl} alt={selectedDesignForReview.title} className="w-full h-full object-cover" />
            </div>

            <form onSubmit={handleDecisionSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Your Approval Decision *</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setReviewDecision('Approved')}
                    className={`py-2 rounded-xl font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      reviewDecision === 'Approved' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <Check className="w-4 h-4" /> Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewDecision('Changes Requested')}
                    className={`py-2 rounded-xl font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      reviewDecision === 'Changes Requested' ? 'bg-amber-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <AlertTriangle className="w-4 h-4" /> Request Tweak
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewDecision('Rejected')}
                    className={`py-2 rounded-xl font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                      reviewDecision === 'Rejected' ? 'bg-rose-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <X className="w-4 h-4" /> Reject
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Feedback / Annotation Comment</label>
                <textarea
                  rows={3}
                  value={reviewComment}
                  onChange={e => setReviewComment(e.target.value)}
                  placeholder="e.g. Approved the cantilever canopy. Please ensure warm brass console finish in entrance lounge."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 outline-none focus:bg-white focus:border-amber-600"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedDesignForReview(null)}
                  className="px-4 py-2 border border-slate-300 rounded-xl text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl shadow-xs transition cursor-pointer"
                >
                  Submit Official Sign-Off
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
