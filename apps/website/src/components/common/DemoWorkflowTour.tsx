import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Play, 
  CheckCircle, 
  ChevronRight, 
  ChevronLeft, 
  ExternalLink, 
  Compass, 
  Sparkles, 
  RotateCcw,
  X,
  Minimize2,
  Maximize2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const DEMO_STEPS = [
  {
    step: 1,
    title: 'Admin creates a new customer',
    description: 'Registers client "Dr. Arvind & Neha Kapoor" with residential requirements and contact details.',
    route: '/admin/customers',
    role: 'admin',
    actionText: 'Execute Step 1 (Register Customer)'
  },
  {
    step: 2,
    title: 'Admin creates project "Modern Luxury Villa"',
    description: 'Creates project PRJ-2026-001 under Villa category with full specifications.',
    route: '/admin/projects',
    role: 'admin',
    actionText: 'Execute Step 2 (Create Villa Project)'
  },
  {
    step: 3,
    title: 'Admin enters project budget, location & timeline',
    description: 'Enters total budget ₹2.45 Cr, Jubilee Hills location, and 14-month schedule breakdown.',
    route: '/admin/projects/PRJ-2026-001',
    role: 'admin',
    actionText: 'Execute Step 3 (Setup Financials)'
  },
  {
    step: 4,
    title: 'Admin assigns PM, Architect, Supervisor, Accountant',
    description: 'Assigns Priya Sharma (PM), Rohan Mehta (Architect), Rajesh Kumar (Supervisor), Ananya Desai (Accountant).',
    route: '/admin/projects/PRJ-2026-001',
    role: 'admin',
    actionText: 'Execute Step 4 (Assign Project Team)'
  },
  {
    step: 5,
    title: 'Admin creates project milestones and tasks',
    description: 'Schedules 8 architectural milestones and initiates foyer Italian marble laying task.',
    route: '/admin/tasks',
    role: 'admin',
    actionText: 'Execute Step 5 (Generate Milestones & Tasks)'
  },
  {
    step: 6,
    title: 'Architect uploads 2D floor plan & 3D render',
    description: 'Rohan Mehta submits 2D CAD plan v2.1 and cantilever dusk 3D render for client approval.',
    route: '/admin/projects/PRJ-2026-001',
    role: 'architect',
    actionText: 'Execute Step 6 (Upload Design Renders)'
  },
  {
    step: 7,
    title: 'Customer receives unique project tracking link',
    description: 'System generates tokenized link /project/track/PRJ-2026-001 for real-time mobile tracking.',
    route: '/project/track/PRJ-2026-001',
    role: 'admin',
    actionText: 'Execute Step 7 (Generate Client Tracking Token)'
  },
  {
    step: 8,
    title: 'Customer opens link on mobile & reviews design',
    description: 'Simulates client opening mobile portal, viewing high-res 3D exterior visualization.',
    route: '/project/track/PRJ-2026-001',
    role: 'admin',
    actionText: 'Execute Step 8 (Open Customer Portal)'
  },
  {
    step: 9,
    title: 'Customer approves design & requests changes',
    description: 'Dr. Kapoor approves 3D elevation and requests warm bronze finish on foyer console table.',
    route: '/project/track/PRJ-2026-001',
    role: 'admin',
    actionText: 'Execute Step 9 (Submit Customer Approval)'
  },
  {
    step: 10,
    title: 'Supervisor updates daily site progress & photos',
    description: 'Rajesh Kumar logs 18-person labor attendance, marble dry-laying photos, and pool waterproofing.',
    route: '/admin/site-reports',
    role: 'supervisor',
    actionText: 'Execute Step 10 (Submit Daily Site Log)'
  },
  {
    step: 11,
    title: 'Project Manager monitors tasks & deadlines',
    description: 'Priya Sharma reviews Gantt chart, milestone health, and marks ceiling framing as Under Review.',
    route: '/admin/tasks',
    role: 'project_manager',
    actionText: 'Execute Step 11 (Review Schedule & Workload)'
  },
  {
    step: 12,
    title: 'Supervisor requests materials & PM approves',
    description: 'Site supervisor requests 100 bags UltraTech Cement; Project Manager approves stock dispatch.',
    route: '/admin/materials',
    role: 'project_manager',
    actionText: 'Execute Step 12 (Approve Material Dispatch)'
  },
  {
    step: 13,
    title: 'Accountant records expenses, invoices & payments',
    description: 'Ananya Desai generates Milestone invoice of ₹45,00,000 + GST and clears client NEFT receipt.',
    route: '/admin/invoices',
    role: 'accountant',
    actionText: 'Execute Step 13 (Issue Invoice & Payment)'
  },
  {
    step: 14,
    title: 'Customer views live progress, photos & payments',
    description: 'Customer verifies 64% completion bar, newly added site photos, and cleared payment receipt.',
    route: '/project/track/PRJ-2026-001',
    role: 'admin',
    actionText: 'Execute Step 14 (View Updated Client Portal)'
  },
  {
    step: 15,
    title: 'Admin monitors performance on Executive Dashboard',
    description: 'Pratik Wani reviews company revenue, project status donut, and budget utilization charts.',
    route: '/admin/dashboard',
    role: 'admin',
    actionText: 'Execute Step 15 (Open Executive Dashboard)'
  },
  {
    step: 16,
    title: 'Final inspection recorded & handover prep',
    description: 'Snagging completed, warranty dossier compiled, and architectural handover document generated.',
    route: '/admin/projects/PRJ-2026-001',
    role: 'admin',
    actionText: 'Execute Step 16 (Complete Handover Protocol)'
  },
  {
    step: 17,
    title: 'Admin generates final comprehensive project report',
    description: 'Generates full audit report with financials, material consumption, and milestones for export.',
    route: '/admin/reports',
    role: 'admin',
    actionText: 'Execute Step 17 (Generate Final Audit Report)'
  }
];

