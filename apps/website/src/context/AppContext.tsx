import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Project,
  Milestone,
  Task,
  Employee,
  Customer,
  DesignItem,
  DailySiteReport,
  Material,
  ProjectMaterialAllocation,
  MaterialRequest,
  Supplier,
  Expense,
  Invoice,
  PaymentReceipt,
  DocumentItem,
  AppNotification,
  ActivityLog,
  WebsiteCMS,
  CustomRole,
  User,
  UserRole,
  ApprovalStatus,
  TenantCompany,
  TenantStatus,
  TenantPlan,
  ContactInquiry
} from '../types';

import {
  INITIAL_USERS,
  INITIAL_CUSTOM_ROLES,
  INITIAL_CUSTOMERS,
  INITIAL_EMPLOYEES,
  INITIAL_PROJECTS,
  INITIAL_MILESTONES,
  INITIAL_TASKS,
  INITIAL_DESIGNS,
  INITIAL_SITE_REPORTS,
  INITIAL_MATERIALS,
  INITIAL_PROJECT_ALLOCATIONS,
  INITIAL_MATERIAL_REQUESTS,
  INITIAL_SUPPLIERS,
  INITIAL_EXPENSES,
  INITIAL_INVOICES,
  INITIAL_PAYMENTS,
  INITIAL_DOCUMENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ACTIVITY_LOGS,
  INITIAL_WEBSITE_CMS,
  INITIAL_TENANTS,
  INITIAL_CONTACT_INQUIRIES
} from '../data/mockData';

interface AppContextType {
  // State
  currentUser: User;
  users: User[];
  customRoles: CustomRole[];
  customers: Customer[];
  employees: Employee[];
  projects: Project[];
  milestones: Milestone[];
  tasks: Task[];
  designs: DesignItem[];
  siteReports: DailySiteReport[];
  materials: Material[];
  projectAllocations: ProjectMaterialAllocation[];
  materialRequests: MaterialRequest[];
  suppliers: Supplier[];
  expenses: Expense[];
  invoices: Invoice[];
  payments: PaymentReceipt[];
  documents: DocumentItem[];
  notifications: AppNotification[];
  activityLogs: ActivityLog[];
  websiteCMS: WebsiteCMS;
  contactInquiries: ContactInquiry[];

  // Theme State & Actions
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;

