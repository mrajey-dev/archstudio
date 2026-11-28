import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Phone, 
  Mail, 
  MapPin, 
  FolderKanban, 
  IndianRupee, 
  MessageSquare, 
  Share2, 
  ChevronRight,
  ExternalLink,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatINR, formatDate } from '../../utils/formatters';

export const CustomersPage: React.FC = () => {
  const { customers, projects, employees, addCustomer } = useApp();

  const [activeTab, setActiveTab] = useState<'All' | 'Active' | 'Lead'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCustForNote, setSelectedCustForNote] = useState<any | null>(null);
  const [noteText, setNoteText] = useState('');

  // Form states
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [reqs, setReqs] = useState('');

  const filteredCustomers = customers.filter(c => {
    const matchesTab = activeTab === 'All' || c.status === activeTab;
    const matchesSearch = c.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.customerCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (c.companyName && c.companyName.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          c.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const totalValue = customers.reduce((acc, curr) => acc + curr.totalProjectValue, 0);
  const totalPaid = customers.reduce((acc, curr) => acc + curr.totalPayments, 0);
  const totalOutstanding = customers.reduce((acc, curr) => acc + curr.outstandingBalance, 0);

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName) return;

    addCustomer({
      fullName,
      companyName: company || undefined,
      mobileNumber: phone || '+91 98000 00000',
      email: email || 'client@example.com',
      address: city,
      projectLocation: city,
      customerRequirements: reqs || 'High-end architectural residence',
      status: 'Active',
      inquiryDate: new Date().toISOString().substring(0, 10),
      profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
    });

    setModalOpen(false);
    setFullName('');
    setCompany('');
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText || !selectedCustForNote) return;
    if (!selectedCustForNote.communicationNotes) selectedCustForNote.communicationNotes = [];
    selectedCustForNote.communicationNotes.unshift({
      date: new Date().toISOString().substring(0, 10),
      note: noteText,
      author: 'Ar. Vikramaditya Roy'
    });
    setNoteText('');
    setSelectedCustForNote(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-blue-900" />
            Customer Management (CRM)
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Maintain client directories, lead enquiries, communication logs, and billing transparency.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition"
        >
          <Plus className="w-4 h-4" /> + Register New Client
        </button>
      </div>

      {/* Financial Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Client Accounts</span>
          <p className="text-2xl font-black text-slate-900 font-mono">{customers.length}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Portfolio Value</span>
          <p className="text-2xl font-black text-slate-900 font-mono truncate">{formatINR(totalValue)}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Cleared Receipts</span>
          <p className="text-2xl font-black text-emerald-700 font-mono truncate">{formatINR(totalPaid)}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Outstanding Balance</span>
          <p className="text-2xl font-black text-rose-700 font-mono truncate">{formatINR(totalOutstanding)}</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by client name, code, company..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-blue-600 outline-none"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          {(['All', 'Active', 'Lead'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                activeTab === tab ? 'bg-blue-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab === 'All' ? 'All Clients' : tab === 'Active' ? 'Active Projects' : 'Leads & Inquiries'}
            </button>
          ))}
        </div>
      </div>

      {/* Customers List Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCustomers.map(cust => {
          const linkedProjects = projects.filter(p => (cust.assignedProjectIds || []).includes(p.id) || p.customerId === cust.id);

          return (
            <div key={cust.id} className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4 hover:border-blue-400 transition flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img src={cust.profilePhoto} alt={cust.fullName} className="w-12 h-12 rounded-full object-cover border border-slate-200" />
                    <div>
                      <span className="text-[10px] font-mono font-bold text-slate-400">{cust.customerCode}</span>
                      <h3 className="text-base font-bold text-slate-900">{cust.fullName}</h3>
                      <p className="text-xs text-slate-500">{cust.companyName || 'Private Residence Client'}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    cust.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-blue-50 text-blue-700 border border-blue-200'
                  }`}>
                    {cust.status}
                  </span>
                </div>

                {/* Brief & Location */}
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">
                  {cust.customerRequirements}
                </p>

                {/* Financial Overview */}
                <div className="grid grid-cols-3 gap-2 p-2.5 bg-slate-50 rounded-xl text-xs text-center border border-slate-100">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Value</span>
                    <p className="font-bold text-slate-900 font-mono">{formatINR(cust.totalProjectValue)}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Paid</span>
                    <p className="font-bold text-emerald-700 font-mono">{formatINR(cust.totalPayments)}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-semibold">Balance Due</span>
                    <p className="font-bold text-rose-700 font-mono">{formatINR(cust.outstandingBalance)}</p>
                  </div>
                </div>

                {/* Linked Projects */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Commissioned Projects:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {linkedProjects.map(lp => (
                      <span key={lp.id} className="px-2 py-0.5 bg-blue-50 text-blue-800 rounded text-[11px] font-medium border border-blue-100">
                        {lp.name} ({lp.completionPercentage}%)
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Links & Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3 text-slate-500">
                  <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {cust.mobileNumber}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {cust.address.split(',')[0]}</span>
                </div>
                <button
                  onClick={() => setSelectedCustForNote(cust)}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-slate-500" /> Log Note
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Note Modal */}
      {selectedCustForNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-slate-900">Add Communication Note for {selectedCustForNote.fullName}</h3>
              <button onClick={() => setSelectedCustForNote(null)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleAddNote} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Meeting / Call Note</label>
                <textarea
                  rows={4}
                  required
                  value={noteText}
                  onChange={e => setNoteText(e.target.value)}
                  placeholder="e.g. Discussed marble veining in entrance foyer. Client approved warm gold veining..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setSelectedCustForNote(null)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-blue-900 text-white rounded-lg font-bold">Save Note</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Customer Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">Register Client</h3>
              <button onClick={() => setModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleAddCustomer} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="e.g. Dr. Arvind & Neha Kapoor"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Company (Optional)</label>
                  <input
                    type="text"
                    value={company}
                    onChange={e => setCompany(e.target.value)}
                    placeholder="e.g. Kapoor Diagnostic Care"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Mobile Contact</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+91 98200 88214"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="client@domain.com"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Project City / Location</label>
                <input
                  type="text"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  placeholder="Jubilee Hills, Hyderabad"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Brief Requirements</label>
                <textarea
                  rows={3}
                  value={reqs}
                  onChange={e => setReqs(e.target.value)}
                  placeholder="5BHK luxury cantilever villa, pool, Italian marble..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-blue-900 text-white rounded-lg font-bold">Register Client</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
