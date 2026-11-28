// Comprehensive Database-Ready TypeScript Types for Architecture & Interior Design Management System

export type TenantStatus = 'active' | 'inactive';
export type TenantPlan = 'Starter' | 'Professional' | 'Enterprise';

export interface TenantCompany {
  id: string;
  companyName: string;
  slug: string;
  domain: string;
  ownerName: string;
  ownerEmail: string;
  ownerPassword?: string;
  ownerPhone: string;
  status: TenantStatus;
  plan: TenantPlan;
  subscriptionRenewalDate: string;
  monthlyFee: number;
  createdAt: string;
  projectsCount: number;
  staffCount: number;
  storageUsedGB: number;
  storageLimitGB: number;
  isCurrentTenant?: boolean;
}

export type UserRole = 'admin' | 'project_manager' | 'supervisor' | 'accountant' | 'architect' | 'custom' | 'superadmin' | 'client';

export type PermissionLevel = 'view' | 'create' | 'edit' | 'delete' | 'approve' | 'export';

export type ModuleName = 
  | 'projects' 
  | 'tasks' 
  | 'site_reports' 
  | 'materials' 
  | 'finance' 
  | 'employees' 
  | 'customers' 
  | 'documents' 
  | 'website' 
  | 'roles';

export interface RolePermission {
  module: ModuleName;
  actions: PermissionLevel[];
}

export interface CustomRole {
  id: string;
  name: string;
  description: string;
  color: string;
  permissions: RolePermission[];
  assignedUserIds: string[];
  assignedProjectIds: string[];
}

export interface ProjectRoleAssignment {
  userId: string;
  projectId: string;
  role: UserRole | string;
  assignedAt: string;
  permissionsOverride?: RolePermission[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  customRoleId?: string;
  designation: string;
  department: string;
  avatar: string;
  phone: string;
  projectRoles?: Record<string, string>; // projectId -> role in that project
}

export type ProjectStatus = 
  | 'Enquiry'
  | 'Planning'
  | 'Design'
  | 'Design Approval'
  | 'In Progress'
  | 'On Hold'
  | 'Pending'
  | 'Completed'
  | 'Cancelled';

export type ProjectCategory = 'Residential' | 'Commercial' | 'Office' | 'Villa' | 'Apartment' | 'Interior Design' | 'Renovation' | 'Hospitality';

export type ProjectPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface ProjectFinance {
  totalBudget: number;
  architectureCost: number;
  interiorCost: number;
  constructionCost: number;
  materialBudget: number;
  laborBudget: number;
  otherExpenses: number;
  advancePayment: number;
  amountReceived: number;
  remainingAmount: number;
  materialExpenseActual: number;
  laborExpenseActual: number;
  otherExpenseActual: number;
}

export interface Project {
  id: string;
  projectCode: string;
  name: string;
  category: ProjectCategory;
  projectType: string;
  customerId: string;
  customerName: string;
  description: string;
  coverImage: string;
  location: string;
  siteAddress: string;
  googleMapsUrl?: string;
  startDate: string;
  expectedCompletionDate: string;
  actualCompletionDate?: string;
  priority: ProjectPriority;
  status: ProjectStatus;
  completionPercentage: number;
  finance: ProjectFinance;
  assignedTeam: {
    projectManagerId?: string;
    leadArchitectId?: string;
    supervisorId?: string;
    accountantId?: string;
    teamMemberIds: string[];
  };
  trackingToken: string;
  trackingLinkActive: boolean;
  trackingLinkExpiresAt?: string;
  totalAreaSqFt?: number;
  createdAt: string;
  updatedAt: string;
}

export type MilestoneStatus = 'Pending' | 'In Progress' | 'Completed' | 'Delayed';

export interface Milestone {
  id: string;
  projectId: string;
  title: string;
  description: string;
  targetDate: string;
  completedDate?: string;
  status: MilestoneStatus;
  order: number;
  completionPercentage: number;
}

export type TaskStatus = 'Pending' | 'In Progress' | 'Under Review' | 'Completed' | 'Delayed' | 'On Hold';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface TaskComment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  projectName?: string;
  milestoneId?: string;
  milestoneTitle?: string;
  title: string;
  description: string;
  assignedToId: string;
  assignedToName: string;
  assignedToAvatar: string;
  assignedDepartment: string;
  startDate: string;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus;
  completionPercentage: number;
  dependencies?: string[]; // Task IDs
  referenceFiles?: string[];
  comments: TaskComment[];
  createdAt: string;
}

