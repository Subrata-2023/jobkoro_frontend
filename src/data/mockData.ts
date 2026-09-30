import type {
  UserItem,
  CompanyItem,
  CompanyReviewItem,
  JobItem,
  ApplicationItem,
  MasterDataItem,
  ContentItem,
  PaymentItem,
  PlanItem,
  MessageItem,
  AdminUserItem,
  ActivityLogItem,
} from '../types';

export const mockUsers: UserItem[] = [
  {
    id: 'USR-101',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    role: 'Job Seeker',
    type: 'job_seeker',
    status: 'Active',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    phone: '+91 98765 43210',
    location: 'Bengaluru, KA',
    joinedDate: '2026-01-15',
    resumeUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'AWS'],
    experienceYears: 4,
    headline: 'Senior Full Stack React Engineer | Ex-Tech Corp',
    bio: 'Experienced software developer with 4 years building high-concurrency Web applications. Specializes in React 19, TypeScript, and microservice APIs.',
    preferredLocations: ['Bengaluru', 'Remote', 'Mumbai', 'Kolkata'],
    expectedSalary: '₹14,00,000 - ₹18,00,000 / yr',
    education: [
      { degree: 'B.Tech in Computer Science', institution: 'IIT Kharagpur', start_year: 2018, end_year: 2022, grade: '8.9 CGPA' }
    ],
    experience: [
      { company_name: 'TechCorp Bengal Software', job_title: 'Full Stack Engineer', start_date: '2022-06', is_current: true, description: 'Led frontend team of 4 engineers, migrated legacy React components to TypeScript.' }
    ]
  },
  {
    id: 'USR-102',
    name: 'Priya Mukherjee',
    email: 'priya.m@techcorp.in',
    role: 'Employer',
    type: 'employer',
    status: 'Active',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    phone: '+91 98301 11223',
    location: 'Bengaluru, KA',
    joinedDate: '2025-11-20',
    companyName: 'TechCorp Digital India',
    companyDetails: { name: 'TechCorp Digital India', industry: 'Software & IT', taxId: '29AAACT1234F1Z5', website: 'https://techcorpdigital.in', companySize: '250 - 500' }
  },
  {
    id: 'USR-103',
    name: 'Rahul Sen',
    email: 'rahul@talentquest.com',
    role: 'Recruiter',
    type: 'recruiter',
    status: 'Active',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=150',
    phone: '+91 91234 56789',
    location: 'Mumbai, MH',
    joinedDate: '2026-02-01',
    companyName: 'TalentQuest HR Consultancy',
  },
  {
    id: 'USR-104',
    name: 'Vikram Das',
    email: 'vikram.fake@domain.com',
    role: 'Job Seeker',
    type: 'blocked',
    status: 'Blocked',
    verified: false,
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150',
    phone: '+91 90000 12345',
    location: 'Delhi NCR',
    joinedDate: '2026-02-10',
    blockReason: 'Multiple spam job applications & fake credentials submitted',
    blockedAt: '2026-02-18',
  },
  {
    id: 'USR-105',
    name: 'Ananya Roy',
    email: 'ananya.roy@designstudio.io',
    role: 'Job Seeker',
    type: 'job_seeker',
    status: 'Active',
    verified: true,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
    phone: '+91 98312 99887',
    location: 'Pune, MH',
    joinedDate: '2026-01-28',
    skills: ['Figma', 'UI/UX Design', 'Design Systems', 'Prototyping'],
    experienceYears: 3,
    headline: 'Senior Product UI/UX Designer',
    bio: 'Crafting pixel-perfect user experiences for mobile app ecosystem. Designed apps with over 2M downloads.',
  },
];

export const mockCompanies: CompanyItem[] = [
  {
    id: 'CMP-201',
    name: 'TechCorp Digital India',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100',
    industry: 'Software & IT Services',
    location: 'Bengaluru, KA & Kolkata, WB',
    employeeCount: '250 - 500',
    status: 'Verified',
    taxId: '29AAACT1234F1Z5',
    registeredDate: '2024-03-12',
    rating: 4.8,
    reviewsCount: 42,
    activeJobsCount: 12,
    website: 'https://techcorpdigital.in',
    verificationDocs: ['Trade_License_2026.pdf', 'GST_Certificate.pdf'],
    about: 'TechCorp Digital India is a leading cloud software engineering and digital transformation hub serving global clients.',
    banner: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'CMP-202',
    name: 'Greenfield Supply Chain Solutions',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=100',
    industry: 'Logistics & Supply Chain',
    location: 'Delhi NCR & Pune',
    employeeCount: '50 - 100',
    status: 'Pending',
    taxId: '07BBBGA9876K1Z9',
    registeredDate: '2026-02-14',
    rating: 4.2,
    reviewsCount: 8,
    activeJobsCount: 3,
    website: 'https://greenfieldagri.in',
    verificationDocs: ['Agri_Registration_Doc.pdf'],
    about: 'Greenfield powers pan-India cold storage and smart agricultural logistics networks.',
  },
  {
    id: 'CMP-203',
    name: 'Apex Health Care Diagnostics',
    logo: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=100',
    industry: 'Healthcare & Diagnostics',
    location: 'Hyderabad, TS & Mumbai, MH',
    employeeCount: '500+',
    status: 'Verified',
    taxId: '36CCCAH4567M1Z2',
    registeredDate: '2023-08-01',
    rating: 4.6,
    reviewsCount: 95,
    activeJobsCount: 18,
    website: 'https://apexhealth.org',
    verificationDocs: ['Medical_Council_License.pdf'],
    about: 'Apex Health Care is India’s trusted diagnostic center network operating across 40+ major Indian cities.',
  },
  {
    id: 'CMP-204',
    name: 'InstaPay Financial Technologies',
    logo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=100',
    industry: 'Banking & Fintech',
    location: 'Mumbai, MH & Gurugram',
    employeeCount: '100 - 250',
    status: 'Verified',
    taxId: '27INSTA9988C1Z3',
    registeredDate: '2024-01-10',
    rating: 4.9,
    reviewsCount: 64,
    activeJobsCount: 8,
    website: 'https://instapay.in',
    verificationDocs: ['Fintech_RBI_License.pdf'],
    about: 'Building next-generation UPI merchant payments and MSME credit solutions across India.',
  },
];

