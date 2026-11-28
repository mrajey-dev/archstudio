import React, { useState, useEffect } from 'react';
import { 
  Wallet, 
  Receipt, 
  Plus, 
  Printer, 
  Download, 
  IndianRupee, 
  TrendingUp, 
  AlertOctagon, 
  Search, 
  CheckCircle2, 
  FileText,
  Building,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatINR, formatDate, getStatusBadgeClass } from '../../utils/formatters';
import { Invoice } from '../../types';

export const FinancePage: React.FC = () => {
  const { 
    invoices, 
    payments, 
    projects, 
    customers, 
    expenses, 
    createInvoice, 
    recordPayment 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'invoices' | 'payments' | 'pnl'>('invoices');

  // Always show page from top view when switching tabs
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  }, [activeTab]);
  const [selectedInvoiceForPrint, setSelectedInvoiceForPrint] = useState<Invoice | null>(null);
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);

  // Form states for creating invoice
  const [invProjId, setInvProjId] = useState(projects[0]?.id || 'PRJ-2026-001');
  const [invDesc, setInvDesc] = useState('Milestone Progress Billing');
  const [invAmount, setInvAmount] = useState('4500000');

  // Form states for recording payment
  const [payInvId, setPayInvId] = useState(invoices[0]?.id || 'inv-01');
  const [payAmount, setPayAmount] = useState('1000000');
  const [payMode, setPayMode] = useState<any>('NEFT/RTGS');
  const [payRef, setPayRef] = useState('HDFCR5202611160098');

  // Metrics
  const totalRevenue = payments.reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpenses = projects.reduce((acc, curr) => acc + (curr.finance.materialExpenseActual + curr.finance.laborExpenseActual + curr.finance.otherExpenseActual), 0);
  const netProfit = totalRevenue - totalExpenses;
  const totalOutstanding = invoices.reduce((acc, curr) => acc + curr.balanceDue, 0);

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const p = projects.find(pr => pr.id === invProjId) || projects[0];
    const amount = Number(invAmount) || 2000000;

    createInvoice({
      projectId: p.id,
      projectName: p.name,
      customerId: p.customerId,
      customerName: p.customerName,
      subtotal: amount,
      items: [
        { id: 'i-1', description: invDesc || 'Architectural Progress Billing', quantity: 1, unitPrice: amount, total: amount }
      ]
    });

    setInvoiceModalOpen(false);
    setActiveTab('invoices');
  };

  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const inv = invoices.find(i => i.id === payInvId) || invoices[0];
    const amount = Number(payAmount) || 500000;

    recordPayment({
      invoiceId: inv.id,
      projectId: inv.projectId,
      projectName: inv.projectName,
      customerId: inv.customerId,
      customerName: inv.customerName,
      amount,
      paymentMode: payMode,
      transactionRef: payRef || `TXN${Date.now()}`
    });

    setPaymentModalOpen(false);
    setActiveTab('payments');
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Wallet className="w-6 h-6 text-blue-900" />
            Project Financials & Tax Invoicing (₹ INR)
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Compliant 18% GST billing, milestone receipts, vendor ledger, and studio profit & loss analysis.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setPaymentModalOpen(true)}
            className="px-3.5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
          >
            <Receipt className="w-4 h-4" /> Record Payment Receipt
          </button>
          <button
            onClick={() => setInvoiceModalOpen(true)}
            className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition"
          >
            <Plus className="w-4 h-4" /> Create Tax Invoice
          </button>
        </div>
      </div>

      {/* Financial KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Cleared Revenue</span>
          <p className="text-2xl font-black text-emerald-700 font-mono truncate">{formatINR(totalRevenue)}</p>
          <span className="text-[10px] text-emerald-600 font-medium">Bank-cleared payments</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Incurred Expenses</span>
          <p className="text-2xl font-black text-slate-900 font-mono truncate">{formatINR(totalExpenses)}</p>
          <span className="text-[10px] text-slate-500">Materials, labor, equipment</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Gross Studio Profit</span>
          <p className="text-2xl font-black text-blue-800 font-mono truncate">{formatINR(netProfit)}</p>
          <span className="text-[10px] text-blue-600 font-medium">Margin: {Math.round((netProfit / totalRevenue) * 100)}%</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-[10px] text-slate-400 uppercase font-semibold">Pending Client Balance</span>
          <p className="text-2xl font-black text-rose-700 font-mono truncate">{formatINR(totalOutstanding)}</p>
          <span className="text-[10px] text-rose-600 font-medium">Outstanding on invoices</span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 bg-white p-3 rounded-2xl border border-slate-200 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('invoices')}
          className={`px-4 py-2 rounded-xl transition ${
            activeTab === 'invoices' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Customer Tax Invoices ({invoices.length})
        </button>
        <button
          onClick={() => setActiveTab('payments')}
          className={`px-4 py-2 rounded-xl transition ${
            activeTab === 'payments' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Payment Receipts ({payments.length})
        </button>
        <button
          onClick={() => setActiveTab('pnl')}
          className={`px-4 py-2 rounded-xl transition ${
            activeTab === 'pnl' ? 'bg-blue-900 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Project-Wise Profitability (P&L)
        </button>
      </div>

      {/* Invoices View */}
      {activeTab === 'invoices' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Invoice #</th>
                <th className="py-3 px-4">Project & Customer</th>
                <th className="py-3 px-4">Date & Terms</th>
                <th className="py-3 px-4">Subtotal (₹)</th>
                <th className="py-3 px-4">GST (18%)</th>
                <th className="py-3 px-4">Total Amount (₹)</th>
                <th className="py-3 px-4">Paid (₹)</th>
                <th className="py-3 px-4">Balance</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">View / Print</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {invoices.map(inv => (
                <tr key={inv.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-bold text-blue-900">{inv.invoiceNumber}</td>
                  <td className="py-3 px-4">
                    <p className="font-bold text-slate-900">{inv.projectName}</p>
                    <p className="text-[11px] text-slate-500">{inv.customerName}</p>
                  </td>
                  <td className="py-3 px-4 text-slate-500">
                    <p>Issued: {formatDate(inv.issueDate)}</p>
                    <p className="text-[10px]">Due: {formatDate(inv.dueDate)}</p>
                  </td>
                  <td className="py-3 px-4 font-mono">{formatINR(inv.subtotal)}</td>
                  <td className="py-3 px-4 font-mono text-slate-500">{formatINR(inv.taxAmount)}</td>
                  <td className="py-3 px-4 font-mono font-bold text-slate-900">{formatINR(inv.totalAmount)}</td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-700">{formatINR(inv.amountPaid)}</td>
                  <td className="py-3 px-4 font-mono font-bold text-rose-700">{formatINR(inv.balanceDue)}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getStatusBadgeClass(inv.status)}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setSelectedInvoiceForPrint(inv)}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded font-semibold text-xs flex items-center gap-1 ml-auto"
                    >
                      <Printer className="w-3.5 h-3.5 text-slate-500" /> Print
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Payment Receipts View */}
      {activeTab === 'payments' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Receipt #</th>
                <th className="py-3 px-4">Project</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Payment Mode</th>
                <th className="py-3 px-4">Bank Ref / Txn</th>
                <th className="py-3 px-4">Amount Cleared</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {payments.map(pay => (
                <tr key={pay.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-bold text-emerald-800">{pay.receiptNumber}</td>
                  <td className="py-3 px-4 font-bold text-slate-900">{pay.projectName}</td>
                  <td className="py-3 px-4">{pay.customerName}</td>
                  <td className="py-3 px-4">{formatDate(pay.paymentDate)}</td>
                  <td className="py-3 px-4 font-semibold">{pay.paymentMode}</td>
                  <td className="py-3 px-4 font-mono text-[11px] text-slate-500">{pay.transactionRef}</td>
                  <td className="py-3 px-4 font-mono font-bold text-emerald-700 text-sm">{formatINR(pay.amount)}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                      {pay.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Project Profitability (P&L) */}
      {activeTab === 'pnl' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
          <h3 className="text-base font-bold text-slate-900">Project-Wise Profitability & Cost Breakdown</h3>
          <div className="space-y-4">
            {projects.map(p => {
              const actual = p.finance.materialExpenseActual + p.finance.laborExpenseActual + p.finance.otherExpenseActual;
              const grossMargin = p.finance.totalBudget - actual;
              const marginPct = Math.round((grossMargin / p.finance.totalBudget) * 100);

              return (
                <div key={p.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{p.name}</h4>
                      <p className="text-xs text-slate-500">Client: {p.customerName} • Status: {p.status}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-400 uppercase font-semibold">Estimated Profit</span>
                      <p className="text-base font-black text-emerald-700 font-mono">
                        {formatINR(grossMargin)} ({marginPct}%)
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-white p-3 rounded-lg border border-slate-100">
                    <div>
                      <span className="text-[10px] text-slate-400">Total Budget:</span>
                      <p className="font-mono font-bold text-slate-800">{formatINR(p.finance.totalBudget)}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400">Material Cost:</span>
                      <p className="font-mono font-semibold text-slate-700">{formatINR(p.finance.materialExpenseActual)}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400">Labor Cost:</span>
                      <p className="font-mono font-semibold text-slate-700">{formatINR(p.finance.laborExpenseActual)}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400">Total Incurred:</span>
                      <p className="font-mono font-bold text-blue-700">{formatINR(actual)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Printable Invoice Modal */}
      {selectedInvoiceForPrint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 p-8 space-y-6 max-h-[90vh] overflow-y-auto print:p-0">
            {/* Invoice Header */}
            <div className="flex justify-between items-start border-b border-slate-200 pb-6">
              <div>
                <h2 className="text-xl font-black text-slate-900 tracking-wider">APEX STUDIO ARCHITECTURE</h2>
                <p className="text-xs text-slate-500 mt-1">Apex House, 8th Floor, BKC, Mumbai 400051</p>
                <p className="text-xs text-slate-500 font-mono">GSTIN: 27AAACA1990F1Z2</p>
              </div>
              <div className="text-right">
                <span className="text-xs uppercase font-bold text-slate-400 block">TAX INVOICE</span>
                <span className="text-base font-black text-blue-900 font-mono">{selectedInvoiceForPrint.invoiceNumber}</span>
                <p className="text-xs text-slate-500 mt-1">Date: {formatDate(selectedInvoiceForPrint.issueDate)}</p>
              </div>
            </div>

            {/* Billed To */}
            <div className="grid grid-cols-2 gap-6 text-xs">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400">BILLED TO:</span>
                <p className="font-bold text-slate-900 text-sm">{selectedInvoiceForPrint.customerName}</p>
                <p className="text-slate-600">Project: {selectedInvoiceForPrint.projectName}</p>
              </div>
              <div className="space-y-1 text-right">
                <span className="text-[10px] uppercase font-bold text-slate-400">PAYMENT STATUS:</span>
                <p className="font-bold text-sm text-emerald-700 uppercase">{selectedInvoiceForPrint.status}</p>
                <p className="text-slate-500">Due Date: {formatDate(selectedInvoiceForPrint.dueDate)}</p>
              </div>
            </div>

            {/* Items Table */}
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 font-semibold text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">Description</th>
                    <th className="py-2.5 px-3 text-right">Qty</th>
                    <th className="py-2.5 px-3 text-right">Rate</th>
                    <th className="py-2.5 px-3 text-right">Amount (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedInvoiceForPrint.items.map(it => (
                    <tr key={it.id}>
                      <td className="py-2.5 px-3 font-medium text-slate-800">{it.description}</td>
                      <td className="py-2.5 px-3 text-right">{it.quantity}</td>
                      <td className="py-2.5 px-3 text-right font-mono">{formatINR(it.unitPrice)}</td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900">{formatINR(it.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="flex justify-end text-xs">
              <div className="w-64 space-y-2 border-t border-slate-200 pt-3">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span className="font-mono font-bold text-slate-900">{formatINR(selectedInvoiceForPrint.subtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>CGST (9%) + SGST (9%):</span>
                  <span className="font-mono">{formatINR(selectedInvoiceForPrint.taxAmount)}</span>
                </div>
                <div className="flex justify-between text-base font-black text-slate-900 border-t border-slate-200 pt-2">
                  <span>Total Due:</span>
                  <span className="font-mono text-blue-900">{formatINR(selectedInvoiceForPrint.totalAmount)}</span>
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="pt-4 border-t border-slate-200 flex justify-end gap-3 no-print">
              <button
                onClick={() => setSelectedInvoiceForPrint(null)}
                className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" /> Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Invoice Modal */}
      {invoiceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">Generate Milestone Tax Invoice</h3>
              <button onClick={() => setInvoiceModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleCreateInvoice} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Select Project *</label>
                <select
                  value={invProjId}
                  onChange={e => setInvProjId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                >
                  {projects.map(p => (
                    <option key={p.id} value={p.id}>{p.name} - {p.customerName}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Invoice Item Description</label>
                <input
                  type="text"
                  value={invDesc}
                  onChange={e => setInvDesc(e.target.value)}
                  placeholder="e.g. Milestone 5: Masonry, Waterproofing & MEP Conduiting"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Subtotal Amount (₹ INR) *</label>
                <input
                  type="number"
                  required
                  value={invAmount}
                  onChange={e => setInvAmount(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
                <p className="text-[11px] text-slate-400 mt-1">18% GST (CGST 9% + SGST 9%) is calculated automatically.</p>
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setInvoiceModalOpen(false)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-blue-900 text-white rounded-lg font-bold">Generate Invoice</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Record Payment Modal */}
      {paymentModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-bold text-slate-900">Record Client Payment Receipt</h3>
              <button onClick={() => setPaymentModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleRecordPayment} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1">Select Invoice</label>
                <select
                  value={payInvId}
                  onChange={e => setPayInvId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                >
                  {invoices.map(inv => (
                    <option key={inv.id} value={inv.id}>{inv.invoiceNumber} - {inv.projectName} ({formatINR(inv.balanceDue)} due)</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Amount Received (₹) *</label>
                  <input
                    type="number"
                    required
                    value={payAmount}
                    onChange={e => setPayAmount(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Payment Mode</label>
                  <select
                    value={payMode}
                    onChange={e => setPayMode(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  >
                    <option value="NEFT/RTGS">NEFT / RTGS</option>
                    <option value="Cheque">Bank Cheque</option>
                    <option value="UPI">UPI Transfer</option>
                    <option value="Card">Corporate Card</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">Transaction Ref / UTR #</label>
                <input
                  type="text"
                  value={payRef}
                  onChange={e => setPayRef(e.target.value)}
                  placeholder="e.g. HDFCR5202611160098"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button type="button" onClick={() => setPaymentModalOpen(false)} className="px-3 py-1.5 border rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-1.5 bg-emerald-700 text-white rounded-lg font-bold">Record Receipt</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

