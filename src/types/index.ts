export type ThemeMode = 'dark' | 'light';

export type PortalMode = 'public' | 'admin';

export type PublicPage =
  | 'home'
  | 'jobs'
  | 'job_detail'
  | 'companies'
  | 'candidate_dashboard'
  | 'employer_dashboard'
  | 'about'
  | 'contact'
  | 'career_advice'
  | 'blogs'
  | 'blog_detail'
  | 'privacy'
  | 'terms'
  | 'faq';

export interface PublicJobFilter {
  keyword: string;
  location: string;
  category: string;
  workMode: string; // Work type: All, On-site, Remote, Hybrid
  type: string;     // Job type: All, Full-Time, Part-Time, Contract, Internship
  experience: string; // Experience: Any, Fresher, 1 - 3 Years, 3 - 5 Years, 5+ Years
  salaryRange: string; // Salary: Any, Under 5L, 5L-10L, 10L-20L, 20L+
  datePosted: string;  // Date posted: Any time, Past 24 hours, Past 7 days, Past 30 days
  sortBy: string;      // Sort by: Newest first, Highest salary, Most popular
  remoteOnly: boolean;
  minSalary: number;
}

export interface UserItem {
  id: string;
  name: string;
  email: string;
  role: 'Job Seeker' | 'Employer' | 'Vendor' | 'Recruiter' | 'Admin';
  type: 'job_seeker' | 'employer' | 'vendor' | 'recruiter' | 'blocked';
  status: 'Active' | 'Pending' | 'Blocked' | 'Suspended';
  verified: boolean;
  avatar: string;
  phone: string;
  location: string;
  joinedDate: string;
  resumeUrl?: string;
  skills?: string[];
  experienceYears?: number;
  companyName?: string;
  vendorUserId?: string;
  headline?: string;
  bio?: string;
  preferredLocations?: string[];
  expectedSalary?: string;
  education?: {
    id?: number | string;
    user_id?: number | string;
    degree: string;
    institution: string;
    field_of_study?: string;
    start_year?: number | string;
    end_year?: number | string;
    grade?: string;
    description?: string;
  }[];
  experience?: {
    id?: number | string;
    user_id?: number | string;
    company_name: string;
    job_title: string;
    employment_type?: string;
    start_date: string;
    end_date?: string;
    is_current?: boolean;
    description?: string;
  }[];
  companyDetails?: { name: string; industry?: string; taxId?: string; website?: string; companySize?: string };
  blockReason?: string;
  blockedAt?: string;
}

export interface CompanyItem {
  id: string;
  name: string;
  slug?: string;
  logo: string;
  industry: string;
  location: string;
  employeeCount: string;
  status: 'Verified' | 'Pending' | 'Rejected';
  taxId: string;
  registeredDate: string;
  rating: number;
  reviewsCount: number;
  activeJobsCount: number;
  website: string;
  verificationDocs: string[];
  about?: string;
  banner?: string;
}

export interface CompanyReviewItem {
  id: string;
  companyName: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  status: 'Approved' | 'Pending' | 'Flagged';
}

export interface JobItem {
  id: string;
  title: string;
  slug?: string;
  company: string;
  companyId?: string;
  companyLogo: string;
  location: string;
  state?: string;
  category: string;
  type: 'Full-Time' | 'Part-Time' | 'Remote' | 'Contract' | 'Internship';
  salary: string;
  minSalaryNum?: number;
  status: 'Active' | 'Pending' | 'Featured' | 'Expired' | 'Rejected' | 'Reported';
  postedDate: string;
  expiryDate: string;
  applicationsCount: number;
  viewsCount: number;
  rejectionReason?: string;
  reportCount?: number;
  description?: string;
  responsibilities?: string[];
  requirements?: string[];
  skillsRequired?: string[];
  experienceRequired?: string;
  educationRequired?: string;
  perks?: string[];
  workMode?: 'On-site' | 'Remote' | 'Hybrid';
}

export interface ApplicationItem {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  candidateId?: string;
  candidateName: string;
  candidateAvatar: string;
  candidateEmail: string;
  candidatePhone?: string;
  status: 'New' | 'Shortlisted' | 'Interview' | 'Selected' | 'Rejected';
  appliedDate: string;
  experience: string;
  expectedSalary: string;
  resumeUrl?: string;
  coverNote?: string;
  interviewDate?: string;
}

export interface MasterDataItem {
  id: string;
  name: string;
  code?: string;
  count?: number;
  status: 'Active' | 'Inactive';
  parent?: string;
  category?: string;
}

export interface ContentItem {
  id: string;
  title: string;
  slug?: string;
  type: 'Page' | 'Blog' | 'Banner' | 'FAQ' | 'Testimonial' | 'Announcement';
  author?: string;
  authorRole?: string;
  authorAvatar?: string;
  status: 'Published' | 'Draft' | 'Scheduled';
  updatedAt: string;
  createdAt?: string;
  publishedAt?: string;
  views?: number;
  image?: string;
  placement?: string;
  content?: string;
  summary?: string;
  category?: string;
  tags?: string[];
  readTime?: string;
  isFeatured?: boolean;
}

export type BlogItem = ContentItem;

export interface PaymentItem {
  id: string;
  transactionId: string;
  employerName: string;
  planName: string;
  amount: string;
  paymentMethod: 'Credit Card' | 'Razorpay' | 'UPI' | 'Bank Transfer' | 'Stripe';
  status: 'Completed' | 'Pending' | 'Failed' | 'Refunded';
  date: string;
  invoiceUrl: string;
}

export interface PlanItem {
  id: string;
  name: string;
  price: string;
  billingCycle: 'Monthly' | 'Yearly';
  jobLimit: number;
  featuredJobsLimit: number;
  resumeDownloads: number;
  activeSubscribers: number;
  isPopular?: boolean;
}

export interface ReportItem {
  title: string;
  period: string;
  totalCount: number;
  growth: string;
  chartData: { name: string; value: number }[];
}

export interface MessageItem {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  date: string;
  status: 'Unread' | 'Read' | 'Replied';
}

export interface AdminUserItem {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Moderator' | 'Content Manager' | 'Support Agent';
  avatar: string;
  status: 'Active' | 'Inactive';
  lastActive: string;
  permissionsCount: number;
}

export interface ActivityLogItem {
  id: string;
  user: string;
  role: string;
  action: string;
  module: string;
  ipAddress: string;
  timestamp: string;
}

