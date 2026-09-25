# JOBKORO.com — Frontend & Super Admin Portal

**JOBKORO.com** (*"Job Khojo, Career Banao"*) is India's next-generation recruitment portal and management control system.

The `admin` folder contains the unified, modern Single Page Application (SPA) built with **React 19**, **TypeScript**, **Vite 6**, and **Tailwind CSS 4**. It includes both the **Public Job Seeker / Employer Marketplace** and the **Super Admin Control Center**.

---

## Clean Project Folder Structure

```
f:/kormosathi/admin/
├── public/                     # Static assets served at root
│   ├── logo.png                # Official JOBKORO site logo & favicon
│   └── favicon.ico             # Site icon
│
├── src/
│   ├── assets/                 # Vector illustrations & static graphics
│   │   ├── hero.png            # Hero visual assets
│   │   └── vite.svg
│   │
│   ├── components/             # Reusable UI components
│   │   ├── common/             # Generic atomic UI elements
│   │   │   ├── Badge.tsx       # Dynamic status & filter badges
│   │   │   ├── DataTable.tsx   # Pagination, sorting & tabular viewer
│   │   │   └── StatCard.tsx    # KPI dashboard metric widgets
│   │   │
│   │   └── layout/             # Admin portal shell components
│   │       ├── Header.tsx      # Admin header with notifications & Super Admin profile/logout
│   │       ├── Sidebar.tsx     # Admin sidebar with live database counters & logo
│   │       └── ModalHandler.tsx# Modals for user, company, and job actions
│   │
│   ├── context/                # Global State Management
│   │   ├── AppContext.tsx      # Route slug sync, auth state, portal modes, and notifications
│   │   └── DataContext.tsx     # Live data store connected to Laravel REST API
│   │
│   ├── data/                   # Fallback data & analytics series
│   │   └── mockData.ts         # Visual analytics chart series & defaults
│   │
│   ├── modules/                # Admin Control Panel Modules (Super Admin Only)
│   │   ├── administration/     # AdministrationModule.tsx (Staff roles, activity logs)
│   │   ├── applications/       # ApplicationsModule.tsx (Job application tracking)
│   │   ├── communication/      # CommunicationModule.tsx (SMS/Email messaging)
│   │   ├── content/            # ContentModule.tsx (Blog, announcements, banners)
│   │   ├── dashboard/          # DashboardView.tsx (Live KPI metrics, charts)
│   │   ├── employers/          # EmployersModule.tsx (Company verification, reviews)
│   │   ├── jobs/               # JobsModule.tsx (Job moderation, approval, expiry)
│   │   ├── masterData/         # MasterDataModule.tsx (Categories, skills, industries)
│   │   ├── payments/           # PaymentsModule.tsx (Subscription plans, Razorpay)
│   │   ├── reports/            # ReportsModule.tsx (Analytics & export)
│   │   └── users/              # UsersModule.tsx (Job seekers, employers, recruiters)
│   │
│   ├── public/                 # Public Marketplace Views (JOBKORO.com)
│   │   ├── AdminLoginGuard.tsx # Super Admin login barrier & authentication guard
│   │   ├── AuthModal.tsx       # Multi-role authentication modal (Job Seeker / Employer / Super Admin)
│   │   ├── CandidateDashboardView.tsx # Candidate profile, resume & applications
│   │   ├── EmployerDashboardView.tsx  # Employer applicant pipeline & post jobs
│   │   ├── PortalBar.tsx       # Top portal switcher (Public Marketplace ↔ Admin Hub)
│   │   ├── PublicAboutView.tsx # About Us company story
│   │   ├── PublicCareerAdviceView.tsx # Career blog & tips
│   │   ├── PublicContactView.tsx      # Contact form & helpline details
│   │   ├── PublicFAQView.tsx          # Frequently Asked Questions
│   │   ├── PublicFooter.tsx           # Footer with official JOBKORO logo & city links
│   │   ├── PublicHeader.tsx           # Navigation bar with search, saved jobs & login
│   │   ├── PublicHomeView.tsx         # Hero section, categories, top employers
│   │   ├── PublicJobDetailView.tsx    # Single job detail view with instant apply
│   │   ├── PublicJobSearchView.tsx    # Dynamic multi-facet job search & filters
│   │   ├── PublicPrivacyTermsView.tsx # Terms & Privacy policies
│   │   └── ToastNotification.tsx      # Global alert popup toast
│   │
│   ├── services/               # Network & Backend Communication
│   │   └── api.ts              # Fetch client communicating with Laravel backend (http://localhost:8000/api)
│   │
│   ├── types/                  # TypeScript Data Models & Contract Interfaces
│   │   └── index.ts            # UserItem, JobItem, CompanyItem, MasterData, etc.
│   │
│   ├── utils/                  # Shared Utility Functions
│   │   └── slugify.ts          # URL slug formatting & string sanitation
│   │
│   ├── App.tsx                 # Root router & layout switcher
│   ├── main.tsx                # React DOM entrypoint
│   └── index.css               # Design tokens, fonts, and Tailwind styles
│
├── index.html                  # HTML entrypoint with metadata & favicon
├── package.json                # Project dependencies and NPM scripts
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite configuration with React & Tailwind plugins
```

---

## Available Scripts

In the `admin` root directory:

- `npm run dev`: Starts the local development server at `http://localhost:5173/`
- `npm run build`: Compiles TypeScript with `tsc -b` and builds production bundle
- `npm run preview`: Locally previews the production build
- `npm run lint`: Runs fast code linting via Oxlint

---

## Authentication & Security Flow

- **Public Access**: Visitors can search jobs, view companies, apply to positions, and browse categories without logging in.
- **Candidate/Employer**: Can authenticate via the multi-role login dialog.
- **Super Admin Protection**: The Admin Control Panel (`/admin/*`) is strictly guarded. Unauthenticated access displays the **Super Admin Control Center Login Guard**. Only users with the `Super Admin` role can access the sidebar and manage database records.