export const mockCompanyReviews: CompanyReviewItem[] = [
  {
    id: 'REV-301',
    companyName: 'TechCorp Digital India',
    userName: 'Subhash Bose',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
    rating: 5,
    comment: 'Great work culture, encouraging management, quarterly bonuses, and excellent learning curve for frontend engineers.',
    date: '2026-02-10',
    status: 'Approved',
  },
  {
    id: 'REV-302',
    companyName: 'Greenfield Supply Chain Solutions',
    userName: 'Anonymous Employee',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100',
    rating: 2,
    comment: 'Salary delays occur occasionally during agricultural harvesting peak season.',
    date: '2026-02-15',
    status: 'Flagged',
  },
];

export const mockJobs: JobItem[] = [
  {
    id: 'JOB-401',
    title: 'Senior Full Stack React Developer',
    company: 'TechCorp Digital India',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100',
    location: 'Bengaluru, KA',
    state: 'Karnataka',
    category: 'Software & IT',
    type: 'Full-Time',
    workMode: 'Hybrid',
    salary: '₹12,00,000 - ₹18,00,000 / yr',
    minSalaryNum: 1200000,
    status: 'Active',
    postedDate: '2026-02-10',
    expiryDate: '2026-03-25',
    applicationsCount: 48,
    viewsCount: 1240,
    experienceRequired: '3 - 5 Years',
    educationRequired: 'B.Tech / BE in CS, IT or equivalent',
    skillsRequired: ['React.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'REST API', 'Git'],
    description: 'We are seeking an ambitious Senior Full Stack React Developer to join our core engineering team in Bengaluru. You will lead development of web dashboards used by millions of users daily.',
    responsibilities: [
      'Design, build, and maintain high-performance frontend components using React 19 & TypeScript.',
      'Architect resilient Node.js backend microservices with Express and PostgreSQL.',
      'Collaborate closely with UI/UX designers, product managers, and QA engineers.',
      'Mentor junior software engineers and conduct thorough code reviews.'
    ],
    requirements: [
      '3+ years of professional experience in React.js and modern JavaScript (ES6+).',
      'Solid understanding of state management (Context API, Redux/Zustand) and TypeScript.',
      'Experience building responsive designs with Tailwind CSS.',
      'Proficiency with Git workflow, CI/CD pipelines, and AWS cloud hosting.'
    ],
    perks: ['Flexible Hybrid Work Policy', 'Health & Dental Insurance for Family', 'Annual Learning Allowance (₹50,000)', 'Performance Bonus', 'Stock Options (ESOPs)']
  },
  {
    id: 'JOB-402',
    title: 'Lead Clinical Lab Diagnostic Specialist',
    company: 'Apex Health Care Diagnostics',
    companyLogo: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=100',
    location: 'Hyderabad, TS',
    state: 'Telangana',
    category: 'Healthcare & Pharma',
    type: 'Full-Time',
    workMode: 'On-site',
    salary: '₹5,50,000 - ₹8,00,000 / yr',
    minSalaryNum: 550000,
    status: 'Featured',
    postedDate: '2026-02-05',
    expiryDate: '2026-03-20',
    applicationsCount: 92,
    viewsCount: 2310,
    experienceRequired: '2 - 4 Years',
    educationRequired: 'B.Sc / M.Sc in Medical Lab Technology (DMLT/BMLT)',
    skillsRequired: ['Phlebotomy', 'Hematology', 'Biochemistry', 'Quality Assurance', 'Pathology'],
    description: 'Apex Health Care is hiring an experienced Clinical Lab Specialist to manage automated sample testing and quality control at our state-of-the-art diagnostic center in Jubilee Hills, Hyderabad.',
    responsibilities: [
      'Perform advanced diagnostic laboratory testing on patient blood and biological samples.',
      'Maintain automated analyzers, calibrate instruments, and enforce NABL standards.',
      'Prepare detailed diagnostic report summaries for reviewing Pathologists.'
    ],
    requirements: [
      'Degree/Diploma in Medical Laboratory Technology with valid council registration.',
      'Proven expertise with automated biochemistry & immunoassay instruments.',
      'Strong attention to detail and patient empathy.'
    ],
    perks: ['Shift Allowance', 'Comprehensive Medical Cover', 'Quarterly Incentive Plan', 'Free Diagnostic Tests for Dependents']
  },
  {
    id: 'JOB-403',
    title: 'Fintech Product Marketing Manager',
    company: 'InstaPay Financial Technologies',
    companyLogo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=100',
    location: 'Mumbai, MH',
    state: 'Maharashtra',
    category: 'Sales & Marketing',
    type: 'Full-Time',
    workMode: 'Hybrid',
    salary: '₹14,00,000 - ₹22,00,000 / yr',
    minSalaryNum: 1400000,
    status: 'Active',
    postedDate: '2026-02-18',
    expiryDate: '2026-04-01',
    applicationsCount: 34,
    viewsCount: 980,
    experienceRequired: '4 - 7 Years',
    educationRequired: 'MBA in Marketing / Communications from Tier 1/2 B-School',
    skillsRequired: ['Go-to-Market Strategy', 'Fintech Marketing', 'Growth Hacking', 'Google Analytics', 'SEO'],
    description: 'Drive merchant acquisition and user engagement across India for InstaPay merchant QR and Soundbox product suites.',
    responsibilities: [
      'Formulate GTM campaigns for new fintech product launches targeted at MSMEs across Tier 1 & Tier 2 cities.',
      'Lead performance marketing campaigns on Google, Meta, and LinkedIn.',
      'Analyze customer funnels and optimize onboarding conversion rates.'
    ],
    requirements: [
      '4+ years in product marketing or growth roles within Indian fintech or e-commerce companies.',
      'Demonstrated experience managing digital ad budgets exceeding ₹20 Lakhs/mo.',
      'Deep understanding of merchant payments ecosystems in India.'
    ],
    perks: ['Competitive Base + Performance Bonuses', 'Work from Anywhere Fridays', 'Executive Health Checkups', 'Wellness Reimbursements']
  },
  {
    id: 'JOB-404',
    title: 'Senior UI/UX Designer (Mobile & Web)',
    company: 'TechCorp Digital India',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=100',
    location: 'Remote',
    category: 'Design & Creative',
    type: 'Remote',
    workMode: 'Remote',
    salary: '₹10,00,000 - ₹15,00,000 / yr',
    minSalaryNum: 1000000,
    status: 'Active',
    postedDate: '2026-02-12',
    expiryDate: '2026-03-30',
    applicationsCount: 65,
    viewsCount: 1540,
    experienceRequired: '3 - 6 Years',
    educationRequired: 'Degree in Interaction Design, NID, NIFT, or equivalent experience',
    skillsRequired: ['Figma', 'User Research', 'Design Systems', 'Prototyping', 'Wireframing'],
    description: 'Shape the visual identity and user interface of consumer apps used across India.',
    responsibilities: [
      'Create high-fidelity wireframes, interactive prototypes, and design specs in Figma.',
      'Build scalable multi-brand design systems for iOS, Android, and Web applications.',
      'Conduct usability interviews with end users across diverse Indian demographics.'
    ],
    requirements: [
      'Portfolio showcasing end-to-end UX case studies for mobile products.',
      'Proficiency in Figma, FigJam, and prototyping tools.'
    ],
    perks: ['100% Remote Flexibility', 'Home Office Set-up Stipend (₹35,000)', 'Annual Team Retreats']
  },
  {
    id: 'JOB-405',
    title: 'Agri Supply Chain Operations Lead',
    company: 'Greenfield Supply Chain Solutions',
    companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=100',
    location: 'Delhi NCR',
    state: 'Delhi',
    category: 'Manufacturing & Engineering',
    type: 'Full-Time',
    workMode: 'On-site',
    salary: '₹6,00,000 - ₹8,50,000 / yr',
    minSalaryNum: 600000,
    status: 'Pending',
    postedDate: '2026-02-20',
    expiryDate: '2026-03-30',
    applicationsCount: 0,
    viewsCount: 14,
    experienceRequired: '3 - 5 Years',
    educationRequired: 'B.Sc Agriculture / B.Tech Supply Chain Management',
    skillsRequired: ['Cold Chain Logistics', 'Vendor Management', 'Inventory Control', 'Warehouse Operations'],
    description: 'Manage warehouse operations, cold storage facilities, and fleet logistics across North India hubs.',
    responsibilities: [
      'Oversee daily intake, sorting, and dispatch of perishable agricultural goods.',
      'Coordinate with regional logistics partners and maintain zero-spoilage targets.'
    ],
    requirements: [
      '3+ years experience in FMCG, logistics, or cold chain warehousing in India.'
    ],
    perks: ['Travel Allowances', 'Performance Incentives', 'Group Mediclaim']
  },
  {
    id: 'JOB-406',
    title: 'Data Entry & Customer Support Specialist (Remote WFH)',
    company: 'QuickHire Global Ltd',
    companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=100',
    location: 'Remote',
    category: 'BPO & Data Entry',
    type: 'Part-Time',
    workMode: 'Remote',
    salary: '₹15,00,000 / mo (Suspicious)',
    minSalaryNum: 18000000,
    status: 'Rejected',
    postedDate: '2026-02-18',
    expiryDate: '2026-02-19',
    applicationsCount: 2,
    viewsCount: 88,
    rejectionReason: 'Unrealistic compensation advertised, suspected scam listing.',
  },
  {
    id: 'JOB-407',
    title: 'Bank Branch Relationship Officer',
    company: 'InstaPay Financial Technologies',
    companyLogo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=100',
    location: 'Jaipur, RJ',
    state: 'Rajasthan',
    category: 'Banking & Finance',
    type: 'Full-Time',
    workMode: 'On-site',
    salary: '₹4,00,000 - ₹6,00,000 / yr',
    minSalaryNum: 400000,
    status: 'Active',
    postedDate: '2026-02-15',
    expiryDate: '2026-03-28',
    applicationsCount: 27,
    viewsCount: 640,
    experienceRequired: '1 - 3 Years',
    educationRequired: 'Graduate degree in Commerce, Finance, or Business Administration',
    skillsRequired: ['Branch Banking', 'Customer Relationship', 'Financial Sales', 'KYC Compliance'],
    description: 'Build relationships with retail customers and promote merchant banking accounts in Jaipur region.',
    responsibilities: ['Assist customers with account opening and digital banking setup.', 'Cross-sell insurance and loan products.'],
    requirements: ['1+ year experience in retail banking sales or financial services.'],
    perks: ['Monthly Sales Commission', 'Medical Insurance']
  },
  {
    id: 'JOB-408',
    title: 'High School Mathematics Educator',
    company: 'Vidyapeeth Academy',
    companyLogo: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=100',
    location: 'Lucknow, UP',
    state: 'Uttar Pradesh',
    category: 'Education & Teaching',
    type: 'Full-Time',
    workMode: 'On-site',
    salary: '₹4,50,000 - ₹7,00,000 / yr',
    minSalaryNum: 450000,
    status: 'Featured',
    postedDate: '2026-02-14',
    expiryDate: '2026-03-31',
    applicationsCount: 52,
    viewsCount: 1120,
    experienceRequired: '2 - 5 Years',
    educationRequired: 'M.Sc Mathematics + B.Ed credential',
    skillsRequired: ['Mathematics Teaching', 'CBSE Curriculum', 'Classroom Management', 'Lesson Planning'],
    description: 'Deliver engaging Mathematics lectures for Class 9th to 12th CBSE curriculum at Vidyapeeth Senior Secondary Campus, Lucknow.',
    responsibilities: ['Prepare comprehensive syllabus lesson plans.', 'Conduct weekly test assessments and parent-teacher consultations.'],
    requirements: ['Master degree in Mathematics with B.Ed qualification.'],
    perks: ['Campus Housing Allowance', 'Subsidized Child Education']
  }
];

export const mockApplications: ApplicationItem[] = [
  {
    id: 'APP-501',
    jobId: 'JOB-401',
    jobTitle: 'Senior Full Stack React Developer',
    company: 'TechCorp Digital India',
    candidateId: 'USR-101',
    candidateName: 'Aarav Sharma',
    candidateAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    candidateEmail: 'aarav.sharma@example.com',
    candidatePhone: '+91 98765 43210',
    status: 'New',
    appliedDate: '2026-02-20',
    experience: '4 Years',
    expectedSalary: '₹15,00,000 / yr',
    resumeUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    coverNote: 'Excited about building high-scale React apps with TechCorp Digital!'
  },
  {
    id: 'APP-502',
    jobId: 'JOB-402',
    jobTitle: 'Lead Clinical Lab Diagnostic Specialist',
    company: 'Apex Health Care Diagnostics',
    candidateId: 'USR-105',
    candidateName: 'Suman Mondal',
    candidateAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    candidateEmail: 'suman.m@gmail.com',
    candidatePhone: '+91 98310 44556',
    status: 'Shortlisted',
    appliedDate: '2026-02-15',
    experience: '3 Years',
    expectedSalary: '₹6,50,000 / yr',
    resumeUrl: '#',
    coverNote: 'Experienced in NABL diagnostic lab quality assurance.'
  },
  {
    id: 'APP-503',
    jobId: 'JOB-404',
    jobTitle: 'Senior UI/UX Designer (Mobile & Web)',
    company: 'TechCorp Digital India',
    candidateId: 'USR-105',
    candidateName: 'Ananya Roy',
    candidateAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
    candidateEmail: 'ananya.roy@designstudio.io',
    candidatePhone: '+91 98312 99887',
    status: 'Interview',
    appliedDate: '2026-02-12',
    experience: '5 Years',
    expectedSalary: '₹14,50,000 / yr',
    resumeUrl: '#',
    interviewDate: '2026-02-24 11:30 AM IST'
  },
  {
    id: 'APP-504',
    jobId: 'JOB-403',
    jobTitle: 'Fintech Product Marketing Manager',
    company: 'InstaPay Financial Technologies',
    candidateName: 'Debarati Ganguly',
    candidateAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    candidateEmail: 'debarati.g@designhub.in',
    status: 'Selected',
    appliedDate: '2026-01-18',
    experience: '6 Years',
    expectedSalary: '₹18,00,000 / yr',
  },
];

export const mockMasterCategories: MasterDataItem[] = [
  { id: 'CAT-1', name: 'Software & IT', code: 'IT-01', count: 184, status: 'Active' },
  { id: 'CAT-2', name: 'Healthcare & Pharma', code: 'HC-02', count: 96, status: 'Active' },
  { id: 'CAT-3', name: 'Banking & Finance', code: 'BF-03', count: 142, status: 'Active' },
  { id: 'CAT-4', name: 'Education & Teaching', code: 'ED-04', count: 88, status: 'Active' },
  { id: 'CAT-5', name: 'Sales & Marketing', code: 'SM-05', count: 210, status: 'Active' },
  { id: 'CAT-6', name: 'Manufacturing & Engineering', code: 'ME-06', count: 64, status: 'Active' },
  { id: 'CAT-7', name: 'BPO & Customer Support', code: 'BP-07', count: 130, status: 'Active' },
  { id: 'CAT-8', name: 'Design & Creative', code: 'DC-08', count: 75, status: 'Active' },
];

export const mockMasterSubcategories: MasterDataItem[] = [
  { id: 'SUB-1', name: 'Frontend React / Vue', parent: 'Software & IT', status: 'Active' },
  { id: 'SUB-2', name: 'Backend Node / Java', parent: 'Software & IT', status: 'Active' },
  { id: 'SUB-3', name: 'Clinical Diagnostics', parent: 'Healthcare & Pharma', status: 'Active' },
  { id: 'SUB-4', name: 'Retail & Investment Banking', parent: 'Banking & Finance', status: 'Active' },
  { id: 'SUB-5', name: 'Growth & Digital Marketing', parent: 'Sales & Marketing', status: 'Active' },
];

export const mockMasterSkills: MasterDataItem[] = [
  { id: 'SKL-1', name: 'React.js', category: 'Software & IT', status: 'Active' },
  { id: 'SKL-2', name: 'TypeScript', category: 'Software & IT', status: 'Active' },
  { id: 'SKL-3', name: 'Node.js', category: 'Software & IT', status: 'Active' },
  { id: 'SKL-4', name: 'Figma', category: 'Design & Creative', status: 'Active' },
  { id: 'SKL-5', name: 'Phlebotomy', category: 'Healthcare & Pharma', status: 'Active' },
  { id: 'SKL-6', name: 'GST & Tally Prime', category: 'Banking & Finance', status: 'Active' },
  { id: 'SKL-7', name: 'SEO & Performance Ads', category: 'Sales & Marketing', status: 'Active' },
  { id: 'SKL-8', name: 'Python Data Science', category: 'Software & IT', status: 'Active' },
];

export const mockContentItems: ContentItem[] = [
  {
    id: 'BLOG-1',
    slug: 'top-10-high-paying-it-skills-in-india-2026',
    title: 'Top 10 High-Paying IT Skills in India for 2026',
    type: 'Blog',
    category: 'Career Advice',
    author: 'Amitabh Dutta',
    authorRole: 'Chief Career Architect, JOBKORO',
    authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    readTime: '6 min read',
    views: 4820,
    status: 'Published',
    isFeatured: true,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200',
    summary: 'Discover how React 19, Cloud DevOps, AI Engineering, and Data Science are commanding top salary packages across Bengaluru, Hyderabad, Pune, Kolkata, and Delhi NCR.',
    tags: ['IT Jobs', 'React', 'Cloud DevOps', 'AI Engineering', 'Salary Insights'],
    content: `## The Evolving Landscape of Indian Tech Employment

India's information technology and software services sector is undergoing a profound paradigm shift in 2026. While traditional full-stack web and backend engineering continue to maintain strong baseline demand, enterprise recruiters across major tech hubs like Bengaluru, Hyderabad, Pune, Gurugram, and Kolkata are actively placing substantial salary premiums on specialized competencies.

Whether you are a fresh engineering graduate seeking your entry into software development or a mid-career professional aiming for a compensation jump into the ₹20L - ₹45L bracket, upskilling in high-leverage domains is no longer optional—it is a vital career catalyst.

### 1. Generative AI Engineering & LLM Integration
Companies are aggressively moving from experimentation to production-grade AI solutions. Engineers capable of architecting agentic workflows, implementing RAG (Retrieval-Augmented Generation) pipelines, and fine-tuning lightweight local models are enjoying 35-50% higher compensation packages compared to standard developers.

### 2. Modern Full Stack Ecosystem (React 19 & Next.js)
Frontend architecture has matured significantly. Indian enterprises require developers who understand concurrent rendering, server components, edge deployment, and micro-frontend architectures with rigorous TypeScript discipline.

### 3. Cloud DevOps & Platform Engineering
Cloud infrastructure costs and reliability remain boardroom priorities. Proficiencies in Kubernetes, Terraform, AWS multi-region setups, and automated CI/CD pipelines command average salary ranges of ₹18 LPA to ₹38 LPA for engineers with 3-6 years of experience.

### 4. Data Engineering with Apache Spark & Snowflake
Organizations generate terabytes of customer telemetry daily. Data engineers who can construct reliable ETL/ELT pipelines, govern data security, and optimize query latency are sought after by banks, fintech startups, and ecommerce giants.

### 5. Cyber Security & Zero Trust Architecture
With stringent data protection regulations in India and globally, DevSecOps and vulnerability assessment specialists are witnessing consistent 40% year-on-year growth in job requisitions.

## Key Takeaways for Job Seekers
- **Build Proof of Work:** Recruiters favor candidates with demonstrable GitHub repositories, live demo URLs, and technical writeups over generic resume claims.
- **Focus on Business Impact:** When framing your achievements, emphasize latency reductions, cloud cost optimizations, or conversion improvements.
- **Stay Adaptable:** Dedicate 4-5 hours weekly to exploring cutting-edge libraries and architectural benchmarks.`,
    updatedAt: '2026-02-25',
    publishedAt: '2026-02-25',
  },
  {
    id: 'BLOG-2',
    slug: 'how-to-craft-ats-friendly-resume-indian-recruiters',
    title: 'How to Craft an ATS-Friendly Resume for Indian Recruiters',
    type: 'Blog',
    category: 'Resume Tips',
    author: 'Priya Sharma',
    authorRole: 'Senior HR Specialist & Talent Acquisition Lead',
    authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    readTime: '5 min read',
    views: 8920,
    status: 'Published',
    isFeatured: true,
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=1200',
    summary: 'Step-by-step guidance on formatting ATS-compliant resumes, quantifying work achievements, and structuring keywords to pass corporate applicant tracking filters.',
    tags: ['Resume Building', 'ATS', 'Interview Tips', 'Career Growth'],
    content: `## Understanding Modern Applicant Tracking Systems (ATS)

Did you know that over 75% of job applications in mid-to-large Indian companies never reach the eyes of a human recruiter? Instead, they are parsed and filtered by modern Applicant Tracking Systems (ATS) like Workday, Taleo, Greenhouse, and Darwinbox.

If your resume includes complex tables, unusual fonts, multi-column layouts, or graphics, the parser may fail to decipher your qualifications, discarding your application before any screening interview.

### The Golden Rules of ATS Formatting
1. **Adopt a Single-Column Linear Hierarchy:** Avoid nested sidebars or dual-column floating text frames. ATS parsers read from top to bottom, left to right.
2. **Use Standard Section Headers:** Stick to recognizable industry titles: 'Work Experience', 'Education', 'Technical Skills', 'Certifications', and 'Projects'.
3. **Preserve Clean Typographic Styles:** Use universally available fonts such as Inter, Calibri, Roboto, or Arial at 10-12pt sizing.
4. **Export in Clean PDF or DOCX:** Always verify that text is selectable and copy-pasteable before uploading.

### The Power of Quantified Achievements (The XYZ Formula)
Google recruiters popularized the classic formula: *Accomplished [X], as measured by [Y], by doing [Z]*. Contrast these two descriptions:
- *Weak:* Responsible for developing web applications and fixing bugs.
- *Strong:* Refactored 12 core API endpoints, reducing page load latency by 42% and enhancing monthly user retention across 150,000 active Indian users.

### Tailoring Keywords from the Job Description
Carefully review the job posting keywords. If the listing asks for 'PostgreSQL performance tuning', ensure your skills and bullet points explicitly incorporate those precise terms rather than vague generalities like 'database work'.`,
    updatedAt: '2026-02-20',
    publishedAt: '2026-02-20',
  },
  {
    id: 'BLOG-3',
    slug: 'mastering-technical-interview-complete-guide',
    title: 'Mastering Technical Interviews: Complete Preparation Blueprint',
    type: 'Blog',
    category: 'Interview Prep',
    author: 'Vikram Sengupta',
    authorRole: 'Staff Engineer & Technical Hiring Coach',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    readTime: '7 min read',
    views: 3450,
    status: 'Published',
    isFeatured: false,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200',
    summary: 'A structured roadmap covering data structures, real-world system design discussions, live coding demeanor, and behavioral storytelling techniques.',
    tags: ['Interview Prep', 'Coding Rounds', 'System Design', 'Behavioral'],
    content: `## Demystifying the Indian Tech Interview Loop

Landing a coveted engineering role at high-growth Indian tech startups or multinational GCCs (Global Capability Centers) requires more than solving LeetCode problems in isolation. Hiring managers evaluate your communication clarity, tradeoff awareness, and collaborative problem-solving style.

### 1. The Live Coding Round
- **Think Out Loud:** Never jump into code immediately. Spend the initial 3-5 minutes clarifying requirements, edge cases, and bounds.
- **State Time and Space Complexity:** Explicitly mention Big-O performance before and after drafting your solution.
- **Write Modular, Clean Code:** Use meaningful variable names and handle edge cases like null values, empty collections, or boundary conditions.

### 2. System Design Conversations
For mid-to-senior engineers, system design is frequently the deciding factor. Structure your discussion with the standard progression:
1. Functional & Non-Functional Requirements
2. Capacity Estimation (QPS, Storage, Bandwidth)
3. High-Level Architecture (Load Balancer, Microservices, Databases, Caching)
4. Deep Dives into Bottlenecks & Failure Modes

### 3. Mastering the STAR Method for Behavioral Rounds
Prepare 4-5 well-structured behavioral stories using the **Situation, Task, Action, Result** model to articulate how you navigated difficult team disagreements, production outages, or tight project deadlines.`,
    updatedAt: '2026-02-15',
    publishedAt: '2026-02-15',
  },
  {
    id: 'BLOG-4',
    slug: 'salary-negotiation-tactics-indian-professionals-2026',
    title: 'Salary Negotiation Strategies for Indian Professionals in 2026',
    type: 'Blog',
    category: 'Salary Trends',
    author: 'Dr. Ananya Roy',
    authorRole: 'Compensation & Talent Strategy Consultant',
    authorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    readTime: '5 min read',
    views: 6100,
    status: 'Published',
    isFeatured: false,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=1200',
    summary: 'Actionable techniques to negotiate higher fixed CTC, performance bonuses, joining incentives, and ESOP grants without jeopardizing your job offer.',
    tags: ['Salary Negotiation', 'Compensation', 'CTC Breakdown', 'Career Growth'],
    content: `## Why Negotiation is an Essential Career Skill

Many Indian professionals shy away from negotiating their job offers due to fear of appearing greedy or losing the offer altogether. However, corporate recruiters expect polite, evidence-backed counter-offers. A 10-15% increase at the time of joining compounds exponentially over your working career.

### Deciphering the Indian CTC Structure
Before discussing numbers, inspect the offer letter breakdown:
- **Fixed Base Pay:** The guaranteed monthly component (most important for subsequent hikes).
- **Variable / Performance Bonus:** Payout linked to personal and company targets.
- **Joining / Retention Bonus:** One-time sign-on bonus, often with a 1-year clawback clause.
- **ESOPs / Stock Units:** Equity grants with multi-year vesting schedules.

### Best Practices for Negotiating
1. **Anchor with Market Research:** Leverage compensation benchmarks across Jobkoro, AmbitionBox, and Glassdoor for your city and years of experience.
2. **Express Gratitude & Enthusiasm First:** Validate your excitement about the role and company culture before initiating the counter-proposal.
3. **Negotiate Multiple Levers:** If the company has a strict cap on fixed base salary, request a joining bonus, additional work-from-home allowances, or expedited performance review cycles.`,
    updatedAt: '2026-02-12',
    publishedAt: '2026-02-12',
  },
  {
    id: 'BLOG-5',
    slug: 'government-job-recruitment-calendar-strategy-2026',
    title: 'Government Job Recruitment Calendar & Exam Strategy 2026',
    type: 'Blog',
    category: 'Govt Jobs',
    author: 'Rajesh Kumar',
    authorRole: 'Public Sector Competitive Exams Mentor',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    readTime: '8 min read',
    views: 7890,
    status: 'Published',
    isFeatured: false,
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1200',
    summary: 'Comprehensive timeline, syllabus breakdowns, and preparation timetables for SSC CGL, Banking (IBPS/SBI), Railways (RRB), and State PSC examinations.',
    tags: ['Govt Jobs', 'SSC CGL', 'IBPS Banking', 'State PSC', 'Competitive Exams'],
    content: `## Navigating the 2026 Public Sector Job Opportunity Horizon

Government and public sector employment in India continues to attract millions of aspirants due to unmatched job stability, pension security, healthcare provisions, and societal prestige.

With computer-based tests (CBT) and normalized percentile metrics standardized across SSC, Banking, and Railway recruitment boards, strategic preparation with regular mock test analysis is the key to cracking cutoffs.

### Major Examination Windows for 2026
- **SSC CGL & CHSL:** Notification release in Spring with Tier-1 CBT in Summer.
- **IBPS PO / Clerk & SBI PO:** Preliminary examinations slated between August and November.
- **Railway Recruitment Board (RRB NTPC):** Mega recruitment cycles for technical and clerical posts across Indian railway divisions.
- **West Bengal PSC (WBPSC Misc. & WBCS):** State administrative and municipal officer selections.

### 4-Pillar Daily Preparation Strategy
1. **Quantitative Aptitude & Arithmetic:** Master shortcut calculations, percentages, and data interpretation.
2. **Reasoning Ability & Logic:** Practice syllogisms, seating arrangements, and analytical puzzles daily.
3. **General English & Grammar:** Read national editorial columns and practice error detection rules.
4. **Current Affairs & Static GK:** Review monthly gazettes and static history/geography modules.`,
    updatedAt: '2026-02-08',
    publishedAt: '2026-02-08',
  },
  {
    id: 'BLOG-6',
    slug: 'remote-vs-hybrid-vs-onsite-work-culture',
    title: 'Remote vs Hybrid vs Onsite: Finding Your Ideal Work Model',
    type: 'Blog',
    category: 'Work Culture',
    author: 'Sunita Bannerjee',
    authorRole: 'Workplace Culture & Organizational Researcher',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    readTime: '5 min read',
    views: 2940,
    status: 'Published',
    isFeatured: false,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200',
    summary: 'Evaluating flexibility, mentorship access, daily commute trade-offs, and career advancement across modern Indian workplaces.',
    tags: ['Remote Work', 'Hybrid Jobs', 'Work Life Balance', 'Productivity'],
    content: `## The Modern Indian Workplace Dilemma

The Indian corporate sector has largely settled into diverse operational paradigms post-2024. While certain technology companies have embraced 100% remote flexibility, others mandate 2-3 days in office under structured hybrid frameworks.

### Evaluating the Pros and Cons

#### Remote Work
- **Pros:** Saves 2-3 hours of strenuous daily commute in congested cities like Mumbai or Bengaluru; allows living in lower-cost Tier-2/Tier-3 hometowns.
- **Cons:** Risk of blurred personal-work boundaries; less organic visibility with leadership.

#### Hybrid Model
- **Pros:** Best of both worlds; concentrated collaborative whiteboard sessions and social camaraderie combined with quiet home focus days.
- **Cons:** Requires residing near major corporate hubs with associated rental overheads.

### Which Environment Matches Your Career Stage?
Early-career freshers often accelerate their technical problem-solving by sitting beside senior engineers in an office setting. Experienced senior contributors with well-defined deliverables frequently experience higher productivity in deep-work remote environments.`,
    updatedAt: '2026-02-05',
    publishedAt: '2026-02-05',
  },
  {
    id: 'CNT-103',
    title: 'Job Khojo, Career Banao - Festive Hiring Mela Banner',
    type: 'Banner',
    status: 'Published',
    updatedAt: '2026-02-01',
    placement: 'Homepage Hero Top'
  },
  {
    id: 'CNT-104',
    title: 'Frequently Asked Questions for Candidates & Employers',
    type: 'FAQ',
    status: 'Published',
    updatedAt: '2026-01-20',
  }
];

export const mockPayments: PaymentItem[] = [
  {
    id: 'PAY-701',
    transactionId: 'TXN_998877665',
    employerName: 'TechCorp Digital India',
    planName: 'Enterprise Unlimited Plan',
    amount: '₹24,999',
    paymentMethod: 'Razorpay',
    status: 'Completed',
    date: '2026-02-15 14:22',
    invoiceUrl: '#',
  },
  {
    id: 'PAY-702',
    transactionId: 'TXN_998877666',
    employerName: 'Greenfield Supply Chain Solutions',
    planName: 'Pro Employer Package',
    amount: '₹8,999',
    paymentMethod: 'UPI',
    status: 'Completed',
    date: '2026-02-14 10:15',
    invoiceUrl: '#',
  },
  {
    id: 'PAY-703',
    transactionId: 'TXN_998877667',
    employerName: 'QuickHire Global Ltd',
    planName: 'Basic 5 Jobs Pack',
    amount: '₹2,999',
    paymentMethod: 'Credit Card',
    status: 'Refunded',
    date: '2026-02-12 18:40',
    invoiceUrl: '#',
  },
];

export const mockPlans: PlanItem[] = [
  {
    id: 'PLN-1',
    name: 'Basic Starter',
    price: '₹2,999 / mo',
    billingCycle: 'Monthly',
    jobLimit: 5,
    featuredJobsLimit: 1,
    resumeDownloads: 50,
    activeSubscribers: 142,
  },
  {
    id: 'PLN-2',
    name: 'Pro Employer',
    price: '₹8,999 / mo',
    billingCycle: 'Monthly',
    jobLimit: 25,
    featuredJobsLimit: 5,
    resumeDownloads: 300,
    activeSubscribers: 289,
    isPopular: true,
  },
  {
    id: 'PLN-3',
    name: 'Enterprise Unlimited',
    price: '₹24,999 / mo',
    billingCycle: 'Monthly',
    jobLimit: 999,
    featuredJobsLimit: 20,
    resumeDownloads: 2000,
    activeSubscribers: 56,
  },
];

export const mockMessages: MessageItem[] = [
  {
    id: 'MSG-801',
    senderName: 'Tanmoy Roy',
    senderEmail: 'tanmoy@logistics.in',
    subject: 'Request for Custom Enterprise Hiring Package',
    message: 'Hello JOBKORO Team, We need to post over 100 seasonal warehouse & delivery jobs across Kolkata, Delhi, and Patna. Please send us custom package details.',
    date: '2026-02-21 09:30 AM',
    status: 'Unread',
  },
  {
    id: 'MSG-802',
    senderName: 'Ravi Kumar',
    senderEmail: 'ravi.k@gmail.com',
    subject: 'Candidate Resume Update Assistance',
    message: 'I updated my profile resume PDF but wanted to confirm if employers in Bengaluru can view it properly. Thank you!',
    date: '2026-02-20 16:45 PM',
    status: 'Read',
  },
];

export const mockAdminUsers: AdminUserItem[] = [
  {
    id: 'ADM-01',
    name: 'Sourav Ganguly',
    email: 'admin@jobkoro.com',
    role: 'Super Admin',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150',
    status: 'Active',
    lastActive: 'Just Now',
    permissionsCount: 52,
  },
  {
    id: 'ADM-02',
    name: 'Ritu Sen',
    email: 'ritu.moderator@jobkoro.com',
    role: 'Moderator',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
    status: 'Active',
    lastActive: '12 mins ago',
    permissionsCount: 28,
  },
  {
    id: 'ADM-03',
    name: 'Amitabh Dutta',
    email: 'content@jobkoro.com',
    role: 'Content Manager',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150',
    status: 'Active',
    lastActive: '1 hour ago',
    permissionsCount: 18,
  },
];

export const mockActivityLogs: ActivityLogItem[] = [
  {
    id: 'LOG-901',
    user: 'Sourav Ganguly (Super Admin)',
    role: 'Super Admin',
    action: 'Approved Job Posting: JOB-401 (Senior Full Stack React Developer)',
    module: 'Jobs',
    ipAddress: '103.21.144.12',
    timestamp: '2026-02-21 11:45:10',
  },
  {
    id: 'LOG-902',
    user: 'Ritu Sen (Moderator)',
    role: 'Moderator',
    action: 'Blocked Suspicious User: USR-104 (Vikram Das)',
    module: 'Users',
    ipAddress: '49.207.210.88',
    timestamp: '2026-02-21 10:12:04',
  },
  {
    id: 'LOG-903',
    user: 'Amitabh Dutta (Content Manager)',
    role: 'Content Manager',
    action: 'Published Career Article: "Top 10 High-Paying IT Skills in India 2026"',
    module: 'Content',
    ipAddress: '157.38.99.14',
    timestamp: '2026-02-20 17:30:22',
  },
];

export const mockChartData = {
  applicationsTrend: [
    { name: 'Mon', applications: 320, jobs: 45 },
    { name: 'Tue', applications: 480, jobs: 62 },
    { name: 'Wed', applications: 610, jobs: 80 },
    { name: 'Thu', applications: 540, jobs: 58 },
    { name: 'Fri', applications: 790, jobs: 94 },
    { name: 'Sat', applications: 420, jobs: 30 },
    { name: 'Sun', applications: 350, jobs: 22 },
  ],
  revenueDistribution: [
    { name: 'Enterprise Plan', value: 450000 },
    { name: 'Pro Employer', value: 280000 },
    { name: 'Basic Starter', value: 120000 },
    { name: 'Featured Job Boosts', value: 95000 },
  ],
  userGrowth: [
    { name: 'Sep', jobSeekers: 12000, employers: 850 },
    { name: 'Oct', jobSeekers: 15400, employers: 1100 },
    { name: 'Nov', jobSeekers: 19800, employers: 1420 },
    { name: 'Dec', jobSeekers: 24500, employers: 1890 },
    { name: 'Jan', jobSeekers: 31000, employers: 2400 },
    { name: 'Feb', jobSeekers: 38500, employers: 3150 },
  ],
};
