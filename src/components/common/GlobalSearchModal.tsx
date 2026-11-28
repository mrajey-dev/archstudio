import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, FolderKanban, Users, CheckSquare, Package, Receipt, FileText, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatINR } from '../../utils/formatters';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { projects, customers, employees, tasks, materials, invoices, documents } = useApp();
  const [query, setQuery] = useState('');

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const filteredProjects = q ? projects.filter(p => p.name.toLowerCase().includes(q) || p.projectCode.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)) : [];
  const filteredCustomers = q ? customers.filter(c => c.fullName.toLowerCase().includes(q) || c.companyName?.toLowerCase().includes(q) || c.email.toLowerCase().includes(q)) : [];
  const filteredEmployees = q ? employees.filter(e => e.fullName.toLowerCase().includes(q) || e.department.toLowerCase().includes(q) || e.designation.toLowerCase().includes(q)) : [];
  const filteredTasks = q ? tasks.filter(t => t.title.toLowerCase().includes(q) || t.assignedToName.toLowerCase().includes(q)) : [];
  const filteredMaterials = q ? materials.filter(m => m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q) || m.materialCode.toLowerCase().includes(q)) : [];
  const filteredInvoices = q ? invoices.filter(i => i.invoiceNumber.toLowerCase().includes(q) || i.customerName.toLowerCase().includes(q)) : [];
  const filteredDocuments = q ? documents.filter(d => d.title.toLowerCase().includes(q) || d.category.toLowerCase().includes(q)) : [];

  const totalResults = filteredProjects.length + filteredCustomers.length + filteredEmployees.length + filteredTasks.length + filteredMaterials.length + filteredInvoices.length + filteredDocuments.length;

  const handleSelect = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-200 bg-slate-50/50">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input
            type="text"
            placeholder="Search projects, tasks, customers, staff, materials, invoices... (Press ESC to exit)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-slate-800 placeholder-slate-400 text-sm sm:text-base outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 text-slate-400 hover:text-slate-600 rounded">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Results Body */}
        <div className="p-4 overflow-y-auto space-y-4">
          {!q ? (
            <div className="py-8 text-center text-slate-400 text-sm">
              <p>Type to search across the entire Architecture & Interior platform.</p>
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {['Modern Luxury Villa', 'Rajesh Kumar', 'UltraTech', 'Marble', 'Kapoor'].map((hint, i) => (
                  <button
                    key={i}
                    onClick={() => setQuery(hint)}
                    className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-md text-xs transition"
                  >
                    "{hint}"
                  </button>
                ))}
              </div>
            </div>
          ) : totalResults === 0 ? (
            <div className="py-12 text-center text-slate-500 text-sm">
              No matching records found for "{query}".
            </div>
          ) : (
            <div className="space-y-4 text-xs sm:text-sm">
              {/* Projects */}
              {filteredProjects.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <FolderKanban className="w-3.5 h-3.5 text-blue-600" /> Projects ({filteredProjects.length})
                  </h4>
                  <div className="space-y-1">
                    {filteredProjects.map(p => (
                      <div
                        key={p.id}
                        onClick={() => handleSelect(`/admin/projects/${p.id}`)}
                        className="flex items-center justify-between p-2.5 rounded-lg hover:bg-blue-50/70 cursor-pointer group transition"
                      >
                        <div>
                          <p className="font-medium text-slate-800 group-hover:text-blue-600">{p.name}</p>
                          <p className="text-xs text-slate-500">{p.projectCode} • {p.location} • Budget {formatINR(p.finance.totalBudget)}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transform group-hover:translate-x-0.5 transition" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tasks */}
              {filteredTasks.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <CheckSquare className="w-3.5 h-3.5 text-amber-600" /> Tasks ({filteredTasks.length})
                  </h4>
                  <div className="space-y-1">
                    {filteredTasks.map(t => (
                      <div
                        key={t.id}
                        onClick={() => handleSelect(`/admin/tasks`)}
                        className="flex items-center justify-between p-2.5 rounded-lg hover:bg-amber-50/70 cursor-pointer group transition"
                      >
                        <div>
                          <p className="font-medium text-slate-800">{t.title}</p>
                          <p className="text-xs text-slate-500">Assigned: {t.assignedToName} • Status: {t.status}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-amber-600" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Customers */}
              {filteredCustomers.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-emerald-600" /> Customers ({filteredCustomers.length})
                  </h4>
                  <div className="space-y-1">
                    {filteredCustomers.map(c => (
                      <div
                        key={c.id}
                        onClick={() => handleSelect(`/admin/customers`)}
                        className="flex items-center justify-between p-2.5 rounded-lg hover:bg-emerald-50/70 cursor-pointer group transition"
                      >
                        <div>
                          <p className="font-medium text-slate-800">{c.fullName}</p>
                          <p className="text-xs text-slate-500">{c.companyName || c.projectLocation} • {c.mobileNumber}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Materials */}
              {filteredMaterials.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Package className="w-3.5 h-3.5 text-indigo-600" /> Materials ({filteredMaterials.length})
                  </h4>
                  <div className="space-y-1">
                    {filteredMaterials.map(m => (
                      <div
                        key={m.id}
                        onClick={() => handleSelect(`/admin/materials`)}
                        className="flex items-center justify-between p-2.5 rounded-lg hover:bg-indigo-50/70 cursor-pointer group transition"
                      >
                        <div>
                          <p className="font-medium text-slate-800">{m.name}</p>
                          <p className="text-xs text-slate-500">{m.category} • Stock: {m.stockQuantity} {m.unit}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Invoices */}
              {filteredInvoices.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Receipt className="w-3.5 h-3.5 text-purple-600" /> Invoices ({filteredInvoices.length})
                  </h4>
                  <div className="space-y-1">
                    {filteredInvoices.map(inv => (
                      <div
                        key={inv.id}
                        onClick={() => handleSelect(`/admin/invoices`)}
                        className="flex items-center justify-between p-2.5 rounded-lg hover:bg-purple-50/70 cursor-pointer group transition"
                      >
                        <div>
                          <p className="font-medium text-slate-800">{inv.invoiceNumber} - {inv.customerName}</p>
                          <p className="text-xs text-slate-500">{formatINR(inv.totalAmount)} • Status: {inv.status}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-purple-600" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-100 border-t border-slate-200 text-xs text-slate-500 flex items-center justify-between">
          <span>Search shortcuts: Enter to open, Esc to close</span>
          <span>ArchiStudio Global Directory</span>
        </div>
      </div>
    </div>
  );
};

