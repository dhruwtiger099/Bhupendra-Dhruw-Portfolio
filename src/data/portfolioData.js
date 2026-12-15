import profilePhoto from '../assets/bhupendra-cutout.png';

/**
 * Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Update contact details, resume PDF path, or individual project descriptions
 * and links here without modifying component code.
 */
export const PROFILE = {
  brandName: 'Bhupendra',
  name: 'Bhupendra Dhruw',
  title: 'MIS Automation Developer',
  subtitle: 'Dashboard Developer | React Developer',
  location: 'Abhanpur, Chhattisgarh, India',
  photo: profilePhoto,
  email: 'bhupendradhruw45@gmail.com',
  phone: '+91 7024331419',
  phoneRaw: '7024331419',
  githubUrl: 'https://github.com/dhruwtiger099',
  githubHandle: '@dhruwtiger099',
  // Editable placeholder: paste your LinkedIn profile URL when ready
  linkedinUrl: '',
  linkedinPlaceholder: 'Add LinkedIn URL (portfolioData.js)',
  resumePdfPath: `${import.meta.env.BASE_URL}Bhupendra-Dhruw-Resume.pdf`,
  resumeFileName: 'Bhupendra-Dhruw-Resume.pdf',
};

export const HERO = {
  headlineLine1: 'MIS Automation &',
  headlineLine2: 'React Applications',
  eyebrow: 'Bhupendra Dhruw • Dashboard & React Developer',
};

export const STATS = [
  {
    id: 'systems-built',
    value: '16',
    label: 'Internal Systems Built',
    targetId: 'projects',
    icon: 'Layers',
  },
  {
    id: 'organizations',
    value: '3',
    label: 'Industry Roles & Experience',
    targetId: 'experience',
    icon: 'Briefcase',
  },
  {
    id: 'skills-count',
    value: '17',
    label: 'Core MIS & Dev Skills',
    targetId: 'skills',
    icon: 'Cpu',
  },
];

export const ABOUT = {
  sectionTag: 'ABOUT ME',
  heading: 'Improving Operational Visibility & Reducing Manual Work',
  summary:
    'MIS Automation Developer with hands-on experience in MIS reporting, data management, Google Sheets automation, dashboard development, and business workflow digitization. Builds reporting solutions using Advanced Excel, Google Sheets, and Google Apps Script, and develops React-based business applications with experience in operational reporting, target-versus-actual tracking, and pending-work monitoring.',
  highlights: [
    {
      id: 'mis-reporting',
      title: 'MIS Reporting',
      description:
        'Department and user-wise reporting, KPI/KRA tracking, target-versus-actual analysis, and operational monitoring.',
      icon: 'FileSpreadsheet',
    },
    {
      id: 'process-automation',
      title: 'Process Automation',
      description:
        'Automated Google Sheets and Excel workflows with Apps Script, QUERY, FILTER, ARRAYFORMULA, INDEX/MATCH, and VLOOKUP.',
      icon: 'Workflow',
    },
    {
      id: 'dashboards',
      title: 'Interactive Dashboards',
      description:
        'Decision-ready dashboards tracking targets, actual achievements, pending work, and process status.',
      icon: 'BarChart3',
    },
    {
      id: 'react-apps',
      title: 'React Business Apps',
      description:
        'Custom internal web applications with responsive UI, forms, tables, CRUD workflows, Supabase, and API integration.',
      icon: 'Code2',
    },
  ],
};

export const SKILLS = [
  { name: 'Advanced Excel', group: 'MIS & Data', icon: 'Table2' },
  { name: 'Google Sheets', group: 'MIS & Data', icon: 'Sheet' },
  { name: 'Google Apps Script', group: 'MIS & Data', icon: 'FileCode2' },
  { name: 'MIS Reporting', group: 'MIS & Data', icon: 'ClipboardCheck' },
  { name: 'Dashboard Development', group: 'MIS & Data', icon: 'LayoutDashboard' },
  { name: 'Data Analysis', group: 'MIS & Data', icon: 'LineChart' },
  { name: 'KPI/KRA Tracking', group: 'MIS & Data', icon: 'BarChart3' },
  { name: 'Target vs Actual Analysis', group: 'MIS & Data', icon: 'Workflow' },
  { name: 'Workflow Automation', group: 'MIS & Data', icon: 'FileSpreadsheet' },
  { name: 'JavaScript', group: 'Dev & Tools', icon: 'Braces' },
  { name: 'React.js', group: 'Dev & Tools', icon: 'Atom' },
  { name: 'HTML', group: 'Dev & Tools', icon: 'Code' },
  { name: 'CSS', group: 'Dev & Tools', icon: 'Palette' },
  { name: 'Supabase', group: 'Dev & Tools', icon: 'Database' },
  { name: 'API Integration', group: 'Dev & Tools', icon: 'Plug' },
  { name: 'Git and GitHub', group: 'Dev & Tools', icon: 'GitBranch' },
  { name: 'AWS', group: 'Dev & Tools', icon: 'Code2' },
];

