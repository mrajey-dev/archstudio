import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Search, 
  Plus, 
  AlertTriangle, 
  CheckCircle2, 
  Truck, 
  Layers, 
  IndianRupee, 
  X,
  ArrowDownCircle,
  Clock,
  Warehouse,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatINR } from '../../utils/formatters';
import { MaterialCategory } from '../../types';

export const MaterialsPage: React.FC = () => {
  const { 
    materials, 
    materialRequests, 
    suppliers, 
    projects,
    addMaterial, 
    updateMaterial,
    approveMaterialRequest,
    rejectMaterialRequest,
    createMaterialRequest
  } = useApp();

  const [activeTab, setActiveTab] = useState<'catalog' | 'requests'>('catalog');

  // Always show page from top view when switching tabs
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  }, [activeTab]);
  const [selectedCat, setSelectedCat] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [reqModalOpen, setReqModalOpen] = useState(false);

  // Form states for adding material
  const [name, setName] = useState('');
  const [cat, setCat] = useState<MaterialCategory>('Cement');
  const [price, setPrice] = useState('450');
  const [unit, setUnit] = useState('Bags');
  const [stock, setStock] = useState('300');
  const [minStock, setMinStock] = useState('50');
  const [warehouse, setWarehouse] = useState('Hyderabad Central Godown');
  const [brand, setBrand] = useState('UltraTech Premium');

  // Form states for requesting material
  const [reqProjId, setReqProjId] = useState(projects[0]?.id || 'PRJ-2026-001');
  const [reqMatId, setReqMatId] = useState(materials[0]?.id || 'mat-1');
  const [reqQty, setReqQty] = useState('50');
  const [reqNotes, setReqNotes] = useState('Urgent delivery for slab casting');

  const categories: string[] = [
    'All', 'Cement', 'Steel', 'Marble', 'Tiles', 'Wood', 'Paint', 
    'Electrical Materials', 'Plumbing Materials', 'Glass', 'Hardware', 'Interior Materials'
  ];

  const filteredMaterials = materials.filter(m => {
    const matchesCat = selectedCat === 'All' || m.category === selectedCat;
    const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.materialCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          m.supplierName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const lowStockCount = materials.filter(m => m.stockQuantity <= m.minimumStock).length;
  const pendingRequestsCount = materialRequests.filter(r => r.status === 'Pending').length;

  const handleCreateMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    addMaterial({
      name,
      category: cat,
      purchasePrice: Number(price) || 500,
      unit,
      stockQuantity: Number(stock) || 100,
      minimumStock: Number(minStock) || 20,
      warehouseLocation: warehouse,
      qualityBrandName: brand || name,
      customerVisible: true
    });
    setAddModalOpen(false);
    setName('');
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const p = projects.find(pr => pr.id === reqProjId) || projects[0];
    const m = materials.find(mat => mat.id === reqMatId) || materials[0];

    createMaterialRequest({
      projectId: p.id,
      projectName: p.name,
      materialId: m.id,
      materialName: m.name,
      quantityRequested: Number(reqQty) || 50,
      unit: m.unit,
      notes: reqNotes
    });

    setReqModalOpen(false);
    setActiveTab('requests');
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Package className="w-6 h-6 text-blue-900" />
            Material & Inventory Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Warehouse catalog, procurement requests, supplier pricing, and project-wise consumption tracking.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setReqModalOpen(true)}
            className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
          >
            <ArrowDownCircle className="w-4 h-4" /> Request Site Material
          </button>
          <button
            onClick={() => setAddModalOpen(true)}
            className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
          >
            <Plus className="w-4 h-4" /> + Add Material
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-slate-200 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('catalog')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'catalog' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Warehouse className="w-4 h-4" /> Material Catalog & Stock ({materials.length})
        </button>
        <button
          onClick={() => setActiveTab('requests')}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
            activeTab === 'requests' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Clock className="w-4 h-4" /> Site Requests Queue
          {pendingRequestsCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold">
              {pendingRequestsCount} Pending
            </span>
          )}
        </button>
      </div>

      {/* Catalog View */}
      {activeTab === 'catalog' && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search materials, codes, suppliers..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:border-blue-600 outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto text-xs">
              {categories.slice(0, 6).map(c => (
                <button
                  key={c}
                  onClick={() => setSelectedCat(c)}
                  className={`px-2.5 py-1 rounded-lg transition whitespace-nowrap ${
                    selectedCat === c ? 'bg-blue-900 text-white font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Materials Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Material & Code</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Brand / Specification</th>
                  <th className="py-3 px-4">Unit Price (₹)</th>
                  <th className="py-3 px-4">Warehouse Stock</th>
                  <th className="py-3 px-4">Supplier</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredMaterials.map(m => {
                  const isLow = m.stockQuantity <= m.minimumStock;

                  return (
                    <tr key={m.id} className="hover:bg-slate-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img src={m.imageUrl} alt={m.name} className="w-10 h-10 rounded-lg object-cover border border-slate-200" />
                          <div>
                            <p className="font-bold text-slate-900">{m.name}</p>
                            <p className="text-[11px] font-mono text-slate-400">{m.materialCode} • {m.warehouseLocation}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-700">{m.category}</td>
                      <td className="py-3 px-4 text-slate-600 font-medium">{m.qualityBrandName || m.name}</td>
                      <td className="py-3 px-4 font-mono font-bold text-slate-900">{formatINR(m.purchasePrice)} / {m.unit}</td>
                      <td className="py-3 px-4 font-mono">
                        <span className={`font-bold ${isLow ? 'text-rose-600' : 'text-slate-900'}`}>
                          {m.stockQuantity} {m.unit}
                        </span>
                        <p className="text-[10px] text-slate-400">Min: {m.minimumStock}</p>
                      </td>
                      <td className="py-3 px-4 text-slate-600">{m.supplierName}</td>
                      <td className="py-3 px-4">
                        {isLow ? (
                          <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 font-bold text-[10px] flex items-center gap-1 w-max">
                            <AlertTriangle className="w-3 h-3" /> Low Stock
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[10px] w-max">
                            Available
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Requests Queue */}
      {activeTab === 'requests' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden space-y-4 p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">Site Material Requests & Approvals Queue</h3>
            <p className="text-xs text-slate-500">Approving requests automatically allocates material to project and deducts warehouse inventory.</p>
          </div>

          <div className="space-y-4">
            {materialRequests.map(req => (
              <div key={req.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-blue-900 font-mono text-[11px]">{req.projectName}</span>
                    <span className={`px-2 py-0.2 rounded font-bold text-[10px] ${
                      req.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                      req.status === 'Pending' ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-600'
                    }`}>
                      {req.status}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">
                    {req.quantityRequested} {req.unit} of {req.materialName}
                  </h4>
                  <p className="text-slate-500">Requested by {req.requestedByName} on {req.requestDate}</p>
                  {req.notes && <p className="text-slate-600 italic">"{req.notes}"</p>}
                </div>

                {req.status === 'Pending' && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => approveMaterialRequest(req.id)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold shadow-xs transition"
                    >
                      Approve & Dispatch
                    </button>
                    <button
                      onClick={() => rejectMaterialRequest(req.id)}
                      className="px-3 py-1.5 border border-slate-300 hover:bg-slate-200 text-slate-700 rounded-lg font-bold transition"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Material Modal */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">Add New Inventory Material</h3>
              <button onClick={() => setAddModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleCreateMaterial} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Material Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Italian Carrara Statuario Slabs"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Category</label>
                  <select
                    value={cat}
                    onChange={e => setCat(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  >
                    {categories.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Brand / Quality Grade</label>
                  <input
                    type="text"
                    value={brand}
                    onChange={e => setBrand(e.target.value)}
                    placeholder="e.g. UltraTech Super PPC"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Unit</label>
                  <input
                    type="text"
                    value={unit}
                    onChange={e => setUnit(e.target.value)}
                    placeholder="Bags, Sq.Ft, Tons"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Unit Price (₹)</label>
                  <input
                    type="number"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Opening Stock</label>
                  <input
                    type="number"
                    value={stock}
                    onChange={e => setStock(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Warehouse Location</label>
                <input
                  type="text"
                  value={warehouse}
                  onChange={e => setWarehouse(e.target.value)}
                  placeholder="Hyderabad Central Godown - Bay A2"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setAddModalOpen(false)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-blue-900 text-white rounded-lg font-bold">Catalog Material</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Request Material Modal */}
      {reqModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">Request Material for Site</h3>
              <button onClick={() => setReqModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleCreateRequest} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Destination Project *</label>
                <select
                  value={reqProjId}
                  onChange={e => setReqProjId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                >
                  {projects.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.customerName})</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Select Material</label>
                  <select
                    value={reqMatId}
                    onChange={e => setReqMatId(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  >
                    {materials.map(m => (
                      <option key={m.id} value={m.id}>{m.name} ({m.stockQuantity} {m.unit} in warehouse)</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Quantity Requested</label>
                  <input
                    type="number"
                    required
                    value={reqQty}
                    onChange={e => setReqQty(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Urgency / Supervisor Notes</label>
                <textarea
                  rows={2}
                  value={reqNotes}
                  onChange={e => setReqNotes(e.target.value)}
                  placeholder="e.g. Needed for plunge pool retaining wall leveling..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setReqModalOpen(false)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-amber-500 text-slate-950 font-bold rounded-lg">Submit Request</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

