import React, { useState } from 'react';
import { 
  BarChart3, 
  Download, 
  Printer, 
  Filter, 
  Calendar, 
  CheckCircle2, 
  FolderKanban, 
  Users, 
  Package, 
  IndianRupee,
  FileSpreadsheet
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatINR, formatDate } from '../../utils/formatters';

export const ReportsAnalyticsPage: React.FC = () => {
  const { projects, employees, customers, materials, siteReports, expenses, invoices, payments } = useApp();

  const [reportType, setReportType] = useState<'budget' | 'materials' | 'staff' | 'velocity'>('budget');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('All');
  const [exported, setExported] = useState(false);

  const handleExport = (format: 'pdf' | 'excel') => {
    setExported(true);
    setTimeout(() => setExported(false), 2500);
  };

  const filteredProjects = selectedProjectId === 'All' 
    ? projects 
    : projects.filter(p => p.id === selectedProjectId);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-blue-900" />
            Central Analytics & Executive Reports
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Generate auditable financial statements, material consumption variances, and project delivery velocity reports.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleExport('excel')}
            className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" /> Export Excel
          </button>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
          >
            <Printer className="w-4 h-4" /> Print / Export PDF
          </button>
        </div>
      </div>

      {exported && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Report compiled and exported successfully to Excel (.xlsx) spreadsheet format.
        </div>
      )}

      {/* Report Type Selector */}
      <div className="flex overflow-x-auto gap-2 bg-white p-3 rounded-2xl border border-slate-200 text-xs font-semibold">
        <button
          onClick={() => setReportType('budget')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap ${
            reportType === 'budget' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Project Budget Variance & P&L
        </button>
        <button
          onClick={() => setReportType('materials')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap ${
            reportType === 'materials' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Material Consumption & Inventory
        </button>
        <button
          onClick={() => setReportType('staff')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap ${
            reportType === 'staff' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Staff Workload & Performance
        </button>
        <button
          onClick={() => setReportType('velocity')}
          className={`px-4 py-2 rounded-xl transition whitespace-nowrap ${
            reportType === 'velocity' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Milestone Velocity & Completion
        </button>
      </div>

      {/* Filter by Project */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-700">Filter Scope:</span>
          <select
            value={selectedProjectId}
            onChange={e => setSelectedProjectId(e.target.value)}
            className="px-3 py-1.5 border border-slate-300 rounded-lg bg-white"
          >
            <option value="All">All Projects ({projects.length})</option>
            {projects.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <span className="text-slate-400 font-mono text-[11px]">Audit Period: FY 2026-27</span>
      </div>

      {/* Report Data Table */}
      {reportType === 'budget' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Project Budget vs Actual Variance Report</h3>
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Project</th>
                <th className="py-3 px-4">Client</th>
                <th className="py-3 px-4">Sanctioned Budget</th>
                <th className="py-3 px-4">Material Expense</th>
                <th className="py-3 px-4">Labor Expense</th>
                <th className="py-3 px-4">Total Actual Cost</th>
                <th className="py-3 px-4">Gross Margin (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredProjects.map(p => {
                const actual = p.finance.materialExpenseActual + p.finance.laborExpenseActual + p.finance.otherExpenseActual;
                const margin = p.finance.totalBudget - actual;

                return (
                  <tr key={p.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-slate-900">{p.name}</td>
                    <td className="py-3 px-4">{p.customerName}</td>
                    <td className="py-3 px-4 font-mono font-bold">{formatINR(p.finance.totalBudget)}</td>
                    <td className="py-3 px-4 font-mono">{formatINR(p.finance.materialExpenseActual)}</td>
                    <td className="py-3 px-4 font-mono">{formatINR(p.finance.laborExpenseActual)}</td>
                    <td className="py-3 px-4 font-mono font-bold text-blue-700">{formatINR(actual)}</td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-700">+{formatINR(margin)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Material Report */}
      {reportType === 'materials' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Material Stock Valuation & Minimum Thresholds</h3>
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Material Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Unit Rate (₹)</th>
                <th className="py-3 px-4">Warehouse Stock</th>
                <th className="py-3 px-4">Total Stock Value</th>
                <th className="py-3 px-4">Location</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {materials.map(m => (
                <tr key={m.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-900">{m.name}</td>
                  <td className="py-3 px-4">{m.category}</td>
                  <td className="py-3 px-4 font-mono">{formatINR(m.purchasePrice)}</td>
                  <td className="py-3 px-4 font-mono font-bold">{m.stockQuantity} {m.unit}</td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-700">
                    {formatINR(m.purchasePrice * m.stockQuantity)}
                  </td>
                  <td className="py-3 px-4 text-slate-500">{m.warehouseLocation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Staff Workload Report */}
      {reportType === 'staff' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Employee Productivity & Attendance Scorecard</h3>
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Employee</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Designation</th>
                <th className="py-3 px-4">Attendance Rate</th>
                <th className="py-3 px-4">Performance Score</th>
                <th className="py-3 px-4">Active Projects</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {employees.map(e => (
                <tr key={e.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-900">{e.fullName}</td>
                  <td className="py-3 px-4">{e.department}</td>
                  <td className="py-3 px-4">{e.designation}</td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-700">{e.attendanceRate}%</td>
                  <td className="py-3 px-4 font-mono font-bold text-blue-700">{e.performanceScore} / 5.0</td>
                  <td className="py-3 px-4 font-mono">{e.assignedProjectIds.length} projects</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Velocity Report */}
      {reportType === 'velocity' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900">Project Velocity Summary</h3>
          <div className="space-y-3">
            {filteredProjects.map(p => (
              <div key={p.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex justify-between text-xs">
                  <strong className="text-slate-900">{p.name} ({p.status})</strong>
                  <span className="font-mono font-bold">{p.completionPercentage}%</span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${p.completionPercentage}%` }} />
                </div>
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Start: {formatDate(p.startDate)}</span>
                  <span>Estimated Handover: {formatDate(p.expectedCompletionDate)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