export const DemoWorkflowTour: React.FC = () => {
  const navigate = useNavigate();
  const { demoStep, runDemoStep, switchRole, resetAllData } = useApp();
  const [isOpen, setIsOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);

  const current = DEMO_STEPS.find(s => s.step === demoStep) || DEMO_STEPS[0];

  const handleNext = () => {
    if (demoStep < 17) {
      runDemoStep(demoStep + 1);
    }
  };

  const handlePrev = () => {
    if (demoStep > 1) {
      runDemoStep(demoStep - 1);
    }
  };

  const handleExecute = () => {
    runDemoStep(current.step);
    if (current.role) {
      switchRole(current.role as any);
    }
    navigate(current.route);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-40 bg-gradient-to-r from-blue-900 to-indigo-900 text-white px-3.5 py-2 rounded-full shadow-2xl flex items-center gap-2 text-xs font-semibold hover:brightness-110 border border-white/20 transition-all cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-amber-400" />
        <span>E2E Guided Tour ({demoStep}/17)</span>
      </button>
    );
  }

  return (
    <div className={`fixed bottom-4 right-4 z-40 transition-all duration-300 ${isMinimized ? 'w-80' : 'w-96'} max-w-[calc(100vw-2rem)]`}>
      <div className="bg-slate-900 text-white rounded-2xl shadow-2xl border border-slate-700/80 overflow-hidden backdrop-blur-md">
        {/* Header */}
        <div className="px-4 py-3 bg-slate-800/90 border-b border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-md bg-amber-500/20 text-amber-400">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
            <div>
              <h4 className="text-xs font-bold text-slate-100 flex items-center gap-1.5">
                E2E Workflow Tour
                <span className="text-[10px] px-1.5 py-0.2 bg-blue-600 rounded text-white font-mono">
                  {demoStep} / 17
                </span>
              </h4>
            </div>
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1 hover:text-white rounded"
              title={isMinimized ? 'Expand' : 'Minimize'}
            >
              {isMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:text-white rounded"
              title="Close widget"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-800 h-1">
          <div
            className="bg-gradient-to-r from-blue-500 via-indigo-500 to-amber-500 h-1 transition-all duration-300"
            style={{ width: `${(demoStep / 17) * 100}%` }}
          />
        </div>

        {/* Content Body */}
        {!isMinimized && (
          <div className="p-4 space-y-3">
            <div>
              <span className="text-[10px] font-bold tracking-wider text-amber-400 uppercase">
                Step {current.step} of 17 • Role: {current.role.replace('_', ' ').toUpperCase()}
              </span>
              <h5 className="text-sm font-semibold text-white mt-0.5">{current.title}</h5>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">{current.description}</p>
            </div>

            <div className="pt-1">
              <button
                onClick={handleExecute}
                className="w-full py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {current.actionText}
              </button>
            </div>

            {/* Step Navigation Controls */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
              <button
                onClick={handlePrev}
                disabled={demoStep === 1}
                className="flex items-center gap-1 text-slate-400 hover:text-white disabled:opacity-40 disabled:hover:text-slate-400"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Prev
              </button>

              <button
                onClick={resetAllData}
                title="Reset sample data back to pristine state"
                className="text-[11px] text-slate-400 hover:text-amber-400 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset Data
              </button>

              <button
                onClick={handleNext}
                disabled={demoStep === 17}
                className="flex items-center gap-1 text-slate-400 hover:text-white disabled:opacity-40 disabled:hover:text-slate-400"
              >
                Next <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

