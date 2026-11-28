import React, { useState } from 'react';
import { 
  X, 
  FolderPlus, 
  UserPlus, 
  Users, 
  PackagePlus, 
  Receipt, 
  Share2, 
  Check, 
  Building,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ProjectCategory, ProjectPriority } from '../../types';

interface QuickActionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: 'project' | 'customer' | 'employee' | 'material' | 'invoice' | 'tracking';
}

export const QuickActionsModal: React.FC<QuickActionsModalProps> = ({ 
  isOpen, 
  onClose,
  initialTab = 'project'
}) => {
  const { 
    addProject, 
    addCustomer, 
    addEmployee, 
    addMaterial, 
    createInvoice, 
    customers, 
    projects,
    generateTrackingToken 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'project' | 'customer' | 'employee' | 'material' | 'invoice' | 'tracking'>(initialTab);
  const [successMsg, setSuccessMsg] = useState('');

  // Form states
  // Project
  const [projName, setProjName] = useState('');
  const [projCategory, setProjCategory] = useState<ProjectCategory>('Residential');
  const [projType, setProjType] = useState('Luxury Cantilever Architecture & Interior');
  const [projCustomerId, setProjCustomerId] = useState(customers[0]?.id || '');
  const [projLocation, setProjLocation] = useState('Jubilee Hills, Hyderabad');
  const [projBudget, setProjBudget] = useState('24500000');
  const [projPriority, setProjPriority] = useState<ProjectPriority>('High');

  // Customer
  const [custName, setCustName] = useState('');
  const [custCompany, setCustCompany] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [custEmail, setCustEmail] = useState('');
  const [custAddress, setCustAddress] = useState('');
  const [custReqs, setCustReqs] = useState('');

  // Employee
  const [empName, setEmpName] = useState('');
  const [empDept, setEmpDept] = useState<'Architecture' | 'Interior Design' | 'Engineering' | 'Construction' | 'Site Management' | 'Accounts'>('Architecture');
  const [empRole, setEmpRole] = useState('Project Architect');
  const [empSalary, setEmpSalary] = useState('150000');
  const [empPhone, setEmpPhone] = useState('');
  const [empEmail, setEmpEmail] = useState('');

  // Material
  const [matName, setMatName] = useState('');
  const [matCategory, setMatCategory] = useState<any>('Cement');
  const [matPrice, setMatPrice] = useState('450');
  const [matUnit, setMatUnit] = useState('Bags');
  const [matStock, setMatStock] = useState('200');

  // Invoice
  const [invProjectId, setInvProjectId] = useState(projects[0]?.id || '');
  const [invAmount, setInvAmount] = useState('4500000');
  const [invDesc, setInvDesc] = useState('Milestone Progress Billing');

  // Tracking
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.id || '');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg('');
      onClose();
    }, 1800);
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projName) return;
    const c = customers.find(item => item.id === projCustomerId) || customers[0];
    const b = Number(projBudget) || 10000000;
    addProject({
      name: projName,
      category: projCategory,
      projectType: projType,
      customerId: c?.id || 'cust-1',
      customerName: c?.fullName || 'Client',
      location: projLocation,
      priority: projPriority,
      finance: {
        totalBudget: b,
        architectureCost: Math.round(b * 0.12),
        interiorCost: Math.round(b * 0.35),
        constructionCost: Math.round(b * 0.40),
        materialBudget: Math.round(b * 0.25),
        laborBudget: Math.round(b * 0.10),
        otherExpenses: 0,
        advancePayment: Math.round(b * 0.20),
        amountReceived: Math.round(b * 0.20),
        remainingAmount: Math.round(b * 0.80),
        materialExpenseActual: 0,
        laborExpenseActual: 0,
        otherExpenseActual: 0
      }
    });
    showSuccess(`Project "${projName}" created successfully!`);
  };

  const handleCreateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!custName) return;
    addCustomer({
      fullName: custName,
      companyName: custCompany || undefined,
      mobileNumber: custPhone || '+91 98200 11223',
      email: custEmail || 'client@example.com',
      address: custAddress || 'Hyderabad, India',
      customerRequirements: custReqs || 'High-end architectural residence',
      status: 'Active',
      inquiryDate: new Date().toISOString().substring(0, 10),
      profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
    });
    showSuccess(`Customer "${custName}" registered!`);
  };

  const handleCreateEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!empName) return;
    addEmployee({
      fullName: empName,
      department: empDept,
      designation: empRole,
      salary: Number(empSalary) || 120000,
      mobileNumber: empPhone || '+91 98110 00112',
      email: empEmail || 'staff@apexstudio.in'
    });
    showSuccess(`Staff member "${empName}" onboarded!`);
  };

  const handleCreateMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matName) return;
    addMaterial({
      name: matName,
      category: matCategory,
      purchasePrice: Number(matPrice) || 500,
      unit: matUnit,
      stockQuantity: Number(matStock) || 100
    });
    showSuccess(`Material "${matName}" cataloged!`);
  };

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const p = projects.find(pr => pr.id === invProjectId) || projects[0];
    const amount = Number(invAmount) || 2000000;
    createInvoice({
      projectId: p?.id,
      projectName: p?.name,
      customerId: p?.customerId,
      customerName: p?.customerName,
      subtotal: amount,
      items: [
        { id: 'item-1', description: invDesc || 'Milestone Architectural Progress Billing', quantity: 1, unitPrice: amount, total: amount }
      ]
    });
    showSuccess(`Invoice for ₹${amount.toLocaleString('en-IN')} issued!`);
  };

  const handleGenerateTracking = () => {
    if (!selectedProjectId) return;
    const token = generateTrackingToken(selectedProjectId);
    const origin = window.location.origin;
    const link = `${origin}/project/track/${token}`;
    setGeneratedLink(link);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Quick Actions</h3>
            <p className="text-xs text-slate-500">Fast-track key workflows across the architecture platform</p>
          </div>
          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Tabs */}
        <div className="flex overflow-x-auto border-b border-slate-200 px-6 bg-white gap-2 text-xs font-medium text-slate-600 py-2">
          <button
            onClick={() => setActiveTab('project')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
              activeTab === 'project' ? 'bg-blue-900 text-white shadow-sm' : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            <FolderPlus className="w-3.5 h-3.5" /> New Project
          </button>
          <button
            onClick={() => setActiveTab('customer')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
              activeTab === 'customer' ? 'bg-blue-900 text-white shadow-sm' : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" /> Add Customer
          </button>
          <button
            onClick={() => setActiveTab('employee')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
              activeTab === 'employee' ? 'bg-blue-900 text-white shadow-sm' : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            <Users className="w-3.5 h-3.5" /> Add Staff
          </button>
          <button
            onClick={() => setActiveTab('material')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
              activeTab === 'material' ? 'bg-blue-900 text-white shadow-sm' : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            <PackagePlus className="w-3.5 h-3.5" /> Add Material
          </button>
          <button
            onClick={() => setActiveTab('invoice')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
              activeTab === 'invoice' ? 'bg-blue-900 text-white shadow-sm' : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            <Receipt className="w-3.5 h-3.5" /> Create Invoice
          </button>
          <button
            onClick={() => setActiveTab('tracking')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition whitespace-nowrap ${
              activeTab === 'tracking' ? 'bg-blue-900 text-white shadow-sm' : 'hover:bg-slate-100 text-slate-700'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" /> Tracking Link
          </button>
        </div>

        {/* Modal Body / Forms */}
        <div className="p-6 overflow-y-auto flex-1">
          {successMsg ? (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <CheckCircle2 className="w-14 h-14 text-emerald-500 mb-3 animate-bounce" />
              <h4 className="text-lg font-bold text-slate-800">{successMsg}</h4>
              <p className="text-sm text-slate-500 mt-1">Changes are live across all dashboard views.</p>
            </div>
          ) : (
            <>
              {/* Project Form */}
              {activeTab === 'project' && (
                <form onSubmit={handleCreateProject} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Project Name *</label>
                      <input
                        type="text"
                        required
                        value={projName}
                        onChange={e => setProjName(e.target.value)}
                        placeholder="e.g. Modern Luxury Villa"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Customer / Client *</label>
                      <select
                        value={projCustomerId}
                        onChange={e => setProjCustomerId(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      >
                        {customers.map(c => (
                          <option key={c.id} value={c.id}>{c.fullName} ({c.companyName || 'Individual'})</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                      <select
                        value={projCategory}
                        onChange={e => setProjCategory(e.target.value as ProjectCategory)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      >
                        <option value="Residential">Residential</option>
                        <option value="Villa">Villa</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Apartment">Apartment</option>
                        <option value="Interior Design">Interior Design</option>
                        <option value="Renovation">Renovation</option>
                        <option value="Hospitality">Hospitality</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Priority</label>
                      <select
                        value={projPriority}
                        onChange={e => setProjPriority(e.target.value as ProjectPriority)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                        <option value="Urgent">Urgent</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Total Budget (₹ INR) *</label>
                      <input
                        type="number"
                        required
                        value={projBudget}
                        onChange={e => setProjBudget(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Site Location & City</label>
                    <input
                      type="text"
                      value={projLocation}
                      onChange={e => setProjLocation(e.target.value)}
                      placeholder="e.g. Jubilee Hills, Hyderabad"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-end gap-3">
                    <button type="button" onClick={onClose} className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50">Cancel</button>
                    <button type="submit" className="px-5 py-2 bg-blue-900 text-white rounded-lg text-sm font-semibold hover:bg-blue-800 shadow-md">Create Project</button>
                  </div>
                </form>
              )}

              {/* Customer Form */}
              {activeTab === 'customer' && (
                <form onSubmit={handleCreateCustomer} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Customer Full Name *</label>
                      <input
                        type="text"
                        required
                        value={custName}
                        onChange={e => setCustName(e.target.value)}
                        placeholder="e.g. Dr. Arvind & Neha Kapoor"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Company / Organization</label>
                      <input
                        type="text"
                        value={custCompany}
                        onChange={e => setCustCompany(e.target.value)}
                        placeholder="e.g. Kapoor Diagnostic & Care Group"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        value={custPhone}
                        onChange={e => setCustPhone(e.target.value)}
                        placeholder="+91 98200 88214"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={custEmail}
                        onChange={e => setCustEmail(e.target.value)}
                        placeholder="arvind.kapoor@example.com"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Project Requirements / Brief</label>
                    <textarea
                      rows={3}
                      value={custReqs}
                      onChange={e => setCustReqs(e.target.value)}
                      placeholder="e.g. Contemporary 5BHK luxury cantilever villa with Italian marble, courtyard, and plunge pool."
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-end gap-3">
                    <button type="button" onClick={onClose} className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50">Cancel</button>
                    <button type="submit" className="px-5 py-2 bg-blue-900 text-white rounded-lg text-sm font-semibold hover:bg-blue-800 shadow-md">Add Customer</button>
                  </div>
                </form>
              )}

              {/* Employee Form */}
              {activeTab === 'employee' && (
                <form onSubmit={handleCreateEmployee} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Employee Full Name *</label>
                      <input
                        type="text"
                        required
                        value={empName}
                        onChange={e => setEmpName(e.target.value)}
                        placeholder="e.g. Sandeep Varma"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Department *</label>
                      <select
                        value={empDept}
                        onChange={e => setEmpDept(e.target.value as any)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      >
                        <option value="Architecture">Architecture</option>
                        <option value="Interior Design">Interior Design</option>
                        <option value="Construction">Construction</option>
                        <option value="Site Management">Site Management</option>
                        <option value="Accounts">Accounts</option>
                        <option value="Administration">Administration</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Designation *</label>
                      <input
                        type="text"
                        required
                        value={empRole}
                        onChange={e => setEmpRole(e.target.value)}
                        placeholder="e.g. Senior BIM Architect"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Monthly Salary (₹ INR)</label>
                      <input
                        type="number"
                        value={empSalary}
                        onChange={e => setEmpSalary(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end gap-3">
                    <button type="button" onClick={onClose} className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50">Cancel</button>
                    <button type="submit" className="px-5 py-2 bg-blue-900 text-white rounded-lg text-sm font-semibold hover:bg-blue-800 shadow-md">Onboard Employee</button>
                  </div>
                </form>
              )}

              {/* Material Form */}
              {activeTab === 'material' && (
                <form onSubmit={handleCreateMaterial} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Material Name *</label>
                    <input
                      type="text"
                      required
                      value={matName}
                      onChange={e => setMatName(e.target.value)}
                      placeholder="e.g. UltraTech Super Premium Cement (PPC)"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Category</label>
                      <select
                        value={matCategory}
                        onChange={e => setMatCategory(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      >
                        <option value="Cement">Cement</option>
                        <option value="Steel">Steel</option>
                        <option value="Marble">Marble</option>
                        <option value="Tiles">Tiles</option>
                        <option value="Wood">Wood</option>
                        <option value="Paint">Paint</option>
                        <option value="Electrical Materials">Electrical</option>
                        <option value="Plumbing Materials">Plumbing</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Purchase Unit</label>
                      <input
                        type="text"
                        value={matUnit}
                        onChange={e => setMatUnit(e.target.value)}
                        placeholder="Bags, Sq.Ft, Tons"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Unit Price (₹ INR)</label>
                      <input
                        type="number"
                        value={matPrice}
                        onChange={e => setMatPrice(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end gap-3">
                    <button type="button" onClick={onClose} className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50">Cancel</button>
                    <button type="submit" className="px-5 py-2 bg-blue-900 text-white rounded-lg text-sm font-semibold hover:bg-blue-800 shadow-md">Add Material</button>
                  </div>
                </form>
              )}

              {/* Invoice Form */}
              {activeTab === 'invoice' && (
                <form onSubmit={handleCreateInvoice} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Select Project *</label>
                    <select
                      value={invProjectId}
                      onChange={e => setInvProjectId(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    >
                      {projects.map(p => (
                        <option key={p.id} value={p.id}>{p.name} ({p.customerName})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Invoice Description / Milestone</label>
                    <input
                      type="text"
                      value={invDesc}
                      onChange={e => setInvDesc(e.target.value)}
                      placeholder="e.g. Milestone 5: Masonry, Waterproofing & MEP Conduiting"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Subtotal Amount (₹ INR) *</label>
                    <input
                      type="number"
                      required
                      value={invAmount}
                      onChange={e => setInvAmount(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">18% GST will be automatically calculated on final invoice.</p>
                  </div>

                  <div className="pt-2 flex justify-end gap-3">
                    <button type="button" onClick={onClose} className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-slate-50">Cancel</button>
                    <button type="submit" className="px-5 py-2 bg-blue-900 text-white rounded-lg text-sm font-semibold hover:bg-blue-800 shadow-md">Generate Invoice</button>
                  </div>
                </form>
              )}

              {/* Customer Tracking Link Generator */}
              {activeTab === 'tracking' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Select Project for Tracking Link</label>
                    <select
                      value={selectedProjectId}
                      onChange={e => setSelectedProjectId(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-600 outline-none"
                    >
                      {projects.map(p => (
                        <option key={p.id} value={p.id}>{p.name} - {p.customerName}</option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={handleGenerateTracking}
                    className="w-full py-2.5 bg-blue-900 text-white rounded-lg text-sm font-semibold hover:bg-blue-800 flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Share2 className="w-4 h-4" /> Generate Secure Live Tracking Link
                  </button>

                  {generatedLink && (
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 mt-4 animate-fadeIn">
                      <p className="text-xs font-semibold text-slate-700">Client Live Tracking URL:</p>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          readOnly
                          value={generatedLink}
                          className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-mono text-slate-700"
                        />
                        <button
                          onClick={copyToClipboard}
                          className="px-3 py-2 bg-slate-800 text-white rounded-lg text-xs font-medium hover:bg-slate-700 flex items-center gap-1 shrink-0"
                        >
                          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : 'Copy'}
                        </button>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Clients can open this tokenized link directly on iOS / Android browsers without logging in or downloading apps.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

