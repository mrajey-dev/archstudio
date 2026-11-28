import React, { useState } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Plus, 
  Check, 
  X, 
  Users, 
  Lock, 
  FolderKanban, 
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UserRole, PermissionLevel, ModuleName, CustomRole } from '../../types';

export const RolesPermissionsPage: React.FC = () => {
  const { customRoles, addCustomRole, users, projects } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [roleName, setRoleName] = useState('');
  const [roleDesc, setRoleDesc] = useState('');
  const [roleColor, setRoleColor] = useState('#D97706');

  const defaultRoles: { role: UserRole; label: string; desc: string }[] = [
    { role: 'admin', label: 'Admin (Managing Director)', desc: 'Full system-wide administrative control, financials, permissions, and website CMS.' },
    { role: 'project_manager', label: 'Project Manager (PMP)', desc: 'Manages assigned projects, milestones, tasks, team coordination, and report reviews.' },
    { role: 'architect', label: 'Architect / BIM Designer', desc: 'Uploads CAD plans, 3D exterior & interior renders, and tracks customer design approvals.' },
    { role: 'supervisor', label: 'Chief Site Supervisor', desc: 'Logs daily site reports, weather, labor attendance, site photos, and requests materials.' },
    { role: 'accountant', label: 'Cost Accountant / CFO', desc: 'Issues tax invoices, records client payments, logs vendor expenses, and tracks P&L.' },
  ];

  const modules: { id: ModuleName; name: string }[] = [
    { id: 'projects', name: 'Projects & Workspaces' },
    { id: 'tasks', name: 'Timeline & Tasks' },
    { id: 'site_reports', name: 'Site Progress Reports' },
    { id: 'materials', name: 'Materials & Stock' },
    { id: 'finance', name: 'Accounting & Invoicing' },
    { id: 'employees', name: 'Employees & Staff' },
    { id: 'customers', name: 'Customers & CRM' },
    { id: 'documents', name: 'CAD & Documents' },
    { id: 'website', name: 'Website CMS' },
    { id: 'roles', name: 'Roles & Security' },
  ];

  const actions: PermissionLevel[] = ['view', 'create', 'edit', 'delete', 'approve', 'export'];

  // Matrix state mock for default permissions
  const getPermissionStatus = (role: UserRole, mod: ModuleName, act: PermissionLevel): boolean => {
    if (role === 'admin') return true;
    if (role === 'project_manager') {
      if (mod === 'roles' || mod === 'website') return false;
      if (act === 'delete' && mod === 'finance') return false;
      return true;
    }
    if (role === 'architect') {
      if (mod === 'documents' || mod === 'projects' || mod === 'tasks') return act !== 'delete';
      if (mod === 'materials' && act === 'view') return true;
      return false;
    }
    if (role === 'supervisor') {
      if (mod === 'site_reports') return act !== 'delete';
      if (mod === 'materials' && (act === 'view' || act === 'create')) return true;
      if (mod === 'tasks' && (act === 'view' || act === 'edit')) return true;
      return false;
    }
    if (role === 'accountant') {
      if (mod === 'finance') return true;
      if (act === 'view' && (mod === 'projects' || mod === 'materials' || mod === 'customers')) return true;
      return false;
    }
    return false;
  };

  const handleCreateRole = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleName) return;

    const newRole: CustomRole = {
      id: `crole-${Date.now()}`,
      name: roleName,
      description: roleDesc || 'Custom operational role',
      color: roleColor,
      permissions: [
        { module: 'projects', actions: ['view', 'edit'] },
        { module: 'tasks', actions: ['view', 'create', 'edit', 'approve'] },
        { module: 'documents', actions: ['view', 'create', 'approve'] }
      ],
      assignedUserIds: ['usr-3'],
      assignedProjectIds: ['PRJ-2026-001']
    };

    addCustomRole(newRole);
    setModalOpen(false);
    setRoleName('');
    setRoleDesc('');
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-blue-900" />
            Roles & Role-Based Access Control (RBAC)
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Configure system permissions, create custom roles, and assign project-specific role overrides.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition"
        >
          <Plus className="w-4 h-4" /> + Create Custom Role
        </button>
      </div>

      {/* Default & Custom Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {defaultRoles.map((r, i) => (
          <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-900 uppercase tracking-wider">{r.label}</span>
              <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-mono text-[10px] font-bold">Default</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-light">{r.desc}</p>
          </div>
        ))}

        {customRoles.map((cr) => (
          <div key={cr.id} className="bg-white p-4 rounded-xl border border-amber-200 shadow-xs space-y-2 bg-amber-50/20">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">{cr.name}</span>
              <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono text-[10px] font-bold">Custom</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-light">{cr.description}</p>
          </div>
        ))}
      </div>

      {/* RBAC Granular Matrix Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden space-y-4 p-6">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Module Permission Matrix (View / Create / Edit / Delete / Approve / Export)</h3>
          <p className="text-xs text-slate-500">Configured independently for each module across all default system roles.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">System Module</th>
                <th className="py-3 px-4 text-center">Admin</th>
                <th className="py-3 px-4 text-center">Project Manager</th>
                <th className="py-3 px-4 text-center">Architect</th>
                <th className="py-3 px-4 text-center">Site Supervisor</th>
                <th className="py-3 px-4 text-center">Cost Accountant</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {modules.map(mod => (
                <tr key={mod.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-900">{mod.name}</td>
                  {defaultRoles.map((r, i) => {
                    const canView = getPermissionStatus(r.role, mod.id, 'view');
                    const canEdit = getPermissionStatus(r.role, mod.id, 'edit');
                    const canApprove = getPermissionStatus(r.role, mod.id, 'approve');

                    return (
                      <td key={i} className="py-3 px-4 text-center">
                        <div className="inline-flex items-center gap-1 font-mono text-[11px]">
                          {canView && <span className="px-1.5 py-0.2 bg-emerald-100 text-emerald-800 rounded font-bold">V</span>}
                          {canEdit && <span className="px-1.5 py-0.2 bg-blue-100 text-blue-800 rounded font-bold">E</span>}
                          {canApprove && <span className="px-1.5 py-0.2 bg-purple-100 text-purple-800 rounded font-bold">A</span>}
                          {!canView && <span className="text-slate-300">-</span>}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Project-Specific Role Overrides Section */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Project-Level Role Overrides</h3>
          <p className="text-xs text-slate-500">
            A staff member can hold different roles across different projects (e.g. Supervisor in Project A, PM in Project B).
          </p>
        </div>

        <div className="space-y-3 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-900">Rajesh Kumar</p>
              <p className="text-slate-500">Chief Site Supervisor in <strong className="text-blue-900">Modern Luxury Villa</strong></p>
            </div>
            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 font-bold rounded">Active On-Site</span>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-900">Priya Sharma</p>
              <p className="text-slate-500">Project Manager in <strong className="text-blue-900">Modern Luxury Villa & Penthouse Horizon</strong></p>
            </div>
            <span className="px-2.5 py-1 bg-blue-100 text-blue-800 font-bold rounded">PMP Lead</span>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">Create Custom Role</h3>
              <button onClick={() => setModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleCreateRole} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Role Name *</label>
                <input
                  type="text"
                  required
                  value={roleName}
                  onChange={e => setRoleName(e.target.value)}
                  placeholder="e.g. Senior Interior Lead"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Description & Scope</label>
                <textarea
                  rows={2}
                  value={roleDesc}
                  onChange={e => setRoleDesc(e.target.value)}
                  placeholder="Leads interior elevations, stone finishes, and client sign-offs..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-blue-900 text-white rounded-lg font-bold">Create Role</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