export const EXPERIENCES = [
  {
    id: 'passary-minerals',
    company: 'Passary Minerals',
    role: 'Data Management Executive (DME) | MIS Automation & Dashboard Development',
    period: 'Dec 2024 – Present',
    status: 'Current',
    progression: null,
    responsibilities: [
      'Manage MIS reporting, operational data, and reporting workflows',
      'Build and maintain automated reports and dashboards using Google Sheets, Advanced Excel, and Google Apps Script',
      'Track targets, actual achievements, pending work, process status, and department/user performance',
      'Develop spreadsheet-based workflow systems and automate repetitive data-processing and reporting tasks',
      'Develop React-based business applications and work on data integration and application workflows',
      'Coordinate with departments to understand requirements and improve data accuracy and operational visibility',
    ],
  },
  {
    id: 'rathi-buildmart',
    company: 'Rathi Buildmart',
    role: 'Junior MIS Executive',
    period: 'Until 11 Oct 2024',
    status: 'Previous',
    progression: [
      'Data Entry Operator',
      'IT (MDO) Data Operator',
      'Junior MIS Executive',
    ],
    responsibilities: [
      'Handled tiles and building-material billing operations, including Raipur branch billing',
      'Supported CRM/customer handling, tile selection and reselection, dispatch coordination, and payment follow-ups',
      'Handled vendor tile purchase-order coordination during staff shortages',
      'Moved into IT/MDO data operations and subsequently MIS reporting and operational data management',
    ],
  },
  {
    id: 'iifl',
    company: 'IIFL',
    role: 'Stock Market Sales Executive',
    period: 'Jan 2022 – Sep 2023',
    status: 'Previous',
    progression: null,
    responsibilities: [
      'Handled customer acquisition, Demat account opening, and customer onboarding',
      'Worked with customers on stock-market products including Nifty 50, Bank Nifty, intraday, long-term, and F&O segments',
    ],
  },
];

export const EDUCATION = [
  {
    id: 'pgdca-prsu',
    degree: 'PGDCA (Post Graduate Diploma in Computer Applications)',
    institution: 'Pt. RaviShanker University',
    year: '',
  },
  {
    id: 'btech-csvtu',
    degree: 'Bachelor of Technology (B.Tech), Civil Engineering',
    institution: 'Chhattisgarh Swami Vivekanand Technical University (CSVTU)',
    year: '2022',
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Operations & Inventory',
  'Finance & Procurement',
  'CRM & Sales',
  'HR & Productivity',
  'MIS & Reporting',
];

/**
 * Verified project titles.
 * Descriptions below reflect only verified details from your resume where provided.
 * Update description, technologies, liveUrl, and repoUrl anytime.
 */
export const PROJECTS = [
  {
    id: 'order-to-collection-system',
    title: 'Order to Collection System',
    category: 'Finance & Procurement',
    visibility: 'Internal System',
    description: '',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'purchase-fms',
    title: 'Purchase FMS',
    category: 'Finance & Procurement',
    visibility: 'Internal System',
    description:
      'Business process tracking, operational data management, and workflow digitization.',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'asset-management-system',
    title: 'Asset Management System',
    category: 'Operations & Inventory',
    visibility: 'Internal System',
    description: '',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'checklist-and-delegation',
    title: 'Checklist & Delegation',
    category: 'HR & Productivity',
    visibility: 'Internal System',
    description: '',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'crm-enquiry-system',
    title: 'CRM Enquiry System',
    category: 'CRM & Sales',
    visibility: 'Internal System',
    description: '',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'document-manager',
    title: 'Document Manager',
    category: 'HR & Productivity',
    visibility: 'Internal System',
    description: '',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'hr-management-system',
    title: 'HR Management System',
    category: 'HR & Productivity',
    visibility: 'Internal System',
    description: '',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'mis-dashboard',
    title: 'MIS Dashboard',
    category: 'MIS & Reporting',
    visibility: 'Internal System',
    description:
      'Department/user-wise reporting, target-versus-actual analysis, pending-work tracking, and performance monitoring.',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'material-return-system',
    title: 'Material Return System',
    category: 'Operations & Inventory',
    visibility: 'Internal System',
    description: '',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'production-management',
    title: 'Production Management',
    category: 'Operations & Inventory',
    visibility: 'Internal System',
    description: '',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'store-management',
    title: 'Store Management',
    category: 'Operations & Inventory',
    visibility: 'Internal System',
    description:
      'Business process tracking, operational data management, and workflow digitization.',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'repair-service-management',
    title: 'Repair & Service Management',
    category: 'Operations & Inventory',
    visibility: 'Internal System',
    description: '',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'visit-management',
    title: 'Visit Management',
    category: 'CRM & Sales',
    visibility: 'Internal System',
    description: '',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'nbd-crr-reporting',
    title: 'NBD / CRR Reporting',
    category: 'MIS & Reporting',
    visibility: 'Internal System',
    description: '',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'requisition-payment-management',
    title: 'Requisition & Payment Management',
    category: 'Finance & Procurement',
    visibility: 'Internal System',
    description: '',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
  {
    id: 'action-tracker',
    title: 'Action Tracker',
    category: 'HR & Productivity',
    visibility: 'Internal System',
    description:
      'HR Action Tracker and operational follow-up application workflows.',
    technologies: [],
    liveUrl: '',
    repoUrl: '',
  },
];

export const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];
