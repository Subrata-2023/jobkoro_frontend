import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { DataProvider } from './context/DataContext';

// Layout Components
import { PortalBar } from './public/PortalBar';
import { PublicHeader } from './public/PublicHeader';
import { PublicFooter } from './public/PublicFooter';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { ModalHandler } from './components/layout/ModalHandler';
import { AuthModal } from './public/AuthModal';
import { ChangePasswordModal } from './public/ChangePasswordModal';
import { AdminLoginGuard } from './public/AdminLoginGuard';
import { ToastNotification } from './public/ToastNotification';

// Public Portal Views
import { PublicHomeView } from './public/PublicHomeView';
import { PublicJobSearchView } from './public/PublicJobSearchView';
import { PublicJobDetailView } from './public/PublicJobDetailView';
import { CandidateDashboardView } from './public/CandidateDashboardView';
import { EmployerDashboardView } from './public/EmployerDashboardView';
import { PublicAboutView } from './public/PublicAboutView';
import { PublicContactView } from './public/PublicContactView';
import { PublicCareerAdviceView } from './public/PublicCareerAdviceView';
import { PublicBlogDetailView } from './public/PublicBlogDetailView';
import { PublicPrivacyTermsView } from './public/PublicPrivacyTermsView';
import { PublicFAQView } from './public/PublicFAQView';

// Admin Module Views
import { DashboardView } from './modules/dashboard/DashboardView';
import { UsersModule } from './modules/users/UsersModule';
import { EmployersModule } from './modules/employers/EmployersModule';
import { JobsModule } from './modules/jobs/JobsModule';
import { ApplicationsModule } from './modules/applications/ApplicationsModule';
import { MasterDataModule } from './modules/masterData/MasterDataModule';
import { ContentModule } from './modules/content/ContentModule';
import { PaymentsModule } from './modules/payments/PaymentsModule';
import { ReportsModule } from './modules/reports/ReportsModule';
import { CommunicationModule } from './modules/communication/CommunicationModule';
import { AdministrationModule } from './modules/administration/AdministrationModule';

const MainLayout: React.FC = () => {
  const {
    portalMode,
    publicPage,
    navigation,
    sidebarCollapsed,
    theme,
    adminUser,
  } = useApp();

  const renderPublicPage = () => {
    switch (publicPage) {
      case 'jobs':
        return <PublicJobSearchView />;
      case 'job_detail':
        return <PublicJobDetailView />;
      case 'candidate_dashboard':
        return <CandidateDashboardView />;
      case 'employer_dashboard':
        return <EmployerDashboardView />;
      case 'about':
        return <PublicAboutView />;
      case 'contact':
        return <PublicContactView />;
      case 'blogs':
      case 'career_advice':
        return <PublicCareerAdviceView />;
      case 'blog_detail':
        return <PublicBlogDetailView />;
      case 'privacy':
      case 'terms':
        return <PublicPrivacyTermsView />;
      case 'faq':
        return <PublicFAQView />;
      case 'home':
      default:
        return <PublicHomeView />;
    }
  };

  const renderAdminModule = () => {
    switch (navigation.activeModule) {
      case 'users':
        return <UsersModule />;
      case 'employers':
        return <EmployersModule />;
      case 'jobs':
        return <JobsModule />;
      case 'applications':
        return <ApplicationsModule />;
      case 'master':
        return <MasterDataModule />;
      case 'content':
        return <ContentModule />;
      case 'payments':
        return <PaymentsModule />;
      case 'reports':
        return <ReportsModule />;
      case 'communication':
        return <CommunicationModule />;
      case 'administration':
        return <AdministrationModule />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${theme === 'dark' ? 'bg-[#0B192C] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Global Portal Top Bar */}
      <PortalBar />

      {portalMode === 'public' ? (
        /* PUBLIC RECRUITMENT PORTAL VIEW FOR JOBKORO.COM (WHITE BODY MODE) */
        <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 selection:bg-orange-500 selection:text-white">
          <PublicHeader />
          <main className="flex-1 w-full">
            {renderPublicPage()}
          </main>
          <PublicFooter />
        </div>
      ) : (adminUser && adminUser.role === 'Super Admin') ? (
        /* SECURE ADMIN CONTROL PANEL VIEW - AUTHORIZED SUPER ADMIN ONLY */
        <div className="flex min-h-screen">
          {/* Admin Sidebar */}
          <Sidebar />

          {/* Admin Main Content */}
          <div className={`flex-1 transition-all duration-300 flex flex-col min-h-screen ${sidebarCollapsed ? 'pl-20' : 'pl-72'}`}>
            <Header />
            <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto space-y-6">
              {renderAdminModule()}
            </main>
          </div>

          <ModalHandler />
        </div>
      ) : (
        /* UNAUTHORIZED ADMIN ACCESS GUARD SCREEN - SUPER ADMIN LOGIN REQUIRED */
        <AdminLoginGuard />
      )}

      {/* Auth Modal, Change Password Modal & Notification Toast */}
      <AuthModal />
      <ChangePasswordModal />
      <ToastNotification />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <DataProvider>
        <MainLayout />
      </DataProvider>
    </AppProvider>
  );
}
