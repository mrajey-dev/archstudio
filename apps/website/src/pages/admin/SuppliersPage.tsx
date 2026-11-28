import React, { useState } from 'react';
import { Truck, Search, Plus, Phone, Mail, MapPin, Award, IndianRupee, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatINR } from '../../utils/formatters';

export const SuppliersPage: React.FC = () => {
  const { suppliers, addSupplier } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [gst, setGst] = useState('36AABCD1234E1Z8');
  const [materialsList, setMaterialsList] = useState('Cement, Sand, Waterproofing');

  const filteredSuppliers = suppliers.filter(s => 
    s.supplierName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.gstNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddSupplier = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    addSupplier({
      supplierName: name,
      companyName: company || name,
      contactNumber: phone || '+91 98000 00000',
      email: email || 'vendor@example.com',
      address: address || 'India',
      gstNumber: gst,
      suppliedMaterials: materialsList.split(',').map(m => m.trim())
    });
    setModalOpen(false);
    setName('');
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Truck className="w-6 h-6 text-blue-900" />
            Suppliers & Vendor Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Certified material vendors, verified GST compliance, purchase order history, and payment reconciliation.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition"
        >
          <Plus className="w-4 h-4" /> + Register Supplier
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search by vendor name, GST, company..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-blue-600 outline-none"
          />
        </div>
        <span className="text-xs text-slate-500 font-medium hidden sm:inline">
          {filteredSuppliers.length} Verified Vendors
        </span>
      </div>

      {/* Suppliers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSuppliers.map(sup => (
          <div key={sup.id} className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4 hover:border-blue-400 transition flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-400">{sup.supplierCode}</span>
                  <h3 className="text-base font-bold text-slate-900">{sup.supplierName}</h3>
                  <p className="text-xs text-slate-500">{sup.companyName}</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold font-mono">
                  ★ {sup.rating}
                </span>
              </div>

              {/* GST and materials */}
              <div className="space-y-2 text-xs">
                <p className="text-slate-500">GSTIN: <strong className="font-mono text-slate-800">{sup.gstNumber}</strong></p>
                <div className="flex flex-wrap gap-1">
                  {sup.suppliedMaterials.map((mat, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-medium text-[11px]">
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Financials */}
              <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Purchases</span>
                  <p className="font-mono font-bold text-slate-900">{formatINR(sup.totalPurchaseAmount)}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Payable Balance</span>
                  <p className="font-mono font-bold text-rose-700">{formatINR(sup.outstandingBalance)}</p>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-1">
              <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> {sup.contactNumber}</p>
              <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> {sup.email}</p>
              <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {sup.address}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Add Supplier Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">Register Material Supplier</h3>
              <button onClick={() => setModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleAddSupplier} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Supplier / Trade Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Deccan Infra & Building Materials Ltd"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Contact Phone</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+91 98490 22101"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">GSTIN Number</label>
                  <input
                    type="text"
                    value={gst}
                    onChange={e => setGst(e.target.value)}
                    placeholder="36AABCD1234E1Z8"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Supplied Categories (comma separated)</label>
                <input
                  type="text"
                  value={materialsList}
                  onChange={e => setMaterialsList(e.target.value)}
                  placeholder="Cement, Steel, Tiles, Paints"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-blue-900 text-white rounded-lg font-bold">Register Vendor</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