export interface Employee {
  id: string;
  employeeCode: string;
  fullName: string;
  profilePhoto: string;
  mobileNumber: string;
  email: string;
  address: string;
  department: 'Architecture' | 'Interior Design' | 'Engineering' | 'Construction' | 'Site Management' | 'Accounts' | 'Administration' | 'Marketing';
  designation: string;
  skills: string[];
  joiningDate: string;
  salary: number;
  employmentStatus: 'Full Time' | 'Contract' | 'Probation' | 'Inactive';
  assignedProjectIds: string[];
  assignedTaskIds: string[];
  documents?: { name: string; url: string; type: string }[];
  attendanceRate: number; // e.g. 96%
  performanceScore: number; // e.g. 4.8 / 5
}

export interface Customer {
  id: string;
  customerCode: string;
  fullName: string;
  profilePhoto: string;
  mobileNumber: string;
  email: string;
  address: string;
  companyName?: string;
  projectLocation?: string;
  customerRequirements: string;
  assignedProjectIds?: string[];
  totalProjectValue: number;
  totalPayments: number;
  outstandingBalance: number;
  status: 'Lead' | 'Active' | 'Completed' | 'Archived';
  inquiryDate: string;
  assignedProjectManagerId?: string;
  communicationNotes?: { date: string; note: string; author: string }[];
}

export type InquiryStatus = 'New' | 'In Review' | 'Contacted' | 'Converted' | 'Archived';
export type InquirySource = 'Contact Page' | 'Home Page' | 'Direct';

export interface ContactInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  projectType?: string;
  budget?: string;
  message: string;
  source: InquirySource;
  submittedAt: string;
  status: InquiryStatus;
  notes?: string;
}

export type DesignCategory = '2D Floor Plan' | '3D Exterior Render' | '3D Interior Render' | 'Structural Drawing' | 'Electrical & Plumbing' | 'Landscape Plan';
export type ApprovalStatus = 'Pending' | 'Approved' | 'Rejected' | 'Changes Requested';

export interface DesignAnnotation {
  id: string;
  xPercent: number;
  yPercent: number;
  comment: string;
  author: string;
  createdAt: string;
}

export interface DesignItem {
  id: string;
  projectId: string;
  title: string;
  category: DesignCategory;
  description: string;
  version: string; // e.g. "v1.0", "v2.1"
  uploadedById: string;
  uploadedByName: string;
  submissionDate: string;
  imageUrl: string;
  pdfUrl?: string;
  approvalDeadline: string;
  approvalStatus: ApprovalStatus;
  locked: boolean; // Locked once approved
  customerDecisionComment?: string;
  customerDecisionDate?: string;
  annotations: DesignAnnotation[];
  previousVersionId?: string;
  revisionHistory: {
    version: string;
    date: string;
    status: ApprovalStatus;
    notes?: string;
    imageUrl: string;
  }[];
}

export interface DailySiteReport {
  id: string;
  projectId: string;
  projectName: string;
  date: string;
  weatherCondition: 'Sunny & Clear' | 'Partly Cloudy' | 'Rainy / Wet' | 'Humid' | 'Extreme Heat';
  supervisorId: string;
  supervisorName: string;
  laborAttendance: {
    category: 'Masons' | 'Carpenters' | 'Electricians' | 'Plumbers' | 'Painters' | 'General Helpers' | 'Steel Fixers';
    count: number;
  }[];
  workCompletedToday: string;
  workPlannedTomorrow: string;
  siteIssues: string;
  safetyObservations: string;
  materialConsumed: {
    materialName: string;
    quantity: number;
    unit: string;
  }[];
  sitePhotos: {
    url: string;
    caption: string;
    isBeforeAfter?: boolean;
    type?: 'regular' | 'before' | 'after';
  }[];
  supervisorApproved: boolean;
  completionProgressIncrement?: number; // e.g. +2%
  createdAt: string;
}

