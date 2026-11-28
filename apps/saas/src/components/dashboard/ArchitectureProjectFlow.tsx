import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Users, 
  Compass, 
  FolderLock, 
  Package, 
  HardHat, 
  Layers, 
  CheckCircle2, 
  ArrowRight, 
  ChevronRight, 
  Sparkles, 
  Building2, 
  Check, 
  ExternalLink,
  Clock,
  Briefcase,
  FileCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatINR } from '../../utils/formatters';
import { Project } from '../../types';

export interface WorkflowStageDef {
  step: string;
  id: string;
  shortTitle: string;
  title: string;
  phaseCategory: string;
  icon: any;
  duration: string;
  leadRole: string;
  description: string;
  deliverables: string[];
  actionLabel: string;
  actionRoute: string;
  match: (p: Project) => boolean;
}

export const ArchitectureProjectFlow: React.FC = () => {
  const navigate = useNavigate();
  const { projects } = useApp();
  const [selectedStageIdx, setSelectedStageIdx] = useState<number>(0);

  const STAGES: WorkflowStageDef[] = [
    {
      step: '01',
      id: 'brief',
      shortTitle: 'Brief & CRM',
      title: 'Client Onboarding & Project Brief',
      phaseCategory: 'Pre-Design & Feasibility',
      icon: Users,
      duration: '1–2 Weeks',
      leadRole: 'Studio Principal / CRM Lead',
      description: 'Client spatial requirement intake, site topo & solar survey, municipal zoning/FSI clearance, and architectural retainer agreement.',
      deliverables: [
        'Topographical & Cadastral Site Survey',
        'Zoning Byelaws & FSI Clearance Memo',
        'Client Spatial & Functional Program',
        'Executed Architecture Retainer Contract'
      ],
      actionLabel: 'View Client CRM Leads',
      actionRoute: '/admin/customers',
      match: (p) => p.status === 'Planning' && p.completionPercentage < 20
    },
    {
      step: '02',
      id: 'concept',
      shortTitle: 'Concept & 3D',
      title: 'Concept Design & 3D Massing',
      phaseCategory: 'Schematic Design',
      icon: Compass,
      duration: '3–4 Weeks',
      leadRole: 'Senior Design Architect',
      description: 'Passive bioclimatic solar/wind azimuth studies, 3D volumetric massing, preliminary floor layouts, and tactile material palettes.',
      deliverables: [
        'Sun/Wind Microclimate Azimuth Study',
        '3D Volumetric Massing Renders',
        'Preliminary Floor Plans & Sightlines',
        'Material Swatches (Travertine/Oak)'
      ],
      actionLabel: 'Review Concept Renders',
      actionRoute: '/admin/documents',
      match: (p) => p.status === 'Design' || (p.completionPercentage >= 20 && p.completionPercentage < 40)
    },
    {
      step: '03',
      id: 'sanctions',
      shortTitle: 'CAD & Sanctions',
      title: 'Working CAD & Statutory Sanctions',
      phaseCategory: 'Statutory Approvals',
      icon: FolderLock,
      duration: '4–6 Weeks',
      leadRole: 'Project Architect & Structural Lead',
      description: '1:50 working CAD sets, structural RCC column coordination, MEP infrastructure design, and municipal sanction clearances.',
      deliverables: [
        '1:50 Detailed Architectural Working CAD',
        'Structural Column Grid & Foundation Plan',
        'MEP Plumbing & Electrical Schematics',
        'Municipal & Fire Department Sanctions'
      ],
      actionLabel: 'Open Working CAD Sheets',
      actionRoute: '/admin/documents',
      match: (p) => p.completionPercentage >= 40 && p.completionPercentage < 60
    },
    {
      step: '04',
      id: 'procurement',
      shortTitle: 'BOQ & Tenders',
      title: 'BOQ, Material Estimation & Tendering',
      phaseCategory: 'Supply & Procurement',
      icon: Package,
      duration: '2–3 Weeks',
      leadRole: 'Quantity Surveyor & Procurement Head',
      description: 'Itemized quantity takeoffs, vendor rate negotiations, purchase order allocation, and material test certifications.',
      deliverables: [
        'Itemized Bill of Quantities (BOQ)',
        'Material Technical Specifications',
        'Vendor Rate Comparison & Quotations',
        'Approved Purchase Orders (POs)'
      ],
      actionLabel: 'View Materials & Stock',
      actionRoute: '/admin/materials',
      match: (p) => p.completionPercentage >= 60 && p.completionPercentage < 70
    },
    {
      step: '05',
      id: 'gfc_civil',
      shortTitle: 'GFC & Site Civil',
      title: 'GFC Release & Turnkey Site Execution',
      phaseCategory: 'Turnkey Construction',
      icon: HardHat,
      duration: '12–24 Weeks',
      leadRole: 'Resident Site Supervisor & Project PM',
      description: 'Stamped Good For Construction (GFC) drawings, RCC foundation & slab casting, daily photographic site logs, and safety audits.',
      deliverables: [
        'Stamped GFC Drawing Revisions (R0/R1)',
        'Daily Photographic Site Progress Logs',
        'Concrete Cube Compression & Slump Tests',
        'Bar Bending Schedules & Reinforcement'
      ],
      actionLabel: 'View Daily Site Reports',
      actionRoute: '/admin/site-reports',
      match: (p) => p.status === 'In Progress' && p.completionPercentage >= 70 && p.completionPercentage < 85
    },
    {
      step: '06',
      id: 'interiors',
      shortTitle: 'Joinery & Fit-Out',
      title: 'Interiors, Joinery & Architectural Finishes',
      phaseCategory: 'Finishing & Fit-Out',
      icon: Layers,
      duration: '6–10 Weeks',
      leadRole: 'Interior Architect & Master Joiner',
      description: 'Italian travertine/marble dry-lays, custom quarter-sawn oak joinery, architectural lighting automation, and pre-handover snag checks.',
      deliverables: [
        'Travertine & Marble Slab Dry-Lay Approvals',
        'Custom Millwork & Joinery Mockups',
        'Architectural Lighting & Automation Scenes',
        'Internal Snag List & Defect Rectifications'
      ],
      actionLabel: 'View Finishing Tasks',
      actionRoute: '/admin/tasks',
      match: (p) => p.completionPercentage >= 85 && p.completionPercentage < 98
    },
    {
      step: '07',
      id: 'handover',
      shortTitle: 'Handover & Closeout',
      title: 'Handover, As-Built CAD & Billing Closeout',
      phaseCategory: 'Closeout & Warranty',
      icon: CheckCircle2,
      duration: '1–2 Weeks',
      leadRole: 'Studio Principal & Accounts Head',
      description: 'Final as-built CAD drawings, client snag clearance, milestone invoice reconciliation, and turnkey handover certificate.',
      deliverables: [
        'As-Built CAD Architectural Archive',
        'Final Billing Reconciliation & Receipts',
        'Client Snag Clearance Sign-Off',
        'Digital Turnkey Handover Certificate'
      ],
      actionLabel: 'Open Invoices & Accounts',
      actionRoute: '/admin/invoices',
      match: (p) => p.status === 'Completed' || p.completionPercentage >= 98
    }
  ];

  const currentStage = STAGES[selectedStageIdx];
  const matchingProjects = projects.filter(currentStage.match);

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden transition-all duration-300">
      
      {/* Header Bar */}
      <div className="px-3.5 py-3 sm:px-5 sm:py-3.5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-2.5 bg-gradient-to-r from-slate-50/80 via-white to-amber-50/20">
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-full bg-blue-900 text-white text-[9px] font-bold uppercase tracking-wider font-mono">
              Architecture SOP
            </span>
            <span className="text-[11px] text-slate-400 hidden sm:inline">•</span>
            <span className="text-[11px] text-slate-500 font-medium">
              End-to-End Architectural Project Delivery Flow
            </span>
          </div>
          <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight mt-0.5">
            Studio Project Lifecycle &amp; Delivery Pipeline
          </h2>
        </div>

        {/* Global Pipeline Counters */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="text-right">
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Active Pipeline</p>
            <p className="text-xs font-bold text-slate-900 font-mono">
              {projects.length} Commissions / 7 Stages
            </p>
          </div>
          <Link
            to="/admin/projects"
            className="px-2.5 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[11px] font-semibold flex items-center gap-1 shadow-2xs transition"
          >
            <span>All Projects</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Stepper Ribbon: Sleek 7-Stage Grid on Desktop, Horizontal Scroll on Mobile/Tablet */}
      <div className="px-2.5 sm:px-4 py-2.5 bg-slate-50/70 border-b border-slate-100 overflow-x-auto scrollbar-thin">
        <div className="flex xl:grid xl:grid-cols-7 items-stretch gap-1.5 min-w-max xl:min-w-0">
          {STAGES.map((stg, idx) => {
            const isSelected = selectedStageIdx === idx;
            const stageProjects = projects.filter(stg.match);

            return (
              <button
                key={stg.id}
                type="button"
                onClick={() => setSelectedStageIdx(idx)}
                className={`group relative flex flex-col justify-between p-2 rounded-xl transition-all cursor-pointer text-left w-36 sm:w-40 xl:w-auto ${
                  isSelected
                    ? 'bg-blue-900 text-white shadow-xs ring-1 ring-blue-900'
                    : 'bg-white hover:bg-slate-100/90 text-slate-700 border border-slate-200/80 shadow-2xs'
                }`}
              >
                {/* Top line: Number and count pill */}
                <div className="flex items-center justify-between w-full mb-1">
                  <div
                    className={`w-4.5 h-4.5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold shrink-0 ${
                      isSelected
                        ? 'bg-white text-blue-900'
                        : stageProjects.length > 0
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {stg.step}
                  </div>
                  {stageProjects.length > 0 && (
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[9px] font-bold font-mono ${
                        isSelected
                          ? 'bg-amber-400 text-blue-950'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {stageProjects.length}
                    </span>
                  )}
                </div>

                {/* Title & Phase Category */}
                <div className="min-w-0 w-full">
                  <p className={`text-[11px] font-bold truncate leading-tight ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                    {stg.shortTitle}
                  </p>
                  <p className={`text-[9px] uppercase font-mono truncate mt-0.5 ${isSelected ? 'text-blue-200' : 'text-slate-400'}`}>
                    {stg.phaseCategory}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Stage Deep-Dive Card */}
      <div className="p-3.5 sm:p-5 space-y-4">
        
        {/* Stage Overview Banner */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 font-mono text-[10px] font-bold">
                STAGE {currentStage.step} OF 07
              </span>
              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-medium">
                {currentStage.phaseCategory}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              {currentStage.title}
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              {currentStage.description}
            </p>
          </div>

          {/* Lead Role & Typical Duration Badges */}
          <div className="flex flex-row lg:flex-col gap-2 shrink-0">
            <div className="px-3 py-2 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center gap-2.5">
              <Briefcase className="w-3.5 h-3.5 text-blue-900 shrink-0" />
              <div>
                <p className="text-[9px] uppercase font-bold text-slate-400">Governance Lead</p>
                <p className="text-xs font-semibold text-slate-800">{currentStage.leadRole}</p>
              </div>
            </div>

            <div className="px-3 py-2 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center gap-2.5">
              <Clock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <div>
                <p className="text-[9px] uppercase font-bold text-slate-400">Typical Duration</p>
                <p className="text-xs font-semibold text-slate-800 font-mono">{currentStage.duration}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Deliverables Checklist & Active Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          
          {/* Left Column: Key Architectural Deliverables */}
          <div className="lg:col-span-5 bg-slate-50/80 rounded-xl p-3.5 sm:p-4 border border-slate-200/70 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5 text-blue-900" />
                <span>Stage Required Deliverables</span>
              </h4>
              <span className="text-[9px] font-mono text-slate-400">4 Items</span>
            </div>

            <ul className="space-y-1.5">
              {currentStage.deliverables.map((del, dIdx) => (
                <li
                  key={dIdx}
                  className="flex items-start gap-2 bg-white p-2 rounded-lg border border-slate-200/60 shadow-2xs text-[11.5px] text-slate-800"
                >
                  <div className="w-3.5 h-3.5 rounded-full bg-emerald-50 border border-emerald-300 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5">
                    <Check className="w-2 h-2" />
                  </div>
                  <span className="leading-snug font-medium">{del}</span>
                </li>
              ))}
            </ul>

            <div className="pt-1">
              <Link
                to={currentStage.actionRoute}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-blue-900 hover:bg-blue-800 text-white text-xs font-semibold shadow-xs transition"
              >
                <span>{currentStage.actionLabel}</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Right Column: Live Studio Projects Currently in This Stage */}
          <div className="lg:col-span-7 bg-white rounded-xl p-3.5 sm:p-4 border border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                  Commissions in Stage {currentStage.step} ({matchingProjects.length})
                </h4>
                <p className="text-[10px] text-slate-400">Active projects mapped to this lifecycle phase</p>
              </div>

              {matchingProjects.length > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[9px] font-bold border border-emerald-200">
                  ● Active Site Tracking
                </span>
              )}
            </div>

            {matchingProjects.length === 0 ? (
              <div className="py-6 text-center bg-slate-50 rounded-lg border border-dashed border-slate-200 space-y-1.5">
                <Building2 className="w-6 h-6 text-slate-300 mx-auto" />
                <p className="text-xs text-slate-500 font-medium">No projects currently waiting in this phase.</p>
                <p className="text-[10px] text-slate-400 max-w-xs mx-auto">
                  New project briefs transition here automatically as preceding phase milestones are signed off.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {matchingProjects.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => navigate(`/admin/projects/${p.id}`)}
                    className="p-3 rounded-lg border border-slate-200 hover:border-blue-400/80 hover:shadow-xs transition bg-slate-50/50 hover:bg-white cursor-pointer space-y-2"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 bg-slate-200 text-slate-800 rounded">
                          {p.projectCode}
                        </span>
                        <h5 className="text-xs font-bold text-slate-900 hover:text-blue-900 transition">
                          {p.name}
                        </h5>
                        <span className="text-[11px] text-slate-400">•</span>
                        <span className="text-[11px] text-slate-500">{p.location}</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[9px] font-bold px-1.5 py-0.5 bg-blue-100 text-blue-900 rounded">
                          {p.category}
                        </span>
                        <ExternalLink className="w-3 h-3 text-slate-400" />
                      </div>
                    </div>

                    {/* Progress Bar & Financial Metric */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-500">Stage Completion</span>
                        <span className="font-mono font-bold text-slate-900">{p.completionPercentage}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-900 rounded-full transition-all duration-500"
                          style={{ width: `${p.completionPercentage}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[10.5px] text-slate-500 pt-1 border-t border-slate-100">
                      <span>Total Budget: <strong className="text-slate-800 font-mono">{formatINR(p.finance.totalBudget)}</strong></span>
                      <span className="text-emerald-700 font-medium">Cleared Receipts: {formatINR(p.finance.amountReceived)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </section>
  );
};

