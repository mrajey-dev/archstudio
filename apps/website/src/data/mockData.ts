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
  TenantCompany,
  ContactInquiry
} from '../types';

export const INITIAL_TENANTS: TenantCompany[] = [
  {
    id: 'tenant-1',
    companyName: 'Pratik Wani Architects',
    slug: 'pratik-wani',
    domain: 'pratikwani.archistudio.com',
    ownerName: 'Ar. Pratik Wani',
    ownerEmail: 'admin@pratikwani.com',
    ownerPassword: 'architect2026',
    ownerPhone: '+91 98201 44521',
    status: 'active',
    plan: 'Enterprise',
    subscriptionRenewalDate: '2027-01-15',
    monthlyFee: 14999,
    createdAt: '2024-03-01',
    projectsCount: 24,
    staffCount: 18,
    storageUsedGB: 42.5,
    storageLimitGB: 200,
    isCurrentTenant: true
  },
  {
    id: 'tenant-2',
    companyName: 'Spacelume Creation Studios',
    slug: 'spacelume',
    domain: 'spacelume.archistudio.com',
    ownerName: 'Ar. Manish Mehta',
    ownerEmail: 'manish@spacelume.in',
    ownerPassword: 'spacelume2026',
    ownerPhone: '+91 98190 22334',
    status: 'active',
    plan: 'Professional',
    subscriptionRenewalDate: '2026-12-01',
    monthlyFee: 9999,
    createdAt: '2024-06-15',
    projectsCount: 14,
    staffCount: 9,
    storageUsedGB: 18.2,
    storageLimitGB: 100,
    isCurrentTenant: false
  },
  {
    id: 'tenant-3',
    companyName: 'Atelier Aurelia & Partners',
    slug: 'atelier-aurelia',
    domain: 'aurelia.archistudio.com',
    ownerName: 'Ar. Kaveh Shariat',
    ownerEmail: 'kaveh@atelieraurelia.com',
    ownerPassword: 'aurelia2026',
    ownerPhone: '+91 98223 88990',
    status: 'inactive',
    plan: 'Starter',
    subscriptionRenewalDate: '2026-10-31',
    monthlyFee: 4999,
    createdAt: '2024-09-10',
    projectsCount: 5,
    staffCount: 4,
    storageUsedGB: 6.8,
    storageLimitGB: 50,
    isCurrentTenant: false
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-1',
    name: 'Ar. Pratik Wani',
    email: 'admin@pratikwani.com',
    role: 'admin',
    designation: 'Managing Director & Principal Architect',
    department: 'Administration',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    phone: '+91 98201 44521'
  },
  {
    id: 'usr-2',
    name: 'Vikram Malhotra',
    email: 'pm@pratikwani.com',
    role: 'project_manager',
    designation: 'Senior Project Manager (PMP)',
    department: 'Project Management',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    phone: '+91 98450 11234'
  },
  {
    id: 'usr-3',
    name: 'Rohan Mehta',
    email: 'rohan.m@pratikwani.com',
    role: 'architect',
    designation: 'Lead Conceptual & BIM Architect',
    department: 'Architecture',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    phone: '+91 99120 77412'
  },
  {
    id: 'usr-4',
    name: 'Rajesh Shinde',
    email: 'site@pratikwani.com',
    role: 'supervisor',
    designation: 'Chief Site Supervisor',
    department: 'Site Operations',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    phone: '+91 98110 33290'
  },
  {
    id: 'usr-5',
    name: 'Ananya Roy',
    email: 'accounts@pratikwani.com',
    role: 'accountant',
    designation: 'Head of Project Accounts & Costing',
    department: 'Finance & Accounts',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    phone: '+91 98711 55620'
  },
  {
    id: 'usr-6',
    name: 'Dr. Anand Singhania',
    email: 'singhania@client.com',
    role: 'client',
    designation: 'Villa Client & Investor',
    department: 'Client Portal',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
    phone: '+91 98200 88991'
  }
];