export type MaterialCategory = 
  | 'Cement'
  | 'Steel'
  | 'Bricks'
  | 'Sand'
  | 'Tiles'
  | 'Marble'
  | 'Paint'
  | 'Electrical Materials'
  | 'Plumbing Materials'
  | 'Wood'
  | 'Glass'
  | 'Hardware'
  | 'Interior Materials'
  | 'Other Materials';

export interface Material {
  id: string;
  materialCode: string;
  name: string;
  category: MaterialCategory;
  description: string;
  imageUrl: string;
  unit: string; // Bags, Tons, Sq.Ft, Liters, Units
  supplierId: string;
  supplierName: string;
  purchasePrice: number;
  stockQuantity: number;
  minimumStock: number;
  warehouseLocation: string;
  customerVisible: boolean;
  qualityBrandName?: string;
}

export interface ProjectMaterialAllocation {
  id: string;
  projectId: string;
  materialId: string;
  materialName: string;
  category: MaterialCategory;
  allocatedQuantity: number;
  usedQuantity: number;
  remainingQuantity: number;
  unit: string;
  unitCost: number;
  totalCost: number;
  brand: string;
  imageUrl: string;
}

export interface MaterialRequest {
  id: string;
  projectId: string;
  projectName: string;
  materialId: string;
  materialName: string;
  quantityRequested: number;
  unit: string;
  requestedById: string;
  requestedByName: string;
  requestDate: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Dispatched';
  urgency: 'Standard' | 'Urgent';
  notes?: string;
  approvedById?: string;
}

export interface Supplier {
  id: string;
  supplierCode: string;
  supplierName: string;
  companyName: string;
  contactNumber: string;
  email: string;
  address: string;
  gstNumber: string;
  suppliedMaterials: string[];
  totalPurchaseAmount: number;
  outstandingBalance: number;
  rating: number; // 1-5
}

export interface Expense {
  id: string;
  projectId: string;
  projectName: string;
  category: 'Material' | 'Labor' | 'Architectural Design' | 'Interior Design' | 'Permits & Approvals' | 'Transportation' | 'Equipment' | 'Miscellaneous';
  description: string;
  amount: number;
  vendorName: string;
  expenseDate: string;
  paidVia: 'Bank Transfer' | 'Cheque' | 'UPI' | 'Cash';
  receiptUrl?: string;
  status: 'Pending' | 'Approved' | 'Reimbursed';
  recordedById: string;
  recordedByName: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  projectId: string;
  projectName: string;
  customerId: string;
  customerName: string;
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  taxRatePercent: number; // 18% GST typical
  taxAmount: number;
  totalAmount: number;
  amountPaid: number;
  balanceDue: number;
  status: 'Draft' | 'Sent' | 'Paid' | 'Partially Paid' | 'Overdue';
  notes?: string;
}

export interface PaymentReceipt {
  id: string;
  receiptNumber: string;
  invoiceId: string;
  projectId: string;
  projectName: string;
  customerId: string;
  customerName: string;
  amount: number;
  paymentDate: string;
  paymentMode: 'NEFT/RTGS' | 'Cheque' | 'UPI' | 'Card';
  transactionRef: string;
  status: 'Cleared' | 'Pending';
}

export interface DocumentItem {
  id: string;
  projectId: string;
  projectName: string;
  title: string;
  category: 'Customer Documents' | 'Agreements' | 'Floor Plans' | '2D Drawings' | '3D Renderings' | 'Structural Drawings' | 'Site Photos' | 'Material Bills' | 'Invoices' | 'Contracts' | 'Approvals' | 'Handover Docs';
  version: string;
  fileSize: string;
  fileType: string;
  uploadedById: string;
  uploadedByName: string;
  uploadedDate: string;
  downloadUrl: string;
  customerAccessible: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'project' | 'task' | 'approval' | 'material' | 'payment' | 'system' | 'site';
  read: boolean;
  createdAt: string;
  link?: string;
  targetRole?: UserRole | 'all';
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  action: string;
  entityType: 'Project' | 'Task' | 'Design' | 'Material' | 'Invoice' | 'SiteReport' | 'Role' | 'Customer';
  entityId: string;
  projectId?: string;
  projectName?: string;
  details: string;
  timestamp: string;
  previousValue?: string;
  newValue?: string;
}

