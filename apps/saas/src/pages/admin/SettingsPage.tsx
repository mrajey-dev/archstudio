import React, { useState } from 'react';
import { Settings, Save, CheckCircle2, RotateCcw, ShieldCheck, Bell, Database } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SettingsPage: React.FC = () => {
  const { resetAllData } = useApp();
  const [saved, setSaved] = useState(false);
  const [studioName, setStudioName] = useState('Pratik Wani Architects Architecture & Interior Design Pvt Ltd');
  const [currency, setCurrency] = useState('INR (₹)');
  const [taxRate, setTaxRate] = useState('18% GST');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-blue-900" />
            Studio Configuration & System Settings
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Branding parameters, default currency settings (₹ INR), tax configurations, and system database resets.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition"
        >
          <Save className="w-4 h-4" /> Save Configuration
        </button>
      </div>

      {saved && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          System settings updated and synchronized successfully.
        </div>
      )}

      <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        {/* Studio Branding */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-900" /> Legal Entity & Branding
          </h3>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Registered Studio Legal Name</label>
            <input
              type="text"
              value={studioName}
              onChange={e => setStudioName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Default Invoicing Currency</label>
            <input
              type="text"
              readOnly
              value={currency}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50 text-slate-600 font-mono font-bold"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Standard GST Tax Rate</label>
            <input
              type="text"
              readOnly
              value={taxRate}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50 text-slate-600 font-mono font-bold"
            />
          </div>
        </div>

        {/* Database & Reset Controls */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Database className="w-4 h-4 text-rose-600" /> Database State Controls
          </h3>

          <p className="text-xs text-slate-600 leading-relaxed">
            All system state (projects, customer approvals, material requests, daily site logs, invoices) is currently synchronized in your browser's persistent localStorage.
          </p>

          <div className="p-4 bg-rose-50 rounded-xl border border-rose-200 space-y-2">
            <h4 className="text-xs font-bold text-rose-800">Reset Demo Data to Initial Pristine State</h4>
            <p className="text-[11px] text-rose-600">
              Clear all created records and reload the rich benchmark dataset for a fresh demonstration tour.
            </p>
            <button
              type="button"
              onClick={resetAllData}
              className="px-4 py-2 bg-rose-700 hover:bg-rose-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset All Data
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

