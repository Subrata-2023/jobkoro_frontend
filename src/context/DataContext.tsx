/* oxlint-disable react/only-export-components */
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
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
import { api } from '../services/api';
import { mockContentItems } from '../data/mockData';

interface DataContextType {
  // State lists
  users: UserItem[];
  companies: CompanyItem[];
  companyReviews: CompanyReviewItem[];
  jobs: JobItem[];
  applications: ApplicationItem[];
  categories: MasterDataItem[];
  subcategories: MasterDataItem[];
  skills: MasterDataItem[];
  contentItems: ContentItem[];
  blogs: ContentItem[];
  payments: PaymentItem[];
  plans: PlanItem[];
  messages: MessageItem[];
  adminUsers: AdminUserItem[];
  activityLogs: ActivityLogItem[];

  // User actions
  addUser: (user: Omit<UserItem, 'id' | 'joinedDate'>) => UserItem;
  updateUser: (id: string, user: Partial<UserItem>) => void;
  deleteUser: (id: string) => void;
  toggleUserBlockStatus: (id: string, reason?: string) => void;

  // Company actions
  addCompany: (company: Omit<CompanyItem, 'id' | 'registeredDate' | 'rating' | 'reviewsCount' | 'activeJobsCount'>) => void;
  updateCompany: (id: string, company: Partial<CompanyItem>) => void;
  deleteCompany: (id: string) => void;
  verifyCompanyDocs: (id: string, status: 'Verified' | 'Rejected') => void;

  // Job actions
  addJob: (job: Omit<JobItem, 'id' | 'postedDate' | 'applicationsCount' | 'viewsCount'>) => JobItem;
  updateJob: (id: string, job: Partial<JobItem>) => void;
  deleteJob: (id: string) => void;
  approveJob: (id: string) => void;
  rejectJob: (id: string, reason: string) => void;
  boostJob: (id: string) => void;
  renewJob: (id: string) => void;

  // Application actions & state
  applicationCounts: {
    all: number;
    new: number;
    shortlisted: number;
    interview: number;
    selected: number;
    rejected: number;
  };
  applicationsLoading: boolean;
  fetchApplications: (status?: string, search?: string) => Promise<void>;
  fetchApplicationCounts: () => Promise<void>;
  addApplication: (appData: any) => Promise<boolean>;
  updateApplication: (id: string, appData: any) => Promise<boolean>;
  deleteApplication: (id: string) => Promise<boolean>;
  uploadResume: (file: File) => Promise<{ url: string; fileName: string; filePath: string } | null>;
  applyToJob: (appData: {
    jobId: string;
    jobTitle: string;
    company: string;
    candidateName: string;
    candidateEmail: string;
    candidatePhone?: string;
    experience: string;
    expectedSalary: string;
    resumeUrl?: string;
    coverNote?: string;
  }) => boolean;
  updateApplicationStatus: (id: string, status: ApplicationItem['status'], notes?: string) => Promise<void>;

  // Master data actions
  addMasterItem: (type: string, item: Omit<MasterDataItem, 'id'>) => void;
  updateMasterItem: (type: string, id: string, item: Partial<MasterDataItem>) => void;
  deleteMasterItem: (type: string, id: string) => void;

  // Content actions
  addContentItem: (item: Omit<ContentItem, 'id' | 'updatedAt'>) => void;
  updateContentItem: (id: string, item: Partial<ContentItem>) => void;
  deleteContentItem: (id: string) => void;

  // Dedicated Dynamic Blog actions
  addBlog: (blog: Omit<ContentItem, 'id' | 'updatedAt'>) => Promise<ContentItem>;
  updateBlog: (id: string, blog: Partial<ContentItem>) => Promise<void>;
  deleteBlog: (id: string) => Promise<void>;
  incrementBlogViews: (idOrSlug: string) => void;
  fetchBlogs: () => Promise<void>;
  uploadBlogImage: (file: File) => Promise<{ status: string; message: string; url: string; fileName: string; filePath: string } | null>;