  // Contact Form Inquiries Actions
  addContactInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'submittedAt' | 'status'> & { status?: ContactInquiry['status'] }) => ContactInquiry;
  updateContactInquiryStatus: (id: string, status: ContactInquiry['status']) => void;
  deleteContactInquiry: (id: string) => void;

  // SaaS Multi-Tenant Platform State & Actions (SuperAdmin)
  tenants: TenantCompany[];
  currentTenant: TenantCompany;
  addTenant: (tenant: Omit<TenantCompany, 'id' | 'createdAt' | 'projectsCount' | 'staffCount' | 'storageUsedGB'>) => TenantCompany;
  updateTenantStatus: (tenantId: string, status: TenantStatus) => void;
  updateTenant: (tenantId: string, updates: Partial<TenantCompany>) => void;
  deleteTenant: (tenantId: string) => void;
  switchCurrentTenant: (tenantId: string) => void;

  // Guided demo tour
  demoStep: number;
  setDemoStep: (step: number) => void;
  runDemoStep: (step: number) => void;

  // Actions
  switchUser: (userId: string) => void;
  switchRole: (role: UserRole) => void;

  // Entity actions
  addCustomer: (cust: Omit<Customer, 'id' | 'customerCode' | 'totalProjectValue' | 'totalPayments' | 'outstandingBalance' | 'assignedProjectIds'> & { assignedProjectIds?: string[] }) => Customer;
  addProject: (proj: Partial<Project>) => Project;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  addMilestone: (ms: Partial<Milestone>) => void;
  updateMilestone: (id: string, updates: Partial<Milestone>) => void;

  addTask: (task: Partial<Task>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;

  addEmployee: (emp: Partial<Employee>) => void;
  updateEmployee: (id: string, updates: Partial<Employee>) => void;

  addMaterial: (mat: Partial<Material>) => void;
  updateMaterial: (id: string, updates: Partial<Material>) => void;

  createMaterialRequest: (req: Partial<MaterialRequest>) => void;
  approveMaterialRequest: (id: string) => void;
  rejectMaterialRequest: (id: string) => void;

  addExpense: (exp: Partial<Expense>) => void;
  createInvoice: (inv: Partial<Invoice>) => Invoice;
  recordPayment: (payment: Partial<PaymentReceipt>) => void;

  uploadDesign: (design: Partial<DesignItem>) => void;
  submitCustomerDecision: (designId: string, decision: ApprovalStatus, comment: string) => void;

  addDailySiteReport: (report: Partial<DailySiteReport>) => void;
  addDocument: (doc: Partial<DocumentItem>) => void;
  addSupplier: (sup: Partial<Supplier>) => void;
  addCustomRole: (role: CustomRole) => void;

  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;

  updateWebsiteCMS: (cms: WebsiteCMS) => void;
  publishWebsiteCMS: () => void;

  generateTrackingToken: (projectId: string) => string;
  revokeTrackingToken: (projectId: string) => void;

  resetAllData: () => void;
  logActivity: (action: string, entityType: ActivityLog['entityType'], entityId: string, details: string, projectId?: string, projectName?: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'ARCHISTUDIO_ERP_STATE_V1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load state or fallback to initials
  const loadState = () => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to parse state from localStorage', e);
    }
    return null;
  };

  const saved = loadState();

  const [users, setUsers] = useState<User[]>(saved?.users || INITIAL_USERS);
  const [tenants, setTenants] = useState<TenantCompany[]>(saved?.tenants || INITIAL_TENANTS);
  const [currentTenant, setCurrentTenant] = useState<TenantCompany>(() => {
    if (saved?.currentTenant) return saved.currentTenant;
    if (saved?.tenants && saved.tenants.length > 0) {
      return saved.tenants.find((t: TenantCompany) => t.isCurrentTenant) || saved.tenants[0];
    }
    return INITIAL_TENANTS[0];
  });
  const [currentUser, setCurrentUser] = useState<User>(saved?.currentUser || INITIAL_USERS[0]);
  const [customRoles, setCustomRoles] = useState<CustomRole[]>(saved?.customRoles || INITIAL_CUSTOM_ROLES);
  const [customers, setCustomers] = useState<Customer[]>(saved?.customers || INITIAL_CUSTOMERS);
  const [employees, setEmployees] = useState<Employee[]>(saved?.employees || INITIAL_EMPLOYEES);
  const [projects, setProjects] = useState<Project[]>(saved?.projects || INITIAL_PROJECTS);
  const [milestones, setMilestones] = useState<Milestone[]>(saved?.milestones || INITIAL_MILESTONES);
  const [tasks, setTasks] = useState<Task[]>(saved?.tasks || INITIAL_TASKS);
  const [designs, setDesigns] = useState<DesignItem[]>(saved?.designs || INITIAL_DESIGNS);
  const [siteReports, setSiteReports] = useState<DailySiteReport[]>(saved?.siteReports || INITIAL_SITE_REPORTS);
  const [materials, setMaterials] = useState<Material[]>(saved?.materials || INITIAL_MATERIALS);
  const [projectAllocations, setProjectAllocations] = useState<ProjectMaterialAllocation[]>(saved?.projectAllocations || INITIAL_PROJECT_ALLOCATIONS);
  const [materialRequests, setMaterialRequests] = useState<MaterialRequest[]>(saved?.materialRequests || INITIAL_MATERIAL_REQUESTS);
  const [suppliers, setSuppliers] = useState<Supplier[]>(saved?.suppliers || INITIAL_SUPPLIERS);
  const [expenses, setExpenses] = useState<Expense[]>(saved?.expenses || INITIAL_EXPENSES);
  const [invoices, setInvoices] = useState<Invoice[]>(saved?.invoices || INITIAL_INVOICES);
  const [payments, setPayments] = useState<PaymentReceipt[]>(saved?.payments || INITIAL_PAYMENTS);
  const [documents, setDocuments] = useState<DocumentItem[]>(saved?.documents || INITIAL_DOCUMENTS);
  const [notifications, setNotifications] = useState<AppNotification[]>(saved?.notifications || INITIAL_NOTIFICATIONS);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(saved?.activityLogs || INITIAL_ACTIVITY_LOGS);
  const [websiteCMS, setWebsiteCMS] = useState<WebsiteCMS>(() => {
    if (!saved?.websiteCMS) return INITIAL_WEBSITE_CMS;
    return {
      ...INITIAL_WEBSITE_CMS,
      ...saved.websiteCMS,
      branding: {
        ...INITIAL_WEBSITE_CMS.branding,
        ...(saved.websiteCMS.branding || {}),
        accreditationText: (!saved.websiteCMS.branding?.accreditationText || saved.websiteCMS.branding?.accreditationText.includes('CA/2004/31890'))
          ? INITIAL_WEBSITE_CMS.branding.accreditationText
          : saved.websiteCMS.branding.accreditationText
      },
      hero: {
        ...INITIAL_WEBSITE_CMS.hero,
        ...(saved.websiteCMS.hero || {})
      },
      about: {
        ...INITIAL_WEBSITE_CMS.about,
        ...(saved.websiteCMS.about || {})
      },
      contactInfo: {
        ...INITIAL_WEBSITE_CMS.contactInfo,
        ...(saved.websiteCMS.contactInfo || {}),
        registrationNumber: (!saved.websiteCMS.contactInfo?.registrationNumber || saved.websiteCMS.contactInfo?.registrationNumber.includes('CA/2004/31890'))
          ? INITIAL_WEBSITE_CMS.contactInfo.registrationNumber
          : saved.websiteCMS.contactInfo.registrationNumber
      },
      footer: {
        ...INITIAL_WEBSITE_CMS.footer,
        ...(saved.websiteCMS.footer || {}),
        registrationNote: (!saved.websiteCMS.footer?.registrationNote || saved.websiteCMS.footer?.registrationNote.includes('CA/2004/31890'))
          ? INITIAL_WEBSITE_CMS.footer.registrationNote
          : saved.websiteCMS.footer.registrationNote
      },
      companyStats: {
        ...INITIAL_WEBSITE_CMS.companyStats,
        ...(saved.websiteCMS.companyStats || {})
      },
      socialLinks: {
        ...INITIAL_WEBSITE_CMS.socialLinks,
        ...(saved.websiteCMS.socialLinks || {})
      },
      backgroundAudio: (() => {
        const bg = {
          ...INITIAL_WEBSITE_CMS.backgroundAudio,
          ...(saved.websiteCMS.backgroundAudio || {})
        };
        if (!bg.url || bg.url.includes('pixabay.com')) {
          bg.url = '/audio/ambient.mp3';
        }
        return bg;
      })(),
      services: (() => {
        const existing: any[] = saved.websiteCMS?.services || [];
        const hasNewServices = existing.some(s => s.slug === 'residential-interiors' || s.title?.toLowerCase().includes('residential interiors'));
        if (!hasNewServices) {
          return INITIAL_WEBSITE_CMS.services;
        }
        return existing.map((s: any) => ({
          ...s,
          slug: s.slug || s.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || s.id
        }));
      })()
    };
  });
  const [contactInquiries, setContactInquiries] = useState<ContactInquiry[]>(saved?.contactInquiries || INITIAL_CONTACT_INQUIRIES);
  const [demoStep, setDemoStep] = useState<number>(1);

  // Theme State (Dark / Light) with localStorage persistence
  const [theme, setThemeState] = useState<'light' | 'dark'>(() => {
    try {
      const savedTheme = localStorage.getItem('archistudio_theme');
      if (savedTheme === 'dark') return 'dark';
      if (savedTheme === 'light') return 'light';
    } catch {}
    return 'light';
  });

  useEffect(() => {
    try {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.setAttribute('data-theme', 'light');
      }
      localStorage.setItem('archistudio_theme', theme);
    } catch {}
  }, [theme]);

  const toggleTheme = () => {
    setThemeState(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (newTheme: 'light' | 'dark') => {
    setThemeState(newTheme);
  };

  // Online Server Sync: Fetch published CMS and visitor inquiries from server API
  useEffect(() => {
    let isMounted = true;

    // 1. Fetch live published CMS from online server
    fetch('/api/cms.php')
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (!isMounted || !data) return;
        if (data && data.branding && data.hero) {
          setWebsiteCMS(prev => ({
            ...prev,
            ...data,
            branding: { ...prev.branding, ...data.branding },
            hero: { ...prev.hero, ...data.hero },
            about: { ...prev.about, ...data.about },
            contactInfo: { ...prev.contactInfo, ...data.contactInfo },
            footer: { ...prev.footer, ...data.footer },
            companyStats: { ...prev.companyStats, ...data.companyStats },
            services: data.services || prev.services,
            portfolio: data.portfolio || prev.portfolio,
            processSteps: data.processSteps || prev.processSteps,
            teamMembers: data.teamMembers || prev.teamMembers,
            pressHonors: data.pressHonors || prev.pressHonors,
            articles: data.articles || prev.articles,
            testimonials: data.testimonials || prev.testimonials
          }));
        }
      })
      .catch(() => {
        // Fallback to local storage when offline or running local dev
      });

    // 2. Fetch all visitor contact submissions from online database
    fetch('/api/inquiries.php')
      .then(res => (res.ok ? res.json() : null))
      .then(json => {
        if (!isMounted || !json) return;
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          setContactInquiries(json.data);
        }
      })
      .catch(() => {
        // Fallback to local storage when offline or running local dev
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Auto-sync to localStorage
  useEffect(() => {
    const stateToSave = {
      currentUser,
      users,
      tenants,
      currentTenant,
      customRoles,
      customers,
      employees,
      projects,
      milestones,
      tasks,
      designs,
      siteReports,
      materials,
      projectAllocations,
      materialRequests,
      suppliers,
      expenses,
      invoices,
      payments,
      documents,
      notifications,
      activityLogs,
      websiteCMS,
      contactInquiries
    };
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [
    currentUser,
    users,
    tenants,
    currentTenant,
    customRoles,
    customers,
    employees,
    projects,
    milestones,
    tasks,
    designs,
    siteReports,
    materials,
    projectAllocations,
    materialRequests,
    suppliers,
    expenses,
    invoices,
    payments,
    documents,
    notifications,
    activityLogs,
    websiteCMS,
    contactInquiries
  ]);

  const logActivity = (
    action: string,
    entityType: ActivityLog['entityType'],
    entityId: string,
    details: string,
    projectId?: string,
    projectName?: string
  ) => {
    const newLog: ActivityLog = {
      id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role.toUpperCase(),
      action,
      entityType,
      entityId,
      projectId,
      projectName,
      details,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setActivityLogs(prev => [newLog, ...prev]);
  };

  const addNotification = (title: string, message: string, type: AppNotification['type'], link?: string) => {
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      read: false,
      createdAt: 'Just now',
      link,
      targetRole: 'all'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const switchUser = (userId: string) => {
    const found = users.find(u => u.id === userId);
    if (found) setCurrentUser(found);
  };

  const switchRole = (role: UserRole) => {
    const found = users.find(u => u.role === role);
    if (found) {
      setCurrentUser(found);
    } else {
      setCurrentUser(prev => ({ ...prev, role }));
    }
  };

  // SaaS Multi-Tenant Platform Methods (SuperAdmin)
  const addTenant = (tenantData: Omit<TenantCompany, 'id' | 'createdAt' | 'projectsCount' | 'staffCount' | 'storageUsedGB'>): TenantCompany => {
    const newId = `tenant-${Date.now()}`;
    const newTenant: TenantCompany = {
      ...tenantData,
      id: newId,
      createdAt: new Date().toISOString().split('T')[0],
      projectsCount: 0,
      staffCount: 1,
      storageUsedGB: 0.1,
      isCurrentTenant: false
    };

    // Register User with role 'admin' for Company Owner so they can log in
    const newOwnerUser: User = {
      id: `usr-owner-${Date.now()}`,
      name: newTenant.ownerName,
      email: newTenant.ownerEmail,
      role: 'admin',
      designation: `Owner & Principal Architect · ${newTenant.companyName}`,
      department: 'Executive Leadership',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      phone: newTenant.ownerPhone
    };

    setUsers(prev => [newOwnerUser, ...prev]);
    setTenants(prev => [newTenant, ...prev]);

    logActivity(
      `SaaS Provisioning: Created Company Owner Login for ${newTenant.companyName}`,
      'Role',
      newId,
      `Owner: ${newTenant.ownerName} (${newTenant.ownerEmail}), Plan: ${newTenant.plan}, Status: ${newTenant.status}`
    );

    addNotification(
      'SaaS Tenant Provisioned',
      `Login created for ${newTenant.ownerName} (${newTenant.companyName}).`,
      'system',
      '/superadmin'
    );

    return newTenant;
  };

  const updateTenantStatus = (tenantId: string, status: TenantStatus) => {
    setTenants(prev => prev.map(t => t.id === tenantId ? { ...t, status } : t));
    setCurrentTenant(prev => (prev.id === tenantId ? { ...prev, status } : prev));

    logActivity(
      `SaaS Website Status Changed: ${status.toUpperCase()}`,
      'Role',
      tenantId,
      `Tenant ID ${tenantId} status updated to ${status}`
    );

    addNotification(
      'Tenant Status Updated',
      `Website/ERP access set to ${status.toUpperCase()} for tenant ${tenantId}.`,
      'system',
      '/superadmin'
    );
  };

  const updateTenant = (tenantId: string, updates: Partial<TenantCompany>) => {
    setTenants(prev => prev.map(t => t.id === tenantId ? { ...t, ...updates } : t));
    setCurrentTenant(prev => (prev.id === tenantId ? { ...prev, ...updates } : prev));
  };

  const deleteTenant = (tenantId: string) => {
    setTenants(prev => prev.filter(t => t.id !== tenantId));
    if (currentTenant.id === tenantId) {
      const remaining = tenants.filter(t => t.id !== tenantId);
      if (remaining.length > 0) setCurrentTenant(remaining[0]);
    }
  };

  const switchCurrentTenant = (tenantId: string) => {
    const found = tenants.find(t => t.id === tenantId);
    if (found) {
      setTenants(prev => prev.map(t => ({ ...t, isCurrentTenant: t.id === tenantId })));
      setCurrentTenant({ ...found, isCurrentTenant: true });
      logActivity(
        `Switched Current SaaS Tenant to ${found.companyName}`,
        'Role',
        tenantId,
        `Active tenant is now ${found.companyName}`
      );
    }
  };

  // Customers
  const addCustomer = (custData: Omit<Customer, 'id' | 'customerCode' | 'totalProjectValue' | 'totalPayments' | 'outstandingBalance' | 'assignedProjectIds'> & { assignedProjectIds?: string[] }): Customer => {
    const newId = `cust-${customers.length + 1}`;
    const newCode = `CUST-2026-${String(customers.length + 1).padStart(2, '0')}`;
    const newCust: Customer = {
      ...custData,
      id: newId,
      customerCode: newCode,
      totalProjectValue: 0,
      totalPayments: 0,
      outstandingBalance: 0,
      assignedProjectIds: []
    };
    setCustomers(prev => [newCust, ...prev]);
    logActivity('Added Customer', 'Customer', newId, `Registered customer ${newCust.fullName}`);
    addNotification('New Customer Registered', `${newCust.fullName} was added to the CRM.`, 'project', `/admin/customers`);
    return newCust;
  };

  // Contact Form Inquiries Handlers
  const addContactInquiry = (inqData: Omit<ContactInquiry, 'id' | 'submittedAt' | 'status'> & { status?: ContactInquiry['status'] }): ContactInquiry => {
    const newInquiry: ContactInquiry = {
      ...inqData,
      id: `inq-${Date.now()}`,
      status: inqData.status || 'New',
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }) + ', ' + new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      })
    };
    setContactInquiries(prev => [newInquiry, ...prev]);

    // Dispatch to online server database
    fetch('/api/inquiries.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newInquiry)
    }).catch(err => console.warn('Could not sync inquiry to server API', err));

    logActivity(
      'New Website Inquiry Received',
      'Customer',
      newInquiry.id,
      `From: ${newInquiry.fullName} (${newInquiry.phone}, ${newInquiry.city}) - Source: ${newInquiry.source}`
    );
    addNotification(
      'New Website Contact Form Submission',
      `${newInquiry.fullName} sent an inquiry for ${newInquiry.city} (${newInquiry.budget || 'Commission'}).`,
      'project',
      '/website-admin'
    );
    return newInquiry;
  };

  const updateContactInquiryStatus = (id: string, status: ContactInquiry['status']) => {
    setContactInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status } : inq));

    // Update on online server database
    fetch('/api/inquiries.php', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status })
    }).catch(err => console.warn('Could not sync inquiry status to server API', err));

    logActivity('Updated Inquiry Status', 'Customer', id, `Status updated to ${status}`);
  };

  const deleteContactInquiry = (id: string) => {
    setContactInquiries(prev => prev.filter(inq => inq.id !== id));

    // Delete from online server database
    fetch(`/api/inquiries.php?id=${encodeURIComponent(id)}`, {
      method: 'DELETE'
    }).catch(err => console.warn('Could not delete inquiry from server API', err));

    logActivity('Deleted Contact Inquiry', 'Customer', id, `Removed inquiry record`);
  };

  // Projects
  const addProject = (projData: Partial<Project>): Project => {
    const count = projects.length + 1;
    const projectCode = projData.projectCode || `PRJ-2026-${String(count).padStart(3, '0')}`;
    const newProj: Project = {
      id: projectCode,
      projectCode,
      name: projData.name || 'Untitled Architectural Project',
      category: projData.category || 'Residential',
      projectType: projData.projectType || 'Architecture & Interior Design',
      customerId: projData.customerId || (customers[0]?.id || 'cust-1'),
      customerName: projData.customerName || (customers[0]?.fullName || 'Client'),
      description: projData.description || 'Architectural project description.',
      coverImage: projData.coverImage || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      location: projData.location || 'Hyderabad, India',
      siteAddress: projData.siteAddress || 'Site Location Address',
      startDate: projData.startDate || new Date().toISOString().substring(0, 10),
      expectedCompletionDate: projData.expectedCompletionDate || '2026-12-31',
      priority: projData.priority || 'High',
      status: projData.status || 'Planning',
      completionPercentage: projData.completionPercentage || 0,
      finance: projData.finance || {
        totalBudget: 24500000,
        architectureCost: 2800000,
        interiorCost: 7200000,
        constructionCost: 9500000,
        materialBudget: 3500000,
        laborBudget: 1500000,
        otherExpenses: 0,
        advancePayment: 5000000,
        amountReceived: 5000000,
        remainingAmount: 19500000,
        materialExpenseActual: 0,
        laborExpenseActual: 0,
        otherExpenseActual: 0
      },
      assignedTeam: projData.assignedTeam || {
        projectManagerId: 'usr-2',
        leadArchitectId: 'usr-3',
        supervisorId: 'usr-4',
        accountantId: 'usr-5',
        teamMemberIds: ['emp-2', 'emp-3', 'emp-4', 'emp-5']
      },
      trackingToken: projectCode,
      trackingLinkActive: true,
      createdAt: new Date().toISOString().substring(0, 10),
      updatedAt: new Date().toISOString().substring(0, 10)
    };

    setProjects(prev => [newProj, ...prev]);

    // Also link customer
    setCustomers(prev => prev.map(c => c.id === newProj.customerId ? {
      ...c,
      assignedProjectIds: [...(c.assignedProjectIds || []), newProj.id],
      totalProjectValue: c.totalProjectValue + newProj.finance.totalBudget,
      outstandingBalance: c.outstandingBalance + (newProj.finance.totalBudget - newProj.finance.amountReceived)
    } : c));

    // Create 4 initial milestones for the new project
    const autoMilestones: Milestone[] = [
      { id: `ms-${Date.now()}-1`, projectId: newProj.id, title: 'Topographical Survey & Client Brief', description: 'Site survey and spatial zoning requirements', targetDate: '2026-01-15', status: 'Completed', order: 1, completionPercentage: 100 },
      { id: `ms-${Date.now()}-2`, projectId: newProj.id, title: 'Concept 2D Floor Plan & 3D Renders', description: 'Design development and customer approvals', targetDate: '2026-03-01', status: 'In Progress', order: 2, completionPercentage: 50 },
      { id: `ms-${Date.now()}-3`, projectId: newProj.id, title: 'Civil Construction & RCC Structural Shell', description: 'Foundation and superstructure casting', targetDate: '2026-08-30', status: 'Pending', order: 3, completionPercentage: 0 },
      { id: `ms-${Date.now()}-4`, projectId: newProj.id, title: 'Interior Joinery & Final Handover', description: 'Finishes, fixtures, snagging, and key handover', targetDate: '2026-12-20', status: 'Pending', order: 4, completionPercentage: 0 }
    ];
    setMilestones(prev => [...prev, ...autoMilestones]);

    logActivity('Created Project', 'Project', newProj.id, `Created project "${newProj.name}" with budget ₹${(newProj.finance.totalBudget / 100000).toFixed(1)} Lakhs`, newProj.id, newProj.name);
    addNotification('Project Created', `Project "${newProj.name}" created successfully.`, 'project', `/admin/projects/${newProj.id}`);

    return newProj;
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString().substring(0, 10) } : p));
    logActivity('Updated Project', 'Project', id, `Updated project parameters`, id);
  };

  const deleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    logActivity('Deleted Project', 'Project', id, `Archived and removed project ${id}`, id);
  };

  // Milestones
  const addMilestone = (ms: Partial<Milestone>) => {
    const newMs: Milestone = {
      id: `ms-${Date.now()}`,
      projectId: ms.projectId || 'PRJ-2026-001',
      title: ms.title || 'New Milestone',
      description: ms.description || '',
      targetDate: ms.targetDate || '2026-12-31',
      status: ms.status || 'Pending',
      order: ms.order || (milestones.length + 1),
      completionPercentage: ms.completionPercentage || 0
    };
    setMilestones(prev => [...prev, newMs]);
    logActivity('Created Milestone', 'Project', newMs.id, `Created milestone "${newMs.title}"`, newMs.projectId);
  };

  const updateMilestone = (id: string, updates: Partial<Milestone>) => {
    setMilestones(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  // Tasks
  const addTask = (taskData: Partial<Task>) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      projectId: taskData.projectId || 'PRJ-2026-001',
      projectName: taskData.projectName || 'Modern Luxury Villa',
      milestoneId: taskData.milestoneId,
      milestoneTitle: taskData.milestoneTitle,
      title: taskData.title || 'New Task',
      description: taskData.description || '',
      assignedToId: taskData.assignedToId || 'emp-4',
      assignedToName: taskData.assignedToName || 'Rajesh Kumar',
      assignedToAvatar: taskData.assignedToAvatar || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      assignedDepartment: taskData.assignedDepartment || 'Construction',
      startDate: taskData.startDate || new Date().toISOString().substring(0, 10),
      dueDate: taskData.dueDate || '2026-12-31',
      priority: taskData.priority || 'Medium',
      status: taskData.status || 'Pending',
      completionPercentage: taskData.completionPercentage || 0,
      comments: [],
      createdAt: new Date().toISOString().substring(0, 10)
    };
    setTasks(prev => [newTask, ...prev]);
    logActivity('Created Task', 'Task', newTask.id, `Created task "${newTask.title}" assigned to ${newTask.assignedToName}`, newTask.projectId, newTask.projectName);
    addNotification('New Task Assigned', `Assigned task "${newTask.title}"`, 'task', `/admin/tasks`);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
    logActivity('Updated Task', 'Task', id, `Updated task status/progress`);
  };

  // Employees
  const addEmployee = (empData: Partial<Employee>) => {
    const newEmp: Employee = {
      id: `emp-${Date.now()}`,
      employeeCode: `EMP-${String(employees.length + 1).padStart(2, '0')}`,
      fullName: empData.fullName || 'New Staff Member',
      profilePhoto: empData.profilePhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      mobileNumber: empData.mobileNumber || '+91 98000 00000',
      email: empData.email || 'employee@apexstudio.in',
      address: empData.address || 'India',
      department: empData.department || 'Architecture',
      designation: empData.designation || 'Architectural Designer',
      skills: empData.skills || ['AutoCAD', 'SketchUp'],
      joiningDate: empData.joiningDate || new Date().toISOString().substring(0, 10),
      salary: empData.salary || 120000,
      employmentStatus: 'Full Time',
      assignedProjectIds: empData.assignedProjectIds || [],
      assignedTaskIds: [],
      attendanceRate: 98,
      performanceScore: 4.8
    };
    setEmployees(prev => [...prev, newEmp]);
    logActivity('Added Employee', 'Employee' as any, newEmp.id, `Onboarded employee ${newEmp.fullName} (${newEmp.designation})`);
  };

  const updateEmployee = (id: string, updates: Partial<Employee>) => {
    setEmployees(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  };

  // Materials & Requests
  const addMaterial = (mat: Partial<Material>) => {
    const newMat: Material = {
      id: `mat-${Date.now()}`,
      materialCode: `MAT-${mat.category?.substring(0, 3).toUpperCase()}-${String(materials.length + 1).padStart(2, '0')}`,
      name: mat.name || 'New Material',
      category: mat.category || 'Other Materials',
      description: mat.description || '',
      imageUrl: mat.imageUrl || 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&q=80',
      unit: mat.unit || 'Units',
      supplierId: mat.supplierId || 'sup-1',
      supplierName: mat.supplierName || 'Deccan Infra',
      purchasePrice: mat.purchasePrice || 1000,
      stockQuantity: mat.stockQuantity || 50,
      minimumStock: mat.minimumStock || 10,
      warehouseLocation: mat.warehouseLocation || 'Central Warehouse',
      customerVisible: mat.customerVisible ?? true,
      qualityBrandName: mat.qualityBrandName || mat.name
    };
    setMaterials(prev => [...prev, newMat]);
    logActivity('Added Material', 'Material', newMat.id, `Cataloged material "${newMat.name}"`);
  };

  const updateMaterial = (id: string, updates: Partial<Material>) => {
    setMaterials(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  const createMaterialRequest = (req: Partial<MaterialRequest>) => {
    const newReq: MaterialRequest = {
      id: `mr-${Date.now()}`,
      projectId: req.projectId || 'PRJ-2026-001',
      projectName: req.projectName || 'Modern Luxury Villa',
      materialId: req.materialId || 'mat-1',
      materialName: req.materialName || 'UltraTech Super Cement',
      quantityRequested: req.quantityRequested || 50,
      unit: req.unit || 'Bags',
      requestedById: currentUser.id,
      requestedByName: `${currentUser.name} (${currentUser.role})`,
      requestDate: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Pending',
      urgency: req.urgency || 'Standard',
      notes: req.notes
    };
    setMaterialRequests(prev => [newReq, ...prev]);
    logActivity('Requested Material', 'Material', newReq.id, `Requested ${newReq.quantityRequested} ${newReq.unit} of ${newReq.materialName}`, newReq.projectId, newReq.projectName);
    addNotification('New Material Request', `Site requested ${newReq.quantityRequested} ${newReq.unit} of ${newReq.materialName}`, 'material', `/admin/materials`);
  };

  const approveMaterialRequest = (id: string) => {
    setMaterialRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Approved', approvedById: currentUser.id } : r));
    const req = materialRequests.find(r => r.id === id);
    if (req) {
      // Deduct stock from warehouse
      setMaterials(prev => prev.map(m => m.id === req.materialId ? {
        ...m,
        stockQuantity: Math.max(0, m.stockQuantity - req.quantityRequested)
      } : m));

      // Update or create project allocation
      setProjectAllocations(prev => {
        const existing = prev.find(p => p.projectId === req.projectId && p.materialId === req.materialId);
        if (existing) {
          return prev.map(p => p.id === existing.id ? {
            ...p,
            allocatedQuantity: p.allocatedQuantity + req.quantityRequested,
            remainingQuantity: p.remainingQuantity + req.quantityRequested
          } : p);
        } else {
          return [...prev, {
            id: `pma-${Date.now()}`,
            projectId: req.projectId,
            materialId: req.materialId,
            materialName: req.materialName,
            category: 'Cement',
            allocatedQuantity: req.quantityRequested,
            usedQuantity: 0,
            remainingQuantity: req.quantityRequested,
            unit: req.unit,
            unitCost: 420,
            totalCost: req.quantityRequested * 420,
            brand: req.materialName,
            imageUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&q=80'
          }];
        }
      });

      logActivity('Approved Material Request', 'Material', id, `Approved request for ${req.quantityRequested} ${req.unit} of ${req.materialName}`, req.projectId, req.projectName);
      addNotification('Material Request Approved', `Material dispatch confirmed for ${req.projectName}`, 'material');
    }
  };

  const rejectMaterialRequest = (id: string) => {
    setMaterialRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Rejected' } : r));
    logActivity('Rejected Material Request', 'Material', id, `Rejected material request`);
  };

  // Expenses, Invoices & Payments
  const addExpense = (exp: Partial<Expense>) => {
    const newExp: Expense = {
      id: `exp-${Date.now()}`,
      projectId: exp.projectId || 'PRJ-2026-001',
      projectName: exp.projectName || 'Modern Luxury Villa',
      category: exp.category || 'Material',
      description: exp.description || 'Project expense',
      amount: exp.amount || 50000,
      vendorName: exp.vendorName || 'Vendor',
      expenseDate: exp.expenseDate || new Date().toISOString().substring(0, 10),
      paidVia: exp.paidVia || 'Bank Transfer',
      status: 'Approved',
      recordedById: currentUser.id,
      recordedByName: currentUser.name
    };
    setExpenses(prev => [newExp, ...prev]);

    // Update project actual expense
    setProjects(prev => prev.map(p => p.id === newExp.projectId ? {
      ...p,
      finance: {
        ...p.finance,
        materialExpenseActual: newExp.category === 'Material' ? p.finance.materialExpenseActual + newExp.amount : p.finance.materialExpenseActual,
        laborExpenseActual: newExp.category === 'Labor' ? p.finance.laborExpenseActual + newExp.amount : p.finance.laborExpenseActual,
        otherExpenseActual: (newExp.category !== 'Material' && newExp.category !== 'Labor') ? p.finance.otherExpenseActual + newExp.amount : p.finance.otherExpenseActual
      }
    } : p));

    logActivity('Logged Expense', 'Invoice', newExp.id, `Logged ${newExp.category} expense of ₹${newExp.amount.toLocaleString('en-IN')}`, newExp.projectId, newExp.projectName);
  };

  const createInvoice = (inv: Partial<Invoice>): Invoice => {
    const items = inv.items || [
      { id: 'i-1', description: 'Milestone Progress Billing', quantity: 1, unitPrice: inv.subtotal || 4500000, total: inv.subtotal || 4500000 }
    ];
    const subtotal = inv.subtotal || items.reduce((acc, curr) => acc + curr.total, 0);
    const taxRatePercent = inv.taxRatePercent || 18;
    const taxAmount = Math.round((subtotal * taxRatePercent) / 100);
    const totalAmount = subtotal + taxAmount;

    const newInv: Invoice = {
      id: `inv-${Date.now()}`,
      invoiceNumber: `INV-2026-${String(invoices.length + 10).padStart(3, '0')}`,
      projectId: inv.projectId || 'PRJ-2026-001',
      projectName: inv.projectName || 'Modern Luxury Villa',
      customerId: inv.customerId || 'cust-1',
      customerName: inv.customerName || 'Dr. Arvind & Neha Kapoor',
      issueDate: inv.issueDate || new Date().toISOString().substring(0, 10),
      dueDate: inv.dueDate || '2026-12-15',
      items,
      subtotal,
      taxRatePercent,
      taxAmount,
      totalAmount,
      amountPaid: 0,
      balanceDue: totalAmount,
      status: 'Sent',
      notes: inv.notes || 'Payment due within 15 days of invoice date.'
    };
    setInvoices(prev => [newInv, ...prev]);
    logActivity('Created Invoice', 'Invoice', newInv.id, `Generated invoice ${newInv.invoiceNumber} for ₹${totalAmount.toLocaleString('en-IN')}`, newInv.projectId, newInv.projectName);
    addNotification('Invoice Generated', `Invoice ${newInv.invoiceNumber} generated for ${newInv.customerName}`, 'payment', `/admin/invoices`);
    return newInv;
  };

  const recordPayment = (paymentData: Partial<PaymentReceipt>) => {
    const amount = paymentData.amount || 1000000;
    const newPayment: PaymentReceipt = {
      id: `pay-${Date.now()}`,
      receiptNumber: `REC-2026-${String(payments.length + 10).padStart(3, '0')}`,
      invoiceId: paymentData.invoiceId || invoices[0]?.id || 'inv-01',
      projectId: paymentData.projectId || 'PRJ-2026-001',
      projectName: paymentData.projectName || 'Modern Luxury Villa',
      customerId: paymentData.customerId || 'cust-1',
      customerName: paymentData.customerName || 'Dr. Arvind & Neha Kapoor',
      amount,
      paymentDate: paymentData.paymentDate || new Date().toISOString().substring(0, 10),
      paymentMode: paymentData.paymentMode || 'NEFT/RTGS',
      transactionRef: paymentData.transactionRef || `TXN${Date.now()}`,
      status: 'Cleared'
    };
    setPayments(prev => [newPayment, ...prev]);

    // Update invoice
    setInvoices(prev => prev.map(inv => {
      if (inv.id === newPayment.invoiceId) {
        const newPaid = inv.amountPaid + amount;
        const newBalance = Math.max(0, inv.totalAmount - newPaid);
        return {
          ...inv,
          amountPaid: newPaid,
          balanceDue: newBalance,
          status: newBalance <= 0 ? 'Paid' : 'Partially Paid'
        };
      }
      return inv;
    }));

    // Update project finance
    setProjects(prev => prev.map(p => {
      if (p.id === newPayment.projectId) {
        const newReceived = p.finance.amountReceived + amount;
        const newRemaining = Math.max(0, p.finance.totalBudget - newReceived);
        return {
          ...p,
          finance: {
            ...p.finance,
            amountReceived: newReceived,
            remainingAmount: newRemaining
          }
        };
      }
      return p;
    }));

    // Update customer payments
    setCustomers(prev => prev.map(c => {
      if (c.id === newPayment.customerId) {
        const newPaid = c.totalPayments + amount;
        const newOutstanding = Math.max(0, c.totalProjectValue - newPaid);
        return {
          ...c,
          totalPayments: newPaid,
          outstandingBalance: newOutstanding
        };
      }
      return c;
    }));

    logActivity('Recorded Payment', 'Invoice', newPayment.id, `Recorded payment receipt of ₹${amount.toLocaleString('en-IN')} via ${newPayment.paymentMode}`, newPayment.projectId, newPayment.projectName);
    addNotification('Payment Cleared', `Received ₹${amount.toLocaleString('en-IN')} from ${newPayment.customerName}`, 'payment');
  };

  // Designs & Approvals
  const uploadDesign = (design: Partial<DesignItem>) => {
    const newDes: DesignItem = {
      id: `des-${Date.now()}`,
      projectId: design.projectId || 'PRJ-2026-001',
      title: design.title || 'Architectural Design Plan',
      category: design.category || '2D Floor Plan',
      description: design.description || '',
      version: design.version || 'v1.0',
      uploadedById: currentUser.id,
      uploadedByName: currentUser.name,
      submissionDate: new Date().toISOString().substring(0, 10),
      imageUrl: design.imageUrl || 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      approvalDeadline: design.approvalDeadline || '2026-12-15',
      approvalStatus: 'Pending',
      locked: false,
      annotations: [],
      revisionHistory: []
    };
    setDesigns(prev => [newDes, ...prev]);
    logActivity('Uploaded Design', 'Design', newDes.id, `Uploaded ${newDes.title} (${newDes.version}) for customer review`, newDes.projectId);
    addNotification('Design Uploaded', `${newDes.title} (${newDes.version}) ready for customer approval.`, 'approval', `/admin/projects/${newDes.projectId}`);
  };

  const submitCustomerDecision = (designId: string, decision: ApprovalStatus, comment: string) => {
    const now = new Date().toISOString().replace('T', ' ').substring(0, 16);
    setDesigns(prev => prev.map(d => {
      if (d.id === designId) {
        const isApproved = decision === 'Approved';
        const updatedHistory = [
          ...d.revisionHistory,
          {
            version: d.version,
            date: now,
            status: decision,
            notes: comment,
            imageUrl: d.imageUrl
          }
        ];
        return {
          ...d,
          approvalStatus: decision,
          locked: isApproved, // Lock on approval!
          customerDecisionComment: comment,
          customerDecisionDate: now,
          revisionHistory: updatedHistory
        };
      }
      return d;
    }));

    const found = designs.find(d => d.id === designId);
    logActivity(`Customer ${decision} Design`, 'Design', designId, `Customer decision: ${decision}. Comment: "${comment}"`, found?.projectId);
    addNotification(`Design ${decision}`, `Customer ${decision.toLowerCase()} design "${found?.title}".`, 'approval');
  };

  // Daily Site Reports
  const addDailySiteReport = (reportData: Partial<DailySiteReport>) => {
    const newReport: DailySiteReport = {
      id: `sr-${Date.now()}`,
      projectId: reportData.projectId || 'PRJ-2026-001',
      projectName: reportData.projectName || 'Modern Luxury Villa',
      date: reportData.date || new Date().toISOString().substring(0, 10),
      weatherCondition: reportData.weatherCondition || 'Sunny & Clear',
      supervisorId: currentUser.id,
      supervisorName: currentUser.name,
      laborAttendance: reportData.laborAttendance || [
        { category: 'Masons', count: 6 },
        { category: 'Carpenters', count: 4 },
        { category: 'Electricians', count: 3 },
        { category: 'General Helpers', count: 8 }
      ],
      workCompletedToday: reportData.workCompletedToday || 'Site progress work logged.',
      workPlannedTomorrow: reportData.workPlannedTomorrow || 'Next phase execution planned.',
      siteIssues: reportData.siteIssues || 'None observed.',
      safetyObservations: reportData.safetyObservations || 'All PPE and safety barricades strictly verified.',
      materialConsumed: reportData.materialConsumed || [],
      sitePhotos: reportData.sitePhotos || [
        { url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80', caption: 'Daily site progress update photo' }
      ],
      supervisorApproved: true,
      completionProgressIncrement: reportData.completionProgressIncrement || 1,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setSiteReports(prev => [newReport, ...prev]);

    // Increment project completion % if specified
    if (newReport.completionProgressIncrement) {
      setProjects(prev => prev.map(p => p.id === newReport.projectId ? {
        ...p,
        completionPercentage: Math.min(100, p.completionPercentage + (newReport.completionProgressIncrement || 1))
      } : p));
    }

    logActivity('Submitted Site Report', 'SiteReport', newReport.id, `Daily site progress report submitted with ${newReport.sitePhotos.length} site photos`, newReport.projectId, newReport.projectName);
    addNotification('Daily Site Report Logged', `Supervisor submitted daily update for ${newReport.projectName}.`, 'site', `/admin/site-reports`);
  };

  // Documents & Suppliers
  const addDocument = (doc: Partial<DocumentItem>) => {
    const newDoc: DocumentItem = {
      id: `doc-${Date.now()}`,
      projectId: doc.projectId || 'PRJ-2026-001',
      projectName: doc.projectName || 'Modern Luxury Villa',
      title: doc.title || 'Architectural Specification.pdf',
      category: doc.category || 'Agreements',
      version: doc.version || 'v1.0',
      fileSize: doc.fileSize || '3.5 MB',
      fileType: doc.fileType || 'PDF',
      uploadedById: currentUser.id,
      uploadedByName: currentUser.name,
      uploadedDate: new Date().toISOString().substring(0, 10),
      downloadUrl: '#',
      customerAccessible: doc.customerAccessible ?? true
    };
    setDocuments(prev => [newDoc, ...prev]);
    logActivity('Uploaded Document', 'Project', newDoc.id, `Uploaded document "${newDoc.title}"`, newDoc.projectId);
  };

  const addSupplier = (sup: Partial<Supplier>) => {
    const newSup: Supplier = {
      id: `sup-${Date.now()}`,
      supplierCode: `SUP-${String(suppliers.length + 1).padStart(2, '0')}`,
      supplierName: sup.supplierName || 'New Supplier',
      companyName: sup.companyName || 'Supplier Ltd',
      contactNumber: sup.contactNumber || '+91 98000 00000',
      email: sup.email || 'info@supplier.com',
      address: sup.address || 'India',
      gstNumber: sup.gstNumber || '36AABCD1234E1Z8',
      suppliedMaterials: sup.suppliedMaterials || ['Building Materials'],
      totalPurchaseAmount: 0,
      outstandingBalance: 0,
      rating: 4.8
    };
    setSuppliers(prev => [...prev, newSup]);
    logActivity('Added Supplier', 'Material', newSup.id, `Registered vendor "${newSup.supplierName}"`);
  };

  const addCustomRole = (role: CustomRole) => {
    setCustomRoles(prev => [...prev, role]);
    logActivity('Created Custom Role', 'Role', role.id, `Configured custom role "${role.name}" with independent permissions`);
    addNotification('Custom Role Created', `Role "${role.name}" added to RBAC matrix.`, 'system', `/admin/roles`);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Website CMS
  const updateWebsiteCMS = (cms: WebsiteCMS) => {
    setWebsiteCMS(cms);

    // Sync draft updates to online server database
    fetch('/api/cms.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cms)
    }).catch(err => console.warn('Could not sync CMS to server API', err));
  };

  const publishWebsiteCMS = () => {
    const updated = {
      ...websiteCMS,
      lastPublishedAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setWebsiteCMS(updated);

    // Sync live published CMS to online server database
    fetch('/api/cms.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    }).catch(err => console.warn('Could not sync published CMS to server API', err));

    logActivity('Published Website Content', 'Project', 'cms-live', `Admin published website content updates to live public portal`);
    addNotification('Website Content Published', `Live company website has been updated and published.`, 'system', '/');
  };

  // Tracking tokens
  const generateTrackingToken = (projectId: string): string => {
    const token = `${projectId}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    setProjects(prev => prev.map(p => p.id === projectId ? {
      ...p,
      trackingToken: token,
      trackingLinkActive: true
    } : p));
    logActivity('Generated Tracking Link', 'Project', projectId, `Generated customer portal tracking token ${token}`, projectId);
    return token;
  };

  const revokeTrackingToken = (projectId: string) => {
    setProjects(prev => prev.map(p => p.id === projectId ? {
      ...p,
      trackingLinkActive: false
    } : p));
    logActivity('Revoked Tracking Link', 'Project', projectId, `Deactivated tracking token for security`, projectId);
  };

  // Reset to original mock state
  const resetAllData = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setCurrentUser(INITIAL_USERS[0]);
    setCustomRoles(INITIAL_CUSTOM_ROLES);
    setCustomers(INITIAL_CUSTOMERS);
    setEmployees(INITIAL_EMPLOYEES);
    setProjects(INITIAL_PROJECTS);
    setMilestones(INITIAL_MILESTONES);
    setTasks(INITIAL_TASKS);
    setDesigns(INITIAL_DESIGNS);
    setSiteReports(INITIAL_SITE_REPORTS);
    setMaterials(INITIAL_MATERIALS);
    setContactInquiries(INITIAL_CONTACT_INQUIRIES);
    setProjectAllocations(INITIAL_PROJECT_ALLOCATIONS);
    setMaterialRequests(INITIAL_MATERIAL_REQUESTS);
    setSuppliers(INITIAL_SUPPLIERS);
    setExpenses(INITIAL_EXPENSES);
    setInvoices(INITIAL_INVOICES);
    setPayments(INITIAL_PAYMENTS);
    setDocuments(INITIAL_DOCUMENTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setActivityLogs(INITIAL_ACTIVITY_LOGS);
    setWebsiteCMS(INITIAL_WEBSITE_CMS);
    setDemoStep(1);
  };

  // Guided Demo Tour Runner for Steps 1 through 17
  const runDemoStep = (stepNumber: number) => {
    setDemoStep(stepNumber);
    switch (stepNumber) {
      case 1: {
        // Step 1: Admin creates customer "Dr. Arvind & Neha Kapoor" (or verify exists)
        const existing = customers.find(c => c.fullName.includes('Kapoor'));
        if (!existing) {
          addCustomer({
            fullName: 'Dr. Arvind & Neha Kapoor',
            companyName: 'Kapoor Diagnostic & Care Group',
            mobileNumber: '+91 98200 88214',
            email: 'arvind.kapoor@kapoorgroup.com',
            address: 'Plot 44, Road No. 36, Jubilee Hills, Hyderabad',
            customerRequirements: 'Contemporary 5BHK luxury cantilever villa with Italian marble and plunge pool.',
            status: 'Active',
            inquiryDate: '2026-11-16',
            profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
          });
        }
        break;
      }
      case 2:
      case 3:
      case 4: {
        // Step 2, 3, 4: Admin creates "Modern Luxury Villa" with budget, location, and assigns PM, Architect, Supervisor, Accountant
        const p = projects.find(pr => pr.id === 'PRJ-2026-001');
        if (!p) {
          addProject({
            projectCode: 'PRJ-2026-001',
            name: 'Modern Luxury Villa',
            category: 'Villa',
            location: 'Jubilee Hills, Hyderabad',
            finance: {
              totalBudget: 24500000,
              architectureCost: 2800000,
              interiorCost: 7200000,
              constructionCost: 9500000,
              materialBudget: 3500000,
              laborBudget: 1500000,
              otherExpenses: 0,
              advancePayment: 5000000,
              amountReceived: 16500000,
              remainingAmount: 8000000,
              materialExpenseActual: 3120000,
              laborExpenseActual: 1350000,
              otherExpenseActual: 210000
            },
            assignedTeam: {
              projectManagerId: 'usr-2',
              leadArchitectId: 'usr-3',
              supervisorId: 'usr-4',
              accountantId: 'usr-5',
              teamMemberIds: ['emp-1', 'emp-2', 'emp-3', 'emp-4', 'emp-5', 'emp-6']
            }
          });
        }
        break;
      }
      case 5: {
        // Step 5: Admin creates milestones and tasks
        const hasTasks = tasks.some(t => t.projectId === 'PRJ-2026-001');
        if (!hasTasks) {
          addTask({
            projectId: 'PRJ-2026-001',
            projectName: 'Modern Luxury Villa',
            title: 'Italian Statuario Marble Dry Lay in Foyer',
            assignedToId: 'emp-4',
            assignedToName: 'Rajesh Kumar',
            status: 'In Progress',
            priority: 'High'
          });
        }
        break;
      }
      case 6: {
        // Step 6: Architect uploads 2D floor plan and 3D design
        const hasDesign = designs.some(d => d.projectId === 'PRJ-2026-001' && d.version === 'v2.1');
        if (!hasDesign) {
          uploadDesign({
            projectId: 'PRJ-2026-001',
            title: 'Modern Luxury Villa - 2D Architectural Floor Plan (Ground & First Floor)',
            category: '2D Floor Plan',
            version: 'v2.1'
          });
        }
        break;
      }
      case 7: {
        // Step 7: Customer receives tracking link
        generateTrackingToken('PRJ-2026-001');
        break;
      }
      case 8:
      case 9: {
        // Step 8 & 9: Customer reviews & approves 3D Render
        const d = designs.find(des => des.projectId === 'PRJ-2026-001' && des.category === '3D Exterior Render');
        if (d) {
          submitCustomerDecision(d.id, 'Approved', 'Approved! The cantilever elevation and dusk lighting look exceptional.');
        }
        break;
      }
      case 10: {
        // Step 10: Supervisor updates daily site progress with photos
        addDailySiteReport({
          projectId: 'PRJ-2026-001',
          projectName: 'Modern Luxury Villa',
          date: new Date().toISOString().substring(0, 10),
          weatherCondition: 'Sunny & Clear',
          workCompletedToday: 'Completed dry layout of Italian marble in Entrance Foyer. Applied waterproofing on plunge pool deck perimeter.',
          workPlannedTomorrow: 'Epoxy grouting and Schüco window sub-frames alignment.',
          completionProgressIncrement: 2
        });
        break;
      }
      case 11: {
        // Step 11: PM monitors tasks
        break;
      }
      case 12: {
        // Step 12: Supervisor requests materials & Manager approves
        const pendingReq = materialRequests.find(r => r.projectId === 'PRJ-2026-001' && r.status === 'Pending');
        if (pendingReq) {
          approveMaterialRequest(pendingReq.id);
        } else {
          createMaterialRequest({
            projectId: 'PRJ-2026-001',
            projectName: 'Modern Luxury Villa',
            materialId: 'mat-1',
            materialName: 'UltraTech Super Premium Cement (PPC)',
            quantityRequested: 100,
            unit: 'Bags'
          });
        }
        break;
      }
      case 13: {
        // Step 13: Accountant records expenses, invoices, payments
        const inv = createInvoice({
          projectId: 'PRJ-2026-001',
          projectName: 'Modern Luxury Villa',
          customerId: 'cust-1',
          customerName: 'Dr. Arvind & Neha Kapoor',
          subtotal: 4500000,
          items: [
            { id: 'i-demo', description: 'Milestone 6: Luxury Interior Joinery & Marble Laying', quantity: 1, unitPrice: 4500000, total: 4500000 }
          ]
        });
        recordPayment({
          invoiceId: inv.id,
          projectId: 'PRJ-2026-001',
          projectName: 'Modern Luxury Villa',
          customerId: 'cust-1',
          customerName: 'Dr. Arvind & Neha Kapoor',
          amount: 4500000,
          paymentMode: 'NEFT/RTGS'
        });
        break;
      }
      case 14:
      case 15:
      case 16:
      case 17: {
        // Handover & Final project report
        addNotification('Project Milestones Completed', 'All architectural and interior phases verified for handover.', 'project');
        break;
      }
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        customRoles,
        customers,
        employees,
        projects,
        milestones,
        tasks,
        designs,
        siteReports,
        materials,
        projectAllocations,
        materialRequests,
        suppliers,
        expenses,
        invoices,
        payments,
        documents,
        notifications,
        activityLogs,
        websiteCMS,
        contactInquiries,
        addContactInquiry,
        updateContactInquiryStatus,
        deleteContactInquiry,
        demoStep,
        setDemoStep,
        runDemoStep,
        switchUser,
        switchRole,
        addCustomer,
        addProject,
        updateProject,
        deleteProject,
        addMilestone,
        updateMilestone,
        addTask,
        updateTask,
        addEmployee,
        updateEmployee,
        addMaterial,
        updateMaterial,
        createMaterialRequest,
        approveMaterialRequest,
        rejectMaterialRequest,
        addExpense,
        createInvoice,
        recordPayment,
        uploadDesign,
        submitCustomerDecision,
        addDailySiteReport,
        addDocument,
        addSupplier,
        addCustomRole,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        updateWebsiteCMS,
        publishWebsiteCMS,
        generateTrackingToken,
        revokeTrackingToken,
        resetAllData,
        logActivity,

        // Theme State & Actions
        theme,
        toggleTheme,
        setTheme,

        // SaaS SuperAdmin Multi-Tenant
        tenants,
        currentTenant,
        addTenant,
        updateTenantStatus,
        updateTenant,
        deleteTenant,
        switchCurrentTenant
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
