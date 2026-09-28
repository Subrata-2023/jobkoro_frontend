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
    return local ? JSON.parse(local) : [];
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
  }, []);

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

  // Content Handlers
  const addContentItem = (itemData: Omit<ContentItem, 'id' | 'updatedAt'>) => {
    const newItem: ContentItem = {
      ...itemData,
      id: `CNT-${Date.now().toString().slice(-3)}`,
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setContentItems((prev) => [newItem, ...prev]);
    logAction(`Added Content Item: ${newItem.title}`, 'Content');
  };

  const updateContentItem = (id: string, updatedFields: Partial<ContentItem>) => {
    setContentItems((prev) => prev.map((c) => (c.id === id ? { ...c, ...updatedFields } : c)));
    logAction(`Updated Content Item ${id}`, 'Content');
  };

  const deleteContentItem = (id: string) => {
    setContentItems((prev) => prev.filter((c) => c.id !== id));
    logAction(`Deleted Content Item: ${id}`, 'Content');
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

