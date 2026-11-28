import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Globe, 
  Sparkles, 
  CheckCircle2, 
  ExternalLink, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  Image as ImageIcon, 
  Building2, 
  Layout, 
  Layers, 
  Star, 
  Award, 
  PhoneCall, 
  FileText, 
  X, 
  Check, 
  ArrowRight,
  FolderKanban,
  Palette,
  Compass,
  Upload,
  Users,
  BookOpen,
  Inbox,
  Mail,
  Phone,
  MapPin,
  Download,
  Search,
  Filter,
  MessageSquare,
  Clock,
  Eye,
  Copy,
  CheckCheck,
  Send,
  MessageCircle,
  Moon,
  Sun,
  Music,
  Volume2,
  VolumeX,
  Volume1,
  Play,
  Pause,
  Sliders,
  LogOut
} from 'lucide-react';
import { extractYouTubeId } from '../../components/common/BackgroundAudioPlayer';
import { useApp } from '../../context/AppContext';
import { Logo } from '../../components/common/Logo';
import { 
  WebsitePortfolioProject, 
  WebsiteService, 
  WebsiteProcessStep, 
  WebsitePressHonor,
  WebsiteContactBranch,
  WebsiteTeamMember,
  WebsiteArticle,
  WebsiteTestimonial,
  ContactInquiry,
  InquiryStatus,
  WebsiteContactInfo,
  WebsiteQuickLink
} from '../../types';

