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
  selectedBlogSlug: string | null;
  setSelectedBlogSlug: (slug: string | null) => void;
  navigateToBlog: (slugOrId: string) => void;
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
  
  // Password change modal
  changePasswordModalOpen: boolean;
  setChangePasswordModalOpen: (open: boolean) => void;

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

interface ParsedRoute {
  portalMode: PortalMode;
  publicPage: PublicPage;
  selectedJobId: string | null;
  selectedBlogSlug: string | null;
  adminModule: string;
}

export const parseRouteFromUrl = (): ParsedRoute => {
  if (typeof window === 'undefined') {
    return { portalMode: 'public', publicPage: 'home', selectedJobId: null, selectedBlogSlug: null, adminModule: 'dashboard' };
  }

  let path = window.location.pathname || '/';
  const hash = window.location.hash;

  if (hash && hash.startsWith('#/')) {
    path = hash.replace('#', '');
  }

  const cleanPath = path.endsWith('/') && path.length > 1 ? path.slice(0, -1) : path;
  const lowerPath = cleanPath.toLowerCase();

  if (lowerPath.startsWith('/admin')) {
    const parts = cleanPath.split('/');
    const mod = parts[2] || 'dashboard';
    return {
      portalMode: 'admin',
      publicPage: 'home',
      selectedJobId: null,
      selectedBlogSlug: null,
      adminModule: mod,
    };
  }

  if (lowerPath === '/jobs') {
    return { portalMode: 'public', publicPage: 'jobs', selectedJobId: null, selectedBlogSlug: null, adminModule: 'dashboard' };
  }

  if (lowerPath.startsWith('/job/')) {
    const id = cleanPath.replace(/^\/job\//i, '').toUpperCase();
    return { portalMode: 'public', publicPage: 'job_detail', selectedJobId: id, selectedBlogSlug: null, adminModule: 'dashboard' };
  }

  if (lowerPath === '/blogs' || lowerPath === '/career-advice') {
    return { portalMode: 'public', publicPage: 'blogs', selectedJobId: null, selectedBlogSlug: null, adminModule: 'dashboard' };
  }

  if (lowerPath.startsWith('/blog/')) {
    const slug = cleanPath.replace(/^\/blog\//i, '');
    return { portalMode: 'public', publicPage: 'blog_detail', selectedJobId: null, selectedBlogSlug: slug, adminModule: 'dashboard' };
  }

  if (lowerPath === '/about') {
    return { portalMode: 'public', publicPage: 'about', selectedJobId: null, selectedBlogSlug: null, adminModule: 'dashboard' };
  }

  if (lowerPath === '/contact') {
    return { portalMode: 'public', publicPage: 'contact', selectedJobId: null, selectedBlogSlug: null, adminModule: 'dashboard' };
  }

  if (lowerPath === '/privacy-policy' || lowerPath === '/privacy') {
    return { portalMode: 'public', publicPage: 'privacy', selectedJobId: null, selectedBlogSlug: null, adminModule: 'dashboard' };
  }

  if (lowerPath === '/terms-of-service' || lowerPath === '/terms') {
    return { portalMode: 'public', publicPage: 'terms', selectedJobId: null, selectedBlogSlug: null, adminModule: 'dashboard' };
  }

  if (lowerPath === '/faq') {
    return { portalMode: 'public', publicPage: 'faq', selectedJobId: null, selectedBlogSlug: null, adminModule: 'dashboard' };
  }

  if (lowerPath === '/candidate-dashboard') {
    return { portalMode: 'public', publicPage: 'candidate_dashboard', selectedJobId: null, selectedBlogSlug: null, adminModule: 'dashboard' };
  }

  if (lowerPath === '/employer-dashboard') {
    return { portalMode: 'public', publicPage: 'employer_dashboard', selectedJobId: null, selectedBlogSlug: null, adminModule: 'dashboard' };
  }

  if (lowerPath === '/companies') {
    return { portalMode: 'public', publicPage: 'companies', selectedJobId: null, selectedBlogSlug: null, adminModule: 'dashboard' };
  }

  return { portalMode: 'public', publicPage: 'home', selectedJobId: null, selectedBlogSlug: null, adminModule: 'dashboard' };
};

const getPathFromState = (
  mode: PortalMode,
  page: PublicPage,
  jobId: string | null,
  blogSlug: string | null,
  activeModule: string
): string => {
  if (mode === 'admin') {
    return `/admin/${activeModule || 'dashboard'}`;
  }
  switch (page) {
    case 'jobs':
      return '/jobs';
    case 'job_detail':
      return jobId ? `/job/${jobId.toLowerCase()}` : '/jobs';
    case 'blogs':
      return '/blogs';
    case 'career_advice':
      return '/career-advice';
    case 'blog_detail':
      return blogSlug ? `/blog/${blogSlug.toLowerCase()}` : '/blogs';
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
    case 'privacy':
      return '/privacy-policy';
    case 'terms':
      return '/terms-of-service';
    case 'faq':
      return '/faq';
    case 'candidate_dashboard':
      return '/candidate-dashboard';
    case 'employer_dashboard':
      return '/employer-dashboard';
    case 'companies':
      return '/companies';
    case 'home':
    default:
      return '/';
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const initialRoute = React.useMemo(() => parseRouteFromUrl(), []);

  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [portalMode, setPortalModeState] = useState<PortalMode>(initialRoute.portalMode);
  const [publicPage, setPublicPageState] = useState<PublicPage>(initialRoute.publicPage);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(initialRoute.selectedJobId);
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string | null>(initialRoute.selectedBlogSlug);
  const [publicFilter, setPublicFilter] = useState<PublicJobFilter>(defaultFilter);
  const [navigation, setNavigation] = useState<NavigationState>({
    activeModule: initialRoute.adminModule || 'dashboard',
    activeSubModule: initialRoute.adminModule || 'dashboard',
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedModalItem, setSelectedModalItem] = useState<any | null>(null);
  const [modalType, setModalType] = useState<string | null>(null);

  // User session state: no default user logged in
  const [currentUser, setCurrentUser] = useState<UserItem | null>(() => {
    const saved = localStorage.getItem('jobkoro_current_user');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Clear default demo user from previous sessions if not explicitly logged in
        if (parsed?.id === 'USR-101' && parsed?.email === 'aarav.sharma@example.com' && !sessionStorage.getItem('jobkoro_explicit_login')) {
          localStorage.removeItem('jobkoro_current_user');
          return null;
        }
        return parsed;
      } catch (e) {
        console.error(e);
      }
    }
    return null;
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
    return saved ? JSON.parse(saved) : [];
  });

  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [authModalRole, setAuthModalRole] = useState<'job_seeker' | 'employer' | 'admin'>('job_seeker');
  const [changePasswordModalOpen, setChangePasswordModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('jobkoro_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('jobkoro_current_user');
      sessionStorage.removeItem('jobkoro_explicit_login');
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

  const isFirstRender = React.useRef(true);

  // Sync state to HTML5 Path Slugs
  useEffect(() => {
    const targetPath = getPathFromState(portalMode, publicPage, selectedJobId, selectedBlogSlug, navigation.activeModule);

    // On initial mount, preserve current browser URL and do not overwrite history
    if (isFirstRender.current) {
      isFirstRender.current = false;
      if (window.location.hash && window.location.hash.startsWith('#/')) {
        window.history.replaceState(null, '', targetPath);
      }
      return;
    }

    if (window.location.pathname.toLowerCase() !== targetPath.toLowerCase()) {
      window.history.pushState(null, '', targetPath);
    }
  }, [portalMode, publicPage, selectedJobId, selectedBlogSlug, navigation.activeModule]);

  // Sync state from URL on browser back/forward (popstate and hashchange)
  useEffect(() => {
    const handleUrlSync = () => {
      const route = parseRouteFromUrl();
      setPortalModeState(route.portalMode);
      setPublicPageState(route.publicPage);
      setSelectedJobId(route.selectedJobId);
      setSelectedBlogSlug(route.selectedBlogSlug);
      setNavigation({
        activeModule: route.adminModule || 'dashboard',
        activeSubModule: route.adminModule || 'dashboard',
      });
    };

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
    setPortalModeState('public');
    localStorage.setItem('jobkoro_portal_mode', 'public');
    setPublicPageState(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBlog = (slugOrId: string) => {
    setSelectedBlogSlug(slugOrId);
    setPortalModeState('public');
    localStorage.setItem('jobkoro_portal_mode', 'public');
    setPublicPageState('blog_detail');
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
        selectedBlogSlug,
        setSelectedBlogSlug,
        navigateToBlog,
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
        changePasswordModalOpen,
        setChangePasswordModalOpen,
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