export const INITIAL_CUSTOM_ROLES: CustomRole[] = [
  {
    id: 'crole-1',
    name: 'Senior Interior Lead',
    description: 'Leads interior elevations, finishes, and customer presentation sign-offs',
    color: '#D97706',
    permissions: [
      { module: 'projects', actions: ['view', 'edit'] },
      { module: 'tasks', actions: ['view', 'create', 'edit', 'approve'] },
      { module: 'documents', actions: ['view', 'create', 'edit', 'approve', 'export'] },
      { module: 'materials', actions: ['view', 'approve'] }
    ],
    assignedUserIds: ['usr-3'],
    assignedProjectIds: ['PRJ-2026-001', 'PRJ-2026-002']
  },
  {
    id: 'crole-2',
    name: 'Quality & Safety Inspector',
    description: 'Conducts site structural checks, safety audits, and logs compliance items',
    color: '#0284C7',
    permissions: [
      { module: 'projects', actions: ['view'] },
      { module: 'site_reports', actions: ['view', 'create', 'edit', 'approve'] },
      { module: 'tasks', actions: ['view', 'edit'] }
    ],
    assignedUserIds: ['usr-4'],
    assignedProjectIds: ['PRJ-2026-001', 'PRJ-2026-003']
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    customerCode: 'CUST-2026-01',
    fullName: 'Dr. Arvind & Neha Kapoor',
    companyName: 'Kapoor Diagnostic & Care Group',
    profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    mobileNumber: '+91 98200 88214',
    email: 'arvind.kapoor@kapoorgroup.com',
    address: 'Plot 44, Road No. 36, Jubilee Hills, Hyderabad 500033',
    projectLocation: 'Jubilee Hills, Hyderabad',
    customerRequirements: 'Contemporary 5BHK luxury cantilever villa with double-height Italian marble foyer, internal landscaped courtyard, plunge pool, Vastu compliance, and home automation.',
    assignedProjectIds: ['PRJ-2026-001'],
    totalProjectValue: 24500000,
    totalPayments: 16500000,
    outstandingBalance: 8000000,
    status: 'Active',
    inquiryDate: '2025-10-15',
    assignedProjectManagerId: 'usr-2',
    communicationNotes: [
      { date: '2026-11-05', note: 'Customer expressed satisfaction with structural RCC slab casting. Requested warm walnut finish for master wardrobe.', author: 'Priya Sharma' },
      { date: '2026-11-12', note: 'Customer reviewed living room 3D render and requested larger fenestration facing North garden.', author: 'Rohan Mehta' }
    ]
  },
  {
    id: 'cust-2',
    customerCode: 'CUST-2026-02',
    fullName: 'Rajesh & Meera Singhania',
    companyName: 'Singhania Maritime Ltd',
    profilePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    mobileNumber: '+91 98212 99401',
    email: 'rajesh@singhaniagroup.in',
    address: 'Horizon Tower, Worli Sea Face, Mumbai 400018',
    projectLocation: 'Worli Sea Face, Mumbai',
    customerRequirements: 'Duplex Penthouse interior design with panoramic Arabian Sea views, bespoke Italian walnut paneling, acoustic screening room, and wine cellar.',
    assignedProjectIds: ['PRJ-2026-002'],
    totalProjectValue: 18000000,
    totalPayments: 7500000,
    outstandingBalance: 10500000,
    status: 'Active',
    inquiryDate: '2025-12-01',
    assignedProjectManagerId: 'usr-2'
  },
  {
    id: 'cust-3',
    customerCode: 'CUST-2026-03',
    fullName: 'Aura Cloud Technologies Pvt Ltd',
    companyName: 'Represented by CTO Vivek Nambiar',
    profilePhoto: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    mobileNumber: '+91 99800 44102',
    email: 'facilities@auracloud.tech',
    address: 'Skyview Hub, HITEC City, Hyderabad',
    projectLocation: 'Financial District, Hyderabad',
    customerRequirements: 'Biophilic 3-floor tech office workspace, 250 hot-desks, collaborative acoustical pods, board room, and green wellness atrium.',
    assignedProjectIds: ['PRJ-2026-003'],
    totalProjectValue: 42000000,
    totalPayments: 33000000,
    outstandingBalance: 9000000,
    status: 'Active',
    inquiryDate: '2025-08-20',
    assignedProjectManagerId: 'usr-2'
  },
  {
    id: 'cust-4',
    customerCode: 'CUST-2026-04',
    fullName: 'Western Ghats Hospitality & Leisure',
    companyName: 'Director Karan Varma',
    profilePhoto: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80',
    mobileNumber: '+91 97410 55099',
    email: 'karan@ghatshospitality.com',
    address: 'Madikeri Hills, Coorg, Karnataka',
    projectLocation: 'Coorg, Karnataka',
    customerRequirements: 'Eco-conscious 18-cottage luxury wellness resort using local basalt stone, timber trusses, rainwater harvesting, and infinity pool overlooking misty valley.',
    assignedProjectIds: ['PRJ-2026-004'],
    totalProjectValue: 65000000,
    totalPayments: 10000000,
    outstandingBalance: 55000000,
    status: 'Active',
    inquiryDate: '2026-01-10',
    assignedProjectManagerId: 'usr-2'
  }
];

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'emp-1',
    employeeCode: 'EMP-01',
    fullName: 'Ar. Pratik Wani',
    profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    mobileNumber: '+91 98201 44521',
    email: 'pratik@pratikwani.com',
    address: 'Bandra West, Mumbai',
    department: 'Administration',
    designation: 'Principal Architect & Director',
    skills: ['Master Planning', 'Architectural Concept', 'Client Advisory', 'BIM Strategy', 'Luxury Aesthetics'],
    joiningDate: '2015-04-01',
    salary: 350000,
    employmentStatus: 'Full Time',
    assignedProjectIds: ['PRJ-2026-001', 'PRJ-2026-002', 'PRJ-2026-003', 'PRJ-2026-004'],
    assignedTaskIds: ['task-101'],
    attendanceRate: 98,
    performanceScore: 4.95
  },
  {
    id: 'emp-2',
    employeeCode: 'EMP-02',
    fullName: 'Priya Sharma',
    profilePhoto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    mobileNumber: '+91 98450 11234',
    email: 'priya.s@apexstudio.in',
    address: 'Indiranagar, Bengaluru',
    department: 'Site Management',
    designation: 'Senior Project Manager',
    skills: ['PMP Certified', 'Schedule Management', 'Vendor Coordination', 'Risk Mitigation', 'Quality Audits'],
    joiningDate: '2019-07-15',
    salary: 210000,
    employmentStatus: 'Full Time',
    assignedProjectIds: ['PRJ-2026-001', 'PRJ-2026-002', 'PRJ-2026-003'],
    assignedTaskIds: ['task-102', 'task-105'],
    attendanceRate: 96,
    performanceScore: 4.88
  },
  {
    id: 'emp-3',
    employeeCode: 'EMP-03',
    fullName: 'Rohan Mehta',
    profilePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    mobileNumber: '+91 99120 77412',
    email: 'rohan.m@apexstudio.in',
    address: 'Banjara Hills, Hyderabad',
    department: 'Architecture',
    designation: 'Lead BIM Architect',
    skills: ['Revit Architecture', 'Rhino 3D', 'Parametric Design', 'V-Ray', '2D Working Drawings'],
    joiningDate: '2020-03-01',
    salary: 165000,
    employmentStatus: 'Full Time',
    assignedProjectIds: ['PRJ-2026-001', 'PRJ-2026-002'],
    assignedTaskIds: ['task-103', 'task-106'],
    attendanceRate: 97,
    performanceScore: 4.9
  },
  {
    id: 'emp-4',
    employeeCode: 'EMP-04',
    fullName: 'Rajesh Kumar',
    profilePhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    mobileNumber: '+91 98110 33290',
    email: 'rajesh.k@apexstudio.in',
    address: 'Madhapur, Hyderabad',
    department: 'Construction',
    designation: 'Chief Site Supervisor',
    skills: ['RCC Supervision', 'Bar Bending Schedules', 'Concrete Testing', 'Labor Attendance', 'Material Verification'],
    joiningDate: '2018-09-10',
    salary: 110000,
    employmentStatus: 'Full Time',
    assignedProjectIds: ['PRJ-2026-001', 'PRJ-2026-003'],
    assignedTaskIds: ['task-104'],
    attendanceRate: 99,
    performanceScore: 4.85
  },
  {
    id: 'emp-5',
    employeeCode: 'EMP-05',
    fullName: 'Ananya Desai',
    profilePhoto: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    mobileNumber: '+91 98711 55620',
    email: 'ananya.d@apexstudio.in',
    address: 'Koramangala, Bengaluru',
    department: 'Accounts',
    designation: 'Chief Financial Officer',
    skills: ['Project Cost Accounting', 'GST Filing', 'Vendor Reconciliation', 'Cashflow Modeling', 'Tally Prime'],
    joiningDate: '2017-02-14',
    salary: 195000,
    employmentStatus: 'Full Time',
    assignedProjectIds: ['PRJ-2026-001', 'PRJ-2026-002', 'PRJ-2026-003', 'PRJ-2026-004'],
    assignedTaskIds: [],
    attendanceRate: 98,
    performanceScore: 4.92
  },
  {
    id: 'emp-6',
    employeeCode: 'EMP-06',
    fullName: 'Natasha Fernandez',
    profilePhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    mobileNumber: '+91 98330 67123',
    email: 'natasha.f@apexstudio.in',
    address: 'Colaba, Mumbai',
    department: 'Interior Design',
    designation: 'Lead Interior Stylist & FF&E Specialist',
    skills: ['Color Schemes', 'Italian Furniture Sourcing', 'Custom Joinery', 'Lighting Design', 'Soft Furnishings'],
    joiningDate: '2021-08-01',
    salary: 155000,
    employmentStatus: 'Full Time',
    assignedProjectIds: ['PRJ-2026-001', 'PRJ-2026-002'],
    assignedTaskIds: ['task-107'],
    attendanceRate: 95,
    performanceScore: 4.8
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'PRJ-2026-001',
    projectCode: 'PRJ-2026-001',
    name: 'Modern Luxury Villa',
    category: 'Villa',
    projectType: 'High-End Residential Cantilever Architecture & Interior',
    customerId: 'cust-1',
    customerName: 'Dr. Arvind & Neha Kapoor',
    description: 'An architectural statement villa spanning 9,500 sq.ft across 3 tiered levels on a sloping rocky terrain. Features post-tensioned cantilever slabs, expansive floor-to-ceiling double-glazed low-E thermal fenestrations, an internal courtyard with Japanese water feature, infinity pool, and bespoke luxury interior millwork.',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    location: 'Jubilee Hills, Hyderabad',
    siteAddress: 'Plot 44, Road No. 36, Jubilee Hills, Hyderabad 500033',
    googleMapsUrl: 'https://maps.google.com/?q=17.4319,78.4073',
    startDate: '2025-11-10',
    expectedCompletionDate: '2026-12-20',
    priority: 'High',
    status: 'In Progress',
    completionPercentage: 64,
    totalAreaSqFt: 9500,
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
    },
    trackingToken: 'PRJ-2026-001',
    trackingLinkActive: true,
    trackingLinkExpiresAt: '2027-01-01',
    createdAt: '2025-11-01',
    updatedAt: '2026-11-15'
  },
  {
    id: 'PRJ-2026-002',
    projectCode: 'PRJ-2026-002',
    name: 'The Penthouse Horizon',
    category: 'Apartment',
    projectType: 'Luxury Sea-Facing Duplex Penthouse',
    customerId: 'cust-2',
    customerName: 'Rajesh & Meera Singhania',
    description: 'Ultra-luxury interior transformation of a 7,200 sq.ft duplex penthouse overlooking the Arabian Sea. Integrates acoustic cinema, smart circadian lighting, custom bookmatched Statuario marble, and private plunge deck.',
    coverImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    location: 'Worli Sea Face, Mumbai',
    siteAddress: 'Horizon Tower 42nd & 43rd Floor, Worli, Mumbai',
    startDate: '2026-01-15',
    expectedCompletionDate: '2026-09-30',
    priority: 'Urgent',
    status: 'Design Approval',
    completionPercentage: 38,
    totalAreaSqFt: 7200,
    finance: {
      totalBudget: 18000000,
      architectureCost: 2000000,
      interiorCost: 9500000,
      constructionCost: 4000000,
      materialBudget: 2000000,
      laborBudget: 500000,
      otherExpenses: 0,
      advancePayment: 3500000,
      amountReceived: 7500000,
      remainingAmount: 10500000,
      materialExpenseActual: 1800000,
      laborExpenseActual: 420000,
      otherExpenseActual: 110000
    },
    assignedTeam: {
      projectManagerId: 'usr-2',
      leadArchitectId: 'usr-3',
      supervisorId: 'usr-4',
      accountantId: 'usr-5',
      teamMemberIds: ['emp-2', 'emp-3', 'emp-6']
    },
    trackingToken: 'PRJ-2026-002',
    trackingLinkActive: true,
    createdAt: '2026-01-05',
    updatedAt: '2026-11-14'
  },
  {
    id: 'PRJ-2026-003',
    projectCode: 'PRJ-2026-003',
    name: 'Aura Tech HQ & Corporate Campus',
    category: 'Commercial',
    projectType: 'Commercial Corporate Interior & Sustainable Architecture',
    customerId: 'cust-3',
    customerName: 'Aura Cloud Technologies Pvt Ltd',
    description: 'Modern 38,000 sq.ft LEED Gold certified corporate headquarters featuring an indoor vertical garden, high-performance sound-dampened acoustic ceilings, ergonomic collaborative neighborhoods, and executive boardroom suite.',
    coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    location: 'Financial District, Hyderabad',
    siteAddress: 'Tower 4, HITEC Financial District, Gachibowli, Hyderabad',
    startDate: '2025-09-01',
    expectedCompletionDate: '2026-11-30',
    priority: 'High',
    status: 'In Progress',
    completionPercentage: 82,
    totalAreaSqFt: 38000,
    finance: {
      totalBudget: 42000000,
      architectureCost: 4500000,
      interiorCost: 18500000,
      constructionCost: 12000000,
      materialBudget: 5000000,
      laborBudget: 2000000,
      otherExpenses: 0,
      advancePayment: 8000000,
      amountReceived: 33000000,
      remainingAmount: 9000000,
      materialExpenseActual: 4650000,
      laborExpenseActual: 1880000,
      otherExpenseActual: 340000
    },
    assignedTeam: {
      projectManagerId: 'usr-2',
      leadArchitectId: 'usr-3',
      supervisorId: 'usr-4',
      accountantId: 'usr-5',
      teamMemberIds: ['emp-1', 'emp-2', 'emp-4', 'emp-5']
    },
    trackingToken: 'PRJ-2026-003',
    trackingLinkActive: true,
    createdAt: '2025-08-25',
    updatedAt: '2026-11-13'
  },
  {
    id: 'PRJ-2026-004',
    projectCode: 'PRJ-2026-004',
    name: 'Greenwood Eco-Resort & Wellness Spa',
    category: 'Hospitality',
    projectType: 'Eco-Luxury Hillside Resort & Basalt Stone Cottages',
    customerId: 'cust-4',
    customerName: 'Western Ghats Hospitality & Leisure',
    description: 'Environmentally responsive retreat spanning 12 acres in the Coorg coffee belt. Built with locally quarried slate, reclaimed teak, exposed earth brickwork, and timber trusses with minimal terrain grading.',
    coverImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    location: 'Madikeri, Coorg, Karnataka',
    siteAddress: 'Estate Road 7, Madikeri Hills, Coorg',
    startDate: '2026-02-01',
    expectedCompletionDate: '2027-06-15',
    priority: 'Medium',
    status: 'Planning',
    completionPercentage: 18,
    totalAreaSqFt: 45000,
    finance: {
      totalBudget: 65000000,
      architectureCost: 8000000,
      interiorCost: 15000000,
      constructionCost: 32000000,
      materialBudget: 7000000,
      laborBudget: 3000000,
      otherExpenses: 0,
      advancePayment: 10000000,
      amountReceived: 10000000,
      remainingAmount: 55000000,
      materialExpenseActual: 1200000,
      laborExpenseActual: 450000,
      otherExpenseActual: 180000
    },
    assignedTeam: {
      projectManagerId: 'usr-2',
      leadArchitectId: 'usr-3',
      supervisorId: 'usr-4',
      accountantId: 'usr-5',
      teamMemberIds: ['emp-1', 'emp-2', 'emp-3', 'emp-4', 'emp-5']
    },
    trackingToken: 'PRJ-2026-004',
    trackingLinkActive: true,
    createdAt: '2026-01-12',
    updatedAt: '2026-11-10'
  },
  {
    id: 'PRJ-2026-005',
    projectCode: 'PRJ-2026-005',
    name: 'Zenith Urban Minimalist Duplex',
    category: 'Residential',
    projectType: 'Minimalist Architectural Renovation',
    customerId: 'cust-1',
    customerName: 'Dr. Arvind & Neha Kapoor',
    description: 'Award-winning renovation completed in Indiranagar featuring seamless microcement floors, concealed fluted panels, and open cantilever staircases.',
    coverImage: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    location: 'Indiranagar, Bengaluru',
    siteAddress: '12th Main, HAL 2nd Stage, Indiranagar, Bengaluru',
    startDate: '2025-01-10',
    expectedCompletionDate: '2025-10-25',
    actualCompletionDate: '2025-10-20',
    priority: 'Medium',
    status: 'Completed',
    completionPercentage: 100,
    totalAreaSqFt: 4800,
    finance: {
      totalBudget: 9500000,
      architectureCost: 1200000,
      interiorCost: 4800000,
      constructionCost: 2000000,
      materialBudget: 1100000,
      laborBudget: 400000,
      otherExpenses: 0,
      advancePayment: 2000000,
      amountReceived: 9500000,
      remainingAmount: 0,
      materialExpenseActual: 1080000,
      laborExpenseActual: 395000,
      otherExpenseActual: 45000
    },
    assignedTeam: {
      projectManagerId: 'usr-2',
      leadArchitectId: 'usr-3',
      supervisorId: 'usr-4',
      accountantId: 'usr-5',
      teamMemberIds: ['emp-1', 'emp-2', 'emp-6']
    },
    trackingToken: 'PRJ-2026-005',
    trackingLinkActive: true,
    createdAt: '2025-01-02',
    updatedAt: '2025-10-28'
  }
];

