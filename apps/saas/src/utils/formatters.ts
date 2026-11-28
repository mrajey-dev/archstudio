// Formatting utilities for INR currency, dates, numbers and project calculations

export const formatINR = (amount: number): string => {
  if (isNaN(amount) || amount === 0) return '₹0';
  
  // Format in Indian numbering system: Crores and Lakhs or standard commas
  if (Math.abs(amount) >= 10000000) {
    const cr = amount / 10000000;
    return `₹${cr.toFixed(2)} Cr`;
  } else if (Math.abs(amount) >= 100000) {
    const lk = amount / 100000;
    return `₹${lk.toFixed(2)} Lakh`;
  }
  
  return `₹${amount.toLocaleString('en-IN')}`;
};

export const formatFullINR = (amount: number): string => {
  if (isNaN(amount)) return '₹0';
  return `₹${amount.toLocaleString('en-IN')}`;
};

export const formatDate = (dateString?: string): string => {
  if (!dateString) return 'N/A';
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  } catch {
    return dateString;
  }
};

export const getStatusBadgeClass = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'completed':
    case 'approved':
    case 'paid':
    case 'active':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'in progress':
    case 'sent':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'planning':
    case 'design':
    case 'design approval':
    case 'under review':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'pending':
    case 'draft':
    case 'partially paid':
      return 'bg-slate-50 text-slate-700 border-slate-200';
    case 'on hold':
    case 'delayed':
    case 'overdue':
      return 'bg-rose-50 text-rose-700 border-rose-200';
    case 'rejected':
    case 'cancelled':
      return 'bg-red-50 text-red-700 border-red-200';
    default:
      return 'bg-gray-50 text-gray-700 border-gray-200';
  }
};

export const getPriorityBadgeClass = (priority: string): string => {
  switch (priority.toLowerCase()) {
    case 'urgent':
      return 'bg-red-100 text-red-700 font-semibold';
    case 'high':
      return 'bg-orange-100 text-orange-700 font-medium';
    case 'medium':
      return 'bg-amber-100 text-amber-700';
    case 'low':
      return 'bg-slate-100 text-slate-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
};