// Curated architectural photography presets
const IMAGE_PRESETS = [
  { label: 'Minimalist Concrete Villa', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop' },
  { label: 'Warm Timber Pavilion', url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop' },
  { label: 'Brutalist Courtyard Residence', url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop' },
  { label: 'Sculptural Modernist Haven', url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop' },
  { label: 'Ethereal Glass Penthouse', url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop' },
  { label: 'Monolithic Stone Retreat', url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop' }
];

// Curated architectural background audio soundscapes & YouTube streams
const AUDIO_PRESETS = [
  {
    label: 'Minimalist Piano & Strings',
    subtitle: 'Calm ambient piano with subtle cinematic strings',
    type: 'MP3 Audio',
    url: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=ambient-piano-amp-strings-10711.mp3',
    title: 'Architectural Minimalist Ambient',
    artist: 'Pratik Wani Studio Soundscape'
  },
  {
    label: 'Courtyard Rain & Soft Keys',
    subtitle: 'Gentle raindrops on stone courtyard with muted piano chords',
    type: 'MP3 Audio',
    url: 'https://cdn.pixabay.com/download/audio/2021/09/06/audio_2e2ce2e2db.mp3?filename=soft-rain-ambient-111154.mp3',
    title: 'Rain on Travertine Courtyard',
    artist: 'PW Ambient Atmosphere'
  },
  {
    label: 'Modernist Acoustic & Chill',
    subtitle: 'Warm analog guitar and airy acoustic textures',
    type: 'MP3 Audio',
    url: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=cinematic-chillhop-main-6676.mp3',
    title: 'Warm Timber & Daylight Acoustic',
    artist: 'Studio Acoustic Selection'
  },
  {
    label: 'Deep Focus Ambient (YouTube)',
    subtitle: 'Calm architectural space music stream',
    type: 'YouTube Stream',
    url: 'https://www.youtube.com/watch?v=5qap5aO4i9A',
    title: 'Lofi & Ambient Architectural Study',
    artist: 'Lofi Girl Live Soundscape'
  },
  {
    label: 'Peaceful Classical Piano (YouTube)',
    subtitle: 'Timeless relaxing classical piano works',
    type: 'YouTube Stream',
    url: 'https://www.youtube.com/watch?v=WPni755-Krg',
    title: 'Minimalist Classical Piano Pieces',
    artist: 'Curated Classical Ambience'
  }
];

// Dual-Mode Image Input: URL & File Upload with live preview and preset support
interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  helperText?: string;
  presets?: { label: string; url: string }[];
  previewTheme?: 'light' | 'dark';
}

const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label,
  value,
  onChange,
  helperText,
  presets,
  previewTheme = 'light'
}) => {
  const [mode, setMode] = useState<'url' | 'upload'>('url');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      alert('File size exceeds 8MB. Please choose a smaller image.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        onChange(dataUrl);
      }
    };
    reader.readAsDataURL(file);
  };

  const isBase64 = value?.startsWith('data:image');

  return (
    <div className="space-y-2.5 p-3.5 bg-[#f8f4ec] rounded-xl border border-[#2b2b2f]/10">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-display uppercase tracking-editorial text-[#8a8d91] font-semibold">
          {label}
        </label>
        
        {/* URL vs Upload Toggle Buttons */}
        <div className="flex items-center gap-1 bg-white/80 p-0.5 rounded-lg border border-[#2b2b2f]/10 text-[11px] font-display">
          <button
            type="button"
            onClick={() => setMode('url')}
            className={`px-2.5 py-1 rounded-md transition cursor-pointer flex items-center gap-1 ${
              mode === 'url' ? 'bg-[#2b2b2f] text-white font-medium shadow-2xs' : 'text-[#2b2b2f]/70 hover:text-[#0e0e10]'
            }`}
          >
            <Globe className="w-3 h-3" />
            <span>Image URL</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`px-2.5 py-1 rounded-md transition cursor-pointer flex items-center gap-1 ${
              mode === 'upload' ? 'bg-[#2b2b2f] text-white font-medium shadow-2xs' : 'text-[#2b2b2f]/70 hover:text-[#0e0e10]'
            }`}
          >
            <Upload className="w-3 h-3" />
            <span>Upload File</span>
          </button>
        </div>
      </div>

      {/* Input Field depending on active mode */}
      {mode === 'url' ? (
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://images.unsplash.com/... or /asset.png"
            className="flex-1 bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-mono text-[#0e0e10] focus:outline-none focus:border-[#b5532a]"
          />
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/*"
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-[#2b2b2f]/20 hover:border-[#b5532a] text-[#0e0e10] text-xs font-display font-medium shadow-2xs hover:bg-zinc-50 transition cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#b5532a]" />
            <span>{isBase64 ? 'Change Uploaded Image' : 'Select Image from Computer...'}</span>
          </button>
          {isBase64 && (
            <span className="text-[11px] font-mono text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded border border-emerald-300">
              Uploaded Local Image ✓
            </span>
          )}
        </div>
      )}

      {/* Preview Box & Quick Actions */}
      {value && (
        <div className="flex items-center gap-3 pt-1">
          <div className={`h-14 w-20 rounded-lg overflow-hidden border border-[#2b2b2f]/20 flex items-center justify-center shrink-0 ${
            previewTheme === 'dark' ? 'bg-[#0e0e10]' : 'bg-white'
          }`}>
            <img src={value} alt="Preview" className="h-full w-full object-contain p-1" />
          </div>
          <div className="flex-1 min-w-0 text-[11px] text-[#8a8d91] truncate font-mono">
            {value.length > 55 ? `${value.substring(0, 52)}...` : value}
          </div>
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-xs text-red-600 hover:text-red-700 font-medium px-2 py-1 rounded hover:bg-red-50 cursor-pointer"
            title="Clear Image"
          >
            Clear
          </button>
        </div>
      )}

      {/* Preset Pickers (when supplied) */}
      {presets && presets.length > 0 && (
        <div className="pt-2 border-t border-[#2b2b2f]/10">
          <span className="text-[10px] uppercase font-display tracking-editorial text-[#8a8d91] block mb-1">
            Or pick from curated architectural photography:
          </span>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {presets.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onChange(preset.url)}
                className={`h-10 rounded-md overflow-hidden border-2 transition cursor-pointer ${
                  value === preset.url ? 'border-[#b5532a] scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
                title={preset.label}
              >
                <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {helperText && (
        <p className="text-[10px] text-[#8a8d91] font-light">{helperText}</p>
      )}
    </div>
  );
};

export const WebsiteAdminPage: React.FC = () => {
  const { 
    websiteCMS, 
    updateWebsiteCMS, 
    publishWebsiteCMS, 
    currentTenant,
    contactInquiries = [],
    updateContactInquiryStatus,
    deleteContactInquiry,
    addContactInquiry,
    theme,
    toggleTheme
  } = useApp();

  type AdminTab = 'inquiries' | 'branding' | 'hero' | 'portfolio' | 'services' | 'process' | 'about' | 'team' | 'honors' | 'articles' | 'testimonials' | 'contact' | 'footer' | 'music';
  const [activeTab, setActiveTab] = useState<AdminTab>('inquiries');
  const [publishedAlert, setPublishedAlert] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Always show page from top view when switching tabs
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (document.documentElement) document.documentElement.scrollTop = 0;
    if (document.body) document.body.scrollTop = 0;
  }, [activeTab]);

  // Inquiries Tab States
  const [inquirySearchQuery, setInquirySearchQuery] = useState('');
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState<'All' | InquiryStatus>('All');
  const [selectedInquiry, setSelectedInquiry] = useState<ContactInquiry | null>(null);
  const [copiedInquiryId, setCopiedInquiryId] = useState<string | null>(null);

  const handleExportInquiriesCSV = () => {
    const headers = ['ID', 'Full Name', 'Email', 'Phone', 'City', 'Project Type', 'Budget', 'Source', 'Submitted At', 'Status', 'Message'];
    const rows = contactInquiries.map(inq => [
      `"${inq.id}"`,
      `"${(inq.fullName || '').replace(/"/g, '""')}"`,
      `"${(inq.email || '').replace(/"/g, '""')}"`,
      `"${(inq.phone || '').replace(/"/g, '""')}"`,
      `"${(inq.city || '').replace(/"/g, '""')}"`,
      `"${(inq.projectType || '').replace(/"/g, '""')}"`,
      `"${(inq.budget || '').replace(/"/g, '""')}"`,
      `"${inq.source || ''}"`,
      `"${inq.submittedAt || ''}"`,
      `"${inq.status || ''}"`,
      `"${(inq.message || '').replace(/"/g, '""')}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `archistudio_inquiries_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setSuccessMessage('Inquiries exported successfully as CSV.');
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleAddDemoInquiry = () => {
    const cities = ['Mumbai', 'Alibaug', 'Goa', 'Bengaluru', 'Hyderabad', 'Pune'];
    const randomCity = cities[Math.floor(Math.random() * cities.length)];
    const types = ['Luxury Cantilever Villa', 'Duplex Penthouse Interior', 'Heritage Estate Restoration', 'Commercial Studio Space'];
    const randomType = types[Math.floor(Math.random() * types.length)];
    const budgets = ['₹3 Cr - ₹7 Cr', '₹7 Cr - ₹15 Cr', '₹15 Cr+ (Bespoke Estate)'];
    const randomBudget = budgets[Math.floor(Math.random() * budgets.length)];
    const randomCode = Math.floor(Math.random() * 900 + 100);

    const newInq = addContactInquiry({
      fullName: `Test Client ${randomCode}`,
      phone: `+91 98${Math.floor(Math.random() * 89999999 + 10000000)}`,
      email: `client.${randomCode}@example.com`,
      city: randomCity,
      projectType: randomType,
      budget: randomBudget,
      message: `Inquiry test for site in ${randomCity}. Requesting passive architecture, courtyard light wells, and turnkey construction management.`,
      source: 'Contact Page'
    });

    setSuccessMessage(`Test inquiry from ${newInq.fullName} added successfully.`);
    setTimeout(() => setSuccessMessage(null), 3500);
  };

  const handleCopyInquirySummary = (inq: ContactInquiry) => {
    const summary = `Client: ${inq.fullName}\nPhone: ${inq.phone}\nEmail: ${inq.email}\nCity: ${inq.city}\nProject: ${inq.projectType || 'Architecture'}\nBudget: ${inq.budget || 'N/A'}\nSubmitted: ${inq.submittedAt}\nMessage: ${inq.message}`;
    navigator.clipboard.writeText(summary);
    setCopiedInquiryId(inq.id);
    setTimeout(() => setCopiedInquiryId(null), 2500);
  };

  const filteredInquiries = contactInquiries.filter(inq => {
    const matchesStatus = inquiryStatusFilter === 'All' || inq.status === inquiryStatusFilter;
    const query = inquirySearchQuery.toLowerCase().trim();
    const matchesSearch = !query || 
      inq.fullName.toLowerCase().includes(query) ||
      inq.email.toLowerCase().includes(query) ||
      inq.phone.toLowerCase().includes(query) ||
      inq.city.toLowerCase().includes(query) ||
      (inq.projectType && inq.projectType.toLowerCase().includes(query)) ||
      (inq.budget && inq.budget.toLowerCase().includes(query)) ||
      inq.message.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  });

  const countNew = contactInquiries.filter(i => i.status === 'New').length;
  const countInReview = contactInquiries.filter(i => i.status === 'In Review').length;
  const countContacted = contactInquiries.filter(i => i.status === 'Contacted').length;
  const countConverted = contactInquiries.filter(i => i.status === 'Converted').length;
  const countArchived = contactInquiries.filter(i => i.status === 'Archived').length;

  // 1. Branding Form State
  const [brandingForm, setBrandingForm] = useState(websiteCMS.branding || {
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
  });

  // 2. Hero Form State
  const [heroForm, setHeroForm] = useState(websiteCMS.hero || {
    badgeText: '',
    locationBadge: '',
    establishedYear: '',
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
  });

  // Company Statistics
  const [statsForm, setStatsForm] = useState(websiteCMS.companyStats || {
    projectsCompleted: 142,
    squareFeetBuilt: '3.8M+ Sq.Ft',
    designAwards: 28,
    yearsExcellence: 18
  });

  // 3. Portfolio State
  const [portfolioList, setPortfolioList] = useState<WebsitePortfolioProject[]>(websiteCMS.portfolio || []);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    category: 'Residential' as const,
    location: '',
    areaSqFt: '',
    completionYear: '2026',
    coverImage: IMAGE_PRESETS[0].url,
    description: '',
    featured: true
  });

  // 4. Services State
  const [servicesList, setServicesList] = useState<WebsiteService[]>(websiteCMS.services || []);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState({
    title: '',
    slug: '',
    iconName: 'Compass',
    shortDesc: '',
    detailedDesc: '',
    deliverablesString: '',
    featuredImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80'
  });

  // 5. Process Steps State
  const [processList, setProcessList] = useState<WebsiteProcessStep[]>(websiteCMS.processSteps || []);
  const [isProcessModalOpen, setIsProcessModalOpen] = useState(false);
  const [editingProcessStep, setEditingProcessStep] = useState<string | null>(null);
  const [processForm, setProcessForm] = useState({
    step: '01',
    title: '',
    description: '',
    timeline: 'Weeks 1–3'
  });

  // 6. About Form State
  const [aboutForm, setAboutForm] = useState(websiteCMS.about || {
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
  });

  // 7. Press & Honors State
  const [honorsList, setHonorsList] = useState<WebsitePressHonor[]>(websiteCMS.pressHonors || []);
  const [isHonorModalOpen, setIsHonorModalOpen] = useState(false);
  const [honorForm, setHonorForm] = useState({
    year: '2026',
    award: '',
    organization: '',
    project: ''
  });

  // 8. Contact Form State
  const [contactForm, setContactForm] = useState<WebsiteContactInfo>(websiteCMS.contactInfo || {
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
      }
    ],
    gstNumber: '27AAACA1990F1Z2',
    registrationNumber: 'ISO 9001:2015 & ISO/IEC 27001:2022 Certified',
    googleMapsUrl: 'https://maps.google.com/?q=Bandra+Kurla+Complex+Mumbai',
    studioIntro:
      'PW Architects (Pratik Wani Architects) is an acclaimed spatial design and master-planning practice founded in Mumbai. We conceptualize, detail, and execute luxury residences, boutique hospitality, contemporary workspaces, and refined architectural landscapes across India and internationally. Rooted in timeless materiality and contextual modernism, our multidisciplinary team orchestrates architecture from ground-up structural massing to bespoke artisanal interior commissions.',
    brandQuote:
      'Architecture is not merely about occupying space, but choreographing silence, light, and enduring tactile memory.',
    brandQuoteAuthor: 'Pratik Wani · Principal Architect',
    websiteLinks: [
      { label: 'Home Experience', url: '/', description: 'Return to the main architectural overview & showcase' },
      { label: 'Selected Works & Portfolio', url: '/work', description: 'Curated built portfolio across villas and penthouses' },
      { label: 'Design Services & Sectors', url: '/disciplines', description: 'Residential, Hotel, Office, Architectural & Landscape disciplines' },
      { label: 'About the Studio', url: '/studio', description: 'Philosophy, ethos, and leadership team at PW Architects' },
      { label: 'Live Enterprise ERP Portal', url: '/admin', description: 'Client & contractor portal for real-time schedule tracking' },
    ]
  });

  const [socialForm, setSocialForm] = useState(websiteCMS.socialLinks || {
    instagram: 'https://instagram.com/pratikwani.architects',
    linkedin: 'https://linkedin.com/company/pratik-wani-architects',
    houzz: 'https://houzz.in/pro/pratikwani',
    pinterest: 'https://pinterest.com/pratikwani',
    behance: 'https://behance.net/pratikwani'
  });

  // Branch Modal
  const [isBranchModalOpen, setIsBranchModalOpen] = useState(false);
  const [branchForm, setBranchForm] = useState<WebsiteContactBranch>({
    id: '',
    tag: 'Studio',
    name: '',
    address: '',
    phone: '',
    email: ''
  });

  // 9. Footer Form State
  const [footerForm, setFooterForm] = useState(websiteCMS.footer || {
    locationHeader: 'Mumbai · BKC Headquarters, India',
    tagline: "Let's design something quiet.",
    taglineEmphasized: 'something',
    description: 'Pratik Wani Architects is an award-winning Indian architecture, interior design, and turnkey practice. Designing spaces that feel inevitable — minimal, sensory, and timeless.',
    copyright: '© 2026 Pratik Wani Architects Pvt Ltd. All rights reserved.',
    registrationNote: 'ISO 9001:2015 & ISO/IEC 27001:2022 Certified Enterprise IT Solutions Provider'
  });

  // 10. Team Members State
  const [teamList, setTeamList] = useState<WebsiteTeamMember[]>(websiteCMS.teamMembers || []);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [editingTeamId, setEditingTeamId] = useState<string | null>(null);
  const [teamForm, setTeamForm] = useState({
    name: '',
    role: '',
    credentials: '',
    bio: '',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
  });

  // 11. Articles & Blog State
  const [articleList, setArticleList] = useState<WebsiteArticle[]>(websiteCMS.articles || []);
  const [isArticleModalOpen, setIsArticleModalOpen] = useState(false);
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [articleForm, setArticleForm] = useState({
    title: '',
    slug: '',
    category: 'Architecture',
    author: 'Ar. Pratik Wani',
    publishDate: 'Nov 2026',
    readTime: '4 min read',
    excerpt: '',
    content: '',
    coverImage: IMAGE_PRESETS[0].url
  });

  // 12. Testimonials State & Modals
  const [testimonialsList, setTestimonialsList] = useState<WebsiteTestimonial[]>(websiteCMS.testimonials || []);
  const [isTestimonialModalOpen, setIsTestimonialModalOpen] = useState(false);
  const [editingTestimonialId, setEditingTestimonialId] = useState<string | null>(null);
  const [testimonialForm, setTestimonialForm] = useState({
    clientName: '',
    projectTitle: '',
    review: '',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
  });

  // 13. Background Audio State
  const [audioForm, setAudioForm] = useState(websiteCMS.backgroundAudio || {
    enabled: true,
    title: 'Architectural Minimalist Ambient',
    artist: 'Pratik Wani Studio Soundscape',
    url: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=ambient-piano-amp-strings-10711.mp3',
    sourceType: 'auto' as const,
    autoplay: true,
    loop: true,
    defaultVolume: 25
  });

  const [isAdminAudioTesting, setIsAdminAudioTesting] = useState(false);
  const adminAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioFileInputRef = useRef<HTMLInputElement | null>(null);

  const handleSaveAudio = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminAudioRef.current) {
      adminAudioRef.current.pause();
      setIsAdminAudioTesting(false);
    }
    updateWebsiteCMS({
      ...websiteCMS,
      backgroundAudio: audioForm
    });
    flashMessage('Background audio settings saved! Audio changes are live across the public site.');
  };

  const handleAudioFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 20 * 1024 * 1024) {
      alert('Audio file exceeds 20MB. Please choose a smaller audio file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (loadEvt) => {
      const dataUrl = loadEvt.target?.result as string;
      if (dataUrl) {
        setAudioForm(prev => ({
          ...prev,
          url: dataUrl,
          title: prev.title || file.name.replace(/\.[^/.]+$/, ''),
          sourceType: 'audio'
        }));
        flashMessage(`Audio file "${file.name}" loaded successfully.`);
      }
    };
    reader.readAsDataURL(file);
  };

  const flashMessage = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(null), 3500);
  };

  // 1. Save Branding
  const handleSaveBranding = (e: React.FormEvent) => {
    e.preventDefault();
    updateWebsiteCMS({
      ...websiteCMS,
      branding: brandingForm
    });
    flashMessage('Studio logo, branding typography, and accent colors updated successfully!');
  };

  // 2. Save Hero & Stats
  const handleSaveHero = (e: React.FormEvent) => {
    e.preventDefault();
    updateWebsiteCMS({
      ...websiteCMS,
      hero: heroForm,
      heroTitle: heroForm.headlineLine1,
      heroSubtitle: heroForm.narrative,
      companyStats: {
        projectsCompleted: Number(statsForm.projectsCompleted),
        squareFeetBuilt: statsForm.squareFeetBuilt,
        designAwards: Number(statsForm.designAwards),
        yearsExcellence: Number(statsForm.yearsExcellence)
      }
    });
    flashMessage('Hero section headlines, featured card, and live statistics updated!');
  };

  // 3. Portfolio Modal Handlers
  const handleOpenAddProject = () => {
    setEditingProjectId(null);
    setProjectForm({
      title: '',
      category: 'Residential',
      location: 'Alibaug, Mumbai Coast',
      areaSqFt: '7,500 sq ft',
      completionYear: '2026',
      coverImage: IMAGE_PRESETS[0].url,
      description: 'A sensory architectural residence harmonizing raw exposed concrete, teak louvers, and private reflecting pools.',
      featured: true
    });
    setIsProjectModalOpen(true);
  };

  const handleOpenEditProject = (proj: WebsitePortfolioProject) => {
    setEditingProjectId(proj.id);
    setProjectForm({
      title: proj.title,
      category: proj.category as any,
      location: proj.location,
      areaSqFt: proj.areaSqFt,
      completionYear: String(proj.completionYear),
      coverImage: proj.coverImage,
      description: proj.description,
      featured: proj.featured
    });
    setIsProjectModalOpen(true);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.coverImage) return;

    let updatedList: WebsitePortfolioProject[];
    if (editingProjectId) {
      updatedList = portfolioList.map(p => 
        p.id === editingProjectId 
          ? { 
              ...p, 
              ...projectForm, 
              category: projectForm.category as any,
              completionYear: String(projectForm.completionYear),
              slug: projectForm.title.toLowerCase().replace(/[^a-z0-9]/g, '-') 
            }
          : p
      );
      flashMessage(`Updated portfolio project "${projectForm.title}"`);
    } else {
      const newProj: WebsitePortfolioProject = {
        id: `web-proj-${Date.now()}`,
        slug: projectForm.title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
        title: projectForm.title,
        category: projectForm.category as any,
        location: projectForm.location,
        areaSqFt: projectForm.areaSqFt,
        completionYear: String(projectForm.completionYear),
        coverImage: projectForm.coverImage,
        description: projectForm.description,
        galleryImages: [projectForm.coverImage],
        featured: projectForm.featured,
        published: true
      };
      updatedList = [newProj, ...portfolioList];
      flashMessage(`Added new portfolio showcase project "${projectForm.title}"`);
    }

    setPortfolioList(updatedList);
    updateWebsiteCMS({
      ...websiteCMS,
      portfolio: updatedList
    });
    setIsProjectModalOpen(false);
  };

  const handleDeleteProject = (id: string, title: string) => {
    if (confirm(`Remove "${title}" from website portfolio?`)) {
      const updated = portfolioList.filter(p => p.id !== id);
      setPortfolioList(updated);
      updateWebsiteCMS({ ...websiteCMS, portfolio: updated });
      flashMessage(`Removed "${title}"`);
    }
  };

  // 4. Services Modal Handlers
  const handleOpenAddService = () => {
    setEditingServiceId(null);
    setServiceForm({
      title: '',
      slug: '',
      iconName: 'Compass',
      shortDesc: '',
      detailedDesc: '',
      deliverablesString: 'Spatial Layouts, Custom Joinery, Stone Curation, 3D Renders, Turnkey Oversight',
      featuredImage: IMAGE_PRESETS[0].url
    });
    setIsServiceModalOpen(true);
  };

  const handleOpenEditService = (svc: WebsiteService) => {
    setEditingServiceId(svc.id);
    setServiceForm({
      title: svc.title,
      slug: svc.slug || svc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      iconName: svc.iconName,
      shortDesc: svc.shortDesc,
      detailedDesc: svc.detailedDesc,
      deliverablesString: svc.deliverables.join(', '),
      featuredImage: svc.featuredImage
    });
    setIsServiceModalOpen(true);
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    const deliverables = serviceForm.deliverablesString.split(',').map(d => d.trim()).filter(Boolean);
    const computedSlug = (serviceForm.slug || serviceForm.title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    let updated: WebsiteService[];

    if (editingServiceId) {
      updated = servicesList.map(s => 
        s.id === editingServiceId 
          ? { 
              ...s, 
              ...serviceForm, 
              slug: computedSlug, 
              deliverables, 
              published: true 
            }
          : s
      );
      flashMessage(`Updated service "${serviceForm.title}"`);
    } else {
      const newSvc: WebsiteService = {
        id: `srv-${Date.now()}`,
        slug: computedSlug,
        title: serviceForm.title,
        iconName: serviceForm.iconName,
        shortDesc: serviceForm.shortDesc,
        detailedDesc: serviceForm.detailedDesc,
        deliverables,
        featuredImage: serviceForm.featuredImage,
        published: true
      };
      updated = [...servicesList, newSvc];
      flashMessage(`Added new service "${serviceForm.title}"`);
    }

    setServicesList(updated);
    updateWebsiteCMS({ ...websiteCMS, services: updated });
    setIsServiceModalOpen(false);
  };

  const handleDeleteService = (id: string, title: string) => {
    if (confirm(`Remove discipline "${title}"?`)) {
      const updated = servicesList.filter(s => s.id !== id);
      setServicesList(updated);
      updateWebsiteCMS({ ...websiteCMS, services: updated });
      flashMessage(`Removed "${title}"`);
    }
  };

  // 5. Process Step Modal Handlers
  const handleOpenAddProcess = () => {
    setEditingProcessStep(null);
    setProcessForm({
      step: `0${processList.length + 1}`,
      title: '',
      description: '',
      timeline: 'Weeks 1–3'
    });
    setIsProcessModalOpen(true);
  };

  const handleSaveProcess = (e: React.FormEvent) => {
    e.preventDefault();
    let updated: WebsiteProcessStep[];

    if (editingProcessStep !== null) {
      updated = processList.map((p, idx) => 
        String(idx) === editingProcessStep ? { ...processForm } : p
      );
      flashMessage('Updated process step!');
    } else {
      updated = [...processList, { ...processForm }];
      flashMessage('Added new process step!');
    }

    setProcessList(updated);
    updateWebsiteCMS({ ...websiteCMS, processSteps: updated });
    setIsProcessModalOpen(false);
  };

  const handleDeleteProcess = (idx: number) => {
    const updated = processList.filter((_, i) => i !== idx);
    setProcessList(updated);
    updateWebsiteCMS({ ...websiteCMS, processSteps: updated });
    flashMessage('Removed process step');
  };

  // 6. Save Philosophy & About
  const handleSaveAbout = (e: React.FormEvent) => {
    e.preventDefault();
    updateWebsiteCMS({
      ...websiteCMS,
      about: aboutForm
    });
    flashMessage('Philosophy, founder statement, and core architectural pillars updated!');
  };

  // 7. Honors Modal Handlers
  const handleSaveHonor = (e: React.FormEvent) => {
    e.preventDefault();
    const newHon: WebsitePressHonor = {
      id: `hon-${Date.now()}`,
      year: honorForm.year,
      award: honorForm.award,
      organization: honorForm.organization,
      project: honorForm.project
    };
    const updated = [newHon, ...honorsList];
    setHonorsList(updated);
    updateWebsiteCMS({ ...websiteCMS, pressHonors: updated });
    setIsHonorModalOpen(false);
    flashMessage('Added new design honor / citation!');
  };

  const handleDeleteHonor = (id: string) => {
    const updated = honorsList.filter(h => h.id !== id);
    setHonorsList(updated);
    updateWebsiteCMS({ ...websiteCMS, pressHonors: updated });
    flashMessage('Removed design honor citation.');
  };

  // 8. Contact & Socials
  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    updateWebsiteCMS({
      ...websiteCMS,
      contactInfo: contactForm,
      socialLinks: socialForm
    });
    flashMessage('Studio contact information, practice profile, brand quote, address, and online links updated!');
  };

  const handleAddWebsiteLink = () => {
    const newLink: WebsiteQuickLink = {
      label: 'New Studio Page',
      url: '/',
      description: 'Quick navigation destination'
    };
    setContactForm(prev => ({
      ...prev,
      websiteLinks: [...(prev.websiteLinks || []), newLink]
    }));
  };

  const handleUpdateWebsiteLink = (index: number, updated: Partial<WebsiteQuickLink>) => {
    setContactForm(prev => {
      const current = [...(prev.websiteLinks || [])];
      current[index] = { ...current[index], ...updated };
      return { ...prev, websiteLinks: current };
    });
  };

  const handleRemoveWebsiteLink = (index: number) => {
    setContactForm(prev => {
      const current = [...(prev.websiteLinks || [])];
      current.splice(index, 1);
      return { ...prev, websiteLinks: current };
    });
  };

  const handleSaveBranch = (e: React.FormEvent) => {
    e.preventDefault();
    let updatedBranches: WebsiteContactBranch[];
    if (branchForm.id) {
      updatedBranches = contactForm.branches.map(b => b.id === branchForm.id ? branchForm : b);
    } else {
      updatedBranches = [...contactForm.branches, { ...branchForm, id: `br-${Date.now()}` }];
    }
    const updatedContact = { ...contactForm, branches: updatedBranches };
    setContactForm(updatedContact);
    updateWebsiteCMS({ ...websiteCMS, contactInfo: updatedContact });
    setIsBranchModalOpen(false);
    flashMessage('Office studio branch saved!');
  };

  const handleDeleteBranch = (id: string) => {
    const updatedBranches = contactForm.branches.filter(b => b.id !== id);
    const updatedContact = { ...contactForm, branches: updatedBranches };
    setContactForm(updatedContact);
    updateWebsiteCMS({ ...websiteCMS, contactInfo: updatedContact });
    flashMessage('Removed studio location.');
  };

  // 9. Save Footer
  const handleSaveFooter = (e: React.FormEvent) => {
    e.preventDefault();
    updateWebsiteCMS({
      ...websiteCMS,
      footer: footerForm
    });
    flashMessage('Footer statement, copyright, and registration credentials saved!');
  };

  // 10. Team CRUD Handlers
  const handleOpenAddTeam = () => {
    setEditingTeamId(null);
    setTeamForm({
      name: '',
      role: 'Associate Architect',
      credentials: 'B.Arch · COA Reg.',
      bio: 'Specializing in residential space choreography, material tactile curation, and climate-responsive architecture.',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
    });
    setIsTeamModalOpen(true);
  };

  const handleOpenEditTeam = (tm: WebsiteTeamMember) => {
    setEditingTeamId(tm.id);
    setTeamForm({
      name: tm.name,
      role: tm.role,
      credentials: tm.credentials,
      bio: tm.bio,
      photo: tm.photo
    });
    setIsTeamModalOpen(true);
  };

  const handleSaveTeam = (e: React.FormEvent) => {
    e.preventDefault();
    let updated: WebsiteTeamMember[];
    if (editingTeamId) {
      updated = teamList.map(tm => tm.id === editingTeamId ? { ...tm, ...teamForm } : tm);
      flashMessage(`Updated team member "${teamForm.name}"`);
    } else {
      const newMember: WebsiteTeamMember = {
        id: `tm-${Date.now()}`,
        ...teamForm
      };
      updated = [...teamList, newMember];
      flashMessage(`Added team member "${teamForm.name}"`);
    }
    setTeamList(updated);
    updateWebsiteCMS({ ...websiteCMS, teamMembers: updated });
    setIsTeamModalOpen(false);
  };

  const handleDeleteTeam = (id: string, name: string) => {
    if (confirm(`Remove team member "${name}"?`)) {
      const updated = teamList.filter(tm => tm.id !== id);
      setTeamList(updated);
      updateWebsiteCMS({ ...websiteCMS, teamMembers: updated });
      flashMessage(`Removed team member "${name}"`);
    }
  };

  // 11. Article / Blog CRUD Handlers
  const handleOpenAddArticle = () => {
    setEditingArticleId(null);
    setArticleForm({
      title: '',
      slug: '',
      category: 'Architecture',
      author: 'Ar. Pratik Wani',
      publishDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      readTime: '5 min read',
      excerpt: 'Perspectives on climate-conscious residential design and tactile material authenticity.',
      content: 'Detailed exploration of architectural methodologies, bioclimatic orientation, and tectonic detailing for modern tropical residences.',
      coverImage: IMAGE_PRESETS[1].url
    });
    setIsArticleModalOpen(true);
  };

  const handleOpenEditArticle = (art: WebsiteArticle) => {
    setEditingArticleId(art.id);
    setArticleForm({
      title: art.title,
      slug: art.slug,
      category: art.category,
      author: art.author,
      publishDate: art.publishDate,
      readTime: art.readTime,
      excerpt: art.excerpt,
      content: art.content,
      coverImage: art.coverImage
    });
    setIsArticleModalOpen(true);
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    const slug = articleForm.slug || articleForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    let updated: WebsiteArticle[];
    if (editingArticleId) {
      updated = articleList.map(art => art.id === editingArticleId ? { ...art, ...articleForm, slug, published: true } : art);
      flashMessage(`Updated article "${articleForm.title}"`);
    } else {
      const newArt: WebsiteArticle = {
        id: `art-${Date.now()}`,
        ...articleForm,
        slug,
        published: true
      };
      updated = [newArt, ...articleList];
      flashMessage(`Published article "${articleForm.title}"`);
    }
    setArticleList(updated);
    updateWebsiteCMS({ ...websiteCMS, articles: updated });
    setIsArticleModalOpen(false);
  };

  const handleDeleteArticle = (id: string, title: string) => {
    if (confirm(`Delete article "${title}"?`)) {
      const updated = articleList.filter(art => art.id !== id);
      setArticleList(updated);
      updateWebsiteCMS({ ...websiteCMS, articles: updated });
      flashMessage(`Deleted article "${title}"`);
    }
  };

  // 12. Testimonials CRUD Handlers
  const handleOpenAddTestimonial = () => {
    setEditingTestimonialId(null);
    setTestimonialForm({
      clientName: '',
      projectTitle: 'Residential Villa, Mumbai',
      review: 'Working with the studio transformed our vision into an enduring sanctuary with exceptional material craft.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
    });
    setIsTestimonialModalOpen(true);
  };

  const handleOpenEditTestimonial = (t: WebsiteTestimonial) => {
    setEditingTestimonialId(t.id);
    setTestimonialForm({
      clientName: t.clientName,
      projectTitle: t.projectTitle,
      review: t.review,
      rating: t.rating,
      avatar: t.avatar
    });
    setIsTestimonialModalOpen(true);
  };

  const handleSaveTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    let updated: WebsiteTestimonial[];
    if (editingTestimonialId) {
      updated = testimonialsList.map(t => t.id === editingTestimonialId ? { ...t, ...testimonialForm } : t);
      flashMessage(`Updated testimonial from ${testimonialForm.clientName}`);
    } else {
      const newTestimonial: WebsiteTestimonial = {
        id: `test-${Date.now()}`,
        ...testimonialForm
      };
      updated = [...testimonialsList, newTestimonial];
      flashMessage(`Added testimonial from ${testimonialForm.clientName}`);
    }
    setTestimonialsList(updated);
    updateWebsiteCMS({ ...websiteCMS, testimonials: updated });
    setIsTestimonialModalOpen(false);
  };

  const handleDeleteTestimonial = (id: string, clientName: string) => {
    if (confirm(`Remove review by ${clientName}?`)) {
      const updated = testimonialsList.filter(t => t.id !== id);
      setTestimonialsList(updated);
      updateWebsiteCMS({ ...websiteCMS, testimonials: updated });
      flashMessage(`Removed review by ${clientName}`);
    }
  };

  // Global Publish Live
  const handlePublishAll = () => {
    publishWebsiteCMS();
    setPublishedAlert(true);
    setTimeout(() => setPublishedAlert(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#f5f2eb] dark:bg-[#0f1013] text-[#2b2b2f] dark:text-[#f3efe6] flex flex-col font-sans selection:bg-[#2b2b2f] selection:text-[#f8f4ec] pb-16 transition-colors duration-300">
      
      {/* Top Website Admin Master Bar */}
      <header className="sticky top-0 z-50 bg-[#f8f4ec]/95 dark:bg-[#141518]/95 backdrop-blur-md border-b border-[#2b2b2f]/15 dark:border-white/10 px-3.5 sm:px-8 py-2.5 sm:py-3 shadow-xs transition-colors duration-300">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3">
          {/* Top Row on mobile / Left column on desktop */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <Logo theme={theme === 'dark' ? 'white' : 'dark'} variant="horizontal" className="h-6 sm:h-7 w-auto" to="/website-admin" />
              <div className="hidden sm:block h-5 w-[1px] bg-[#2b2b2f]/20 dark:bg-white/20" />
              <div className="hidden md:block">
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm font-bold tracking-tight text-[#0e0e10] dark:text-white">
                    Website Content &amp; Media CMS
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-display uppercase tracking-wider bg-[#b5532a]/10 dark:bg-[#b5532a]/20 border border-[#b5532a]/20 dark:border-[#b5532a]/30 text-[#b5532a] dark:text-amber-500 font-semibold">
                    Universal Live Editor
                  </span>
                </div>
                <p className="text-[10px] text-[#8a8d91] dark:text-slate-400 font-light">
                  Full control with URL &amp; File Upload for all images, text, logos, disciplines, and studios
                </p>
              </div>
            </div>

            {/* Mobile Header Quick Actions */}
            <div className="flex md:hidden items-center gap-1.5">
              <button
                type="button"
                onClick={toggleTheme}
                className="p-1.5 rounded-full border border-[#2b2b2f]/20 dark:border-white/20 text-[#2b2b2f] dark:text-[#f8f4ec] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
                aria-label="Toggle theme mode"
              >
                {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-[#2b2b2f]" />}
              </button>
              <Link
                to="/"
                target="_blank"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[#2b2b2f]/20 dark:border-white/20 bg-white/80 dark:bg-white/10 text-[11px] font-display text-[#2b2b2f] dark:text-[#f8f4ec] transition shadow-2xs"
                title="View Public Site"
              >
                <Globe className="w-3 h-3 text-[#b5532a]" />
                <span className="font-medium">Site ↗</span>
              </Link>
              <button
                onClick={handlePublishAll}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-display uppercase tracking-wider font-semibold shadow-xs transition cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>Publish</span>
              </button>
              <Link
                to="/login?portal=website_admin"
                className="p-1.5 rounded-full border border-rose-500/30 dark:border-rose-400/30 bg-rose-50/70 hover:bg-rose-100 dark:bg-rose-950/30 dark:hover:bg-rose-900/40 text-rose-600 dark:text-rose-400 transition shadow-2xs cursor-pointer"
                title="Sign out of Website CMS"
                aria-label="Log Out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Subtitle bar on mobile */}
          <div className="flex md:hidden items-center justify-between border-t border-[#2b2b2f]/10 dark:border-white/10 pt-1.5 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="font-display text-xs font-bold tracking-tight text-[#0e0e10] dark:text-white">
                Website Content CMS
              </span>
              <span className="px-1.5 py-0.5 rounded-full text-[9px] font-display uppercase tracking-wider bg-[#b5532a]/10 dark:bg-[#b5532a]/20 border border-[#b5532a]/20 dark:border-[#b5532a]/30 text-[#b5532a] dark:text-amber-500 font-semibold">
                Live Editor
              </span>
            </div>
            <Link
              to="/admin/dashboard"
              className="text-[10.5px] font-display uppercase tracking-wider text-[#b5532a] dark:text-amber-500 hover:underline font-semibold flex items-center gap-1"
            >
              <FolderKanban className="w-3 h-3 text-blue-500" />
              <span>SaaS ERP ↗</span>
            </Link>
          </div>

          {/* Desktop-only action shortcuts */}
          <div className="hidden md:flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full border border-[#2b2b2f]/20 dark:border-white/20 text-[#2b2b2f] dark:text-[#f8f4ec] hover:bg-black/5 dark:hover:bg-white/10 transition cursor-pointer"
              title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle theme mode"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-[#2b2b2f]" />
              )}
            </button>

            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#2b2b2f]/20 dark:border-white/20 bg-white/70 hover:bg-white dark:bg-white/10 dark:hover:bg-white/20 text-xs font-display text-[#2b2b2f] dark:text-[#f8f4ec] transition shadow-2xs"
            >
              <Globe className="w-3.5 h-3.5 text-[#b5532a]" />
              <span>View Public Site</span>
              <ExternalLink className="w-3 h-3 text-[#8a8d91]" />
            </Link>

            <Link
              to="/admin/dashboard"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2b2b2f] dark:bg-white/15 text-[#f8f4ec] hover:bg-[#0e0e10] dark:hover:bg-white/25 text-xs font-display uppercase tracking-wider transition shadow-2xs"
              title="Switch to SaaS Architecture Projects Management Panel"
            >
              <FolderKanban className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden lg:inline">Switch to</span>
              <span>SaaS Projects ↗</span>
            </Link>

            <button
              onClick={handlePublishAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-display uppercase tracking-wider font-medium shadow-sm transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Publish Live</span>
            </button>

            <Link
              to="/login?portal=website_admin"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-rose-500/30 dark:border-rose-400/30 bg-rose-50/70 hover:bg-rose-100 dark:bg-rose-950/30 dark:hover:bg-rose-900/40 text-rose-700 dark:text-rose-300 text-xs font-display uppercase tracking-wider font-medium transition shadow-2xs cursor-pointer group"
              title="Sign out of Website CMS"
            >
              <LogOut className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400 group-hover:-translate-x-0.5 transition-transform" />
              <span>Log Out</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto w-full px-3.5 sm:px-6 lg:px-8 pt-4 sm:pt-6 space-y-4 sm:space-y-6">

        {/* Feedback Alert Banners */}
        {publishedAlert && (
          <div className="p-3.5 sm:p-4 bg-emerald-50 border border-emerald-300 rounded-2xl text-emerald-900 text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs animate-in fade-in">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                <strong>All website changes published live!</strong> Logos, uploaded images, and narrative copy are now active on the public site.
              </span>
            </div>
            <Link to="/" target="_blank" className="font-semibold text-emerald-800 hover:underline flex items-center gap-1 text-xs shrink-0 self-end sm:self-auto">
              <span>Preview Live Site</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        )}

        {successMessage && (
          <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-blue-900 text-xs flex items-center gap-2 shadow-2xs">
            <Check className="w-4 h-4 text-blue-600 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Navigation Tabs Bar */}
        <div className="flex overflow-x-auto gap-1.5 sm:gap-2 bg-white/80 dark:bg-[#18191e]/80 backdrop-blur-md p-1.5 sm:p-2 rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 text-xs font-display no-scrollbar">
          {[
            { 
              id: 'inquiries' as const, 
              label: `Inquiries & Leads (${contactInquiries.length})`, 
              icon: Inbox,
              badge: contactInquiries.filter(i => i.status === 'New').length > 0 
                ? `${contactInquiries.filter(i => i.status === 'New').length} New` 
                : undefined
            },
            { id: 'branding' as const, label: 'Logo & Branding', icon: Palette },
            { id: 'hero' as const, label: 'Hero & Headlines', icon: Layout },
            { id: 'portfolio' as const, label: `Portfolio & Images (${portfolioList.length})`, icon: ImageIcon },
            { id: 'services' as const, label: `Services (${servicesList.length})`, icon: Layers },
            { id: 'process' as const, label: `Process Steps (${processList.length})`, icon: Compass },
            { id: 'about' as const, label: 'Philosophy & Manifesto', icon: Building2 },
            { id: 'team' as const, label: `Team Members (${teamList.length})`, icon: Users },
            { id: 'honors' as const, label: `Press & Awards (${honorsList.length})`, icon: Award },
            { id: 'articles' as const, label: `Journal & Blog (${articleList.length})`, icon: BookOpen },
            { id: 'testimonials' as const, label: `Testimonials (${testimonialsList.length})`, icon: Star },
            { id: 'contact' as const, label: 'Contact & Studios', icon: PhoneCall },
            { id: 'footer' as const, label: 'Footer & Legal', icon: FileText },
            { 
              id: 'music' as const, 
              label: 'Background Music & Audio', 
              icon: Music, 
              badge: audioForm.enabled ? 'Active' : undefined 
            }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3.5 sm:py-2 rounded-xl transition whitespace-nowrap cursor-pointer uppercase tracking-wider text-[10px] sm:text-[11px] shrink-0 ${
                  active
                    ? 'bg-[#1c1d21] dark:bg-[#b5532a] text-white shadow-xs font-semibold'
                    : 'text-[#2b2b2f]/70 dark:text-[#f8f4ec]/70 hover:bg-black/5 dark:hover:bg-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#b5532a] dark:bg-white/20 text-white text-[9px] font-mono font-bold tracking-normal ml-0.5 animate-pulse">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ==================== TAB 0: SUBMITTED CONTACT FORM INQUIRIES ==================== */}
        {activeTab === 'inquiries' && (
          <div className="space-y-4 sm:space-y-6">
            {/* Header Box */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-[#18191e] p-4 sm:p-5 rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 shadow-2xs">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-display font-semibold text-sm sm:text-base text-[#0e0e10] dark:text-white">
                    Submitted Inquiries &amp; Contact Form Leads
                  </h3>
                  <span className="px-2 py-0.5 rounded-full bg-[#b5532a]/10 dark:bg-[#b5532a]/20 border border-[#b5532a]/20 dark:border-[#b5532a]/30 text-[#b5532a] dark:text-amber-500 text-[10px] font-mono font-bold">
                    Live Client Dispatch
                  </span>
                </div>
                <p className="text-xs text-[#8a8d91] dark:text-slate-400 mt-0.5">
                  All commissions dispatched from the public /contact page and homepage project inquiry box.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportInquiriesCSV}
                  className="flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full border border-[#2b2b2f]/20 dark:border-white/20 hover:bg-black/5 dark:hover:bg-white/10 text-[#0e0e10] dark:text-white text-xs font-display uppercase tracking-wider font-medium transition cursor-pointer w-full sm:w-auto"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
                <button
                  type="button"
                  onClick={handleAddDemoInquiry}
                  className="flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1c1d21] dark:bg-[#b5532a] hover:bg-[#0e0e10] dark:hover:bg-[#c75e32] text-white text-xs font-display uppercase tracking-wider font-medium transition cursor-pointer w-full sm:w-auto shadow-2xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Test Submission</span>
                </button>
              </div>
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-white dark:bg-[#18191e] p-4 rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 shadow-xs space-y-1">
                <span className="text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] dark:text-slate-400">Total Inquiries</span>
                <p className="font-display text-2xl font-light text-[#0e0e10] dark:text-white">{contactInquiries.length}</p>
                <span className="text-[10px] text-[#8a8d91] dark:text-slate-400">Lifetime web submissions</span>
              </div>
              <div className="bg-white dark:bg-[#18191e] p-4 rounded-2xl border border-[#b5532a]/40 dark:border-[#b5532a]/60 shadow-xs space-y-1 bg-[#b5532a]/[0.03] dark:bg-[#b5532a]/10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-display uppercase tracking-editorial text-[#b5532a] dark:text-amber-500 font-bold">New / Unread</span>
                  {countNew > 0 && (
                    <span className="h-2 w-2 rounded-full bg-[#b5532a] animate-ping" />
                  )}
                </div>
                <p className="font-display text-2xl font-semibold text-[#b5532a] dark:text-amber-500">{countNew}</p>
                <span className="text-[10px] text-[#8a8d91] dark:text-slate-400">Require immediate follow-up</span>
              </div>
              <div className="bg-white dark:bg-[#18191e] p-4 rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 shadow-xs space-y-1">
                <span className="text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] dark:text-slate-400">In Review / Contacted</span>
                <p className="font-display text-2xl font-light text-blue-700 dark:text-blue-400">{countInReview + countContacted}</p>
                <span className="text-[10px] text-[#8a8d91] dark:text-slate-400">Active client conversations</span>
              </div>
              <div className="bg-white dark:bg-[#18191e] p-4 rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 shadow-xs space-y-1">
                <span className="text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] dark:text-slate-400">Converted Projects</span>
                <p className="font-display text-2xl font-light text-emerald-700 dark:text-emerald-400">{countConverted}</p>
                <span className="text-[10px] text-[#8a8d91] dark:text-slate-400">Commissioned architecture</span>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="bg-white dark:bg-[#18191e] p-3.5 sm:p-4 rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 shadow-xs space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                {/* Search input */}
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#8a8d91] dark:text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={inquirySearchQuery}
                    onChange={(e) => setInquirySearchQuery(e.target.value)}
                    placeholder="Search by client name, email, phone, city, budget, or message..."
                    className="w-full bg-[#f8f4ec] dark:bg-[#121316] border border-[#2b2b2f]/15 dark:border-white/15 rounded-xl pl-9 pr-3.5 py-2 text-xs focus:outline-none focus:border-[#b5532a] text-[#0e0e10] dark:text-[#f8f4ec] placeholder:text-[#8a8d91] dark:placeholder:text-slate-500"
                  />
                  {inquirySearchQuery && (
                    <button
                      onClick={() => setInquirySearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8a8d91] hover:text-[#0e0e10] dark:hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Status Pills */}
                <div className="flex overflow-x-auto gap-1.5 pb-1 sm:pb-0 no-scrollbar">
                  {[
                    { label: 'All', value: 'All', count: contactInquiries.length },
                    { label: 'New', value: 'New', count: countNew },
                    { label: 'In Review', value: 'In Review', count: countInReview },
                    { label: 'Contacted', value: 'Contacted', count: countContacted },
                    { label: 'Converted', value: 'Converted', count: countConverted },
                    { label: 'Archived', value: 'Archived', count: countArchived }
                  ].map((filter) => {
                    const active = inquiryStatusFilter === filter.value;
                    return (
                      <button
                        key={filter.value}
                        type="button"
                        onClick={() => setInquiryStatusFilter(filter.value as any)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-display transition whitespace-nowrap cursor-pointer flex items-center gap-1.5 shrink-0 ${
                          active
                            ? 'bg-[#1c1d21] dark:bg-[#b5532a] text-white font-semibold shadow-2xs'
                            : 'bg-[#f8f4ec] dark:bg-[#18191e] text-[#2b2b2f]/80 dark:text-[#f8f4ec]/80 hover:bg-[#eee8dc] dark:hover:bg-white/10'
                        }`}
                      >
                        <span>{filter.label}</span>
                        <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                          active ? 'bg-white/20 text-white' : 'bg-black/5 dark:bg-white/10 text-[#8a8d91] dark:text-zinc-400'
                        }`}>
                          {filter.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Inquiries List View */}
            {filteredInquiries.length === 0 ? (
              <div className="bg-white dark:bg-[#18191e] rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 p-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#f8f4ec] dark:bg-[#141518] text-[#8a8d91] dark:text-slate-400 mx-auto flex items-center justify-center border border-[#2b2b2f]/10 dark:border-white/10">
                  <Inbox className="w-6 h-6" />
                </div>
                <h4 className="font-display font-medium text-base text-[#0e0e10] dark:text-white">No inquiries match your filters</h4>
                <p className="text-xs text-[#8a8d91] dark:text-slate-400 max-w-sm mx-auto">
                  {inquirySearchQuery || inquiryStatusFilter !== 'All'
                    ? 'Try clearing the search query or changing the status filter tab.'
                    : 'No contact form inquiries have been logged yet. Click "Test Submission" above to simulate a live visitor commission.'}
                </p>
                {(inquirySearchQuery || inquiryStatusFilter !== 'All') && (
                  <button
                    onClick={() => {
                      setInquirySearchQuery('');
                      setInquiryStatusFilter('All');
                    }}
                    className="text-xs text-[#b5532a] font-semibold hover:underline cursor-pointer"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {/* Desktop View Table */}
                <div className="hidden md:block bg-white dark:bg-[#18191e] rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 overflow-hidden shadow-xs">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#f8f4ec] dark:bg-[#141518] border-b border-[#2b2b2f]/10 dark:border-white/10 text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] dark:text-slate-400">
                      <tr>
                        <th className="px-5 py-3.5">Client &amp; Source</th>
                        <th className="px-5 py-3.5">Contact Details</th>
                        <th className="px-5 py-3.5">Location &amp; Project</th>
                        <th className="px-5 py-3.5">Commission Brief</th>
                        <th className="px-5 py-3.5">Status</th>
                        <th className="px-5 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2b2b2f]/10 dark:divide-white/10">
                      {filteredInquiries.map((inq) => {
                        const cleanPhone = inq.phone.replace(/[^0-9]/g, '');
                        const waLink = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hello ${inq.fullName}, thank you for contacting ${websiteCMS?.branding?.studioName || 'Arch IT Solutions'}. We received your project inquiry regarding ${inq.city}.`)}`;
                        const isCopied = copiedInquiryId === inq.id;

                        return (
                          <tr key={inq.id} className="hover:bg-black/[0.015] dark:hover:bg-white/[0.03] transition">
                            {/* Client & Source */}
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-[#f8f4ec] dark:bg-[#141518] border border-[#2b2b2f]/20 dark:border-white/20 flex items-center justify-center font-display font-bold text-xs text-[#b5532a] dark:text-amber-500 shrink-0">
                                  {inq.fullName.split(' ').map(n => n[0]).slice(0, 2).join('')}
                                </div>
                                <div>
                                  <div className="font-display font-semibold text-sm text-[#0e0e10] dark:text-white flex items-center gap-2">
                                    <span>{inq.fullName}</span>
                                    {inq.status === 'New' && (
                                      <span className="h-1.5 w-1.5 rounded-full bg-[#b5532a] dark:bg-amber-500" />
                                    )}
                                  </div>
                                  <div className="flex items-center gap-2 text-[10px] text-[#8a8d91] dark:text-slate-400 font-mono mt-0.5">
                                    <span className="px-1.5 py-0.2 rounded bg-[#eee8dc] dark:bg-white/10 text-[#0e0e10] dark:text-slate-200">
                                      {inq.source}
                                    </span>
                                    <span>•</span>
                                    <span>{inq.submittedAt}</span>
                                  </div>
                                </div>
                              </div>
                            </td>

                            {/* Contact Details */}
                            <td className="px-5 py-4">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <a
                                    href={`tel:${inq.phone}`}
                                    className="font-mono text-xs text-[#0e0e10] hover:text-[#b5532a] flex items-center gap-1"
                                    title="Call Phone Number"
                                  >
                                    <Phone className="w-3 h-3 text-[#8a8d91]" />
                                    <span>{inq.phone}</span>
                                  </a>
                                  <a
                                    href={waLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="p-1 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition"
                                    title="Open WhatsApp Chat"
                                  >
                                    <MessageCircle className="w-3 h-3" />
                                  </a>
                                </div>
                                <div>
                                  <a
                                    href={`mailto:${inq.email}?subject=${encodeURIComponent(`Project Inquiry - ${websiteCMS?.branding?.studioName || 'Arch IT Solutions'}`)}`}
                                    className="text-[11px] text-[#8a8d91] dark:text-slate-400 hover:text-[#0e0e10] dark:hover:text-white flex items-center gap-1 font-mono"
                                    title="Dispatch Email"
                                  >
                                    <Mail className="w-3 h-3 text-[#8a8d91]" />
                                    <span>{inq.email}</span>
                                  </a>
                                </div>
                              </div>
                            </td>

                            {/* Location & Project */}
                            <td className="px-5 py-4">
                              <div className="space-y-1">
                                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0e0e10] dark:text-white">
                                  <MapPin className="w-3.5 h-3.5 text-[#b5532a]" />
                                  <span>{inq.city}</span>
                                </div>
                                <div className="text-[11px] text-[#8a8d91] dark:text-slate-400">
                                  {inq.projectType || 'Architecture & Design'}
                                </div>
                                {inq.budget && (
                                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/50 dark:border-amber-800/50 font-bold">
                                    {inq.budget}
                                  </span>
                                )}
                              </div>
                            </td>

                            {/* Commission Brief */}
                            <td className="px-5 py-4 max-w-xs">
                              <p className="text-xs text-[#2b2b2f]/80 dark:text-slate-300 line-clamp-2 leading-relaxed italic font-serif">
                                "{inq.message}"
                              </p>
                              <button
                                type="button"
                                onClick={() => setSelectedInquiry(inq)}
                                className="text-[11px] text-[#b5532a] dark:text-amber-500 hover:underline font-display mt-0.5 font-medium cursor-pointer"
                              >
                                View Full Brief →
                              </button>
                            </td>

                            {/* Status Dropdown */}
                            <td className="px-5 py-4">
                              <select
                                value={inq.status}
                                onChange={(e) => updateContactInquiryStatus(inq.id, e.target.value as InquiryStatus)}
                                className={`text-xs font-display rounded-lg px-2.5 py-1.5 border font-semibold cursor-pointer focus:outline-none ${
                                  inq.status === 'New'
                                    ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-800/50'
                                    : inq.status === 'In Review'
                                    ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800/50'
                                    : inq.status === 'Contacted'
                                    ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-800 dark:text-purple-300 border-purple-200 dark:border-purple-800/50'
                                    : inq.status === 'Converted'
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50'
                                    : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700'
                                }`}
                              >
                                <option value="New">● New Lead</option>
                                <option value="In Review">● In Review</option>
                                <option value="Contacted">● Contacted</option>
                                <option value="Converted">● Converted</option>
                                <option value="Archived">● Archived</option>
                              </select>
                            </td>

                            {/* Actions */}
                            <td className="px-5 py-4 text-right">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setSelectedInquiry(inq)}
                                  className="p-1.5 rounded-lg border border-[#2b2b2f]/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 text-[#0e0e10] dark:text-white cursor-pointer"
                                  title="View Full Inquiry Details"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleCopyInquirySummary(inq)}
                                  className="p-1.5 rounded-lg border border-[#2b2b2f]/15 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 text-[#0e0e10] dark:text-white cursor-pointer"
                                  title={isCopied ? 'Copied to Clipboard!' : 'Copy Inquiry Summary'}
                                >
                                  {isCopied ? (
                                    <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (window.confirm(`Delete inquiry from ${inq.fullName}?`)) {
                                      deleteContactInquiry(inq.id);
                                    }
                                  }}
                                  className="p-1.5 rounded-lg border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                                  title="Delete Inquiry"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile View Cards */}
                <div className="block md:hidden space-y-3">
                  {filteredInquiries.map((inq) => {
                    const cleanPhone = inq.phone.replace(/[^0-9]/g, '');
                    const waLink = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hello ${inq.fullName}, thank you for contacting ${websiteCMS?.branding?.studioName || 'Arch IT Solutions'}. We received your project inquiry regarding ${inq.city}.`)}`;
                    const isCopied = copiedInquiryId === inq.id;

                    return (
                      <div
                        key={inq.id}
                        className="bg-white dark:bg-[#18191e] rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 p-4 space-y-3 shadow-xs"
                      >
                        {/* Header: Name + Status */}
                        <div className="flex items-start justify-between gap-2 border-b border-[#2b2b2f]/10 dark:border-white/10 pb-3">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-[#f8f4ec] dark:bg-[#141518] border border-[#2b2b2f]/20 dark:border-white/20 flex items-center justify-center font-display font-bold text-xs text-[#b5532a] dark:text-amber-500">
                              {inq.fullName.split(' ').map(n => n[0]).slice(0, 2).join('')}
                            </div>
                            <div>
                              <h4 className="font-display font-bold text-sm text-[#0e0e10] dark:text-white">{inq.fullName}</h4>
                              <p className="text-[10px] text-[#8a8d91] dark:text-slate-400 font-mono">
                                {inq.source} • {inq.submittedAt}
                              </p>
                            </div>
                          </div>

                          <select
                            value={inq.status}
                            onChange={(e) => updateContactInquiryStatus(inq.id, e.target.value as InquiryStatus)}
                            className={`text-[11px] font-display rounded-lg px-2 py-1 border font-semibold cursor-pointer focus:outline-none ${
                              inq.status === 'New'
                                ? 'bg-rose-50 text-rose-800 border-rose-200'
                                : inq.status === 'In Review'
                                ? 'bg-blue-50 text-blue-800 border-blue-200'
                                : inq.status === 'Contacted'
                                ? 'bg-purple-50 text-purple-800 border-purple-200'
                                : inq.status === 'Converted'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-stone-100 text-stone-700 border-stone-200'
                            }`}
                          >
                            <option value="New">New Lead</option>
                            <option value="In Review">In Review</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Converted">Converted</option>
                            <option value="Archived">Archived</option>
                          </select>
                        </div>

                        {/* Location, Budget & Project */}
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="flex items-center gap-1 font-semibold text-[#0e0e10] dark:text-white">
                            <MapPin className="w-3.5 h-3.5 text-[#b5532a]" />
                            {inq.city}
                          </span>
                          <span>•</span>
                          <span className="text-[#8a8d91] dark:text-slate-400">{inq.projectType || 'Architecture'}</span>
                          {inq.budget && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-bold border border-amber-200/50 dark:border-amber-800/50">
                              {inq.budget}
                            </span>
                          )}
                        </div>

                        {/* Message Quote */}
                        <div className="p-3 bg-[#f8f4ec] dark:bg-[#121316] rounded-xl border border-[#2b2b2f]/10 dark:border-white/10">
                          <p className="text-xs text-[#2b2b2f] dark:text-[#f3efe6] italic font-serif leading-relaxed line-clamp-3">
                            "{inq.message}"
                          </p>
                        </div>

                        {/* Contact Action Buttons */}
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <a
                            href={`tel:${inq.phone}`}
                            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-[#2b2b2f]/20 dark:border-white/20 hover:bg-black/5 dark:hover:bg-white/10 text-xs font-display font-medium text-[#0e0e10] dark:text-white"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>Call</span>
                          </a>
                          <a
                            href={waLink}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-display font-medium"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        </div>

                        {/* Bottom Actions */}
                        <div className="flex items-center justify-between pt-2 border-t border-[#2b2b2f]/10 dark:border-white/10">
                          <button
                            type="button"
                            onClick={() => setSelectedInquiry(inq)}
                            className="text-xs font-semibold text-[#b5532a] hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Full Brief</span>
                          </button>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleCopyInquirySummary(inq)}
                              className="p-1.5 rounded-lg border border-[#2b2b2f]/15 hover:bg-black/5 text-[#0e0e10] text-xs flex items-center gap-1 cursor-pointer"
                            >
                              {isCopied ? <CheckCheck className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                              <span>{isCopied ? 'Copied' : 'Copy'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (window.confirm(`Delete inquiry from ${inq.fullName}?`)) {
                                  deleteContactInquiry(inq.id);
                                }
                              }}
                              className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 1: LOGO & BRANDING ==================== */}
        {activeTab === 'branding' && (
          <form onSubmit={handleSaveBranding} className="bg-white p-4 sm:p-8 rounded-2xl border border-[#2b2b2f]/10 shadow-xs space-y-5 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2b2b2f]/10 pb-4">
              <div>
                <h3 className="font-display text-base sm:text-lg font-light text-[#0e0e10]">Studio Logo, Name &amp; Visual Identity</h3>
                <p className="text-xs text-[#8a8d91]">Upload or paste URLs for your studio logo mark, typography lockup, and brand accent color.</p>
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-5 py-2.5 sm:py-2 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] text-xs font-display uppercase tracking-wider font-medium transition cursor-pointer w-full sm:w-auto shadow-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Branding</span>
              </button>
            </div>

            {/* Live Logo Preview Box */}
            <div className="p-5 rounded-2xl border border-[#2b2b2f]/10 bg-[#f8f4ec] space-y-2">
              <span className="text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] font-bold">
                Live Logo Preview (Light &amp; Dark Backgrounds)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#f8f4ec] p-4 rounded-xl border border-[#2b2b2f]/10 flex items-center justify-center">
                  <Logo theme="dark" variant="horizontal" className="h-9 w-auto" />
                </div>
                <div className="bg-[#0e0e10] p-4 rounded-xl flex items-center justify-center">
                  <Logo theme="white" variant="horizontal" className="h-9 w-auto" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Primary Studio Name *
                </label>
                <input
                  type="text"
                  required
                  value={brandingForm.studioName}
                  onChange={(e) => setBrandingForm(prev => ({ ...prev, studioName: e.target.value }))}
                  placeholder="e.g. Pratik Wani"
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs text-[#0e0e10] font-bold font-display"
                />
              </div>

              <div>
                <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Subtitle / Discipline Label
                </label>
                <input
                  type="text"
                  value={brandingForm.studioSubtitle}
                  onChange={(e) => setBrandingForm(prev => ({ ...prev, studioSubtitle: e.target.value }))}
                  placeholder="e.g. Architects"
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs text-[#0e0e10]"
                />
              </div>

              <div>
                <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Brand Monogram / Initials
                </label>
                <input
                  type="text"
                  value={brandingForm.monogramText}
                  onChange={(e) => setBrandingForm(prev => ({ ...prev, monogramText: e.target.value }))}
                  placeholder="e.g. PW"
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs text-[#0e0e10] font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Primary Brand Accent Color (Hex)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={brandingForm.primaryAccentColor || '#b5532a'}
                    onChange={(e) => setBrandingForm(prev => ({ ...prev, primaryAccentColor: e.target.value }))}
                    className="h-9 w-12 rounded cursor-pointer border border-[#2b2b2f]/20"
                  />
                  <input
                    type="text"
                    value={brandingForm.primaryAccentColor || '#b5532a'}
                    onChange={(e) => setBrandingForm(prev => ({ ...prev, primaryAccentColor: e.target.value }))}
                    className="flex-1 bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Dark Mark Logo Upload + URL */}
            <ImageUploadField
              label="Dark Logo Mark (Rendered on Light Backgrounds)"
              value={brandingForm.markLogoDark}
              onChange={(val) => setBrandingForm(prev => ({ ...prev, markLogoDark: val }))}
              helperText="Upload PNG with transparent background or paste direct asset link."
              previewTheme="light"
            />

            {/* White Mark Logo Upload + URL */}
            <ImageUploadField
              label="White Logo Mark (Rendered on Dark Backgrounds & Footer)"
              value={brandingForm.markLogoWhite}
              onChange={(val) => setBrandingForm(prev => ({ ...prev, markLogoWhite: val }))}
              helperText="Upload white/light PNG with transparent background."
              previewTheme="dark"
            />

            {/* Full Logo Image Upload + URL */}
            <ImageUploadField
              label="Full Logo Banner Image (Optional Alternative)"
              value={brandingForm.fullLogoImage}
              onChange={(val) => setBrandingForm(prev => ({ ...prev, fullLogoImage: val }))}
              previewTheme="light"
            />

            <div>
              <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                Studio Tagline / Editorial Motto
              </label>
              <input
                type="text"
                value={brandingForm.tagline}
                onChange={(e) => setBrandingForm(prev => ({ ...prev, tagline: e.target.value }))}
                placeholder="e.g. Architecture · Interiors · Turnkey Execution"
                className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs"
              />
            </div>
          </form>
        )}

        {/* ==================== TAB 2: HERO & HEADLINES ==================== */}
        {activeTab === 'hero' && (
          <form onSubmit={handleSaveHero} className="bg-white p-4 sm:p-8 rounded-2xl border border-[#2b2b2f]/10 shadow-xs space-y-5 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2b2b2f]/10 pb-4">
              <div>
                <h3 className="font-display text-base sm:text-lg font-light text-[#0e0e10]">Hero Banner, Editorial Copy &amp; Live Numbers</h3>
                <p className="text-xs text-[#8a8d91]">Customize the opening headlines, narrative, hero card image, and numeric achievements.</p>
              </div>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-5 py-2.5 sm:py-2 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] text-xs font-display uppercase tracking-wider font-medium transition cursor-pointer w-full sm:w-auto shadow-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Hero Section</span>
              </button>
            </div>

            <div>
              <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                Eyebrow Text
              </label>
              <input
                type="text"
                value={heroForm.eyebrow}
                onChange={(e) => setHeroForm(prev => ({ ...prev, eyebrow: e.target.value }))}
                placeholder="Designing Beyond Dimensions"
                className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs text-[#b5532a] font-semibold"
              />
            </div>

            {/* Three Lines of Headline */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Headline Line 1
                </label>
                <input
                  type="text"
                  value={heroForm.headlineLine1}
                  onChange={(e) => setHeroForm(prev => ({ ...prev, headlineLine1: e.target.value }))}
                  placeholder="Architecture"
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-serif font-bold text-[#0e0e10]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Headline Line 2 (Italic Accent)
                </label>
                <input
                  type="text"
                  value={heroForm.headlineLine2}
                  onChange={(e) => setHeroForm(prev => ({ ...prev, headlineLine2: e.target.value }))}
                  placeholder="Interiors"
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-serif italic text-[#b5532a]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Headline Line 3
                </label>
                <input
                  type="text"
                  value={heroForm.headlineLine3}
                  onChange={(e) => setHeroForm(prev => ({ ...prev, headlineLine3: e.target.value }))}
                  placeholder="Turnkey Execution"
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-serif font-bold text-[#0e0e10]"
                />
              </div>
            </div>

            {/* Narrative Paragraph */}
            <div>
              <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                Hero Narrative Statement
              </label>
              <textarea
                rows={3}
                value={heroForm.narrative}
                onChange={(e) => setHeroForm(prev => ({ ...prev, narrative: e.target.value }))}
                className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg p-3 text-xs leading-relaxed"
              />
            </div>

            {/* Hero Right Visual Card */}
            <div className="space-y-3">
              <span className="text-xs font-display uppercase tracking-editorial text-[#8a8d91] font-bold block">
                Hero Featured Project Card
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-[#8a8d91] mb-1">Card Title</label>
                  <input
                    type="text"
                    value={heroForm.heroCardTitle}
                    onChange={(e) => setHeroForm(prev => ({ ...prev, heroCardTitle: e.target.value }))}
                    className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/15 rounded-lg px-3 py-2 text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-[#8a8d91] mb-1">Location &amp; Year</label>
                  <input
                    type="text"
                    value={heroForm.heroCardLocation}
                    onChange={(e) => setHeroForm(prev => ({ ...prev, heroCardLocation: e.target.value }))}
                    className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/15 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {/* Upload or URL for Hero Project Card */}
              <ImageUploadField
                label="Hero Card Cover Image"
                value={heroForm.heroCardImage}
                onChange={(val) => setHeroForm(prev => ({ ...prev, heroCardImage: val }))}
                presets={IMAGE_PRESETS}
                helperText="Upload any custom project photo from your computer or choose an architectural preset."
              />
            </div>

            {/* Studio Numerical Achievements */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#2b2b2f]/10">
              <div>
                <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Projects Completed Counter
                </label>
                <input
                  type="number"
                  value={statsForm.projectsCompleted}
                  onChange={(e) => setStatsForm(prev => ({ ...prev, projectsCompleted: Number(e.target.value) }))}
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Total Built Square Footage
                </label>
                <input
                  type="text"
                  value={statsForm.squareFeetBuilt}
                  onChange={(e) => setStatsForm(prev => ({ ...prev, squareFeetBuilt: e.target.value }))}
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  National Design Honors
                </label>
                <input
                  type="number"
                  value={statsForm.designAwards}
                  onChange={(e) => setStatsForm(prev => ({ ...prev, designAwards: Number(e.target.value) }))}
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Years of Practice
                </label>
                <input
                  type="number"
                  value={statsForm.yearsExcellence}
                  onChange={(e) => setStatsForm(prev => ({ ...prev, yearsExcellence: Number(e.target.value) }))}
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-mono font-bold"
                />
              </div>
            </div>
          </form>
        )}

        {/* ==================== TAB 3: PORTFOLIO & IMAGES ==================== */}
        {activeTab === 'portfolio' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-[#2b2b2f]/10 shadow-2xs">
              <div>
                <h3 className="font-display font-semibold text-sm sm:text-base text-[#0e0e10]">
                  Featured Portfolio Projects Shown in Website Gallery
                </h3>
                <p className="text-xs text-[#8a8d91]">
                  High-resolution imagery, upload from device, project categories, locations, and design narratives.
                </p>
              </div>

              <button
                onClick={handleOpenAddProject}
                className="flex items-center justify-center gap-1.5 px-4 py-2 sm:py-1.5 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] text-xs font-display uppercase tracking-wider transition cursor-pointer w-full sm:w-auto shadow-2xs"
              >
                <Plus className="w-3 h-3" />
                <span>Add Image Project</span>
              </button>
            </div>

            {/* Portfolio Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolioList.map((proj) => (
                <div 
                  key={proj.id} 
                  className="bg-white rounded-2xl border border-[#2b2b2f]/10 shadow-xs overflow-hidden flex flex-col justify-between group transition hover:shadow-md"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-zinc-100">
                    <img 
                      src={proj.coverImage} 
                      alt={proj.title} 
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                    
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-sm text-white text-[10px] font-display uppercase tracking-wider font-medium">
                      {proj.category}
                    </span>

                    <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-white/90 text-[#0e0e10] text-[10px] font-mono font-semibold">
                      {proj.completionYear}
                    </span>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h4 className="font-display font-bold text-base leading-tight drop-shadow-sm">
                        {proj.title}
                      </h4>
                      <p className="text-[11px] text-zinc-200 drop-shadow-xs">
                        {proj.location} · {proj.areaSqFt}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <p className="text-xs text-[#8a8d91] font-light leading-relaxed line-clamp-3">
                      {proj.description}
                    </p>

                    <div className="pt-3 border-t border-[#2b2b2f]/10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-[10px] text-emerald-800 font-medium">
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span>Published on Website</span>
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenEditProject(proj)}
                          className="p-1.5 rounded-lg border border-[#2b2b2f]/15 hover:bg-black/5 text-[#2b2b2f] transition cursor-pointer"
                          title="Edit Project & Image"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteProject(proj.id, proj.title)}
                          className="p-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 transition cursor-pointer"
                          title="Delete from Website"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB 4: DISCIPLINES & SERVICES ==================== */}
        {activeTab === 'services' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-[#18191e] p-4 sm:p-5 rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 shadow-2xs">
              <div>
                <h3 className="font-display font-semibold text-sm sm:text-base text-[#0e0e10] dark:text-white">
                  Studio Services &amp; Specialized Interior Disciplines
                </h3>
                <p className="text-xs text-[#8a8d91] dark:text-zinc-400">
                  Manage services, dynamic individual service pages (/services/:slug), deliverables, and cover visuals.
                </p>
              </div>

              <button
                onClick={handleOpenAddService}
                className="flex items-center justify-center gap-1.5 px-4 py-2 sm:py-1.5 rounded-full bg-[#1c1d21] dark:bg-[#b5532a] text-white hover:bg-[#0e0e10] dark:hover:bg-[#c75e32] text-xs font-display uppercase tracking-wider transition cursor-pointer w-full sm:w-auto shadow-2xs"
              >
                <Plus className="w-3 h-3" />
                <span>Add Service</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {servicesList.map((svc) => {
                const sSlug = svc.slug || svc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                return (
                  <div key={svc.id} className="bg-white dark:bg-[#18191e] rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 overflow-hidden shadow-xs flex flex-col justify-between">
                    <div className="relative h-44 w-full bg-zinc-100 dark:bg-zinc-800">
                      <img src={svc.featuredImage} alt={svc.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                        <h4 className="font-display text-base sm:text-lg font-bold truncate">
                          {svc.title}
                        </h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs border border-white/20">
                          /services/{sSlug}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <p className="text-xs text-[#2b2b2f]/80 dark:text-zinc-300 leading-relaxed line-clamp-2">
                          {svc.shortDesc}
                        </p>
                        {svc.deliverables && svc.deliverables.length > 0 && (
                          <div className="pt-2">
                            <span className="text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] dark:text-zinc-400 block mb-1">
                              Deliverables ({svc.deliverables.length}):
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {svc.deliverables.map((d, i) => (
                                <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-[#eee8dc] dark:bg-[#25262c] text-[#2b2b2f] dark:text-zinc-300 font-mono">
                                  {d}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-[#2b2b2f]/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={`/services/${sSlug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg border border-[#2b2b2f]/20 dark:border-white/20 hover:bg-black/5 dark:hover:bg-white/5 text-[11px] font-medium flex items-center gap-1 cursor-pointer text-[#0e0e10] dark:text-white"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>View Live Page ↗</span>
                        </a>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleOpenEditService(svc)}
                            className="px-3 py-1 rounded-lg border border-[#2b2b2f]/20 dark:border-white/20 hover:bg-black/5 dark:hover:bg-white/5 text-xs font-medium flex items-center gap-1 cursor-pointer text-[#0e0e10] dark:text-white"
                          >
                            <Edit3 className="w-3 h-3" /> Edit
                          </button>
                          <button
                            onClick={() => handleDeleteService(svc.id, svc.title)}
                            className="px-2.5 py-1 rounded-lg border border-red-200 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-950/30 text-red-600 dark:text-red-400 text-xs font-medium flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" /> Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== TAB 5: PROCESS STEPS ==================== */}
        {activeTab === 'process' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-[#2b2b2f]/10 shadow-2xs">
              <div>
                <h3 className="font-display font-semibold text-sm sm:text-base text-[#0e0e10]">
                  Architectural Methodology &amp; Working Phases
                </h3>
                <p className="text-xs text-[#8a8d91]">
                  The step-by-step design &amp; turnkey milestones explained to prospective clients.
                </p>
              </div>

              <button
                onClick={handleOpenAddProcess}
                className="flex items-center justify-center gap-1.5 px-4 py-2 sm:py-1.5 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] text-xs font-display uppercase tracking-wider transition cursor-pointer w-full sm:w-auto shadow-2xs"
              >
                <Plus className="w-3 h-3" />
                <span>Add Process Step</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {processList.map((p, idx) => (
                <div key={idx} className="bg-white p-5 rounded-2xl border border-[#2b2b2f]/10 shadow-xs flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-sm font-bold text-[#b5532a]">Step {p.step}</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 text-zinc-700">{p.timeline}</span>
                    </div>
                    <h4 className="font-display text-base font-semibold text-[#0e0e10]">{p.title}</h4>
                    <p className="text-xs text-[#8a8d91] leading-relaxed font-light">{p.description}</p>
                  </div>

                  <div className="pt-3 border-t border-[#2b2b2f]/10 flex items-center justify-end gap-2">
                    <button
                      onClick={() => {
                        setEditingProcessStep(String(idx));
                        setProcessForm({ ...p });
                        setIsProcessModalOpen(true);
                      }}
                      className="p-1.5 rounded border border-[#2b2b2f]/20 hover:bg-black/5 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteProcess(idx)}
                      className="p-1.5 rounded border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB 6: PHILOSOPHY & ABOUT ==================== */}
        {activeTab === 'about' && (
          <form onSubmit={handleSaveAbout} className="bg-white p-4 sm:p-8 rounded-2xl border border-[#2b2b2f]/10 shadow-xs space-y-5 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2b2b2f]/10 pb-4">
              <div>
                <h3 className="font-display text-base sm:text-lg font-light text-[#0e0e10]">
                  Studio Philosophy, Manifesto &amp; Founder Profile
                </h3>
                <p className="text-xs text-[#8a8d91]">
                  Controls the studio manifesto, founder photo, quote, and architectural pillars.
                </p>
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-5 py-2.5 sm:py-2 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] text-xs font-display uppercase tracking-wider font-medium transition cursor-pointer w-full sm:w-auto shadow-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Philosophy &amp; About</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Founder / Principal Name
                </label>
                <input
                  type="text"
                  value={aboutForm.founderName}
                  onChange={(e) => setAboutForm(prev => ({ ...prev, founderName: e.target.value }))}
                  placeholder="Ar. Pratik Wani"
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Founder Professional Title
                </label>
                <input
                  type="text"
                  value={aboutForm.founderRole}
                  onChange={(e) => setAboutForm(prev => ({ ...prev, founderRole: e.target.value }))}
                  placeholder="Principal Architect & Founder"
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                Founder Architectural Quote
              </label>
              <input
                type="text"
                value={aboutForm.founderQuote}
                onChange={(e) => setAboutForm(prev => ({ ...prev, founderQuote: e.target.value }))}
                placeholder="We design spaces that feel inevitable — minimal, sensory, and timeless."
                className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs italic font-serif"
              />
            </div>

            <div>
              <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                Studio Manifesto Paragraph
              </label>
              <textarea
                rows={4}
                value={aboutForm.manifesto}
                onChange={(e) => setAboutForm(prev => ({ ...prev, manifesto: e.target.value }))}
                className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg p-3 text-xs leading-relaxed"
              />
            </div>

            {/* Founder Portrait Photo with Upload & URL */}
            <ImageUploadField
              label="Founder Portrait Photo"
              value={aboutForm.founderPhoto}
              onChange={(val) => setAboutForm(prev => ({ ...prev, founderPhoto: val }))}
              helperText="Upload a crisp portrait photo of the principal architect."
            />

            {/* Studio Architectural Photo with Upload & URL */}
            <ImageUploadField
              label="Studio Architectural Feature Photo"
              value={aboutForm.studioImage}
              onChange={(val) => setAboutForm(prev => ({ ...prev, studioImage: val }))}
              presets={IMAGE_PRESETS}
              helperText="Upload or paste image for the practice about section."
            />

            {/* 3 Core Pillars */}
            <div className="pt-4 border-t border-[#2b2b2f]/10 space-y-3">
              <span className="text-xs font-display uppercase tracking-editorial text-[#8a8d91] font-bold">
                Three Architectural Pillars:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {aboutForm.corePillars.map((pillar, idx) => (
                  <div key={idx} className="p-3 bg-[#f8f4ec] rounded-xl border border-[#2b2b2f]/10 space-y-2">
                    <input
                      type="text"
                      value={pillar.title}
                      onChange={(e) => {
                        const updated = [...aboutForm.corePillars];
                        updated[idx].title = e.target.value;
                        setAboutForm(prev => ({ ...prev, corePillars: updated }));
                      }}
                      className="w-full bg-white border border-[#2b2b2f]/15 rounded px-2.5 py-1 text-xs font-bold"
                    />
                    <textarea
                      rows={3}
                      value={pillar.description}
                      onChange={(e) => {
                        const updated = [...aboutForm.corePillars];
                        updated[idx].description = e.target.value;
                        setAboutForm(prev => ({ ...prev, corePillars: updated }));
                      }}
                      className="w-full bg-white border border-[#2b2b2f]/15 rounded p-2 text-[11px] leading-relaxed"
                    />
                  </div>
                ))}
              </div>
            </div>
          </form>
        )}

        {/* ==================== TAB: TEAM MEMBERS & LEADERSHIP ==================== */}
        {activeTab === 'team' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-[#2b2b2f]/10 shadow-2xs">
              <div>
                <h3 className="font-display font-semibold text-sm sm:text-base text-[#0e0e10]">
                  Studio Team Members &amp; Leadership Showcase
                </h3>
                <p className="text-xs text-[#8a8d91]">
                  Featured architects, partners, and site directors visible on the public /team and /about pages.
                </p>
              </div>

              <button
                type="button"
                onClick={handleOpenAddTeam}
                className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] text-xs font-display uppercase tracking-wider font-medium transition cursor-pointer w-full sm:w-auto shadow-2xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Team Member</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {teamList.map((member) => (
                <div
                  key={member.id}
                  className="bg-white rounded-2xl border border-[#2b2b2f]/10 shadow-xs p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="relative w-28 h-28 mx-auto rounded-2xl overflow-hidden border-2 border-[#b5532a]/30 shadow-md">
                      <img
                        src={member.photo}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-center">
                      <h4 className="font-display font-bold text-base text-[#0e0e10]">{member.name}</h4>
                      <p className="text-xs font-semibold text-[#b5532a] mt-0.5">{member.role}</p>
                      <p className="text-[11px] text-[#8a8d91] font-mono mt-0.5">{member.credentials}</p>
                    </div>
                    <p className="text-xs text-[#2b2b2f]/70 leading-relaxed pt-2 border-t border-[#2b2b2f]/10 font-light">
                      {member.bio}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#2b2b2f]/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => handleOpenEditTeam(member)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0e0e10] hover:text-[#b5532a] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteTeam(member.id, member.name)}
                      className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                      title="Delete Member"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB 7: PRESS & HONORS ==================== */}
        {activeTab === 'honors' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-[#2b2b2f]/10 shadow-2xs">
              <div>
                <h3 className="font-display font-semibold text-sm sm:text-base text-[#0e0e10]">
                  Press Citations, Architectural Awards &amp; Honors
                </h3>
                <p className="text-xs text-[#8a8d91]">
                  Public accolades displayed across the homepage and about page.
                </p>
              </div>

              <button
                onClick={() => setIsHonorModalOpen(true)}
                className="flex items-center justify-center gap-1.5 px-4 py-2 sm:py-1.5 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] text-xs font-display uppercase tracking-wider transition cursor-pointer w-full sm:w-auto shadow-2xs"
              >
                <Plus className="w-3 h-3" />
                <span>Add Award / Honor</span>
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-[#2b2b2f]/10 overflow-hidden shadow-xs divide-y divide-[#2b2b2f]/10">
              {honorsList.map((hon) => (
                <div key={hon.id} className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-black/[0.02]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#eee8dc] text-[#b5532a] font-bold">
                        {hon.year}
                      </span>
                      <span className="font-display text-sm font-semibold text-[#0e0e10]">{hon.award}</span>
                    </div>
                    <p className="text-xs text-[#8a8d91]">
                      Awarded by <strong>{hon.organization}</strong> for <em>{hon.project}</em>
                    </p>
                  </div>

                  <button
                    onClick={() => handleDeleteHonor(hon.id)}
                    className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    title="Delete Honor"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB: ARTICLES & JOURNAL ==================== */}
        {activeTab === 'articles' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-[#2b2b2f]/10 shadow-2xs">
              <div>
                <h3 className="font-display font-semibold text-sm sm:text-base text-[#0e0e10]">
                  Architectural Journal, Essays &amp; Blog Posts
                </h3>
                <p className="text-xs text-[#8a8d91]">
                  Published insights, essays on stone craft, and architectural thought leadership visible on the public /blog page.
                </p>
              </div>

              <button
                type="button"
                onClick={handleOpenAddArticle}
                className="flex items-center justify-center gap-1.5 px-4 py-2 sm:py-1.5 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] text-xs font-display uppercase tracking-wider font-medium transition cursor-pointer w-full sm:w-auto shadow-2xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Write / Add Article</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articleList.map((art) => (
                <div
                  key={art.id}
                  className="bg-white rounded-2xl border border-[#2b2b2f]/10 shadow-xs overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-48 overflow-hidden bg-black/5">
                      <img
                        src={art.coverImage}
                        alt={art.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 backdrop-blur-md text-[10px] font-bold text-[#0e0e10] rounded shadow-xs">
                        {art.category}
                      </span>
                      <span className="absolute top-3 right-3 px-2 py-0.5 bg-black/60 text-white text-[10px] rounded backdrop-blur-xs font-mono">
                        {art.readTime}
                      </span>
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="flex items-center gap-2 text-[11px] text-[#8a8d91]">
                        <span>By {art.author}</span>
                        <span>•</span>
                        <span>{art.publishDate}</span>
                      </div>
                      <h4 className="font-display font-bold text-base text-[#0e0e10] line-clamp-2">
                        {art.title}
                      </h4>
                      <p className="text-xs text-[#2b2b2f]/70 line-clamp-3 leading-relaxed font-light">
                        {art.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-3 border-t border-[#2b2b2f]/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => handleOpenEditArticle(art)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0e0e10] hover:text-[#b5532a] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit Article
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteArticle(art.id, art.title)}
                      className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                      title="Delete Article"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB 8: CONTACT & PRACTICE DETAILS ==================== */}
        {activeTab === 'contact' && (
          <form onSubmit={handleSaveContact} className="bg-white p-4 sm:p-8 rounded-2xl border border-[#2b2b2f]/10 shadow-xs space-y-6 sm:space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2b2b2f]/10 pb-4">
              <div>
                <h3 className="font-display text-base sm:text-lg font-light text-[#0e0e10]">
                  Contact Information, Practice Profile &amp; Online Links
                </h3>
                <p className="text-xs text-[#8a8d91]">
                  Manage the 6 core details displayed on the public /contact page: Introduction to PW Architects, Brand Quote, Office Address, Contact Details, Social Media Links, and Website Links.
                </p>
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-5 py-2.5 sm:py-2 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] text-xs font-display uppercase tracking-wider font-medium transition cursor-pointer w-full sm:w-auto shadow-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save All Contact Details</span>
              </button>
            </div>

            {/* 1. INTRODUCTION TO PW ARCHITECTS */}
            <div className="p-5 bg-[#faf8f5] rounded-xl border border-[#2b2b2f]/10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#b5532a]/10 text-[#b5532a] flex items-center justify-center font-mono text-xs font-bold">1</div>
                  <h4 className="text-xs font-display uppercase tracking-editorial font-bold text-[#0e0e10]">
                    Introduction to PW Architects
                  </h4>
                </div>
                <span className="text-[11px] text-[#8a8d91]">Public Practice Profile</span>
              </div>
              <p className="text-[11px] text-[#8a8d91]">
                Editorial practice overview positioned directly beneath the Studio Locations card on the Contact page.
              </p>
              <textarea
                rows={4}
                value={contactForm.studioIntro || ''}
                onChange={(e) => setContactForm(prev => ({ ...prev, studioIntro: e.target.value }))}
                placeholder="Enter introduction to PW Architects..."
                className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg p-3 text-xs leading-relaxed focus:outline-none focus:border-[#b5532a]"
              />
            </div>

            {/* 2. SUITABLE BRAND QUOTE */}
            <div className="p-5 bg-[#faf8f5] rounded-xl border border-[#2b2b2f]/10 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#b5532a]/10 text-[#b5532a] flex items-center justify-center font-mono text-xs font-bold">2</div>
                  <h4 className="text-xs font-display uppercase tracking-editorial font-bold text-[#0e0e10]">
                    Brand Editorial Quote &amp; Attribution
                  </h4>
                </div>
                <span className="text-[11px] text-[#8a8d91]">Philosophical Brand Quote</span>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    Brand Quote Statement
                  </label>
                  <textarea
                    rows={2}
                    value={contactForm.brandQuote || ''}
                    onChange={(e) => setContactForm(prev => ({ ...prev, brandQuote: e.target.value }))}
                    placeholder="Architecture is not merely about occupying space..."
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg p-3 text-xs italic leading-relaxed focus:outline-none focus:border-[#b5532a]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    Quote Attribution / Author
                  </label>
                  <input
                    type="text"
                    value={contactForm.brandQuoteAuthor || ''}
                    onChange={(e) => setContactForm(prev => ({ ...prev, brandQuoteAuthor: e.target.value }))}
                    placeholder="Pratik Wani · Principal Architect"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs font-medium focus:outline-none focus:border-[#b5532a]"
                  />
                </div>
              </div>
            </div>

            {/* 3. OFFICE ADDRESS & STUDIO PRESENCE */}
            <div className="p-5 bg-[#faf8f5] rounded-xl border border-[#2b2b2f]/10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#b5532a]/10 text-[#b5532a] flex items-center justify-center font-mono text-xs font-bold">3</div>
                  <h4 className="text-xs font-display uppercase tracking-editorial font-bold text-[#0e0e10]">
                    Office Address &amp; Studio Presence
                  </h4>
                </div>
                <span className="text-[11px] text-[#8a8d91]">Headquarters &amp; Regional Offices</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    Headquarters Primary Address
                  </label>
                  <input
                    type="text"
                    value={contactForm.address}
                    onChange={(e) => setContactForm(prev => ({ ...prev, address: e.target.value }))}
                    placeholder="Pratik Wani House, 8th Floor, Bandra-Kurla Complex (BKC), Mumbai 400051"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs focus:outline-none focus:border-[#b5532a]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    Google Maps URL / Directions Link
                  </label>
                  <input
                    type="url"
                    value={contactForm.googleMapsUrl || ''}
                    onChange={(e) => setContactForm(prev => ({ ...prev, googleMapsUrl: e.target.value }))}
                    placeholder="https://maps.google.com/?q=..."
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs font-mono focus:outline-none focus:border-[#b5532a]"
                  />
                </div>
              </div>

              {/* Studio Branches */}
              <div className="pt-3 border-t border-[#2b2b2f]/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-display uppercase tracking-editorial text-[#8a8d91] font-bold">
                    Active Studio Locations ({contactForm.branches?.length || 0})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setBranchForm({ id: '', tag: 'Studio', name: '', address: '', phone: '', email: '' });
                      setIsBranchModalOpen(true);
                    }}
                    className="px-3 py-1.5 rounded-full border border-[#2b2b2f]/20 hover:bg-black/5 text-xs font-display flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Location
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {contactForm.branches?.map((b) => (
                    <div key={b.id} className="p-4 bg-white rounded-xl border border-[#2b2b2f]/10 space-y-2 flex flex-col justify-between shadow-2xs">
                      <div>
                        <span className="text-[10px] font-display uppercase tracking-editorial text-[#b5532a] font-bold">{b.tag}</span>
                        <h4 className="font-display font-bold text-sm text-[#0e0e10]">{b.name}</h4>
                        <p className="text-xs text-[#8a8d91] mt-1">{b.address}</p>
                        <p className="text-xs font-semibold text-[#0e0e10] mt-2">{b.phone}</p>
                        {b.email && <p className="text-xs text-[#8a8d91] font-mono">{b.email}</p>}
                      </div>
                      <div className="pt-2 border-t border-[#2b2b2f]/10 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleDeleteBranch(b.id)}
                          className="text-red-600 hover:text-red-700 text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. CONTACT DETAILS */}
            <div className="p-5 bg-[#faf8f5] rounded-xl border border-[#2b2b2f]/10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#b5532a]/10 text-[#b5532a] flex items-center justify-center font-mono text-xs font-bold">4</div>
                  <h4 className="text-xs font-display uppercase tracking-editorial font-bold text-[#0e0e10]">
                    Direct Contact Channels &amp; Working Details
                  </h4>
                </div>
                <span className="text-[11px] text-[#8a8d91]">Electronic &amp; Voice Channels</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    Primary Inquiry Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="contact@pratikwani.com"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    Studio Phone Numbers *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactForm.phone}
                    onChange={(e) => setContactForm(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 (022) 4890 2200 / +91 98200 11223"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    WhatsApp Concierge Line
                  </label>
                  <input
                    type="text"
                    value={contactForm.whatsapp || ''}
                    onChange={(e) => setContactForm(prev => ({ ...prev, whatsapp: e.target.value }))}
                    placeholder="+91 98201 44521"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    Working Hours
                  </label>
                  <input
                    type="text"
                    value={contactForm.workingHours}
                    onChange={(e) => setContactForm(prev => ({ ...prev, workingHours: e.target.value }))}
                    placeholder="Mon – Sat: 09:30 AM – 07:00 PM IST"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    GST Registration Number
                  </label>
                  <input
                    type="text"
                    value={contactForm.gstNumber}
                    onChange={(e) => setContactForm(prev => ({ ...prev, gstNumber: e.target.value }))}
                    placeholder="27AAACA1990F1Z2"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    Company Accreditation / Reg.
                  </label>
                  <input
                    type="text"
                    value={contactForm.registrationNumber || ''}
                    onChange={(e) => setContactForm(prev => ({ ...prev, registrationNumber: e.target.value }))}
                    placeholder="ISO 9001:2015 & ISO/IEC 27001:2022"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs font-mono"
                  />
                </div>
              </div>
            </div>

            {/* 5. SOCIAL MEDIA LINKS */}
            <div className="p-5 bg-[#faf8f5] rounded-xl border border-[#2b2b2f]/10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#b5532a]/10 text-[#b5532a] flex items-center justify-center font-mono text-xs font-bold">5</div>
                  <h4 className="text-xs font-display uppercase tracking-editorial font-bold text-[#0e0e10]">
                    Social Media &amp; Architectural Portals
                  </h4>
                </div>
                <span className="text-[11px] text-[#8a8d91]">Curated Online Profiles</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] text-[#8a8d91] mb-1 font-display uppercase tracking-wider">Instagram URL</label>
                  <input
                    type="url"
                    value={socialForm.instagram}
                    onChange={(e) => setSocialForm(prev => ({ ...prev, instagram: e.target.value }))}
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded px-3 py-1.5 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-[#8a8d91] mb-1 font-display uppercase tracking-wider">LinkedIn URL</label>
                  <input
                    type="url"
                    value={socialForm.linkedin}
                    onChange={(e) => setSocialForm(prev => ({ ...prev, linkedin: e.target.value }))}
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded px-3 py-1.5 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-[#8a8d91] mb-1 font-display uppercase tracking-wider">Houzz Pro URL</label>
                  <input
                    type="url"
                    value={socialForm.houzz}
                    onChange={(e) => setSocialForm(prev => ({ ...prev, houzz: e.target.value }))}
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded px-3 py-1.5 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-[#8a8d91] mb-1 font-display uppercase tracking-wider">Pinterest URL</label>
                  <input
                    type="url"
                    value={socialForm.pinterest || ''}
                    onChange={(e) => setSocialForm(prev => ({ ...prev, pinterest: e.target.value }))}
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded px-3 py-1.5 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-[#8a8d91] mb-1 font-display uppercase tracking-wider">Behance Portfolio URL</label>
                  <input
                    type="url"
                    value={socialForm.behance || ''}
                    onChange={(e) => setSocialForm(prev => ({ ...prev, behance: e.target.value }))}
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded px-3 py-1.5 text-xs font-mono"
                  />
                </div>
              </div>
            </div>

            {/* 6. WEBSITE QUICK LINKS */}
            <div className="p-5 bg-[#faf8f5] rounded-xl border border-[#2b2b2f]/10 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#b5532a]/10 text-[#b5532a] flex items-center justify-center font-mono text-xs font-bold">6</div>
                  <div>
                    <h4 className="text-xs font-display uppercase tracking-editorial font-bold text-[#0e0e10]">
                      Website Navigation &amp; Quick Links
                    </h4>
                    <p className="text-[11px] text-[#8a8d91]">
                      Displayed at the bottom of the /contact page for direct visitor routing across key studio destinations.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleAddWebsiteLink}
                  className="px-3 py-1.5 rounded-full border border-[#2b2b2f]/20 hover:bg-black/5 text-xs font-display flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3 h-3" /> Add Link
                </button>
              </div>

              <div className="space-y-3">
                {(!contactForm.websiteLinks || contactForm.websiteLinks.length === 0) ? (
                  <p className="text-xs text-[#8a8d91] italic py-2">No custom website links configured. Default studio shortcuts will be displayed.</p>
                ) : (
                  contactForm.websiteLinks.map((link, idx) => (
                    <div key={idx} className="p-3 bg-white rounded-lg border border-[#2b2b2f]/10 flex flex-col sm:flex-row items-start sm:items-center gap-3">
                      <div className="w-full sm:w-1/4">
                        <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-0.5">Label</label>
                        <input
                          type="text"
                          value={link.label}
                          onChange={(e) => handleUpdateWebsiteLink(idx, { label: e.target.value })}
                          placeholder="Link Label"
                          className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded px-2.5 py-1.5 text-xs font-medium"
                        />
                      </div>
                      <div className="w-full sm:w-1/4">
                        <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-0.5">URL / Route</label>
                        <input
                          type="text"
                          value={link.url}
                          onChange={(e) => handleUpdateWebsiteLink(idx, { url: e.target.value })}
                          placeholder="/path or https://..."
                          className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded px-2.5 py-1.5 text-xs font-mono"
                        />
                      </div>
                      <div className="w-full sm:flex-1">
                        <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-0.5">Description (Optional)</label>
                        <input
                          type="text"
                          value={link.description || ''}
                          onChange={(e) => handleUpdateWebsiteLink(idx, { description: e.target.value })}
                          placeholder="Brief description of destination..."
                          className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div className="pt-2 sm:pt-4">
                        <button
                          type="button"
                          onClick={() => handleRemoveWebsiteLink(idx)}
                          className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer transition"
                          title="Remove Link"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-[#2b2b2f]/10">
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] text-xs font-display uppercase tracking-wider font-medium transition cursor-pointer shadow-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save All Contact Details</span>
              </button>
            </div>
          </form>
        )}

        {/* ==================== TAB 9: FOOTER SETTINGS ==================== */}
        {activeTab === 'footer' && (
          <form onSubmit={handleSaveFooter} className="bg-white p-4 sm:p-8 rounded-2xl border border-[#2b2b2f]/10 shadow-xs space-y-5 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2b2b2f]/10 pb-4">
              <div>
                <h3 className="font-display text-base sm:text-lg font-light text-[#0e0e10]">
                  Footer Editorial Statement &amp; Legal Accreditations
                </h3>
                <p className="text-xs text-[#8a8d91]">
                  Controls the bottom black section rendered across all public pages.
                </p>
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-5 py-2.5 sm:py-2 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] text-xs font-display uppercase tracking-wider font-medium transition cursor-pointer w-full sm:w-auto shadow-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Footer</span>
              </button>
            </div>

            <div>
              <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                Footer Location Header
              </label>
              <input
                type="text"
                value={footerForm.locationHeader}
                onChange={(e) => setFooterForm(prev => ({ ...prev, locationHeader: e.target.value }))}
                placeholder="Mumbai · BKC Headquarters, India"
                className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Footer Main Tagline
                </label>
                <input
                  type="text"
                  value={footerForm.tagline}
                  onChange={(e) => setFooterForm(prev => ({ ...prev, tagline: e.target.value }))}
                  placeholder="Let's design something quiet."
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs font-serif"
                />
              </div>

              <div>
                <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Italic Emphasized Word
                </label>
                <input
                  type="text"
                  value={footerForm.taglineEmphasized}
                  onChange={(e) => setFooterForm(prev => ({ ...prev, taglineEmphasized: e.target.value }))}
                  placeholder="something"
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs italic font-serif text-[#b5532a]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                Footer Narrative Description
              </label>
              <textarea
                rows={3}
                value={footerForm.description}
                onChange={(e) => setFooterForm(prev => ({ ...prev, description: e.target.value }))}
                className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg p-3 text-xs leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Copyright Notice
                </label>
                <input
                  type="text"
                  value={footerForm.copyright}
                  onChange={(e) => setFooterForm(prev => ({ ...prev, copyright: e.target.value }))}
                  placeholder="© 2026 Pratik Wani Architects Pvt Ltd. All rights reserved."
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Accreditation / Registration Note
                </label>
                <input
                  type="text"
                  value={footerForm.registrationNote}
                  onChange={(e) => setFooterForm(prev => ({ ...prev, registrationNote: e.target.value }))}
                  placeholder="ISO 9001:2015 & ISO/IEC 27001:2022 Certified Enterprise IT Solutions Provider"
                  className="w-full bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3.5 py-2 text-xs"
                />
              </div>
            </div>
          </form>
        )}

        {/* ==================== TAB 10: TESTIMONIALS ==================== */}
        {activeTab === 'testimonials' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-[#2b2b2f]/10 shadow-2xs">
              <div>
                <h3 className="font-display font-semibold text-sm sm:text-base text-[#0e0e10]">Client Testimonials &amp; Reviews</h3>
                <p className="text-xs text-[#8a8d91]">Quotes, ratings, and endorsements displayed across the studio showcase.</p>
              </div>

              <button
                type="button"
                onClick={handleOpenAddTestimonial}
                className="flex items-center justify-center gap-1.5 px-4 py-2 sm:py-1.5 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] text-xs font-display uppercase tracking-wider font-medium transition cursor-pointer w-full sm:w-auto shadow-2xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Testimonial</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {testimonialsList.map((t) => (
                <div key={t.id} className="bg-white p-5 rounded-2xl border border-[#2b2b2f]/10 flex flex-col justify-between space-y-3 shadow-xs">
                  <div className="space-y-2">
                    <div className="flex text-amber-500 gap-0.5">
                      {'★'.repeat(t.rating)}
                    </div>
                    <p className="text-xs text-[#2b2b2f] italic font-serif leading-relaxed">
                      "{t.review}"
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#2b2b2f]/10 space-y-3">
                    <div className="flex items-center gap-3">
                      <img src={t.avatar} alt={t.clientName} className="w-9 h-9 rounded-full object-cover border border-[#2b2b2f]/20" />
                      <div>
                        <p className="font-bold text-xs text-[#0e0e10]">{t.clientName}</p>
                        <p className="text-[10px] text-[#8a8d91]">{t.projectTitle}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#2b2b2f]/5">
                      <button
                        type="button"
                        onClick={() => handleOpenEditTestimonial(t)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0e0e10] hover:text-[#b5532a] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteTestimonial(t.id, t.clientName)}
                        className="p-1 rounded border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                        title="Delete Review"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB 14: BACKGROUND MUSIC & AUDIO ==================== */}
        {activeTab === 'music' && (
          <form onSubmit={handleSaveAudio} className="space-y-6">
            {/* Top Bar Card */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#18191e] p-5 sm:p-6 rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 shadow-2xs">
              <div className="flex items-start sm:items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#b5532a]/15 flex items-center justify-center text-[#b5532a] shrink-0">
                  <Music className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-semibold text-base sm:text-lg text-[#0e0e10] dark:text-white">
                      Background Music &amp; Audio Experience
                    </h3>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-medium ${
                      audioForm.enabled 
                        ? 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800' 
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-300 dark:border-zinc-700'
                    }`}>
                      {audioForm.enabled ? 'Live on Website' : 'Currently Disabled'}
                    </span>
                  </div>
                  <p className="text-xs text-[#8a8d91] dark:text-zinc-400">
                    Plays background music or YouTube audio on the public website with a visitor volume/mute dock.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#1c1d21] dark:bg-[#b5532a] text-white hover:bg-[#0e0e10] dark:hover:bg-[#c75e32] text-xs font-display uppercase tracking-wider font-medium transition cursor-pointer shadow-xs w-full sm:w-auto shrink-0"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Music Settings</span>
              </button>
            </div>

            {/* Master Toggle Card */}
            <div className="bg-white dark:bg-[#18191e] p-5 sm:p-6 rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-display font-medium text-sm sm:text-base text-[#0e0e10] dark:text-white">
                    Enable Background Music
                  </h4>
                  <p className="text-xs text-[#8a8d91] dark:text-zinc-400 mt-0.5">
                    When enabled, a floating audio dock appears on public pages. Visitors can pause, mute, or adjust volume at any time.
                  </p>
                </div>

                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={audioForm.enabled}
                    onChange={(e) => setAudioForm(prev => ({ ...prev, enabled: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-12 h-6 bg-zinc-300 peer-focus:outline-hidden rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-[#b5532a]"></div>
                </label>
              </div>
            </div>

            {/* Audio Link & File Upload */}
            <div className="bg-white dark:bg-[#18191e] p-5 sm:p-6 rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 shadow-2xs space-y-5">
              <div>
                <h4 className="font-display font-medium text-sm sm:text-base text-[#0e0e10] dark:text-white mb-1">
                  Audio Source (Direct Audio URL or YouTube Link)
                </h4>
                <p className="text-xs text-[#8a8d91] dark:text-zinc-400 mb-3">
                  Paste any direct audio URL (.mp3, .wav, .ogg, .m4a) OR any YouTube link (e.g. watch?v=, youtu.be, embed).
                </p>

                <div className="space-y-3">
                  <div className="relative">
                    <input
                      type="text"
                      value={audioForm.url}
                      onChange={(e) => {
                        const val = e.target.value;
                        const isYt = Boolean(extractYouTubeId(val));
                        setAudioForm(prev => ({
                          ...prev,
                          url: val,
                          sourceType: isYt ? 'youtube' : 'auto'
                        }));
                      }}
                      placeholder="https://example.com/audio.mp3 OR https://www.youtube.com/watch?v=..."
                      className="w-full bg-[#f8f4ec] dark:bg-[#202126] border border-[#2b2b2f]/20 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs font-mono text-[#0e0e10] dark:text-white pr-28 focus:outline-hidden focus:border-[#b5532a]"
                    />
                    {audioForm.url && (
                      <div className="absolute right-2.5 top-1/2 -translate-y-1/2">
                        {extractYouTubeId(audioForm.url) ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800">
                            YouTube Link ✓
                          </span>
                        ) : audioForm.url.startsWith('data:') ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                            Uploaded File ✓
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                            Audio URL ✓
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Upload Audio File Button */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <input
                      type="file"
                      ref={audioFileInputRef}
                      onChange={handleAudioFileUpload}
                      accept="audio/*"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => audioFileInputRef.current?.click()}
                      className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-[#2b2b2f]/20 dark:border-white/10 bg-[#f8f4ec] dark:bg-[#202126] hover:bg-black/5 dark:hover:bg-white/5 text-xs text-[#0e0e10] dark:text-white cursor-pointer transition font-medium"
                    >
                      <Upload className="w-3.5 h-3.5 text-[#b5532a]" />
                      <span>Upload Audio File from Computer...</span>
                    </button>

                    {audioForm.url && (
                      <button
                        type="button"
                        onClick={() => setAudioForm(prev => ({ ...prev, url: '' }))}
                        className="text-xs text-red-600 hover:text-red-700 font-medium px-2 py-1 rounded hover:bg-red-50 dark:hover:bg-red-950/20 cursor-pointer"
                      >
                        Clear Audio Link
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Curated Ambient Presets */}
              <div className="pt-3 border-t border-[#2b2b2f]/10 dark:border-white/10">
                <span className="text-[11px] uppercase font-display tracking-editorial text-[#8a8d91] dark:text-zinc-400 block mb-2">
                  Or pick a 1-click curated soundscape preset:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {AUDIO_PRESETS.map((preset, idx) => {
                    const isSelected = audioForm.url === preset.url;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setAudioForm(prev => ({
                            ...prev,
                            url: preset.url,
                            title: preset.title,
                            artist: preset.artist,
                            sourceType: preset.type.includes('YouTube') ? 'youtube' : 'auto'
                          }));
                          flashMessage(`Selected preset: "${preset.label}"`);
                        }}
                        className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                          isSelected
                            ? 'border-[#b5532a] bg-[#b5532a]/5 dark:bg-[#b5532a]/10 shadow-xs'
                            : 'border-[#2b2b2f]/10 dark:border-white/10 hover:border-[#2b2b2f]/30 dark:hover:border-white/20 bg-[#f8f4ec]/50 dark:bg-[#202126]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="font-display font-medium text-xs text-[#0e0e10] dark:text-white truncate">
                            {preset.label}
                          </span>
                          <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded ${
                            preset.type.includes('YouTube') 
                              ? 'bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300' 
                              : 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                          }`}>
                            {preset.type}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#8a8d91] dark:text-zinc-400 line-clamp-2">
                          {preset.subtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Track Info & Labels */}
            <div className="bg-white dark:bg-[#18191e] p-5 sm:p-6 rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 shadow-2xs space-y-4">
              <h4 className="font-display font-medium text-sm sm:text-base text-[#0e0e10] dark:text-white">
                Audio Information &amp; Labels
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] dark:text-zinc-400 mb-1">
                    Track Title
                  </label>
                  <input
                    type="text"
                    value={audioForm.title}
                    onChange={(e) => setAudioForm(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g. Architectural Minimalist Ambient"
                    className="w-full bg-[#f8f4ec] dark:bg-[#202126] border border-[#2b2b2f]/20 dark:border-white/10 rounded-lg px-3.5 py-2 text-xs text-[#0e0e10] dark:text-white"
                  />
                  <p className="text-[10px] text-[#8a8d91] dark:text-zinc-400 mt-1">
                    Displayed on the visitor audio dock equalizer.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-display uppercase tracking-editorial text-[#8a8d91] dark:text-zinc-400 mb-1">
                    Artist / Studio Subtitle
                  </label>
                  <input
                    type="text"
                    value={audioForm.artist || ''}
                    onChange={(e) => setAudioForm(prev => ({ ...prev, artist: e.target.value }))}
                    placeholder="e.g. Pratik Wani Studio Soundscape"
                    className="w-full bg-[#f8f4ec] dark:bg-[#202126] border border-[#2b2b2f]/20 dark:border-white/10 rounded-lg px-3.5 py-2 text-xs text-[#0e0e10] dark:text-white"
                  />
                  <p className="text-[10px] text-[#8a8d91] dark:text-zinc-400 mt-1">
                    Displayed inside the visitor volume controller popover.
                  </p>
                </div>
              </div>
            </div>

            {/* Playback Behaviors & Default Volume */}
            <div className="bg-white dark:bg-[#18191e] p-5 sm:p-6 rounded-2xl border border-[#2b2b2f]/10 dark:border-white/10 shadow-2xs space-y-5">
              <h4 className="font-display font-medium text-sm sm:text-base text-[#0e0e10] dark:text-white">
                Playback Behavior &amp; Initial Settings
              </h4>

              {/* Volume Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-display uppercase tracking-editorial text-[#8a8d91] dark:text-zinc-400">
                    Default Initial Volume
                  </label>
                  <span className="font-mono font-medium text-[#0e0e10] dark:text-white">
                    {audioForm.defaultVolume}% (Recommended 15%–30%)
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  value={audioForm.defaultVolume}
                  onChange={(e) => setAudioForm(prev => ({ ...prev, defaultVolume: parseInt(e.target.value, 10) }))}
                  className="w-full h-2 bg-[#f8f4ec] dark:bg-[#202126] rounded-lg appearance-none cursor-pointer accent-[#b5532a]"
                />
              </div>

              {/* Autoplay & Loop Toggles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#2b2b2f]/10 dark:border-white/10">
                <label className="flex items-center justify-between p-3 rounded-xl border border-[#2b2b2f]/10 dark:border-white/10 bg-[#f8f4ec]/40 dark:bg-[#202126]/40 cursor-pointer">
                  <div>
                    <span className="block text-xs font-medium text-[#0e0e10] dark:text-white">
                      Autoplay on Visit
                    </span>
                    <span className="block text-[11px] text-[#8a8d91] dark:text-zinc-400">
                      Gently fades in on arrival (or first interaction).
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={audioForm.autoplay}
                    onChange={(e) => setAudioForm(prev => ({ ...prev, autoplay: e.target.checked }))}
                    className="w-4 h-4 rounded text-[#b5532a] focus:ring-[#b5532a] cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl border border-[#2b2b2f]/10 dark:border-white/10 bg-[#f8f4ec]/40 dark:bg-[#202126]/40 cursor-pointer">
                  <div>
                    <span className="block text-xs font-medium text-[#0e0e10] dark:text-white">
                      Continuous Loop
                    </span>
                    <span className="block text-[11px] text-[#8a8d91] dark:text-zinc-400">
                      Restarts track seamlessly when it completes.
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={audioForm.loop}
                    onChange={(e) => setAudioForm(prev => ({ ...prev, loop: e.target.checked }))}
                    className="w-4 h-4 rounded text-[#b5532a] focus:ring-[#b5532a] cursor-pointer"
                  />
                </label>
              </div>
            </div>

            {/* In-Admin Live Audio Test Card */}
            {audioForm.url && (
              <div className="bg-[#f8f4ec] dark:bg-[#1a1b20] p-5 rounded-2xl border border-[#2b2b2f]/15 dark:border-white/15 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#b5532a]" />
                    <h5 className="font-display font-medium text-xs sm:text-sm text-[#0e0e10] dark:text-white uppercase tracking-wider">
                      Preview Audio Player
                    </h5>
                  </div>
                  <span className="text-[11px] text-[#8a8d91] dark:text-zinc-400 font-mono">
                    Test before publishing
                  </span>
                </div>

                {!extractYouTubeId(audioForm.url) ? (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-[#121316] p-3.5 rounded-xl border border-[#2b2b2f]/10 dark:border-white/10">
                    <div className="flex items-center gap-3">
                      <audio
                        ref={adminAudioRef}
                        src={audioForm.url}
                        onPlay={() => setIsAdminAudioTesting(true)}
                        onPause={() => setIsAdminAudioTesting(false)}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (adminAudioRef.current) {
                            if (isAdminAudioTesting) {
                              adminAudioRef.current.pause();
                            } else {
                              adminAudioRef.current.volume = audioForm.defaultVolume / 100;
                              adminAudioRef.current.play().catch(() => {});
                            }
                          }
                        }}
                        className="w-9 h-9 rounded-full bg-[#1c1d21] dark:bg-[#b5532a] text-white flex items-center justify-center cursor-pointer transition hover:scale-105 shadow-xs"
                      >
                        {isAdminAudioTesting ? (
                          <Pause className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        )}
                      </button>
                      <div>
                        <div className="font-display font-medium text-xs text-[#0e0e10] dark:text-white">
                          {audioForm.title || 'Direct Audio Stream'}
                        </div>
                        <div className="text-[10px] text-[#8a8d91] dark:text-zinc-400">
                          {isAdminAudioTesting ? 'Playing preview now...' : 'Click to preview audio playback'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-[#8a8d91]">
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{audioForm.defaultVolume}% Vol</span>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white dark:bg-[#121316] p-3.5 rounded-xl border border-[#2b2b2f]/10 dark:border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-950/50 flex items-center justify-center text-red-600 dark:text-red-400">
                        <Play className="w-4 h-4 fill-current" />
                      </div>
                      <div>
                        <div className="font-display font-medium text-xs text-[#0e0e10] dark:text-white">
                          YouTube Video Stream: {extractYouTubeId(audioForm.url)}
                        </div>
                        <div className="text-[10px] text-[#8a8d91] dark:text-zinc-400">
                          The public site player will stream audio from this YouTube video in the background dock.
                        </div>
                      </div>
                    </div>
                    <a
                      href={audioForm.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#2b2b2f]/20 dark:border-white/10 text-xs font-display text-[#0e0e10] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition"
                    >
                      <span>Open on YouTube</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            )}

            {/* Bottom Save Bar */}
            <div className="flex items-center justify-between pt-4 border-t border-[#2b2b2f]/10 dark:border-white/10">
              <span className="text-xs text-[#8a8d91] dark:text-zinc-400">
                Changes will be saved to Website CMS and persist online.
              </span>
              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#1c1d21] dark:bg-[#b5532a] text-white hover:bg-[#0e0e10] dark:hover:bg-[#c75e32] text-xs font-display uppercase tracking-wider font-medium transition cursor-pointer shadow-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Music Settings</span>
              </button>
            </div>
          </form>
        )}
      </main>

      {/* MODAL 1: Add / Edit Portfolio Project */}
      {isProjectModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-xs" onClick={() => setIsProjectModalOpen(false)} />
          <div className="relative my-auto w-full max-w-2xl bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 z-10 text-[#2b2b2f] max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setIsProjectModalOpen(false)}
              className="absolute top-5 right-5 h-8 w-8 rounded-full border border-[#2b2b2f]/20 text-[#2b2b2f] hover:bg-[#2b2b2f] hover:text-[#f8f4ec] flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-display text-2xl font-light text-[#0e0e10] mb-4">
              {editingProjectId ? 'Edit Portfolio Project' : 'Add New Portfolio Project Image'}
            </h3>

            <form onSubmit={handleSaveProject} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={projectForm.title}
                    onChange={(e) => setProjectForm(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">Category *</label>
                  <select
                    value={projectForm.category}
                    onChange={(e) => setProjectForm(prev => ({ ...prev, category: e.target.value as any }))}
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs"
                  >
                    <option value="Residential">Residential Architecture</option>
                    <option value="Villa">Luxury Villa</option>
                    <option value="Interior Design">Interior Design</option>
                    <option value="Commercial">Commercial &amp; Studio</option>
                    <option value="Hospitality">Hospitality &amp; Landscape</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">Location</label>
                  <input
                    type="text"
                    value={projectForm.location}
                    onChange={(e) => setProjectForm(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">Area</label>
                  <input
                    type="text"
                    value={projectForm.areaSqFt}
                    onChange={(e) => setProjectForm(prev => ({ ...prev, areaSqFt: e.target.value }))}
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {/* Cover Image Upload + URL with Presets */}
              <ImageUploadField
                label="Cover Image (Upload File or Enter URL) *"
                value={projectForm.coverImage}
                onChange={(val) => setProjectForm(prev => ({ ...prev, coverImage: val }))}
                presets={IMAGE_PRESETS}
                helperText="Upload any local photo from device or paste image URL."
              />

              <div>
                <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">Description</label>
                <textarea
                  rows={3}
                  value={projectForm.description}
                  onChange={(e) => setProjectForm(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg p-3 text-xs leading-relaxed"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-[#2b2b2f]/10">
                <button
                  type="button"
                  onClick={() => setIsProjectModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-[#2b2b2f]/20 text-xs cursor-pointer hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] font-display uppercase tracking-wider text-xs font-semibold cursor-pointer"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Add / Edit Service */}
      {isServiceModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-xs" onClick={() => setIsServiceModalOpen(false)} />
          <div className="relative my-auto w-full max-w-xl bg-[#f8f4ec] dark:bg-[#18191e] border border-[#2b2b2f]/20 dark:border-white/20 rounded-2xl sm:rounded-3xl shadow-2xl p-5 sm:p-8 z-10 text-[#2b2b2f] dark:text-white max-h-[92vh] overflow-y-auto">
            <button onClick={() => setIsServiceModalOpen(false)} className="absolute top-5 right-5 h-8 w-8 rounded-full border border-[#2b2b2f]/20 dark:border-white/20 flex items-center justify-center cursor-pointer hover:bg-black/5 dark:hover:bg-white/10">
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-display text-2xl font-light text-[#0e0e10] dark:text-white mb-4">
              {editingServiceId ? 'Edit Service & Discipline' : 'Add New Service & Discipline'}
            </h3>
            <form onSubmit={handleSaveService} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase text-[#8a8d91] dark:text-zinc-400 mb-1">Service Title *</label>
                  <input
                    type="text"
                    required
                    value={serviceForm.title}
                    onChange={(e) => {
                      const newTitle = e.target.value;
                      setServiceForm(prev => ({
                        ...prev,
                        title: newTitle,
                        slug: prev.slug || newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                      }));
                    }}
                    placeholder="e.g. Residential Interiors"
                    className="w-full bg-white dark:bg-[#202126] border border-[#2b2b2f]/20 dark:border-white/10 rounded-lg px-3 py-2 text-xs font-bold text-[#0e0e10] dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-[#8a8d91] dark:text-zinc-400 mb-1">URL Slug (e.g. /services/slug)</label>
                  <input
                    type="text"
                    value={serviceForm.slug}
                    onChange={(e) => setServiceForm(prev => ({ ...prev, slug: e.target.value }))}
                    placeholder="e.g. residential-interiors"
                    className="w-full bg-white dark:bg-[#202126] border border-[#2b2b2f]/20 dark:border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-[#0e0e10] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase text-[#8a8d91] dark:text-zinc-400 mb-1">Short Summary (Visible on Cards)</label>
                <input
                  type="text"
                  value={serviceForm.shortDesc}
                  onChange={(e) => setServiceForm(prev => ({ ...prev, shortDesc: e.target.value }))}
                  placeholder="Bespoke residential sanctuaries and luxury penthouses..."
                  className="w-full bg-white dark:bg-[#202126] border border-[#2b2b2f]/20 dark:border-white/10 rounded-lg px-3 py-2 text-xs text-[#0e0e10] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase text-[#8a8d91] dark:text-zinc-400 mb-1">Detailed Narrative (Visible on Service Detail Page)</label>
                <textarea
                  rows={3}
                  value={serviceForm.detailedDesc}
                  onChange={(e) => setServiceForm(prev => ({ ...prev, detailedDesc: e.target.value }))}
                  placeholder="In-depth studio narrative describing the methodology, materiality, and client collaboration for this discipline..."
                  className="w-full bg-white dark:bg-[#202126] border border-[#2b2b2f]/20 dark:border-white/10 rounded-lg px-3 py-2 text-xs text-[#0e0e10] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase text-[#8a8d91] dark:text-zinc-400 mb-1">Deliverables &amp; Milestones (Comma separated)</label>
                <input
                  type="text"
                  value={serviceForm.deliverablesString}
                  onChange={(e) => setServiceForm(prev => ({ ...prev, deliverablesString: e.target.value }))}
                  placeholder="Spatial Planning, Custom Joinery, 3D Renders, Lighting Schemes"
                  className="w-full bg-white dark:bg-[#202126] border border-[#2b2b2f]/20 dark:border-white/10 rounded-lg px-3 py-2 text-xs text-[#0e0e10] dark:text-white"
                />
              </div>

              {/* Service Featured Image with Upload & URL */}
              <ImageUploadField
                label="Featured Cover Image"
                value={serviceForm.featuredImage}
                onChange={(val) => setServiceForm(prev => ({ ...prev, featuredImage: val }))}
                presets={IMAGE_PRESETS}
                helperText="Upload image from computer or paste direct image URL."
              />

              <div className="pt-4 flex justify-end gap-3 border-t border-[#2b2b2f]/10 dark:border-white/10">
                <button type="button" onClick={() => setIsServiceModalOpen(false)} className="px-4 py-2 rounded-full border border-[#2b2b2f]/20 dark:border-white/20 text-xs cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 rounded-full bg-[#1c1d21] dark:bg-[#b5532a] text-white text-xs font-display uppercase tracking-wider font-semibold cursor-pointer shadow-xs">
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: Add / Edit Process Step */}
      {isProcessModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-xs" onClick={() => setIsProcessModalOpen(false)} />
          <div className="relative my-auto w-full max-w-lg bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-2xl sm:rounded-3xl shadow-2xl p-5 sm:p-8 z-10 text-[#2b2b2f] max-h-[92vh] overflow-y-auto">
            <button onClick={() => setIsProcessModalOpen(false)} className="absolute top-5 right-5 h-8 w-8 rounded-full border border-[#2b2b2f]/20 flex items-center justify-center cursor-pointer hover:bg-black/5">
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-display text-2xl font-light text-[#0e0e10] mb-4">
              {editingProcessStep !== null ? 'Edit Process Step' : 'Add Process Step'}
            </h3>
            <form onSubmit={handleSaveProcess} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Step Number</label>
                  <input
                    type="text"
                    value={processForm.step}
                    onChange={(e) => setProcessForm(prev => ({ ...prev, step: e.target.value }))}
                    placeholder="01"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Timeline</label>
                  <input
                    type="text"
                    value={processForm.timeline}
                    onChange={(e) => setProcessForm(prev => ({ ...prev, timeline: e.target.value }))}
                    placeholder="Weeks 1–3"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={processForm.title}
                  onChange={(e) => setProcessForm(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g. Climatic Interrogation & Brief"
                  className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Description</label>
                <textarea
                  rows={3}
                  value={processForm.description}
                  onChange={(e) => setProcessForm(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg p-3 text-xs leading-relaxed"
                />
              </div>
              <div className="pt-4 flex justify-end gap-3 border-t border-[#2b2b2f]/10">
                <button type="button" onClick={() => setIsProcessModalOpen(false)} className="px-4 py-2 rounded-full border border-[#2b2b2f]/20 text-xs cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 rounded-full bg-[#2b2b2f] text-white text-xs font-display uppercase tracking-wider font-semibold cursor-pointer">
                  Save Step
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: Add Honor */}
      {isHonorModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-xs" onClick={() => setIsHonorModalOpen(false)} />
          <div className="relative my-auto w-full max-w-lg bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-2xl sm:rounded-3xl shadow-2xl p-5 sm:p-8 z-10 text-[#2b2b2f] max-h-[92vh] overflow-y-auto">
            <button onClick={() => setIsHonorModalOpen(false)} className="absolute top-5 right-5 h-8 w-8 rounded-full border border-[#2b2b2f]/20 flex items-center justify-center cursor-pointer hover:bg-black/5">
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-display text-2xl font-light text-[#0e0e10] mb-4">Add Design Honor / Citation</h3>
            <form onSubmit={handleSaveHonor} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Year</label>
                  <input
                    type="text"
                    value={honorForm.year}
                    onChange={(e) => setHonorForm(prev => ({ ...prev, year: e.target.value }))}
                    placeholder="2026"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Project Name</label>
                  <input
                    type="text"
                    value={honorForm.project}
                    onChange={(e) => setHonorForm(prev => ({ ...prev, project: e.target.value }))}
                    placeholder="e.g. Eminence Villa"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Award Title *</label>
                <input
                  type="text"
                  required
                  value={honorForm.award}
                  onChange={(e) => setHonorForm(prev => ({ ...prev, award: e.target.value }))}
                  placeholder="e.g. Luxury Villa of the Year"
                  className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Awarding Organization</label>
                <input
                  type="text"
                  value={honorForm.organization}
                  onChange={(e) => setHonorForm(prev => ({ ...prev, organization: e.target.value }))}
                  placeholder="e.g. Council of Architecture Awards"
                  className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs"
                />
              </div>
              <div className="pt-4 flex justify-end gap-3 border-t border-[#2b2b2f]/10">
                <button type="button" onClick={() => setIsHonorModalOpen(false)} className="px-4 py-2 rounded-full border border-[#2b2b2f]/20 text-xs cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 rounded-full bg-[#2b2b2f] text-white text-xs font-display uppercase tracking-wider font-semibold cursor-pointer">
                  Add Honor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 5: Add / Edit Branch Studio */}
      {isBranchModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-xs" onClick={() => setIsBranchModalOpen(false)} />
          <div className="relative my-auto w-full max-w-lg bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-2xl sm:rounded-3xl shadow-2xl p-5 sm:p-8 z-10 text-[#2b2b2f] max-h-[92vh] overflow-y-auto">
            <button onClick={() => setIsBranchModalOpen(false)} className="absolute top-5 right-5 h-8 w-8 rounded-full border border-[#2b2b2f]/20 flex items-center justify-center cursor-pointer hover:bg-black/5">
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-display text-2xl font-light text-[#0e0e10] mb-4">Add Studio Branch Location</h3>
            <form onSubmit={handleSaveBranch} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Tag / Category</label>
                  <input
                    type="text"
                    value={branchForm.tag}
                    onChange={(e) => setBranchForm(prev => ({ ...prev, tag: e.target.value }))}
                    placeholder="Southern Studio"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Studio Name *</label>
                  <input
                    type="text"
                    required
                    value={branchForm.name}
                    onChange={(e) => setBranchForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Hyderabad Studio"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Address *</label>
                <input
                  type="text"
                  required
                  value={branchForm.address}
                  onChange={(e) => setBranchForm(prev => ({ ...prev, address: e.target.value }))}
                  placeholder="Road No. 36, Jubilee Hills, Hyderabad 500033"
                  className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Phone</label>
                  <input
                    type="text"
                    value={branchForm.phone}
                    onChange={(e) => setBranchForm(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 98201 44521"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Email</label>
                  <input
                    type="email"
                    value={branchForm.email || ''}
                    onChange={(e) => setBranchForm(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="hyderabad@pratikwani.com"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-mono"
                  />
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-3 border-t border-[#2b2b2f]/10">
                <button type="button" onClick={() => setIsBranchModalOpen(false)} className="px-4 py-2 rounded-full border border-[#2b2b2f]/20 text-xs cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 rounded-full bg-[#2b2b2f] text-white text-xs font-display uppercase tracking-wider font-semibold cursor-pointer">
                  Save Branch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 6: Add / Edit Team Member */}
      {isTeamModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-xs" onClick={() => setIsTeamModalOpen(false)} />
          <div className="relative my-auto w-full max-w-xl bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 z-10 text-[#2b2b2f] max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setIsTeamModalOpen(false)}
              className="absolute top-5 right-5 h-8 w-8 rounded-full border border-[#2b2b2f]/20 text-[#2b2b2f] hover:bg-[#2b2b2f] hover:text-[#f8f4ec] flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-display text-2xl font-light text-[#0e0e10] mb-4">
              {editingTeamId ? 'Edit Team Member' : 'Add Team Member'}
            </h3>

            <form onSubmit={handleSaveTeam} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={teamForm.name}
                    onChange={(e) => setTeamForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Ar. Natasha Shenoy"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    Designation / Role *
                  </label>
                  <input
                    type="text"
                    required
                    value={teamForm.role}
                    onChange={(e) => setTeamForm(prev => ({ ...prev, role: e.target.value }))}
                    placeholder="e.g. Partner · Architectural Design"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Credentials &amp; Registrations
                </label>
                <input
                  type="text"
                  value={teamForm.credentials}
                  onChange={(e) => setTeamForm(prev => ({ ...prev, credentials: e.target.value }))}
                  placeholder="e.g. M.Arch (CEPT) · IIA Member · COA Reg."
                  className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-mono"
                />
              </div>

              {/* Photo Upload & Presets */}
              <ImageUploadField
                label="Portrait Headshot Photo (Upload File or Enter URL) *"
                value={teamForm.photo}
                onChange={(val) => setTeamForm(prev => ({ ...prev, photo: val }))}
                helperText="Upload any local portrait image or paste image link."
              />

              <div>
                <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Biography &amp; Practice Focus
                </label>
                <textarea
                  rows={4}
                  value={teamForm.bio}
                  onChange={(e) => setTeamForm(prev => ({ ...prev, bio: e.target.value }))}
                  placeholder="Describe architectural specializations, education, and landmark project leadership..."
                  className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg p-3 text-xs leading-relaxed"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-[#2b2b2f]/10">
                <button
                  type="button"
                  onClick={() => setIsTeamModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-[#2b2b2f]/20 text-xs cursor-pointer hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] font-display uppercase tracking-wider text-xs font-semibold cursor-pointer"
                >
                  Save Team Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 7: Add / Edit Article */}
      {isArticleModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-xs" onClick={() => setIsArticleModalOpen(false)} />
          <div className="relative my-auto w-full max-w-2xl bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 z-10 text-[#2b2b2f] max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setIsArticleModalOpen(false)}
              className="absolute top-5 right-5 h-8 w-8 rounded-full border border-[#2b2b2f]/20 text-[#2b2b2f] hover:bg-[#2b2b2f] hover:text-[#f8f4ec] flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-display text-2xl font-light text-[#0e0e10] mb-4">
              {editingArticleId ? 'Edit Journal Article' : 'Write New Journal Article'}
            </h3>

            <form onSubmit={handleSaveArticle} className="space-y-4 text-xs">
              <div>
                <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Article Title *
                </label>
                <input
                  type="text"
                  required
                  value={articleForm.title}
                  onChange={(e) => setArticleForm(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g. Bioclimatic Courtyards: Passive Cooling in Contemporary Villas"
                  className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-bold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    Category *
                  </label>
                  <input
                    type="text"
                    required
                    value={articleForm.category}
                    onChange={(e) => setArticleForm(prev => ({ ...prev, category: e.target.value }))}
                    placeholder="e.g. Sustainability, Materiality"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    Author *
                  </label>
                  <input
                    type="text"
                    required
                    value={articleForm.author}
                    onChange={(e) => setArticleForm(prev => ({ ...prev, author: e.target.value }))}
                    placeholder="e.g. Ar. Pratik Wani"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                    Read Time
                  </label>
                  <input
                    type="text"
                    value={articleForm.readTime}
                    onChange={(e) => setArticleForm(prev => ({ ...prev, readTime: e.target.value }))}
                    placeholder="e.g. 5 min read"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
              </div>

              {/* Cover Image Upload & Presets */}
              <ImageUploadField
                label="Article Hero Cover Image (Upload File or Enter URL) *"
                value={articleForm.coverImage}
                onChange={(val) => setArticleForm(prev => ({ ...prev, coverImage: val }))}
                presets={IMAGE_PRESETS}
                helperText="Upload any local photo or choose an architectural preset."
              />

              <div>
                <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Excerpt Summary (Rendered on Article Cards) *
                </label>
                <textarea
                  rows={2}
                  required
                  value={articleForm.excerpt}
                  onChange={(e) => setArticleForm(prev => ({ ...prev, excerpt: e.target.value }))}
                  placeholder="Short introductory summary for cards and search..."
                  className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg p-3 text-xs leading-relaxed"
                />
              </div>

              <div>
                <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] mb-1">
                  Full Article Body Content *
                </label>
                <textarea
                  rows={6}
                  required
                  value={articleForm.content}
                  onChange={(e) => setArticleForm(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Full essay content, architectural discourse, and technical insights..."
                  className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg p-3 text-xs leading-relaxed font-sans"
                />
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-[#2b2b2f]/10">
                <button
                  type="button"
                  onClick={() => setIsArticleModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-[#2b2b2f]/20 text-xs cursor-pointer hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] font-display uppercase tracking-wider text-xs font-semibold cursor-pointer"
                >
                  Save &amp; Publish Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 8: Add / Edit Testimonial */}
      {isTestimonialModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-xs" onClick={() => setIsTestimonialModalOpen(false)} />
          <div className="relative my-auto w-full max-w-lg bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-2xl sm:rounded-3xl shadow-2xl p-5 sm:p-8 z-10 text-[#2b2b2f] max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setIsTestimonialModalOpen(false)}
              className="absolute top-5 right-5 h-8 w-8 rounded-full border border-[#2b2b2f]/20 text-[#2b2b2f] hover:bg-[#2b2b2f] hover:text-[#f8f4ec] flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-display text-2xl font-light text-[#0e0e10] mb-4">
              {editingTestimonialId ? 'Edit Testimonial' : 'Add Client Testimonial'}
            </h3>

            <form onSubmit={handleSaveTestimonial} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Client Name *</label>
                  <input
                    type="text"
                    required
                    value={testimonialForm.clientName}
                    onChange={(e) => setTestimonialForm(prev => ({ ...prev, clientName: e.target.value }))}
                    placeholder="e.g. Mr. Rajesh Singhania"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Project Handed Over *</label>
                  <input
                    type="text"
                    required
                    value={testimonialForm.projectTitle}
                    onChange={(e) => setTestimonialForm(prev => ({ ...prev, projectTitle: e.target.value }))}
                    placeholder="e.g. Alibaug Cliff Residence"
                    className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Rating</label>
                <select
                  value={testimonialForm.rating}
                  onChange={(e) => setTestimonialForm(prev => ({ ...prev, rating: Number(e.target.value) }))}
                  className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg px-3 py-2 text-xs"
                >
                  <option value={5}>★★★★★ (5 Stars - Exceptional)</option>
                  <option value={4}>★★★★☆ (4 Stars - Highly Satisfied)</option>
                  <option value={3}>★★★☆☆ (3 Stars - Good)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase text-[#8a8d91] mb-1">Client Endorsement Review *</label>
                <textarea
                  rows={4}
                  required
                  value={testimonialForm.review}
                  onChange={(e) => setTestimonialForm(prev => ({ ...prev, review: e.target.value }))}
                  placeholder="Share the client's words about spatial design, execution speed, and turnkey precision..."
                  className="w-full bg-white border border-[#2b2b2f]/20 rounded-lg p-3 text-xs leading-relaxed"
                />
              </div>

              {/* Client Avatar Upload / URL */}
              <ImageUploadField
                label="Client Avatar Photo"
                value={testimonialForm.avatar}
                onChange={(val) => setTestimonialForm(prev => ({ ...prev, avatar: val }))}
                helperText="Upload photo or paste URL."
              />

              <div className="pt-4 flex justify-end gap-3 border-t border-[#2b2b2f]/10">
                <button
                  type="button"
                  onClick={() => setIsTestimonialModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-[#2b2b2f]/20 text-xs cursor-pointer hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] font-display uppercase tracking-wider text-xs font-semibold cursor-pointer"
                >
                  Save Testimonial
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 9: View Inquiry Details */}
      {selectedInquiry && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-xs" onClick={() => setSelectedInquiry(null)} />
          <div className="relative my-auto w-full max-w-xl bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-2xl sm:rounded-3xl shadow-2xl p-5 sm:p-8 z-10 text-[#2b2b2f] max-h-[92vh] overflow-y-auto">
            <button
              onClick={() => setSelectedInquiry(null)}
              className="absolute top-5 right-5 h-8 w-8 rounded-full border border-[#2b2b2f]/20 text-[#2b2b2f] hover:bg-[#2b2b2f] hover:text-[#f8f4ec] flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-5">
              <div>
                <span className="text-[10px] font-display uppercase tracking-editorial text-[#b5532a] font-bold block">
                  Inbound Commission Brief
                </span>
                <h3 className="font-display text-2xl font-light text-[#0e0e10] mt-1">
                  {selectedInquiry.fullName}
                </h3>
                <div className="flex items-center gap-2 text-xs text-[#8a8d91] font-mono mt-1">
                  <span className="px-2 py-0.5 rounded bg-[#eee8dc] text-[#0e0e10] font-bold">{selectedInquiry.source}</span>
                  <span>•</span>
                  <span>Submitted: {selectedInquiry.submittedAt}</span>
                </div>
              </div>

              {/* Status Selector */}
              <div className="p-3 bg-white rounded-xl border border-[#2b2b2f]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-display uppercase tracking-editorial text-[#8a8d91] font-bold">
                  Commission Status
                </span>
                <select
                  value={selectedInquiry.status}
                  onChange={(e) => {
                    const newStatus = e.target.value as InquiryStatus;
                    updateContactInquiryStatus(selectedInquiry.id, newStatus);
                    setSelectedInquiry(prev => prev ? { ...prev, status: newStatus } : null);
                  }}
                  className="bg-[#f8f4ec] border border-[#2b2b2f]/20 rounded-lg px-3 py-1.5 text-xs font-display font-semibold text-[#0e0e10] cursor-pointer"
                >
                  <option value="New">● New Lead</option>
                  <option value="In Review">● In Review</option>
                  <option value="Contacted">● Contacted</option>
                  <option value="Converted">● Converted to Project</option>
                  <option value="Archived">● Archived</option>
                </select>
              </div>

              {/* Contact Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 bg-white rounded-xl border border-[#2b2b2f]/10 space-y-1">
                  <span className="text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] block">
                    Phone / WhatsApp
                  </span>
                  <a
                    href={`tel:${selectedInquiry.phone}`}
                    className="font-mono text-sm font-semibold text-[#0e0e10] hover:text-[#b5532a] block"
                  >
                    {selectedInquiry.phone}
                  </a>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-[#2b2b2f]/10 space-y-1">
                  <span className="text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] block">
                    Email Address
                  </span>
                  <a
                    href={`mailto:${selectedInquiry.email}?subject=${encodeURIComponent(`Project Inquiry - ${websiteCMS?.branding?.studioName || 'Arch IT Solutions'}`)}`}
                    className="font-mono text-sm font-semibold text-[#0e0e10] hover:text-[#b5532a] block truncate"
                  >
                    {selectedInquiry.email}
                  </a>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-[#2b2b2f]/10 space-y-1">
                  <span className="text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] block">
                    Site Location / City
                  </span>
                  <p className="text-sm font-semibold text-[#0e0e10] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#b5532a]" />
                    {selectedInquiry.city}
                  </p>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-[#2b2b2f]/10 space-y-1">
                  <span className="text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] block">
                    Estimated Budget / Scope
                  </span>
                  <p className="text-sm font-semibold text-[#b5532a] font-mono">
                    {selectedInquiry.budget || 'Bespoke Commission'}
                  </p>
                </div>
              </div>

              {/* Commission Message */}
              <div className="space-y-2">
                <span className="text-xs font-display uppercase tracking-editorial text-[#8a8d91] font-bold block">
                  Client Message &amp; Site Requirements
                </span>
                <div className="p-4 bg-white rounded-xl border border-[#2b2b2f]/10 shadow-2xs">
                  <p className="text-xs sm:text-sm text-[#0e0e10] italic font-serif leading-relaxed whitespace-pre-wrap">
                    "{selectedInquiry.message}"
                  </p>
                </div>
              </div>

              {/* Direct Actions */}
              <div className="pt-4 border-t border-[#2b2b2f]/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <a
                    href={`https://wa.me/${selectedInquiry.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello ${selectedInquiry.fullName}, thank you for contacting ${websiteCMS?.branding?.studioName || 'Arch IT Solutions'}. We received your commission inquiry for ${selectedInquiry.city}.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-display uppercase tracking-wider font-semibold transition shadow-2xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={`mailto:${selectedInquiry.email}?subject=${encodeURIComponent(`Project Inquiry - ${websiteCMS?.branding?.studioName || 'Arch IT Solutions'}`)}`}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#2b2b2f] hover:bg-[#0e0e10] text-[#f8f4ec] text-xs font-display uppercase tracking-wider font-semibold transition shadow-2xs"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </a>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    onClick={() => handleCopyInquirySummary(selectedInquiry)}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-1 px-3.5 py-2 rounded-full border border-[#2b2b2f]/20 hover:bg-black/5 text-xs text-[#0e0e10] cursor-pointer"
                  >
                    {copiedInquiryId === selectedInquiry.id ? (
                      <>
                        <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete inquiry from ${selectedInquiry.fullName}?`)) {
                        deleteContactInquiry(selectedInquiry.id);
                        setSelectedInquiry(null);
                      }
                    }}
                    className="p-2 rounded-full border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    title="Delete Inquiry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