export const INITIAL_MILESTONES: Milestone[] = [
  {
    id: 'ms-1',
    projectId: 'PRJ-2026-001',
    title: 'Customer Requirement & Site Topography Analysis',
    description: 'Complete soil testing, total station site measurement, contour mapping, and architectural programming.',
    targetDate: '2025-11-25',
    completedDate: '2025-11-22',
    status: 'Completed',
    order: 1,
    completionPercentage: 100
  },
  {
    id: 'ms-2',
    projectId: 'PRJ-2026-001',
    title: 'Conceptual Architectural Planning & 2D Floor Plans',
    description: 'Vastu-aligned 2D zoning, room layouts, circulation corridors, and structural grid alignments.',
    targetDate: '2025-12-20',
    completedDate: '2025-12-18',
    status: 'Completed',
    order: 2,
    completionPercentage: 100
  },
  {
    id: 'ms-3',
    projectId: 'PRJ-2026-001',
    title: '3D Architectural Renders & Customer Approval',
    description: 'Photorealistic exterior elevations, material moods, sun study, and formal client sign-off.',
    targetDate: '2026-01-25',
    completedDate: '2026-01-22',
    status: 'Completed',
    order: 3,
    completionPercentage: 100
  },
  {
    id: 'ms-4',
    projectId: 'PRJ-2026-001',
    title: 'RCC Structural Work & Cantilever Casting',
    description: 'Foundation pile capping, retaining walls, ground + first floor post-tensioned cantilever slab casting.',
    targetDate: '2026-06-15',
    completedDate: '2026-06-10',
    status: 'Completed',
    order: 4,
    completionPercentage: 100
  },
  {
    id: 'ms-5',
    projectId: 'PRJ-2026-001',
    title: 'Masonry, Waterproofing & Electrical/Plumbing Conduiting',
    description: 'Autoclaved aerated concrete blockwork, basement crystalline waterproofing, and concealed MEP roughed-in.',
    targetDate: '2026-09-30',
    completedDate: '2026-09-28',
    status: 'Completed',
    order: 5,
    completionPercentage: 100
  },
  {
    id: 'ms-6',
    projectId: 'PRJ-2026-001',
    title: 'Luxury Interior Joinery, Marble Flooring & False Ceiling',
    description: 'Italian Statuario marble laying, acoustical gypsum ceilings, and custom Burma teak millwork framework.',
    targetDate: '2026-11-30',
    status: 'In Progress',
    order: 6,
    completionPercentage: 65
  },
  {
    id: 'ms-7',
    projectId: 'PRJ-2026-001',
    title: 'Glazing, Automation & Sanitary Fixture Installation',
    description: 'Schüco German thermal fenestration, Lutron smart lighting panels, and Hansgrohe Axor bathroom fixtures.',
    targetDate: '2026-12-10',
    status: 'Pending',
    order: 7,
    completionPercentage: 0
  },
  {
    id: 'ms-8',
    projectId: 'PRJ-2026-001',
    title: 'Final Quality Inspection, Deep Cleaning & Client Handover',
    description: 'Snag list clearance, MEP commissioning, warranty dossier handover, and ceremonial key delivery.',
    targetDate: '2026-12-20',
    status: 'Pending',
    order: 8,
    completionPercentage: 0
  }
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 'task-101',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    milestoneId: 'ms-6',
    milestoneTitle: 'Luxury Interior Joinery, Marble Flooring & False Ceiling',
    title: 'Italian Statuario Marble Dry Lay & Pattern Matching in Foyer',
    description: 'Dry lay 1,200 sq.ft of Italian book-matched Statuario marble slabs in the double-height entrance foyer for client pattern sign-off prior to epoxy grouting.',
    assignedToId: 'emp-4',
    assignedToName: 'Rajesh Kumar',
    assignedToAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    assignedDepartment: 'Construction',
    startDate: '2026-11-10',
    dueDate: '2026-11-20',
    priority: 'High',
    status: 'In Progress',
    completionPercentage: 70,
    comments: [
      {
        id: 'c-1',
        authorId: 'emp-4',
        authorName: 'Rajesh Kumar',
        authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
        content: 'Dry lay completed for bay 1 & 2. Grouting crew scheduled for Thursday once customer approves vein orientation.',
        createdAt: '2026-11-14 16:30'
      }
    ],
    createdAt: '2026-11-08'
  },
  {
    id: 'task-102',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    milestoneId: 'ms-6',
    milestoneTitle: 'Luxury Interior Joinery, Marble Flooring & False Ceiling',
    title: 'Master Bedroom Teak Wardrobe Carcass Installation',
    description: 'Assemble marine-ply wardrobe carcasses with soft-closing Blum Aventos hardware and verify LED strip profile routing.',
    assignedToId: 'emp-6',
    assignedToName: 'Natasha Fernandez',
    assignedToAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    assignedDepartment: 'Interior Design',
    startDate: '2026-11-12',
    dueDate: '2026-11-22',
    priority: 'Medium',
    status: 'In Progress',
    completionPercentage: 45,
    comments: [],
    createdAt: '2026-11-09'
  },
  {
    id: 'task-103',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    milestoneId: 'ms-6',
    milestoneTitle: 'Luxury Interior Joinery, Marble Flooring & False Ceiling',
    title: 'Acoustic Gypsum Ceiling Framing & Diffuser Cutouts',
    description: 'Inspect Saint-Gobain acoustic board drop-ceiling framing in the Home Theatre. Confirm magnetic track light cutouts match lighting schedule.',
    assignedToId: 'emp-3',
    assignedToName: 'Rohan Mehta',
    assignedToAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    assignedDepartment: 'Architecture',
    startDate: '2026-11-05',
    dueDate: '2026-11-18',
    priority: 'High',
    status: 'Under Review',
    completionPercentage: 90,
    comments: [],
    createdAt: '2026-11-02'
  },
  {
    id: 'task-104',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    milestoneId: 'ms-7',
    milestoneTitle: 'Glazing, Automation & Sanitary Fixture Installation',
    title: 'Schüco Slimline Double-Glazed Sliding Door Frame Anchoring',
    description: 'Precision alignment of thermal break aluminum sub-frames across living room cantilever balcony. Check silicone weather seals.',
    assignedToId: 'emp-4',
    assignedToName: 'Rajesh Kumar',
    assignedToAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    assignedDepartment: 'Construction',
    startDate: '2026-11-16',
    dueDate: '2026-11-28',
    priority: 'Urgent',
    status: 'Pending',
    completionPercentage: 0,
    comments: [],
    createdAt: '2026-11-11'
  },
  {
    id: 'task-105',
    projectId: 'PRJ-2026-002',
    projectName: 'The Penthouse Horizon',
    title: 'Finalize Custom Italian Kitchen Joinery Specs',
    description: 'Coordinate with Poliform dealer for island quartz countertop edge details and built-in Miele induction dimensions.',
    assignedToId: 'emp-6',
    assignedToName: 'Natasha Fernandez',
    assignedToAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    assignedDepartment: 'Interior Design',
    startDate: '2026-11-08',
    dueDate: '2026-11-19',
    priority: 'High',
    status: 'In Progress',
    completionPercentage: 60,
    comments: [],
    createdAt: '2026-11-05'
  }
];