export interface WebsiteArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  publishDate: string;
  category: string;
  readTime: string;
  published: boolean;
}

export interface WebsitePortfolioProject {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  location: string;
  completionYear: string;
  areaSqFt: string;
  coverImage: string;
  galleryImages: string[];
  description: string;
  featured: boolean;
  published: boolean;
}

export interface WebsiteService {
  id: string;
  slug?: string;
  title: string;
  iconName: string;
  shortDesc: string;
  detailedDesc: string;
  deliverables: string[];
  featuredImage: string;
  published: boolean;
  features?: string[];
  galleryImages?: string[];
}

export interface WebsiteBranding {
  studioName: string;
  studioSubtitle: string;
  monogramText: string;
  tagline: string;
  markLogoDark: string;
  markLogoWhite: string;
  fullLogoImage: string;
  primaryAccentColor: string;
  badgeText: string;
  accreditationText: string;
}

export interface WebsiteHero {
  badgeText: string;
  locationBadge: string;
  establishedYear: string;
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  headlineLine3: string;
  narrative: string;
  heroCardImage: string;
  heroCardTitle: string;
  heroCardLocation: string;
  ctaPrimaryText: string;
  ctaPrimaryLink: string;
  ctaSecondaryText: string;
  ctaSecondaryLink: string;
}

export interface WebsiteProcessStep {
  step: string;
  title: string;
  description: string;
  timeline: string;
}

export interface WebsitePressHonor {
  id: string;
  year: string;
  award: string;
  organization: string;
  project: string;
}

export interface WebsiteAboutPillar {
  title: string;
  description: string;
}

export interface WebsiteAbout {
  eyebrow: string;
  headline: string;
  manifesto: string;
  founderName: string;
  founderRole: string;
  founderQuote: string;
  founderPhoto: string;
  studioImage: string;
  studioLocationTag: string;
  corePillars: WebsiteAboutPillar[];
}

export interface WebsiteContactBranch {
  id: string;
  tag: string;
  name: string;
  address: string;
  phone: string;
  email?: string;
}

export interface WebsiteQuickLink {
  label: string;
  url: string;
  description?: string;
}

export interface WebsiteContactInfo {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  workingHours: string;
  branches: WebsiteContactBranch[];
  gstNumber: string;
  registrationNumber: string;
  googleMapsUrl?: string;
  studioIntro?: string;
  brandQuote?: string;
  brandQuoteAuthor?: string;
  websiteLinks?: WebsiteQuickLink[];
}

export interface WebsiteFooter {
  locationHeader: string;
  tagline: string;
  taglineEmphasized: string;
  description: string;
  copyright: string;
  registrationNote: string;
}

export interface WebsiteTestimonial {
  id: string;
  clientName: string;
  projectTitle: string;
  review: string;
  rating: number;
  avatar: string;
}

export interface WebsiteTeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
  photo: string;
}

export interface WebsiteBackgroundAudio {
  enabled: boolean;
  title: string;
  artist?: string;
  url: string;
  sourceType: 'auto' | 'audio' | 'youtube';
  autoplay: boolean;
  loop: boolean;
  defaultVolume: number;
}

export interface WebsiteCMS {
  branding: WebsiteBranding;
  hero: WebsiteHero;
  heroTitle: string;
  heroSubtitle: string;
  heroImages: string[];
  companyStats: {
    projectsCompleted: number;
    squareFeetBuilt: string;
    designAwards: number;
    yearsExcellence: number;
  };
  services: WebsiteService[];
  portfolio: WebsitePortfolioProject[];
  processSteps: WebsiteProcessStep[];
  about: WebsiteAbout;
  pressHonors: WebsitePressHonor[];
  articles: WebsiteArticle[];
  testimonials: WebsiteTestimonial[];
  teamMembers: WebsiteTeamMember[];
  contactInfo: WebsiteContactInfo;
  socialLinks: {
    instagram: string;
    linkedin: string;
    houzz: string;
    pinterest: string;
    behance?: string;
  };
  footer: WebsiteFooter;
  backgroundAudio?: WebsiteBackgroundAudio;
  lastPublishedAt: string;
}
