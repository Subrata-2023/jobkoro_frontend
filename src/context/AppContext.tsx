/* oxlint-disable react/only-export-components */
import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { ThemeMode, PortalMode, PublicPage, PublicJobFilter, UserItem, AdminUserItem } from '../types';

export interface NavigationState {
  activeModule: string;
  activeSubModule: string;
}

interface AppContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  portalMode: PortalMode;
  setPortalMode: (mode: PortalMode) => void;
  publicPage: PublicPage;
  setPublicPage: (page: PublicPage) => void;
  selectedJobId: string | null;
  setSelectedJobId: (id: string | null) => void;
  publicFilter: PublicJobFilter;
  setPublicFilter: React.Dispatch<React.SetStateAction<PublicJobFilter>>;
  resetPublicFilter: () => void;
  navigation: NavigationState;
  setNavigation: (nav: NavigationState) => void;
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedModalItem: any | null;
  setSelectedModalItem: (item: any | null) => void;
  modalType: string | null;
  setModalType: (type: string | null) => void;
  
  // User Session
  currentUser: UserItem | null;
  setCurrentUser: (user: UserItem | null) => void;
  adminUser: AdminUserItem | null;
  setAdminUser: (admin: AdminUserItem | null) => void;
  savedJobIds: string[];
  toggleSaveJob: (jobId: string) => void;
  
  // Auth modal
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  authModalRole: 'job_seeker' | 'employer' | 'admin';
  setAuthModalRole: (role: 'job_seeker' | 'employer' | 'admin') => void;
  
  // Toast notifications
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const defaultFilter: PublicJobFilter = {
  keyword: '',
  location: '',
  category: 'All industries',
  workMode: 'All',
  type: 'All',
  experience: 'Any',
  salaryRange: 'Any',
  datePosted: 'Any time',
  sortBy: 'Newest first',
  remoteOnly: false,
  minSalary: 0,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [portalMode, setPortalModeState] = useState<PortalMode>(() => {
    return (localStorage.getItem('jobkoro_portal_mode') as PortalMode) || 'public';
  });
  const [publicPage, setPublicPageState] = useState<PublicPage>('home');
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [publicFilter, setPublicFilter] = useState<PublicJobFilter>(defaultFilter);
  const [navigation, setNavigation] = useState<NavigationState>({
    activeModule: 'dashboard',
    activeSubModule: 'dashboard',
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedModalItem, setSelectedModalItem] = useState<any | null>(null);
  const [modalType, setModalType] = useState<string | null>(null);

  // User session state with initial realistic candidates & employer
  const [currentUser, setCurrentUser] = useState<UserItem | null>(() => {
    const saved = localStorage.getItem('jobkoro_current_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    // Default logged candidate for demo convenience
    return {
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
      headline: 'Senior React & Full Stack Engineer | 4+ Yrs Exp',
      bio: 'Passionate Web Application developer building scalable cloud software. Proficient in React, TypeScript, Node.js, and PostgreSQL.',
      skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'GraphQL'],
      experienceYears: 4,
      preferredLocations: ['Bengaluru', 'Remote', 'Kolkata', 'Mumbai'],
      expectedSalary: '₹14,00,000 - ₹18,00,000 / yr',
      resumeUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      education: [
        { degree: 'B.Tech in Computer Science', institution: 'IIT Kharagpur', start_year: 2018, end_year: 2022, grade: '8.9 CGPA' }
      ],
      experience: [
        { company_name: 'InnoTech Solutions', job_title: 'Full Stack Developer', start_date: '2022-06', is_current: true, description: 'Developing microservices and responsive dashboards.' }
      ]
    };
  });

  const [adminUser, setAdminUser] = useState<AdminUserItem | null>(() => {
    const saved = localStorage.getItem('jobkoro_admin_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && (parsed.role === 'Super Admin' || parsed.role === 'Admin')) {
          return parsed;
        }
      } catch (e) {
        console.error(e);
      }
    }
    // Super Admin must login to access the admin control panel
    return null;
  });

  const [savedJobIds, setSavedJobIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('jobkoro_saved_jobs');
    return saved ? JSON.parse(saved) : ['JOB-401', 'JOB-402'];
  });

  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authModalRole, setAuthModalRole] = useState<'job_seeker' | 'employer' | 'admin'>('job_seeker');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('jobkoro_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('jobkoro_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    if (adminUser) {
      localStorage.setItem('jobkoro_admin_user', JSON.stringify(adminUser));
    } else {
      localStorage.removeItem('jobkoro_admin_user');
    }
  }, [adminUser]);

  useEffect(() => {
    localStorage.setItem('jobkoro_saved_jobs', JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  // Sync state to HTML5 Path Slugs (e.g. / for home, /jobs for find jobs)
  useEffect(() => {
    let targetPath = '/';
    if (portalMode === 'admin') {
      targetPath = `/admin/${navigation.activeModule}`;
    } else {
      switch (publicPage) {
        case 'jobs':
          targetPath = '/jobs';
          break;
        case 'job_detail':
          targetPath = selectedJobId ? `/job/${selectedJobId.toLowerCase()}` : '/jobs';
          break;
        case 'about':
          targetPath = '/about';
          break;
        case 'contact':
          targetPath = '/contact';
          break;
        case 'career_advice':
          targetPath = '/career-advice';
          break;
        case 'privacy':
          targetPath = '/privacy-policy';
          break;
        case 'terms':
          targetPath = '/terms-of-service';
          break;
        case 'faq':
          targetPath = '/faq';
          break;
        case 'candidate_dashboard':
          targetPath = '/candidate-dashboard';
          break;
        case 'employer_dashboard':
          targetPath = '/employer-dashboard';
          break;
        case 'companies':
          targetPath = '/companies';
          break;
        case 'home':
        default:
          targetPath = '/';
          break;
      }
    }

    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
  }, [portalMode, publicPage, selectedJobId, navigation.activeModule]);

  // Sync state from URL on initial load and browser back/forward (popstate)
  useEffect(() => {
    const handleUrlSync = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;

      // Convert legacy hash format (#/jobs) if entered manually
      if (hash && hash.startsWith('#/')) {
        const hashPath = hash.replace('#', '');
        window.history.replaceState(null, '', hashPath);
        syncFromPath(hashPath);
        return;
      }

      syncFromPath(path);
    };

    const syncFromPath = (path: string) => {
      const cleanPath = path.endsWith('/') && path.length > 1 ? path.slice(0, -1) : path;

      if (!cleanPath || cleanPath === '/' || cleanPath === '/home') {
        setPortalModeState('public');
        setPublicPageState('home');
      } else if (cleanPath.startsWith('/admin')) {
        const parts = cleanPath.split('/');
        const mod = parts[2] || 'dashboard';
        setPortalModeState('admin');
        setNavigation({ activeModule: mod, activeSubModule: mod });
      } else if (cleanPath === '/jobs') {
        setPortalModeState('public');
        setPublicPageState('jobs');
      } else if (cleanPath.startsWith('/job/')) {
        const idOrSlug = cleanPath.replace('/job/', '').toUpperCase();
        setPortalModeState('public');
        setPublicPageState('job_detail');
        setSelectedJobId(idOrSlug);
      } else if (cleanPath === '/about') {
        setPortalModeState('public');
        setPublicPageState('about');
      } else if (cleanPath === '/contact') {
        setPortalModeState('public');
        setPublicPageState('contact');
      } else if (cleanPath === '/career-advice') {
        setPortalModeState('public');
        setPublicPageState('career_advice');
      } else if (cleanPath === '/privacy-policy') {
        setPortalModeState('public');
        setPublicPageState('privacy');
      } else if (cleanPath === '/terms-of-service') {
        setPortalModeState('public');
        setPublicPageState('terms');
      } else if (cleanPath === '/faq') {
        setPortalModeState('public');
        setPublicPageState('faq');
      } else if (cleanPath === '/candidate-dashboard') {
        setPortalModeState('public');
        setPublicPageState('candidate_dashboard');
      } else if (cleanPath === '/employer-dashboard') {
        setPortalModeState('public');
        setPublicPageState('employer_dashboard');
      } else if (cleanPath === '/companies') {
        setPortalModeState('public');
        setPublicPageState('companies');
      }
    };

    handleUrlSync();
    window.addEventListener('popstate', handleUrlSync);
    window.addEventListener('hashchange', handleUrlSync);
    return () => {
      window.removeEventListener('popstate', handleUrlSync);
      window.removeEventListener('hashchange', handleUrlSync);
    };
  }, []);

  const setPortalMode = (mode: PortalMode) => {
    setPortalModeState(mode);
    localStorage.setItem('jobkoro_portal_mode', mode);
  };

  const setPublicPage = (page: PublicPage) => {
    setPublicPageState(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetPublicFilter = () => {
    setPublicFilter(defaultFilter);
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const toggleSidebar = () => {
    setSidebarCollapsed((prev) => !prev);
  };

  const toggleSaveJob = (jobId: string) => {
    setSavedJobIds((prev) => {
      if (prev.includes(jobId)) {
        showToast('Job removed from saved list');
        return prev.filter((id) => id !== jobId);
      } else {
        showToast('Job saved to your candidate profile!');
        return [...prev, jobId];
      }
    });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3500);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        portalMode,
        setPortalMode,
        publicPage,
        setPublicPage,
        selectedJobId,
        setSelectedJobId,
        publicFilter,
        setPublicFilter,
        resetPublicFilter,
        navigation,
        setNavigation,
        sidebarCollapsed,
        toggleSidebar,
        searchQuery,
        setSearchQuery,
        selectedModalItem,
        setSelectedModalItem,
        modalType,
        setModalType,
        currentUser,
        setCurrentUser,
        adminUser,
        setAdminUser,
        savedJobIds,
        toggleSaveJob,
        authModalOpen,
        setAuthModalOpen,
        authModalRole,
        setAuthModalRole,
        toastMessage,
        showToast,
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