export const INITIAL_DESIGNS: DesignItem[] = [
  {
    id: 'des-01',
    projectId: 'PRJ-2026-001',
    title: 'Modern Luxury Villa - 2D Architectural Floor Plan (Ground & First Floor)',
    category: '2D Floor Plan',
    description: 'Approved comprehensive working drawing detailing room dimensions, structural shear walls, cantilever spans, column coordinates, and Vastu zoning for the ground and upper floor levels.',
    version: 'v2.1',
    uploadedById: 'emp-3',
    uploadedByName: 'Rohan Mehta',
    submissionDate: '2026-01-15',
    imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    approvalDeadline: '2026-01-22',
    approvalStatus: 'Approved',
    locked: true,
    customerDecisionComment: 'Floor plan looks exceptional! Cantilever opening towards North lawn approved. Proceed to execution.',
    customerDecisionDate: '2026-01-20',
    annotations: [
      { id: 'ann-1', xPercent: 35, yPercent: 42, comment: 'Pillar recessed into wall cavity as requested', author: 'Rohan Mehta', createdAt: '2026-01-16' },
      { id: 'ann-2', xPercent: 68, yPercent: 55, comment: 'Double height dining void verified', author: 'Dr. Arvind Kapoor', createdAt: '2026-01-19' }
    ],
    revisionHistory: [
      { version: 'v1.0', date: '2025-12-10', status: 'Changes Requested', notes: 'Client requested larger powder room and shifted pantry to South-East corner.', imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80' },
      { version: 'v2.0', date: '2026-01-08', status: 'Approved', notes: 'Incorporated pantry relocation and larger foyer.', imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80' }
    ]
  },
  {
    id: 'des-02',
    projectId: 'PRJ-2026-001',
    title: 'North-West Cantilever Elevation - Photorealistic 3D Render',
    category: '3D Exterior Render',
    description: 'High-definition dusk visualization featuring natural basalt stone cladding, warm linear LED grazing, timber-finished louvers, and reflection in the overflow swimming pool.',
    version: 'v2.0',
    uploadedById: 'emp-3',
    uploadedByName: 'Rohan Mehta',
    submissionDate: '2026-02-05',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    approvalDeadline: '2026-02-14',
    approvalStatus: 'Approved',
    locked: true,
    customerDecisionComment: 'Breathtaking elevation! Love the balance of raw stone and warm timber cladding.',
    customerDecisionDate: '2026-02-12',
    annotations: [],
    revisionHistory: [
      { version: 'v1.0', date: '2026-01-18', status: 'Changes Requested', notes: 'Requested warmer tone for exterior wooden soffits.', imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80' }
    ]
  },
  {
    id: 'des-03',
    projectId: 'PRJ-2026-001',
    title: 'Double-Height Foyer & Living Lounge - 3D Interior Concept',
    category: '3D Interior Render',
    description: 'Interior elevation with bookmatched Italian Statuario marble accent wall, bespoke bronze chandelier, integrated cove illumination, and contemporary Minotti seating arrangement.',
    version: 'v1.2',
    uploadedById: 'emp-6',
    uploadedByName: 'Natasha Fernandez',
    submissionDate: '2026-11-08',
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    approvalDeadline: '2026-11-20',
    approvalStatus: 'Pending',
    locked: false,
    annotations: [
      { id: 'ann-3', xPercent: 48, yPercent: 62, comment: 'Can we sample a slightly warmer bronze finish for the console legs?', author: 'Neha Kapoor', createdAt: '2026-11-12' }
    ],
    revisionHistory: [
      { version: 'v1.0', date: '2026-10-24', status: 'Changes Requested', notes: 'Added more indoor plants and changed sofa fabric tone.', imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80' }
    ]
  }
];

export const INITIAL_SITE_REPORTS: DailySiteReport[] = [
  {
    id: 'sr-101',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    date: '2026-11-15',
    weatherCondition: 'Sunny & Clear',
    supervisorId: 'emp-4',
    supervisorName: 'Rajesh Kumar',
    laborAttendance: [
      { category: 'Masons', count: 6 },
      { category: 'Carpenters', count: 4 },
      { category: 'Electricians', count: 3 },
      { category: 'General Helpers', count: 8 },
      { category: 'Painters', count: 2 }
    ],
    workCompletedToday: 'Completed dry layout of Italian marble in Entrance Foyer and Formal Living area. Installed 40 linear meters of concealed GI conduits for bedroom 2 automation panels. Applied second coat of waterproofing in the plunge pool deck perimeter.',
    workPlannedTomorrow: 'Begin epoxy adhesive fixing for foyer marble slabs. Deliver Schüco sliding door frame sub-assemblies to site. Test pool overflow drain slope.',
    siteIssues: 'Minor supply delay of 45 bags of White Marble Adhesive from UltraTech dealer; rerouted from secondary warehouse without halting progress.',
    safetyObservations: 'All scaffolding inspected and tagged green. PPE compliance at 100%. Safety harness strictly enforced for 1st floor exterior window perimeter.',
    materialConsumed: [
      { materialName: 'UltraTech Super Cement', quantity: 25, unit: 'Bags' },
      { materialName: 'Italian Statuario Marble Slabs', quantity: 18, unit: 'Sq.M' },
      { materialName: 'Dr. Fixit Fastflex Waterproofing', quantity: 4, unit: 'Buckets (20L)' },
      { materialName: 'Finolex 2.5 sq.mm FR Wire', quantity: 2, unit: 'Coils' }
    ],
    sitePhotos: [
      {
        url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80',
        caption: 'Dry laying Statuario marble slabs in the double-height foyer'
      },
      {
        url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
        caption: 'Concealed automation conduits routed along North wall'
      },
      {
        url: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80',
        caption: 'Plunge pool deck waterproofing perimeter inspection'
      }
    ],
    supervisorApproved: true,
    completionProgressIncrement: 1,
    createdAt: '2026-11-15 18:45'
  },
  {
    id: 'sr-102',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    date: '2026-11-14',
    weatherCondition: 'Sunny & Clear',
    supervisorId: 'emp-4',
    supervisorName: 'Rajesh Kumar',
    laborAttendance: [
      { category: 'Masons', count: 5 },
      { category: 'Carpenters', count: 4 },
      { category: 'General Helpers', count: 7 }
    ],
    workCompletedToday: 'Completed teak framework installation in Master Walk-in Wardrobe. Leveling plaster applied on dining room feature wall.',
    workPlannedTomorrow: 'Marble dry laying and electric conduit testing.',
    siteIssues: 'None. Smooth progress.',
    safetyObservations: 'Adequate lighting in basement service bay installed.',
    materialConsumed: [
      { materialName: 'Burma Teak Hardwood Batons', quantity: 30, unit: 'R.Ft' },
      { materialName: 'Marine Plywood 18mm CenturyPly', quantity: 8, unit: 'Sheets' }
    ],
    sitePhotos: [
      {
        url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
        caption: 'Teak wardrobe carcass assembly in master dressing suite'
      }
    ],
    supervisorApproved: true,
    completionProgressIncrement: 1,
    createdAt: '2026-11-14 18:30'
  }
];

export const INITIAL_MATERIALS: Material[] = [
  {
    id: 'mat-1',
    materialCode: 'MAT-CEM-01',
    name: 'UltraTech Super Premium Cement (PPC)',
    category: 'Cement',
    description: 'High-strength micro-fine Portland Pozzolana Cement ideal for RCC cantilever slabs, water-retaining structures, and crack-free plastering.',
    imageUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&q=80',
    unit: 'Bags (50kg)',
    supplierId: 'sup-1',
    supplierName: 'Deccan Infra & Building Materials Ltd',
    purchasePrice: 420,
    stockQuantity: 450,
    minimumStock: 100,
    warehouseLocation: 'Hyderabad Central Godown - Bay A2',
    customerVisible: true,
    qualityBrandName: 'UltraTech Super Cement (Grade 53 PPC)'
  },
  {
    id: 'mat-2',
    materialCode: 'MAT-STL-01',
    name: 'Tata Tiscon 550D High Ductility Fe-550 TMT Rebars',
    category: 'Steel',
    description: 'Primary structural reinforcement steel engineered for earthquake-resistant architecture with superior corrosion resistance.',
    imageUrl: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=400&q=80',
    unit: 'Metric Tons',
    supplierId: 'sup-2',
    supplierName: 'Bharat Ispat & Structural Steels',
    purchasePrice: 68500,
    stockQuantity: 14.5,
    minimumStock: 5.0,
    warehouseLocation: 'Hyderabad Central Godown - Yard 1',
    customerVisible: true,
    qualityBrandName: 'Tata Tiscon 550D TMT Super Ductile'
  },
  {
    id: 'mat-3',
    materialCode: 'MAT-MAR-01',
    name: 'Imported Italian Statuario Bookmatched Marble Slabs',
    category: 'Marble',
    description: 'Quarried from Carrara, Italy. 20mm calibrated thickness with bold distinctive grey-gold veining, mirror polished.',
    imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=400&q=80',
    unit: 'Sq.Ft',
    supplierId: 'sup-3',
    supplierName: 'Classic Marble Company (CMC) International',
    purchasePrice: 1450,
    stockQuantity: 2800,
    minimumStock: 500,
    warehouseLocation: 'Mumbai Cold-Store Marble Yard',
    customerVisible: true,
    qualityBrandName: 'Italian Carrara Statuario Grade A+'
  },
  {
    id: 'mat-4',
    materialCode: 'MAT-TIL-01',
    name: 'Kajaria Eternity Large Format Glazed Vitrified Tiles (1200x2400mm)',
    category: 'Tiles',
    description: 'Satin matte finish slim porcelain slabs for luxury master bathroom walls with zero porosity and anti-microbial coating.',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=400&q=80',
    unit: 'Sq.Ft',
    supplierId: 'sup-4',
    supplierName: 'Apex Surface & Stone Solutions',
    purchasePrice: 220,
    stockQuantity: 1850,
    minimumStock: 400,
    warehouseLocation: 'Hyderabad Central Godown - Bay C',
    customerVisible: true,
    qualityBrandName: 'Kajaria Eternity 1200x2400mm Slim Porcelain'
  },
  {
    id: 'mat-5',
    materialCode: 'MAT-WOD-01',
    name: 'Burma Teak Seasoned First Quality Logs & Planks',
    category: 'Wood',
    description: 'Natural golden brown teakwood aged over 40 years, kiln-seasoned to 10% moisture content for custom main doors and staircase treads.',
    imageUrl: 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=400&q=80',
    unit: 'Cubic Feet',
    supplierId: 'sup-5',
    supplierName: 'Greenply & Century Timber Imports',
    purchasePrice: 4800,
    stockQuantity: 120,
    minimumStock: 30,
    warehouseLocation: 'Bengaluru Joinery Workshop',
    customerVisible: true,
    qualityBrandName: 'First Quality 100% Genuine Burma Teak'
  },
  {
    id: 'mat-6',
    materialCode: 'MAT-PNT-01',
    name: 'Asian Paints Royale Aspira Luxury Emulsion',
    category: 'Paint',
    description: 'Zero VOC washable ultra-luxury interior emulsion with Teflon surface protector and crack-bridging stretch technology.',
    imageUrl: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=400&q=80',
    unit: 'Liters (20L Drum)',
    supplierId: 'sup-1',
    supplierName: 'Deccan Infra & Building Materials Ltd',
    purchasePrice: 9400,
    stockQuantity: 42,
    minimumStock: 15,
    warehouseLocation: 'Hyderabad Central Godown - Bay D',
    customerVisible: true,
    qualityBrandName: 'Asian Paints Royale Aspira (Zero VOC)'
  }
];

export const INITIAL_PROJECT_ALLOCATIONS: ProjectMaterialAllocation[] = [
  {
    id: 'pma-1',
    projectId: 'PRJ-2026-001',
    materialId: 'mat-1',
    materialName: 'UltraTech Super Premium Cement (PPC)',
    category: 'Cement',
    allocatedQuantity: 600,
    usedQuantity: 480,
    remainingQuantity: 120,
    unit: 'Bags',
    unitCost: 420,
    totalCost: 252000,
    brand: 'UltraTech Super PPC',
    imageUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'pma-2',
    projectId: 'PRJ-2026-001',
    materialId: 'mat-2',
    materialName: 'Tata Tiscon 550D TMT Rebars',
    category: 'Steel',
    allocatedQuantity: 18,
    usedQuantity: 16.2,
    remainingQuantity: 1.8,
    unit: 'Tons',
    unitCost: 68500,
    totalCost: 1233000,
    brand: 'Tata Tiscon 550D',
    imageUrl: 'https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'pma-3',
    projectId: 'PRJ-2026-001',
    materialId: 'mat-3',
    materialName: 'Italian Statuario Marble Slabs',
    category: 'Marble',
    allocatedQuantity: 1400,
    usedQuantity: 950,
    remainingQuantity: 450,
    unit: 'Sq.Ft',
    unitCost: 1450,
    totalCost: 2030000,
    brand: 'Carrara Statuario Grade A+',
    imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'pma-4',
    projectId: 'PRJ-2026-001',
    materialId: 'mat-4',
    materialName: 'Kajaria Eternity 1200x2400mm Porcelain Slabs',
    category: 'Tiles',
    allocatedQuantity: 850,
    usedQuantity: 400,
    remainingQuantity: 450,
    unit: 'Sq.Ft',
    unitCost: 220,
    totalCost: 187000,
    brand: 'Kajaria Eternity Porcelain',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=400&q=80'
  }
];

export const INITIAL_MATERIAL_REQUESTS: MaterialRequest[] = [
  {
    id: 'mr-1',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    materialId: 'mat-1',
    materialName: 'UltraTech Super Premium Cement (PPC)',
    quantityRequested: 100,
    unit: 'Bags',
    requestedById: 'emp-4',
    requestedByName: 'Rajesh Kumar (Supervisor)',
    requestDate: '2026-11-15 14:20',
    status: 'Pending',
    urgency: 'Standard',
    notes: 'Required for plunge pool retaining wall leveling and foyer marble bedding layer.'
  },
  {
    id: 'mr-2',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    materialId: 'mat-5',
    materialName: 'Burma Teak Seasoned Wood Planks',
    quantityRequested: 25,
    unit: 'Cubic Feet',
    requestedById: 'emp-6',
    requestedByName: 'Natasha Fernandez',
    requestDate: '2026-11-13 11:00',
    status: 'Approved',
    urgency: 'Standard',
    notes: 'Approved for Master Walk-in Wardrobe frame manufacturing at joinery facility.',
    approvedById: 'usr-2'
  }
];

export const INITIAL_SUPPLIERS: Supplier[] = [
  {
    id: 'sup-1',
    supplierCode: 'SUP-01',
    supplierName: 'Deccan Infra & Building Materials Ltd',
    companyName: 'Deccan Infra Group',
    contactNumber: '+91 98490 22101',
    email: 'orders@deccaninfra.com',
    address: 'Plot 12, Industrial Area, Sanathnagar, Hyderabad 500018',
    gstNumber: '36AABCD1234E1Z8',
    suppliedMaterials: ['Cement', 'Sand', 'Paint', 'Waterproofing'],
    totalPurchaseAmount: 4850000,
    outstandingBalance: 320000,
    rating: 4.9
  },
  {
    id: 'sup-2',
    supplierCode: 'SUP-02',
    supplierName: 'Bharat Ispat & Structural Steels',
    companyName: 'Bharat Ispat Corp',
    contactNumber: '+91 98220 55431',
    email: 'sales@bharatispat.in',
    address: 'Steel Yard Road, Navi Mumbai 400705',
    gstNumber: '27AABCB9876F1Z4',
    suppliedMaterials: ['Steel', 'TMT Bars', 'Structural Beams'],
    totalPurchaseAmount: 11200000,
    outstandingBalance: 650000,
    rating: 4.8
  },
  {
    id: 'sup-3',
    supplierCode: 'SUP-03',
    supplierName: 'Classic Marble Company (CMC) International',
    companyName: 'CMC Luxury Surfaces Ltd',
    contactNumber: '+91 98200 44090',
    email: 'info@classicmarble.com',
    address: 'Bandra-Kurla Complex, Mumbai 400051',
    gstNumber: '27AAACC4455D1ZQ',
    suppliedMaterials: ['Marble', 'Granite', 'Onyx Slabs'],
    totalPurchaseAmount: 8400000,
    outstandingBalance: 420000,
    rating: 5.0
  },
  {
    id: 'sup-4',
    supplierCode: 'SUP-04',
    supplierName: 'Apex Surface & Stone Solutions',
    companyName: 'Apex Surfaces Pvt Ltd',
    contactNumber: '+91 99001 88320',
    email: 'contact@apexsurfaces.in',
    address: 'Ring Road, Bengaluru 560038',
    gstNumber: '29AABCS8899K1ZM',
    suppliedMaterials: ['Tiles', 'Porcelain Slabs', 'Adhesives'],
    totalPurchaseAmount: 3600000,
    outstandingBalance: 180000,
    rating: 4.7
  }
];

export const INITIAL_EXPENSES: Expense[] = [
  {
    id: 'exp-1',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    category: 'Material',
    description: 'Procurement of 250 bags UltraTech Super Cement and M-Sand for pool deck concrete works',
    amount: 145000,
    vendorName: 'Deccan Infra & Building Materials Ltd',
    expenseDate: '2026-11-12',
    paidVia: 'Bank Transfer',
    status: 'Approved',
    recordedById: 'emp-5',
    recordedByName: 'Ananya Desai'
  },
  {
    id: 'exp-2',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    category: 'Labor',
    description: 'Weekly labor muster payment: 18 skilled masons, carpenters, and electricians',
    amount: 185000,
    vendorName: 'Sri Balaji Construction Manpower Services',
    expenseDate: '2026-11-10',
    paidVia: 'Bank Transfer',
    status: 'Approved',
    recordedById: 'emp-5',
    recordedByName: 'Ananya Desai'
  },
  {
    id: 'exp-3',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    category: 'Equipment',
    description: 'JCB earthmover & hydraulic telescopic boom lift rental for 4 days',
    amount: 48000,
    vendorName: 'HydraTech Heavy Equipment Hire',
    expenseDate: '2026-11-04',
    paidVia: 'UPI',
    status: 'Approved',
    recordedById: 'emp-5',
    recordedByName: 'Ananya Desai'
  },
  {
    id: 'exp-4',
    projectId: 'PRJ-2026-002',
    projectName: 'The Penthouse Horizon',
    category: 'Material',
    description: 'Bespoke custom brass lighting tracks and architectural linear LED profiles',
    amount: 220000,
    vendorName: 'Luceplan Architectural Lighting',
    expenseDate: '2026-11-06',
    paidVia: 'Bank Transfer',
    status: 'Approved',
    recordedById: 'emp-5',
    recordedByName: 'Ananya Desai'
  }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'inv-01',
    invoiceNumber: 'INV-2025-089',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    customerId: 'cust-1',
    customerName: 'Dr. Arvind & Neha Kapoor',
    issueDate: '2025-11-15',
    dueDate: '2025-11-30',
    items: [
      { id: 'i-1', description: 'Advance Commitment Fee & Architectural Concept Retainer', quantity: 1, unitPrice: 5000000, total: 5000000 }
    ],
    subtotal: 5000000,
    taxRatePercent: 18,
    taxAmount: 900000,
    totalAmount: 5900000,
    amountPaid: 5900000,
    balanceDue: 0,
    status: 'Paid',
    notes: 'Paid via RTGS on Nov 18, 2025.'
  },
  {
    id: 'inv-02',
    invoiceNumber: 'INV-2026-014',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    customerId: 'cust-1',
    customerName: 'Dr. Arvind & Neha Kapoor',
    issueDate: '2026-06-20',
    dueDate: '2026-07-05',
    items: [
      { id: 'i-2', description: 'Milestone 4 Completion: Full RCC Cantilever Frame & Post-Tensioned Slabs', quantity: 1, unitPrice: 5500000, total: 5500000 }
    ],
    subtotal: 5500000,
    taxRatePercent: 18,
    taxAmount: 990000,
    totalAmount: 6490000,
    amountPaid: 6490000,
    balanceDue: 0,
    status: 'Paid',
    notes: 'Paid via HDFC Bank NEFT on June 28, 2026.'
  },
  {
    id: 'inv-03',
    invoiceNumber: 'INV-2026-042',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    customerId: 'cust-1',
    customerName: 'Dr. Arvind & Neha Kapoor',
    issueDate: '2026-10-05',
    dueDate: '2026-10-25',
    items: [
      { id: 'i-3', description: 'Milestone 5 Completion: Masonry, Waterproofing & MEP Conduiting', quantity: 1, unitPrice: 4500000, total: 4500000 }
    ],
    subtotal: 4500000,
    taxRatePercent: 18,
    taxAmount: 810000,
    totalAmount: 5310000,
    amountPaid: 4110000,
    balanceDue: 1200000,
    status: 'Partially Paid',
    notes: 'Balance ₹12,00,000 scheduled for release along with Milestone 6.'
  }
];

export const INITIAL_PAYMENTS: PaymentReceipt[] = [
  {
    id: 'pay-01',
    receiptNumber: 'REC-2025-089',
    invoiceId: 'inv-01',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    customerId: 'cust-1',
    customerName: 'Dr. Arvind & Neha Kapoor',
    amount: 5900000,
    paymentDate: '2025-11-18',
    paymentMode: 'NEFT/RTGS',
    transactionRef: 'HDFCR520251118009841',
    status: 'Cleared'
  },
  {
    id: 'pay-02',
    receiptNumber: 'REC-2026-014',
    invoiceId: 'inv-02',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    customerId: 'cust-1',
    customerName: 'Dr. Arvind & Neha Kapoor',
    amount: 6490000,
    paymentDate: '2026-06-28',
    paymentMode: 'NEFT/RTGS',
    transactionRef: 'ICICIR520260628001429',
    status: 'Cleared'
  },
  {
    id: 'pay-03',
    receiptNumber: 'REC-2026-042',
    invoiceId: 'inv-03',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    customerId: 'cust-1',
    customerName: 'Dr. Arvind & Neha Kapoor',
    amount: 4110000,
    paymentDate: '2026-10-18',
    paymentMode: 'NEFT/RTGS',
    transactionRef: 'HDFCR520261018991204',
    status: 'Cleared'
  }
];

export const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: 'doc-1',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    title: 'Architectural Turnkey Agreement & Scope Contract.pdf',
    category: 'Contracts',
    version: 'v1.0 (Signed)',
    fileSize: '4.8 MB',
    fileType: 'PDF',
    uploadedById: 'emp-1',
    uploadedByName: 'Ar. Pratik Wani',
    uploadedDate: '2025-11-12',
    downloadUrl: '#',
    customerAccessible: true
  },
  {
    id: 'doc-2',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    title: 'Structural Stability Certificate & Cantilever Calculations.pdf',
    category: 'Structural Drawings',
    version: 'v2.0',
    fileSize: '12.4 MB',
    fileType: 'PDF',
    uploadedById: 'emp-3',
    uploadedByName: 'Rohan Mehta',
    uploadedDate: '2026-01-28',
    downloadUrl: '#',
    customerAccessible: true
  },
  {
    id: 'doc-3',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    title: 'Master Electrical & Smart Home Lighting Circuit Plan.dwg',
    category: '2D Drawings',
    version: 'v1.4',
    fileSize: '18.2 MB',
    fileType: 'DWG/CAD',
    uploadedById: 'emp-3',
    uploadedByName: 'Rohan Mehta',
    uploadedDate: '2026-09-15',
    downloadUrl: '#',
    customerAccessible: false
  },
  {
    id: 'doc-4',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    title: 'Sanitary & Hansgrohe Axor Fixture Specification Book.pdf',
    category: 'Approvals',
    version: 'v1.1',
    fileSize: '8.6 MB',
    fileType: 'PDF',
    uploadedById: 'emp-6',
    uploadedByName: 'Natasha Fernandez',
    uploadedDate: '2026-10-20',
    downloadUrl: '#',
    customerAccessible: true
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Material Request Awaiting Approval',
    message: 'Rajesh Kumar submitted a request for 100 bags UltraTech Super Cement for Modern Luxury Villa.',
    type: 'material',
    read: false,
    createdAt: '10 minutes ago',
    link: '/admin/materials',
    targetRole: 'all'
  },
  {
    id: 'notif-2',
    title: 'Customer Feedback on 3D Living Lounge',
    message: 'Neha Kapoor left an annotation requesting warmer bronze legs for the console.',
    type: 'approval',
    read: false,
    createdAt: '2 hours ago',
    link: '/admin/projects/PRJ-2026-001',
    targetRole: 'all'
  },
  {
    id: 'notif-3',
    title: 'Daily Site Progress Report Submitted',
    message: 'Day 365 site progress logged with 3 photos for Modern Luxury Villa (Progress +1%).',
    type: 'site',
    read: true,
    createdAt: 'Yesterday',
    link: '/admin/site-reports',
    targetRole: 'all'
  },
  {
    id: 'notif-4',
    title: 'Milestone 4 Payment Cleared',
    message: 'Payment of ₹41,10,000 received from Dr. Arvind Kapoor for Milestone 5.',
    type: 'payment',
    read: true,
    createdAt: '3 days ago',
    link: '/admin/invoices',
    targetRole: 'all'
  }
];

export const INITIAL_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: 'act-1',
    userId: 'usr-4',
    userName: 'Rajesh Kumar',
    userRole: 'Supervisor',
    action: 'Submitted Daily Site Progress Report',
    entityType: 'SiteReport',
    entityId: 'sr-101',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    details: 'Logged work completion for Italian marble dry layout and plunge pool deck waterproofing.',
    timestamp: '2026-11-15 18:45'
  },
  {
    id: 'act-2',
    userId: 'usr-4',
    userName: 'Rajesh Kumar',
    userRole: 'Supervisor',
    action: 'Requested Materials',
    entityType: 'Material',
    entityId: 'mr-1',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    details: 'Requested 100 bags UltraTech PPC Cement from Hyderabad Central Warehouse.',
    timestamp: '2026-11-15 14:20'
  },
  {
    id: 'act-3',
    userId: 'cust-1',
    userName: 'Dr. Arvind & Neha Kapoor',
    userRole: 'Customer',
    action: 'Approved Design Version',
    entityType: 'Design',
    entityId: 'des-02',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    details: 'Approved 3D Exterior Elevation render v2.0 and locked baseline.',
    timestamp: '2026-02-12 11:30',
    previousValue: 'Pending',
    newValue: 'Approved'
  },
  {
    id: 'act-4',
    userId: 'usr-5',
    userName: 'Ananya Desai',
    userRole: 'Accountant',
    action: 'Recorded Payment Receipt',
    entityType: 'Invoice',
    entityId: 'inv-03',
    projectId: 'PRJ-2026-001',
    projectName: 'Modern Luxury Villa',
    details: 'Recorded NEFT payment receipt of ₹41,10,000 against INV-2026-042.',
    timestamp: '2026-10-18 15:10'
  }
];