  // Plan & Payment actions
  addPlan: (plan: Omit<PlanItem, 'id' | 'activeSubscribers'>) => void;
  updatePlan: (id: string, plan: Partial<PlanItem>) => void;
  deletePlan: (id: string) => void;
  processRefund: (id: string) => void;

  // Admin user & Communication actions
  addAdminUser: (admin: Omit<AdminUserItem, 'id' | 'lastActive'>) => void;
  updateAdminUser: (id: string, admin: Partial<AdminUserItem>) => void;
  deleteAdminUser: (id: string) => void;
  submitContactMessage: (msg: { senderName: string; senderEmail: string; subject: string; message: string }) => void;
  replyMessage: (id: string, replyText: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<UserItem[]>(() => {
    const local = localStorage.getItem('jobkoro_users');
    return local ? JSON.parse(local) : [];
  });

  const [companies, setCompanies] = useState<CompanyItem[]>(() => {
    const local = localStorage.getItem('jobkoro_companies');
    return local ? JSON.parse(local) : [];
  });

  const [companyReviews] = useState<CompanyReviewItem[]>([]);

  const [jobs, setJobs] = useState<JobItem[]>(() => {
    const local = localStorage.getItem('jobkoro_jobs');
    return local ? JSON.parse(local) : [];
  });

  const [applications, setApplications] = useState<ApplicationItem[]>(() => {
    const local = localStorage.getItem('jobkoro_applications');
    return local ? JSON.parse(local) : [];
  });

  const [categories, setCategories] = useState<MasterDataItem[]>(() => {
    const local = localStorage.getItem('jobkoro_categories');
    return local ? JSON.parse(local) : [];
  });

  const [subcategories, setSubcategories] = useState<MasterDataItem[]>([]);
  const [skills, setSkills] = useState<MasterDataItem[]>([]);
  
  const [contentItems, setContentItems] = useState<ContentItem[]>(() => {
    const local = localStorage.getItem('jobkoro_content');
    if (local) {
      try {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed) && parsed.length >= 3) {
          return parsed;
        }
      } catch (e) {
        console.error(e);
      }
    }
    return mockContentItems;
  });

  const [payments, setPayments] = useState<PaymentItem[]>([]);
  const [plans, setPlans] = useState<PlanItem[]>([]);
  
  const [messages, setMessages] = useState<MessageItem[]>(() => {
    const local = localStorage.getItem('jobkoro_messages');
    return local ? JSON.parse(local) : [];
  });

  const [adminUsers, setAdminUsers] = useState<AdminUserItem[]>([]);
  
  const [activityLogs, setActivityLogs] = useState<ActivityLogItem[]>(() => {
    const local = localStorage.getItem('jobkoro_activity_logs');
    return local ? JSON.parse(local) : [];
  });

  const [applicationCounts, setApplicationCounts] = useState<{
    all: number;
    new: number;
    shortlisted: number;
    interview: number;
    selected: number;
    rejected: number;
  }>({
    all: 0,
    new: 0,
    shortlisted: 0,
    interview: 0,
    selected: 0,
    rejected: 0,
  });
  const [applicationsLoading, setApplicationsLoading] = useState<boolean>(false);

  // Sync application counts from backend database or fallback calculation
  const fetchApplicationCounts = async () => {
    try {
      const counts = await api.getApplicationCounts();
      if (counts && typeof counts.all === 'number') {
        setApplicationCounts(counts);
        return;
      }
    } catch {
      // fallback to calculated from state
    }
    setApplicationCounts({
      all: applications.length,
      new: applications.filter((a) => a.status === 'New').length,
      shortlisted: applications.filter((a) => a.status === 'Shortlisted').length,
      interview: applications.filter((a) => a.status === 'Interview').length,
      selected: applications.filter((a) => a.status === 'Selected').length,
      rejected: applications.filter((a) => a.status === 'Rejected').length,
    });
  };

  const fetchApplications = async (status?: string, search?: string) => {
    setApplicationsLoading(true);
    try {
      const data: any = await api.getApplications(status, search);
      if (Array.isArray(data)) {
        setApplications(data);
      }
      await fetchApplicationCounts();
    } catch (err) {
      console.warn('[DataContext] Failed to fetch applications from backend:', err);
    } finally {
      setApplicationsLoading(false);
    }
  };

  // Sync to local storage
  useEffect(() => { localStorage.setItem('jobkoro_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('jobkoro_companies', JSON.stringify(companies)); }, [companies]);
  useEffect(() => { localStorage.setItem('jobkoro_jobs', JSON.stringify(jobs)); }, [jobs]);
  useEffect(() => { 
    localStorage.setItem('jobkoro_applications', JSON.stringify(applications)); 
    fetchApplicationCounts();
  }, [applications]);
  useEffect(() => { localStorage.setItem('jobkoro_messages', JSON.stringify(messages)); }, [messages]);
  useEffect(() => { localStorage.setItem('jobkoro_content', JSON.stringify(contentItems)); }, [contentItems]);
  useEffect(() => { localStorage.setItem('jobkoro_activity_logs', JSON.stringify(activityLogs)); }, [activityLogs]);

  // Fetch dynamic data from REST API endpoints on mount
  useEffect(() => {
    api.getUsers()
      .then((data: any) => { if (Array.isArray(data)) setUsers(data); })
      .catch(() => {});

    api.getJobs()
      .then((data: any) => { if (Array.isArray(data)) setJobs(data); })
      .catch(() => {});

    api.getCompanies()
      .then((data: any) => { if (Array.isArray(data)) setCompanies(data); })
      .catch(() => {});

    fetchApplications();

    api.getPlans()
      .then((data: any) => { if (Array.isArray(data)) setPlans(data); })
      .catch(() => {});

    api.getPayments()
      .then((data: any) => { if (Array.isArray(data)) setPayments(data); })
      .catch(() => {});

    api.getAdminUsers()
      .then((data: any) => { if (Array.isArray(data)) setAdminUsers(data); })
      .catch(() => {});

    fetchBlogs();
  }, []);

  const mapBlogFromApi = (item: any): ContentItem => ({
    id: String(item.id).startsWith('BLOG-') || String(item.id).startsWith('CNT-') ? String(item.id) : `BLOG-${item.id}`,
    slug: item.slug || String(item.id),
    title: item.title,
    type: 'Blog',
    category: item.category || 'Career Advice',
    author: item.author || 'JOBKORO Career Desk',
    authorRole: item.author_role || item.authorRole || 'Career Strategist & HR Expert',
    authorAvatar: item.author_avatar || item.authorAvatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    summary: item.summary || (item.content ? item.content.slice(0, 160) + '...' : ''),
    content: item.content || '',
    image: item.image || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200',
    tags: Array.isArray(item.tags) ? item.tags : (typeof item.tags === 'string' ? item.tags.split(',').map((t: string) => t.trim()) : ['Career Advice']),
    readTime: item.read_time || item.readTime || '5 min read',
    views: Number(item.views || 0),
    status: item.status || 'Published',
    isFeatured: Boolean(item.is_featured ?? item.isFeatured),
    updatedAt: item.updated_at ? item.updated_at.split('T')[0] : (item.updatedAt || new Date().toISOString().split('T')[0]),
    publishedAt: item.published_at ? item.published_at.split('T')[0] : (item.publishedAt || item.updatedAt || new Date().toISOString().split('T')[0]),
  });

  const fetchBlogs = async () => {
    try {
      const res: any = await api.getBlogs({ admin: true });
      const rawBlogs = res?.data || (Array.isArray(res) ? res : []);
      if (Array.isArray(rawBlogs) && rawBlogs.length > 0) {
        const mappedBlogs = rawBlogs.map(mapBlogFromApi);
        setContentItems((prev) => {
          const nonBlogs = prev.filter((c) => c.type !== 'Blog');
          return [...mappedBlogs, ...nonBlogs];
        });
      }
    } catch (err) {
      console.warn('[DataContext] Backend blogs fetch failed, using local/mock state:', err);
    }
  };

  // Helper log generator
  const logAction = (action: string, module: string) => {
    const newLog: ActivityLogItem = {
      id: `LOG-${Date.now()}`,
      user: 'Sourav Ganguly (Super Admin)',
      role: 'Super Admin',
      action,
      module,
      ipAddress: '103.21.144.12',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
    };
    setActivityLogs((prev) => [newLog, ...prev]);
  };

  // User Handlers
  const addUser = (userData: Omit<UserItem, 'id' | 'joinedDate'>) => {
    const newUser: UserItem = {
      ...userData,
      id: `USR-${Date.now().toString().slice(-3)}`,
      joinedDate: new Date().toISOString().split('T')[0],
      avatar: userData.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    };
    setUsers((prev) => [newUser, ...prev]);
    logAction(`Created User: ${newUser.name} (${newUser.role})`, 'Users');
    api.createUser(newUser).catch(() => {});
    return newUser;
  };

  const updateUser = (id: string, updatedFields: Partial<UserItem>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...updatedFields } : u)));
    logAction(`Updated User profile: ${id}`, 'Users');
    api.updateUser(id, updatedFields).catch(() => {});
  };

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    logAction(`Deleted User record: ${id}`, 'Users');
    api.deleteUser(id).catch(() => {});
  };

  const toggleUserBlockStatus = (id: string, reason?: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const isBlocked = u.status === 'Blocked';
          return {
            ...u,
            status: isBlocked ? 'Active' : 'Blocked',
            type: isBlocked ? 'job_seeker' : 'blocked',
            blockReason: isBlocked ? undefined : reason || 'Administrative block',
          };
        }
        return u;
      })
    );
    logAction(`Toggled Block Status for User: ${id}`, 'Users');
    api.toggleBlockUser(id, reason).catch(() => {});
  };

  // Company Handlers
  const addCompany = (companyData: Omit<CompanyItem, 'id' | 'registeredDate' | 'rating' | 'reviewsCount' | 'activeJobsCount'>) => {
    const tempId = `CMP-${Date.now().toString().slice(-3)}`;
    const newCompany: CompanyItem = {
      ...companyData,
      id: tempId,
      registeredDate: new Date().toISOString().split('T')[0],
      rating: 5.0,
      reviewsCount: 0,
      activeJobsCount: 0,
    };
    setCompanies((prev) => [newCompany, ...prev]);
    logAction(`Registered Company: ${newCompany.name}`, 'Employers');
  };

  const updateCompany = (id: string, updatedFields: Partial<CompanyItem>) => {
    setCompanies((prev) => prev.map((c) => (c.id === id ? { ...c, ...updatedFields } : c)));
    logAction(`Updated Company profile: ${id}`, 'Employers');
    api.updateCompany(id, updatedFields).catch(() => {});
  };

  const deleteCompany = (id: string) => {
    setCompanies((prev) => prev.filter((c) => c.id !== id));
    logAction(`Deleted Company: ${id}`, 'Employers');
    api.deleteCompany(id).catch(() => {});
  };

  const verifyCompanyDocs = (id: string, status: 'Verified' | 'Rejected') => {
    setCompanies((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    logAction(`Set Company ${id} Verification Status: ${status}`, 'Employers');
    api.verifyCompany(id, status).catch(() => {});
  };

  // Job Handlers
  const addJob = (jobData: Omit<JobItem, 'id' | 'postedDate' | 'applicationsCount' | 'viewsCount'>) => {
    const newJob: JobItem = {
      ...jobData,
      id: `JOB-${Date.now().toString().slice(-3)}`,
      postedDate: new Date().toISOString().split('T')[0],
      applicationsCount: 0,
      viewsCount: 1,
      status: jobData.status || 'Pending', // New job posts require Admin approval!
    };
    setJobs((prev) => [newJob, ...prev]);
    logAction(`Posted New Job Listing: ${newJob.title} (${newJob.company})`, 'Jobs');
    api.createJob(newJob).catch(() => {});
    return newJob;
  };

  const updateJob = (id: string, updatedFields: Partial<JobItem>) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, ...updatedFields } : j)));
    logAction(`Updated Job Posting: ${id}`, 'Jobs');
    api.updateJob(id, updatedFields).catch(() => {});
  };

  const deleteJob = (id: string) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
    logAction(`Deleted Job Posting: ${id}`, 'Jobs');
    api.deleteJob(id).catch(() => {});
  };

  const approveJob = (id: string) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status: 'Active' } : j)));
    logAction(`Approved Employer Job Listing: ${id}`, 'Jobs');
    api.approveJob(id).catch(() => {});
  };

  const rejectJob = (id: string, reason: string) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status: 'Rejected', rejectionReason: reason } : j)));
    logAction(`Rejected Job Listing: ${id}`, 'Jobs');
    api.rejectJob(id, reason).catch(() => {});
  };

  const boostJob = (id: string) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status: 'Featured' } : j)));
    logAction(`Boosted/Featured Job Listing: ${id}`, 'Jobs');
    api.boostJob(id).catch(() => {});
  };

  const renewJob = (id: string) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status: 'Active', postedDate: new Date().toISOString().split('T')[0]} : j)));
    logAction(`Renewed Expired Job Posting: ${id}`, 'Jobs');
    api.renewJob(id).catch(() => {});
  };

  // Application Handlers
  const applyToJob = (appData: {
    jobId: string;
    jobTitle: string;
    company: string;
    candidateName: string;
    candidateEmail: string;
    candidatePhone?: string;
    experience: string;
    expectedSalary: string;
    resumeUrl?: string;
    coverNote?: string;
  }) => {
    const newApp: ApplicationItem = {
      id: `APP-${Date.now().toString().slice(-3)}`,
      jobId: appData.jobId,
      jobTitle: appData.jobTitle,
      company: appData.company,
      candidateName: appData.candidateName,
      candidateEmail: appData.candidateEmail,
      candidatePhone: appData.candidatePhone,
      candidateAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
      status: 'New',
      appliedDate: new Date().toISOString().split('T')[0],
      experience: appData.experience,
      expectedSalary: appData.expectedSalary,
      resumeUrl: appData.resumeUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      coverNote: appData.coverNote,
    };

    setApplications((prev) => [newApp, ...prev]);

    // Increment application count for job
    setJobs((prev) =>
      prev.map((j) => (j.id === appData.jobId ? { ...j, applicationsCount: j.applicationsCount + 1 } : j))
    );

    logAction(`Candidate ${appData.candidateName} applied for ${appData.jobTitle}`, 'Applications');
    return true;
  };

  const addApplication = async (appData: any) => {
    try {
      const res: any = await api.createApplication(appData);
      const createdItem = res?.data || res;
      if (createdItem && createdItem.id) {
        setApplications((prev) => [createdItem, ...prev.filter((a) => a.id !== createdItem.id)]);
      } else {
        await fetchApplications();
      }
      await fetchApplicationCounts();
      logAction(`Candidate ${appData.candidateName || 'New'} applied successfully`, 'Applications');
      return true;
    } catch (err) {
      console.warn('Backend API create failed, saving to local state:', err);
      applyToJob(appData);
      return true;
    }
  };

  const updateApplication = async (id: string, appData: any) => {
    try {
      const res: any = await api.updateApplication(id, appData);
      const updatedItem = res?.data || res;
      if (updatedItem && updatedItem.id) {
        setApplications((prev) => prev.map((a) => (a.id === id || a.id === updatedItem.id ? updatedItem : a)));
      } else {
        setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, ...appData } : a)));
      }
      await fetchApplicationCounts();
      logAction(`Updated Application ${id}`, 'Applications');
      return true;
    } catch (err) {
      console.warn('Backend API update failed, updating local state:', err);
      setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, ...appData } : a)));
      return true;
    }
  };

  const deleteApplication = async (id: string) => {
    try {
      await api.deleteApplication(id);
      setApplications((prev) => prev.filter((a) => a.id !== id));
      await fetchApplicationCounts();
      logAction(`Deleted Application ${id}`, 'Applications');
      return true;
    } catch (err) {
      console.warn('Backend API delete failed, removing from local state:', err);
      setApplications((prev) => prev.filter((a) => a.id !== id));
      return true;
    }
  };

  const updateApplicationStatus = async (id: string, status: ApplicationItem['status'], notes?: string) => {
    setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    logAction(`Updated Application ${id} status to ${status}`, 'Applications');
    try {
      await api.updateApplicationStatus(id, status, notes);
      await fetchApplicationCounts();
    } catch {}
  };

  const uploadResume = async (file: File) => {
    try {
      return await api.uploadResume(file);
    } catch (error) {
      console.error('Failed to upload resume to backend:', error);
      return null;
    }
  };

  // Master Data Handlers
  const addMasterItem = (type: string, itemData: Omit<MasterDataItem, 'id'>) => {
    const newItem: MasterDataItem = {
      ...itemData,
      id: `${type.substring(0, 3).toUpperCase()}-${Date.now().toString().slice(-3)}`,
    };
    if (type === 'master_subcategories') setSubcategories((prev) => [...prev, newItem]);
    else if (type === 'master_skills') setSkills((prev) => [...prev, newItem]);
    else setCategories((prev) => [...prev, newItem]);
    logAction(`Added Master Data Item (${type}): ${newItem.name}`, 'Master Data');
  };

  const updateMasterItem = (type: string, id: string, updatedFields: Partial<MasterDataItem>) => {
    const updateFn = (list: MasterDataItem[]) => list.map((m) => (m.id === id ? { ...m, ...updatedFields } : m));
    if (type === 'master_subcategories') setSubcategories(updateFn);
    else if (type === 'master_skills') setSkills(updateFn);
    else setCategories(updateFn);
    logAction(`Updated Master Data Item (${type}): ${id}`, 'Master Data');
  };

  const deleteMasterItem = (type: string, id: string) => {
    const filterFn = (list: MasterDataItem[]) => list.filter((m) => m.id !== id);
    if (type === 'master_subcategories') setSubcategories(filterFn);
    else if (type === 'master_skills') setSkills(filterFn);
    else setCategories(filterFn);
    logAction(`Deleted Master Data Item (${type}): ${id}`, 'Master Data');
  };

  // Dedicated Dynamic Blog actions
  const addBlog = async (blogData: Omit<ContentItem, 'id' | 'updatedAt'>): Promise<ContentItem> => {
    const slug = blogData.slug || blogData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const newBlog: ContentItem = {
      ...blogData,
      id: `BLOG-${Date.now().toString().slice(-4)}`,
      slug,
      type: 'Blog',
      author: blogData.author || 'JOBKORO Career Desk',
      authorRole: blogData.authorRole || 'Career Strategist & HR Expert',
      authorAvatar: blogData.authorAvatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
      category: blogData.category || 'Career Advice',
      views: blogData.views || 0,
      status: blogData.status || 'Published',
      readTime: blogData.readTime || '5 min read',
      updatedAt: new Date().toISOString().split('T')[0],
      publishedAt: new Date().toISOString().split('T')[0],
    };

    setContentItems((prev) => [newBlog, ...prev.filter((c) => c.id !== newBlog.id && c.slug !== newBlog.slug)]);
    logAction(`Published New Blog Article: ${newBlog.title}`, 'Content');

    try {
      const apiPayload = {
        title: newBlog.title,
        slug: newBlog.slug,
        category: newBlog.category,
        author: newBlog.author,
        author_role: newBlog.authorRole,
        author_avatar: newBlog.authorAvatar,
        summary: newBlog.summary,
        content: newBlog.content,
        image: newBlog.image,
        tags: newBlog.tags,
        read_time: newBlog.readTime,
        status: newBlog.status,
        is_featured: newBlog.isFeatured,
      };
      const res: any = await api.createBlog(apiPayload);
      if (res?.data) {
        const created = mapBlogFromApi(res.data);
        setContentItems((prev) => [created, ...prev.filter((c) => c.id !== newBlog.id && c.id !== created.id)]);
        return created;
      }
    } catch (err) {
      console.warn('[DataContext] Backend API blog creation failed, saved locally:', err);
    }

    return newBlog;
  };

  const updateBlog = async (id: string, updatedFields: Partial<ContentItem>) => {
    setContentItems((prev) =>
      prev.map((c) =>
        c.id === id || c.slug === id
          ? { ...c, ...updatedFields, updatedAt: new Date().toISOString().split('T')[0] }
          : c
      )
    );
    logAction(`Updated Blog Article: ${id}`, 'Content');

    try {
      const cleanId = id.replace(/^BLOG-/, '');
      const apiPayload: any = { ...updatedFields };
      if (updatedFields.authorRole !== undefined) apiPayload.author_role = updatedFields.authorRole;
      if (updatedFields.authorAvatar !== undefined) apiPayload.author_avatar = updatedFields.authorAvatar;
      if (updatedFields.readTime !== undefined) apiPayload.read_time = updatedFields.readTime;
      if (updatedFields.isFeatured !== undefined) apiPayload.is_featured = updatedFields.isFeatured;
      await api.updateBlog(cleanId, apiPayload);
    } catch (err) {
      console.warn('[DataContext] Backend API blog update failed, saved locally:', err);
    }
  };

  const deleteBlog = async (id: string) => {
    setContentItems((prev) => prev.filter((c) => c.id !== id && c.slug !== id));
    logAction(`Deleted Blog Article: ${id}`, 'Content');

    try {
      const cleanId = id.replace(/^BLOG-/, '');
      await api.deleteBlog(cleanId);
    } catch (err) {
      console.warn('[DataContext] Backend API blog delete failed, removed locally:', err);
    }
  };

  const incrementBlogViews = (idOrSlug: string) => {
    setContentItems((prev) =>
      prev.map((c) => {
        if (c.id === idOrSlug || c.slug === idOrSlug) {
          return { ...c, views: (c.views || 0) + 1 };
        }
        return c;
      })
    );

    const cleanId = idOrSlug.replace(/^BLOG-/, '');
    api.getBlog(cleanId).catch(() => {});
  };

  const uploadBlogImage = async (file: File) => {
    try {
      const res = await api.uploadBlogImage(file);
      return res;
    } catch (err) {
      console.error('[DataContext] Failed to upload blog image:', err);
      throw err;
    }
  };

  // Content Handlers
  const addContentItem = (itemData: Omit<ContentItem, 'id' | 'updatedAt'>) => {
    if (itemData.type === 'Blog') {
      addBlog(itemData);
      return;
    }
    const newItem: ContentItem = {
      ...itemData,
      id: `CNT-${Date.now().toString().slice(-3)}`,
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setContentItems((prev) => [newItem, ...prev]);
    logAction(`Added Content Item: ${newItem.title}`, 'Content');
    api.createContent(itemData.type.toLowerCase(), newItem).catch(() => {});
  };

  const updateContentItem = (id: string, updatedFields: Partial<ContentItem>) => {
    if (updatedFields.type === 'Blog' || id.startsWith('BLOG-')) {
      updateBlog(id, updatedFields);
      return;
    }
    setContentItems((prev) => prev.map((c) => (c.id === id ? { ...c, ...updatedFields } : c)));
    logAction(`Updated Content Item ${id}`, 'Content');
    api.updateContent(updatedFields.type?.toLowerCase() || 'page', id, updatedFields).catch(() => {});
  };

  const deleteContentItem = (id: string) => {
    const item = contentItems.find((c) => c.id === id);
    if (item?.type === 'Blog' || id.startsWith('BLOG-')) {
      deleteBlog(id);
      return;
    }
    setContentItems((prev) => prev.filter((c) => c.id !== id));
    logAction(`Deleted Content Item: ${id}`, 'Content');
    api.deleteContent(item?.type?.toLowerCase() || 'page', id).catch(() => {});
  };

  // Plan & Payment Handlers
  const addPlan = (planData: Omit<PlanItem, 'id' | 'activeSubscribers'>) => {
    const newPlan: PlanItem = {
      ...planData,
      id: `PLN-${Date.now().toString().slice(-3)}`,
      activeSubscribers: 0,
    };
    setPlans((prev) => [...prev, newPlan]);
    logAction(`Created Subscription Pricing Plan: ${newPlan.name}`, 'Payments');
  };

  const updatePlan = (id: string, updatedFields: Partial<PlanItem>) => {
    setPlans((prev) => prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p)));
    logAction(`Updated Pricing Plan: ${id}`, 'Payments');
  };

  const deletePlan = (id: string) => {
    setPlans((prev) => prev.filter((p) => p.id !== id));
    logAction(`Deleted Pricing Plan: ${id}`, 'Payments');
  };

  const processRefund = (id: string) => {
    setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, status: 'Refunded' } : p)));
    logAction(`Processed Payment Refund for Transaction: ${id}`, 'Payments');
  };

  // Communication & Contact Messages
  const submitContactMessage = (msg: { senderName: string; senderEmail: string; subject: string; message: string }) => {
    const newMsg: MessageItem = {
      id: `MSG-${Date.now().toString().slice(-3)}`,
      senderName: msg.senderName,
      senderEmail: msg.senderEmail,
      subject: msg.subject,
      message: msg.message,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'Unread',
    };
    setMessages((prev) => [newMsg, ...prev]);
    logAction(`Received Contact Support inquiry from ${msg.senderEmail}`, 'Communication');
  };

  const replyMessage = (id: string, replyText: string) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, status: 'Replied' } : m)));
    logAction(`Replied to Support Contact Ticket ${id}: ${replyText.substring(0, 30)}...`, 'Communication');
  };

  const addAdminUser = (adminData: Omit<AdminUserItem, 'id' | 'lastActive'>) => {
    const newAdmin: AdminUserItem = {
      ...adminData,
      id: `ADM-${Date.now().toString().slice(-2)}`,
      lastActive: 'Just Now',
    };
    setAdminUsers((prev) => [...prev, newAdmin]);
    logAction(`Added Admin Staff Account: ${newAdmin.name}`, 'Administration');
  };

  const updateAdminUser = (id: string, updatedFields: Partial<AdminUserItem>) => {
    setAdminUsers((prev) => prev.map((a) => (a.id === id ? { ...a, ...updatedFields } : a)));
    logAction(`Updated Admin Staff Account: ${id}`, 'Administration');
  };

  const deleteAdminUser = (id: string) => {
    setAdminUsers((prev) => prev.filter((a) => a.id !== id));
    logAction(`Deleted Admin Staff Account: ${id}`, 'Administration');
  };

  return (
    <DataContext.Provider
      value={{
        users,
        companies,
        companyReviews,
        jobs,
        applications,
        categories,
        subcategories,
        skills,
        contentItems,
        payments,
        plans,
        messages,
        adminUsers,
        activityLogs,
        addUser,
        updateUser,
        deleteUser,
        toggleUserBlockStatus,
        addCompany,
        updateCompany,
        deleteCompany,
        verifyCompanyDocs,
        addJob,
        updateJob,
        deleteJob,
        approveJob,
        rejectJob,
        boostJob,
        renewJob,
        applicationCounts,
        applicationsLoading,
        fetchApplications,
        fetchApplicationCounts,
        addApplication,
        updateApplication,
        deleteApplication,
        uploadResume,
        applyToJob,
        updateApplicationStatus,
        addMasterItem,
        updateMasterItem,
        deleteMasterItem,
        addContentItem,
        updateContentItem,
        deleteContentItem,
        blogs: contentItems.filter((c) => c.type === 'Blog'),
        addBlog,
        updateBlog,
        deleteBlog,
        incrementBlogViews,
        fetchBlogs,
        uploadBlogImage,
        addPlan,
        updatePlan,
        deletePlan,
        processRefund,
        addAdminUser,
        updateAdminUser,
        deleteAdminUser,
        submitContactMessage,
        replyMessage,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