export const INITIAL_WEBSITE_CMS: WebsiteCMS = {
  branding: {
    studioName: 'Pratik Wani',
    studioSubtitle: 'Architects',
    monogramText: 'PW',
    tagline: 'Architecture · Interiors · Turnkey Execution',
    markLogoDark: '/pratik-wani-mark-dark.png',
    markLogoWhite: '/pratik-wani-mark-white.png',
    fullLogoImage: '/pratik-wani-logo-cropped.png',
    primaryAccentColor: '#b5532a',
    badgeText: '28 National Design Honors',
    accreditationText: 'ISO 9001:2015 & ISO/IEC 27001:2022 Certified Enterprise IT Solutions Provider'
  },
  hero: {
    badgeText: 'No. 24 — Studio Note',
    locationBadge: 'Mumbai / BKC, India · —',
    establishedYear: 'Est. 2024',
    eyebrow: 'Designing Beyond Dimensions',
    headlineLine1: 'Architecture.',
    headlineLine2: 'Interiors.',
    headlineLine3: 'Turnkey Execution.',
    narrative: 'We are an Indian architectural practice creating residential sanctuaries, luxury villas, and bespoke commercial benchmarks with quiet, uncompromising craftsmanship.',
    heroCardImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    heroCardTitle: 'Coastal Villa Sanctuaries',
    heroCardLocation: 'Alibaug Coast · 2026',
    ctaPrimaryText: 'Start a project',
    ctaPrimaryLink: '/contact',
    ctaSecondaryText: 'Explore Selected Works',
    ctaSecondaryLink: '/projects'
  },
  heroTitle: 'Sculpting Timeless Architecture & Luxury Living Spaces',
  heroSubtitle: 'Pratik Wani Architects is an award-winning Indian architecture and interior design firm crafting iconic private residences, luxury villas, and sustainable commercial benchmarks across South Asia.',
  heroImages: [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80'
  ],
  companyStats: {
    projectsCompleted: 142,
    squareFeetBuilt: '3.8M+ Sq.Ft',
    designAwards: 28,
    yearsExcellence: 18
  },
  services: [
    {
      id: 'srv-residential',
      slug: 'residential-interiors',
      title: 'Residential Interiors',
      iconName: 'Home',
      shortDesc: 'Bespoke residential sanctuaries, luxury penthouses, and private estates tailored to quiet contemplation and tactile warmth.',
      detailedDesc: 'We craft timeless residential environments that reflect the unique rhythm of their occupants. From custom Italian joinery to ambient lighting schemes and hand-selected natural stones, every corner is curated with enduring purpose and sensory comfort.',
      deliverables: ['Spatial Planning & Furniture Layouts', 'Custom Millwork & Wardrobe Joinery', 'Natural Stone & Italian Marble Portfolios', 'Circadian Lighting Design', 'Turnkey Styling & Art Curation'],
      featuredImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      published: true
    },
    {
      id: 'srv-hotel',
      slug: 'hotel-interiors',
      title: 'Hotel Interiors',
      iconName: 'Hotel',
      shortDesc: 'Sensory boutique hospitality environments, bespoke guest suites, and evocative arrival lobbies crafted for memorable visitor experiences.',
      detailedDesc: 'Our hotel interior design philosophy merges high-traffic operational durability with intimate sensory luxury. We choreograph guest journeys from tactile lobby reception spaces to serene suites, signature executive cocktail lounges, and restorative wellness spas.',
      deliverables: ['Lobby & Arrival Spatial Schemes', 'Guest Suite Mockups & Turnkey Packages', 'Acoustic Wall Panels & Soundproofing', 'Custom Hospitality FF&E Production', 'Brand-Aligned Architectural Lighting'],
      featuredImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
      published: true
    },
    {
      id: 'srv-office',
      slug: 'office-interiors',
      title: 'Office Interiors',
      iconName: 'Building',
      shortDesc: 'Progressive executive workspaces, tech headquarters, and collaborative studios engineered for cognitive focus and fluid agility.',
      detailedDesc: 'Designing workplaces that attract exceptional talent and foster organic collaboration. We balance open acoustic team zones with contemplative quiet nooks, ergonomic executive boardrooms, and natural biophilic daylight integration for optimum well-being.',
      deliverables: ['Ergonomic Floorplate Strategy', 'Acoustic Ceiling & Wall Panels', 'Integrated Smart AV & Power Plans', 'Breakout & Pantry Lounges', 'Executive Boardroom Joinery'],
      featuredImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      published: true
    },
    {
      id: 'srv-architectural',
      slug: 'architectural-interiors',
      title: 'Architectural Interiors',
      iconName: 'Compass',
      shortDesc: 'Structural interior expressions where raw concrete, steel cantilevers, double-height volumes, and daylight choreograph spatial identity.',
      detailedDesc: 'Where architecture meets interior volume. We sculpt interior envelopes that honor the building’s structural anatomy—celebrating exposed board-marked concrete, sculptural steel stairs, monumental light shafts, and seamless indoor-outdoor floor plate transitions.',
      deliverables: ['Double-Height Volume Design', 'Monumental Staircase Detailing', 'Exposed Basalt & Concrete Finishes', 'Internal Courtyards & Light Wells', 'Structural Glazing Partitions'],
      featuredImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      published: true
    },
    {
      id: 'srv-restaurant',
      slug: 'restaurant-interiors',
      title: 'Restaurant Interiors',
      iconName: 'Utensils',
      shortDesc: 'Immersive dining rooms, craft cocktail bars, and theatrical culinary spaces blending ambient acoustics with intimate lighting.',
      detailedDesc: 'Dining spaces engineered for sensory delight and smooth culinary service flow. We balance theatrical open kitchens, bespoke marble bar counters, atmospheric dim-to-warm lighting, and acoustic dampening to cultivate vibrant conversation and unforgettable gastronomy.',
      deliverables: ['Dining Spatial Capacity Plans', 'Commercial Bar & Counter Detailing', 'Acoustic Dampening Solutions', 'Mood & Intimate Lighting Scenes', 'Custom Banquette & Table Joinery'],
      featuredImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
      published: true
    },
    {
      id: 'srv-landscape',
      slug: 'landscape-design',
      title: 'Landscape Design',
      iconName: 'Trees',
      shortDesc: 'Biophilic reflection pools, native microclimate flora, and stepped stone terraces that dissolve the barrier between indoors and nature.',
      detailedDesc: 'Sensitively weaving endemic flora, stepped stone terraces, and ambient water cascades into everyday spatial circulation. Our landscape designs celebrate the seasons, microclimates, and regional biodiversity while requiring minimal water consumption.',
      deliverables: ['Microclimate Planting Palettes', 'Reflecting Pool Hydraulics', 'Subterranean Irrigation BIM', 'Hardscape Travertine Pavers', 'Outdoor Pavilion Architecture'],
      featuredImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      published: true
    }
  ],
  portfolio: [
    {
      id: 'port-1',
      title: 'Eminence Coastal Villa',
      slug: 'eminence-coastal-villa',
      category: 'Villa',
      location: 'Alibaug Coast, Mumbai',
      completionYear: '2026',
      areaSqFt: '9,500 Sq.Ft',
      coverImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80',
      galleryImages: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'A benchmark cantilever villa balancing natural basalt rock surfaces with warm teak wood and infinity pool.',
      featured: true,
      published: true
    },
    {
      id: 'port-2',
      title: 'Pristine Avenue Pavilion',
      slug: 'pristine-avenue-pavilion',
      category: 'Villa',
      location: 'Jubilee Hills, Hyderabad',
      completionYear: '2025',
      areaSqFt: '6,200 Sq.Ft',
      coverImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=80',
      galleryImages: [
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80'
      ],
      description: 'Panoramic views framed by Italian Statuario marble and bespoke acoustical ceilings.',
      featured: true,
      published: true
    },
    {
      id: 'port-3',
      title: 'Kuwait Royal Residence',
      slug: 'kuwait-royal-residence',
      category: 'Interior Design',
      location: 'Kuwait City, Gulf',
      completionYear: '2025',
      areaSqFt: '8,500 Sq.Ft',
      coverImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
      galleryImages: [],
      description: 'Handcrafted bronze accents, bookmatched onyx, and tailored acoustic wall paneling.',
      featured: true,
      published: true
    },
    {
      id: 'port-4',
      title: 'Worli Sky Penthouse',
      slug: 'worli-sky-penthouse',
      category: 'Apartment',
      location: 'Worli Sea Face, Mumbai',
      completionYear: '2024',
      areaSqFt: '3,800 Sq.Ft',
      coverImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80',
      galleryImages: [],
      description: 'Arabian sea vista penthouse with seamless micro-cement floors and integrated smart circadian luminaires.',
      featured: true,
      published: true
    },
    {
      id: 'port-5',
      title: 'Basalt Courtyard Estate',
      slug: 'basalt-courtyard-estate',
      category: 'Residential',
      location: 'Lavelle Road, Bengaluru',
      completionYear: '2024',
      areaSqFt: '7,400 Sq.Ft',
      coverImage: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1000&q=80',
      galleryImages: [],
      description: 'Passive north-light courtyards, flamed granite colonnades, and internal lily pond sanctuaries.',
      featured: true,
      published: true
    },
    {
      id: 'port-6',
      title: 'Aura Tech Corporate Campus',
      slug: 'aura-tech-campus',
      category: 'Commercial',
      location: 'Financial District, Hyderabad',
      completionYear: '2024',
      areaSqFt: '38,000 Sq.Ft',
      coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
      galleryImages: [],
      description: 'LEED Gold certified commercial workplace with internal green courtyards and sound-dampened meeting pods.',
      featured: true,
      published: true
    }
  ],
  processSteps: [
    {
      step: '01',
      title: 'Climatic Interrogation & Brief',
      description: 'We do not begin with form. We measure sun trajectories, seasonal winds, soil compaction, and family rituals before putting pen to paper.',
      timeline: 'Weeks 1–3'
    },
    {
      step: '02',
      title: 'Spatial Choreography & 3D Prototyping',
      description: 'Every axis, view corridor, and volume is simulated in millimeter BIM CAD to orchestrate daylight, privacy, and seamless flow.',
      timeline: 'Weeks 4–7'
    },
    {
      step: '03',
      title: 'Material Tactility & Mockups',
      description: '1:1 scale mockups of joinery, dry-laid Italian marble slabs, and custom patinated metals inspected in natural daylight.',
      timeline: 'Weeks 8–11'
    },
    {
      step: '04',
      title: 'Turnkey Governance & Daily Site Logs',
      description: 'Single-point structural and finishing supervision. Daily photographic logs and quality reports published live to your client portal.',
      timeline: 'Execution Phase'
    }
  ],
  about: {
    eyebrow: '— The Studio',
    headline: 'A one-room practice, deliberately.',
    manifesto: 'We do not impose a preconceived stylistic stamp onto a landscape. Instead, we interrogate the plot: where the prevailing monsoon wind blows, how the afternoon sun strikes the limestone, and how human bodies will naturally move between light and shade.',
    founderName: 'Ar. Pratik Wani',
    founderRole: 'Principal Architect & Founder',
    founderQuote: 'We design spaces that feel inevitable — minimal, sensory, and timeless.',
    founderPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    studioImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    studioLocationTag: 'BKC, Mumbai HQ',
    corePillars: [
      {
        title: 'Bioclimatic Daylight',
        description: 'Shadow studies and internal courtyards that draw fresh breezes, naturally cooling spaces without artificial noise.'
      },
      {
        title: 'Tactile Material Authenticity',
        description: 'Vein-cut travertine, quarter-sawn oak, slaked lime plaster, and solid hand-patinated brass that develop character over generations.'
      },
      {
        title: '1:1 Millimeter Precision',
        description: 'Single-point turnkey governance with weekly photographic progress logs accessible via our client tracking portal.'
      }
    ]
  },
  pressHonors: [
    {
      id: 'hon-1',
      year: '2025',
      award: 'Architectural Excellence — Luxury Villa of the Year',
      organization: 'National Architecture Conclave',
      project: 'Eminence Coastal Villa'
    },
    {
      id: 'hon-2',
      year: '2024',
      award: 'Best Sustainable Biophilic Residential Design',
      organization: 'Council of Architecture Awards',
      project: 'Basalt Courtyard Estate'
    },
    {
      id: 'hon-3',
      year: '2023',
      award: 'Turnkey Design-Build Integrity Trophy',
      organization: 'Indian Institute of Architects (IIA)',
      project: 'Worli Sky Penthouse'
    }
  ],
  articles: [
    {
      id: 'art-1',
      title: 'Biophilic Design in Indian Luxury Residences: Beyond Just Plants',
      slug: 'biophilic-design-indian-residences',
      excerpt: 'How integrating indoor monsoon courtyards and microclimate temperature drops is defining contemporary Indian luxury living.',
      content: 'In tropical climates like India, true luxury is thermal comfort without synthetic air-conditioning reliance...',
      coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      author: 'Ar. Pratik Wani',
      publishDate: '2026-11-02',
      category: 'Sustainable Architecture',
      readTime: '6 min read',
      published: true
    }
  ],
  testimonials: [
    {
      id: 'test-1',
      clientName: 'Dr. Arvind Kapoor',
      projectTitle: 'Modern Luxury Villa, Jubilee Hills',
      review: 'Pratik Wani Architects transformed our dream into an architectural masterpiece. The live customer tracking portal gave our family total peace of mind throughout construction. Every concrete pour and marble dry-lay was documented with total transparency.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 'test-2',
      clientName: 'Rajesh Singhania',
      projectTitle: 'Penthouse Horizon, Worli Sea Face',
      review: 'Their attention to acoustic engineering and precision Italian joinery is unmatched in India. Vikram and his team handled the design approvals flawlessly.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    }
  ],
  teamMembers: [
    {
      id: 'tm-1',
      name: 'Ar. Pratik Wani',
      role: 'Principal Architect & MD',
      credentials: 'B.Arch (SPA Delhi), M.Arch (AA London), IIA',
      bio: 'Over 20 years pioneering contemporary South Asian architecture with emphasis on vernacular minimalism and structural drama.',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'tm-2',
      name: 'Natasha Fernandez',
      role: 'Design Director - Interiors',
      credentials: 'M.Des (Politecnico di Milano)',
      bio: 'Renowned for sophisticated material palettes, bespoke furniture detailing, and custom European finishes.',
      photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'tm-3',
      name: 'Rohan Mehta',
      role: 'Lead BIM & Technical Architect',
      credentials: 'B.Arch (CEPT Ahmedabad)',
      bio: 'Specialist in parametric modeling, complex cantilever structural coordination, and sustainable thermal analysis.',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
    }
  ],
  contactInfo: {
    email: 'contact@pratikwani.com',
    phone: '+91 (022) 4890 2200 / +91 98200 11223',
    whatsapp: '+91 98201 44521',
    address: 'Pratik Wani House, 8th Floor, Bandra-Kurla Complex (BKC), Mumbai 400051',
    workingHours: 'Mon – Sat: 09:30 AM – 07:00 PM IST',
    branches: [
      {
        id: 'br-1',
        tag: 'Headquarters',
        name: 'Mumbai Studio',
        address: 'Pratik Wani House, 8th Floor, Bandra-Kurla Complex (BKC), Mumbai 400051',
        phone: '+91 (022) 4890 2200',
        email: 'mumbai@pratikwani.com'
      },
      {
        id: 'br-2',
        tag: 'Southern Studio',
        name: 'Hyderabad Studio',
        address: 'Road No. 36, Jubilee Hills, Hyderabad 500033',
        phone: '+91 98201 44521',
        email: 'hyderabad@pratikwani.com'
      },
      {
        id: 'br-3',
        tag: 'Karnataka Studio',
        name: 'Bengaluru Studio',
        address: 'Lavelle Road, Shanthala Nagar, Bengaluru 560001',
        phone: '+91 98450 11234',
        email: 'bengaluru@pratikwani.com'
      }
    ],
    gstNumber: '27AAACA1990F1Z2',
    registrationNumber: 'ISO 9001:2015 & ISO/IEC 27001:2022 Certified',
    googleMapsUrl: 'https://maps.google.com/?q=Bandra+Kurla+Complex+Mumbai',
    studioIntro: 'Pratik Wani Architects is an award-winning Indian architecture, interior design, and turnkey practice based in Mumbai. We design spaces that feel inevitable — minimal, sensory, and timeless across luxury residential sanctuaries, boutique hotels, executive corporate headquarters, and biophilic landscapes.',
    brandQuote: 'Architecture is not merely the arrangement of stone and glass, but the quiet choreography of daylight, shadow, and human life.',
    brandQuoteAuthor: 'Ar. Pratik Wani · Principal Architect',
    websiteLinks: [
      { label: 'Home Page', url: '/', description: 'Studio overview, manifesto, and core highlights' },
      { label: 'Portfolio & Works', url: '/projects', description: 'Curated architectural villas, penthouses & campuses' },
      { label: 'Specialized Services', url: '/services', description: 'Six dedicated interior architecture disciplines' },
      { label: 'About the Studio', url: '/about', description: 'Founding philosophy, design team & credentials' },
      { label: 'Client Live ERP Portal', url: '/project/track/PRJ-2026-001', description: 'Real-time daily site progress, CAD logs & milestone tracking' }
    ]
  },
  socialLinks: {
    instagram: 'https://instagram.com/pratikwani.architects',
    linkedin: 'https://linkedin.com/company/pratik-wani-architects',
    houzz: 'https://houzz.in/pro/pratikwani',
    pinterest: 'https://pinterest.com/pratikwani',
    behance: 'https://behance.net/pratikwani'
  },
  footer: {
    locationHeader: 'Mumbai · BKC Headquarters, India',
    tagline: "Let's design something quiet.",
    taglineEmphasized: 'something',
    description: 'Pratik Wani Architects is an award-winning Indian architecture, interior design, and turnkey practice. Designing spaces that feel inevitable — minimal, sensory, and timeless.',
    copyright: '© 2026 Pratik Wani Architects Pvt Ltd. All rights reserved.',
    registrationNote: 'ISO 9001:2015 & ISO/IEC 27001:2022 Certified Enterprise IT Solutions Provider'
  },
  backgroundAudio: {
    enabled: true,
    title: 'Architectural Minimalist Ambient',
    artist: 'Pratik Wani Studio Soundscape',
    url: '/audio/ambient.mp3',
    sourceType: 'audio',
    autoplay: true,
    loop: true,
    defaultVolume: 35
  },
  lastPublishedAt: '2026-11-16 10:00'
};

export const INITIAL_CONTACT_INQUIRIES: ContactInquiry[] = [
  {
    id: 'inq-101',
    fullName: 'Ananya Deshmukh',
    email: 'ananya.deshmukh@altiscap.com',
    phone: '+91 98201 55632',
    city: 'Alibaug / Mumbai',
    projectType: 'Cliff-Edge Luxury Villa',
    budget: '₹7 Cr - ₹15 Cr',
    message: 'Looking for a sustainable tropical modern villa design on a 2-acre contoured seaside plot in Alibaug. Requires exposed basalt stone, rainwater harvesting, and cantilever infinity pool.',
    source: 'Contact Page',
    submittedAt: '22 Nov 2026, 06:45 PM',
    status: 'New'
  },
  {
    id: 'inq-102',
    fullName: 'Siddharth & Rhea Singhania',
    email: 'siddharth@singhanialogistics.com',
    phone: '+91 98190 77312',
    city: 'Worli, Mumbai',
    projectType: 'Duplex Penthouse Interior',
    budget: '₹3 Cr - ₹7 Cr',
    message: 'Turnkey interior architecture for 7,500 sq ft sea-facing penthouse. Interested in quiet luxury materiality, custom teak joinery, and smart automation integration.',
    source: 'Home Page',
    submittedAt: '21 Nov 2026, 02:20 PM',
    status: 'In Review'
  },
  {
    id: 'inq-103',
    fullName: 'Karan Mehra',
    email: 'karan.mehra@korehospitality.in',
    phone: '+91 97112 44901',
    city: 'North Goa',
    projectType: 'Boutique Heritage Resort',
    budget: '₹15 Cr+ (Bespoke Estate / Commercial)',
    message: 'Restoration and 18-key villa expansion of an 1800s Portuguese estate in North Goa. Looking for turnkey architectural and landscape consultation.',
    source: 'Contact Page',
    submittedAt: '19 Nov 2026, 11:15 AM',
    status: 'Contacted'
  },
  {
    id: 'inq-104',
    fullName: 'Dr. Tarun Verma',
    email: 't.verma@apexhealth.org',
    phone: '+91 98450 33219',
    city: 'Bengaluru',
    projectType: 'Contemporary Minimalist Residence',
    budget: '₹3 Cr - ₹7 Cr',
    message: 'Planning a 4BHK bioclimatic home with internal courtyard and solar passive shading on an 8,000 sq ft corner site.',
    source: 'Home Page',
    submittedAt: '15 Nov 2026, 09:30 AM',
    status: 'Converted'
  }
];


