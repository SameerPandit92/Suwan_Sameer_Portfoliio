export interface SystemLayer {
  id: string;
  label: string;
  sublabel: string;
  summary: string;
  technologies: string[];
}

export interface ProjectCaseStudy {
  id: 'ats' | 'scm' | 'erp' | 'integrations';
  index: string;
  title: string;
  company: string;
  period: string;
  architecture: string;
  summary: string;
  scope: string;
  highlights: string[];
  integrations: string[];
  stack: string[];
  diagramType?: 'ats' | 'scm' | 'erp';
  diagramLayers?: SystemLayer[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  focus: string;
  period: string;
  responsibilities: string[];
  keyStack: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
  appliedIn: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  boardOrUniversity: string;
}

export const PROFILE = {
  name: 'Suwan Sameer Tiwari',
  shortName: 'Suwan Sameer Tiwari',
  roleHeadline: '.NET Developer',
  subHeadline: 'C# · ASP.NET Core MVC & Web API · EF Core · SQL Server · Clean Architecture',
  location: 'Noida, India',
  availability: 'Available as an immediate joiner',
  email: 'tiwarisameer656@gmail.com',
  phone: '6393262550',
  phoneDisplay: '+91 63932 62550',
  linkedinUrl: 'https://www.linkedin.com/in/suwan-sameer/',
  linkedinHandle: 'linkedin.com/in/suwan-sameer',
  photoUrl: '/assets/aistudio/Professional_Corporate_Headshot_in_a_Modern_Office__1__a3ea0f23.png',
  cvUrl: '/assets/aistudio/Suwan_Sameer_Tiwari_DotNet_Developer_5cedb747.pdf',
  cvDownloadName: 'Suwan_Sameer_Tiwari_DotNet_Developer.pdf',
  summary:
    '.NET Developer with 4+ years of experience designing, developing and maintaining scalable enterprise applications with C#, ASP.NET Core MVC and Web API, Entity Framework Core and SQL Server. Strong in OOP, SOLID principles and Clean Architecture, database design and optimization, and writing clean, reusable code. Experienced with Git, GitHub, Azure DevOps and CI/CD pipelines, unit and integration testing, debugging and code reviews, with working knowledge of JavaScript, HTML5, CSS3 and Angular.',
  declaration:
    'I hereby declare that all the information furnished above is true to the best of my knowledge.',
};

export const KEY_FACTS = [
  { value: '4+ Years', label: 'Enterprise .NET experience' },
  { value: '3 Platforms', label: 'ATS, Supply Chain & ERP' },
  { value: '.NET 8', label: 'Core MVC, Web API & Angular 18' },
  { value: 'Immediate', label: 'Available to join in Noida' },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'ats',
    index: '01',
    title: 'Applicant Tracking System',
    company: 'Chetu India Pvt. Ltd.',
    period: 'Dec 2024 – Oct 2026',
    architecture: 'Onion Architecture · Multi-Tenant SaaS',
    summary:
      'Modular, multi-tenant Applicant Tracking System engineered with strict organization-level data isolation, role-based access control, automated payroll synchronization, and live route tracking.',
    scope:
      'Designed and maintained core hiring workflows, applicant lifecycle management, payroll automation, and scheduling integrations inside a clean Onion Architecture codebase built for testability and Agile delivery.',
    highlights: [
      'Implemented multi-tenant architecture with strict data isolation and role-based access control across organizations.',
      'Built the Applicant module to streamline hiring workflows and applicant lifecycle management.',
      'Integrated PayChex API into the Payroll module to automate payroll updates and record weekly employee activity.',
      'Integrated Google Maps API for real-time route tracking and stop-assignment logic in the Shipping & Scheduling module.',
      'Applied async/await, caching and query optimization to improve API performance alongside structured logging and exception handling.',
      'Maintained code quality through GitHub pull requests, code reviews, unit and integration testing, and root cause analysis.',
    ],
    integrations: ['Google Maps API', 'PayChex API'],
    stack: [
      'C#',
      'ASP.NET Core',
      'Onion Architecture',
      'Multi-Tenancy',
      'Entity Framework Core',
      'SQL Server',
      'Caching',
      'Structured Logging',
      'Unit & Integration Tests',
    ],
    diagramType: 'ats',
    diagramLayers: [
      {
        id: 'ats-domain',
        label: 'Domain Core',
        sublabel: 'Entities & tenant rules',
        summary:
          'Holds applicant lifecycle entities, organization isolation invariants, payroll records, and scheduling contracts independent of frameworks.',
        technologies: ['C#', 'OOP', 'SOLID Principles'],
      },
      {
        id: 'ats-app',
        label: 'Application Services',
        sublabel: 'Use cases & interfaces',
        summary:
          'Coordinates hiring workflows, async/await orchestration, caching strategies, and repository/service abstractions.',
        technologies: ['ASP.NET Core', 'Dependency Injection', 'async/await'],
      },
      {
        id: 'ats-infra',
        label: 'Infrastructure',
        sublabel: 'Data & external APIs',
        summary:
          'Persists tenant-scoped records via EF Core and SQL Server while integrating PayChex API for payroll and Google Maps API for route tracking.',
        technologies: ['EF Core', 'SQL Server', 'PayChex API', 'Google Maps API'],
      },
      {
        id: 'ats-api',
        label: 'Presentation & API',
        sublabel: 'RBAC, logging & monitoring',
        summary:
          'Exposes secured endpoints with role-based access control, centralized exception handling, and structured logging for production support.',
        technologies: ['RESTful APIs', 'RBAC', 'Structured Logging'],
      },
    ],
  },
  {
    id: 'scm',
    index: '02',
    title: 'Supply Chain Management System',
    company: 'Chetu India Pvt. Ltd.',
    period: 'Jul 2023 – Nov 2024',
    architecture: 'Microservices · .NET Core & Angular 18',
    summary:
      'Greenfield Supply Chain Management platform built from scratch using modular microservices, responsive Angular 18 interfaces, barcode traceability, and dynamic shipping dispatch.',
    scope:
      'Engineered end-to-end order processing, shipping and scheduling modules with ASP.NET Core Web API, Angular 18, SQL Server, and enterprise identity protection supporting 2FA and SSO.',
    highlights: [
      'Built from scratch using Microservices Architecture so modules could be developed, tested and scaled independently.',
      'Developed REST APIs with ASP.NET Core Web API, Entity Framework Core, LINQ and SQL Server for data access.',
      'Built responsive Angular 18 front-end screens for order processing, shipping and scheduling.',
      'Implemented barcode generation and scanning for order processing to improve traceability and inventory accuracy.',
      'Developed the Shipping module covering driver, truck, trailer and address management workflows.',
      'Integrated Google Maps API for route tracking and dynamic stop assignment.',
      'Implemented ASP.NET Identity with policy-based authorization, email/mobile OTP Two-Factor Authentication, and Single Sign-On.',
    ],
    integrations: ['Google Maps API', 'Barcode Generation & Scanning', 'Email/Mobile OTP', 'SSO'],
    stack: [
      '.NET Core',
      'ASP.NET Core Web API',
      'Angular 18',
      'TypeScript',
      'SQL Server',
      'EF Core',
      'LINQ',
      'ASP.NET Identity',
      '2FA & SSO',
    ],
    diagramType: 'scm',
    diagramLayers: [
      {
        id: 'scm-ui',
        label: 'Angular 18 Client',
        sublabel: 'Order, shipping & scheduling UI',
        summary:
          'Responsive front-end workspace consuming ASP.NET Core REST APIs for order processing, barcode scanning, and dispatch screens.',
        technologies: ['Angular 18', 'TypeScript', 'HTML5', 'CSS3'],
      },
      {
        id: 'scm-auth',
        label: 'Identity & Access',
        sublabel: 'ASP.NET Identity · 2FA · SSO',
        summary:
          'Handles authentication, policy-based authorization, email/mobile OTP two-factor checks, and cross-platform Single Sign-On.',
        technologies: ['ASP.NET Identity', '2FA (OTP)', 'SSO'],
      },
      {
        id: 'scm-services',
        label: 'Core Microservices',
        sublabel: 'Orders · Shipping · Barcode',
        summary:
          'Independent service modules structured with SOLID principles and dependency injection for order traceability and fleet management.',
        technologies: ['ASP.NET Core Web API', 'SOLID', 'DI'],
      },
      {
        id: 'scm-data',
        label: 'Data & Routing',
        sublabel: 'SQL Server & Google Maps',
        summary:
          'EF Core and LINQ data persistence backed by SQL Server alongside Google Maps API for live routing and stop assignments.',
        technologies: ['SQL Server', 'EF Core', 'LINQ', 'Google Maps API'],
      },
    ],
  },
  {
    id: 'erp',
    index: '03',
    title: 'Enterprise Resource Planning Suite',
    company: 'Sanchay Tech Pvt. Ltd.',
    period: 'Sep 2021 – Apr 2023',
    architecture: 'Onion Architecture · Repository & Unit of Work',
    summary:
      'Multi-module ERP system spanning Accounts, Warehouse, MRP and Shipping, backed by centralized data access patterns, tuned SQL stored procedures, and scheduled third-party synchronization.',
    scope:
      'Developed and maintained mission-critical ERP modules with strong transaction consistency, reduced query duplication via Generic Repository & Unit of Work, and automated external data sync.',
    highlights: [
      'Developed and maintained ERP modules covering Accounts, Warehouse, MRP and Shipping using Onion Architecture.',
      'Implemented the Generic Repository Pattern to centralize data access, eliminate duplication and improve code reuse.',
      'Applied the Unit of Work Pattern for reliable transaction management and data consistency across repositories.',
      'Wrote stored procedures and optimized SQL queries for high-volume ERP transactions and reporting.',
      'Built a background data-synchronization scheduler that periodically pulled and updated data from third-party APIs and web services.',
    ],
    integrations: ['Third-Party APIs & Web Services', 'Background Sync Scheduler'],
    stack: [
      'C#',
      'ASP.NET MVC / Core',
      'Onion Architecture',
      'Generic Repository',
      'Unit of Work',
      'SQL Server',
      'Stored Procedures',
      'Query Optimization',
    ],
    diagramType: 'erp',
    diagramLayers: [
      {
        id: 'erp-modules',
        label: 'ERP Modules',
        sublabel: 'Accounts · Warehouse · MRP · Shipping',
        summary:
          'Core business domains sharing a consistent architecture for operational workflows and enterprise reporting.',
        technologies: ['Onion Architecture', 'C#', 'ASP.NET'],
      },
      {
        id: 'erp-uow',
        label: 'Unit of Work',
        sublabel: 'Transactional consistency',
        summary:
          'Coordinates commits and rollbacks across multiple repositories so multi-step ERP operations remain atomic.',
        technologies: ['Unit of Work Pattern', 'Transaction Management'],
      },
      {
        id: 'erp-repo',
        label: 'Generic Repository',
        sublabel: 'Centralized data access',
        summary:
          'Eliminates duplicated CRUD logic across ERP domains while keeping queries maintainable and reusable.',
        technologies: ['Generic Repository', 'EF Core', 'ADO.NET'],
      },
      {
        id: 'erp-sync',
        label: 'SQL & Sync Scheduler',
        sublabel: 'Stored procedures & periodic sync',
        summary:
          'Optimized SQL Server stored procedures paired with a background job that pulls and updates external API data.',
        technologies: ['SQL Server', 'Stored Procedures', 'Background Scheduler'],
      },
    ],
  },
  {
    id: 'integrations',
    index: '04',
    title: 'Enterprise Security & API Integrations',
    company: 'Cross-Platform Capabilities',
    period: '2021 – 2026',
    architecture: 'Identity · External APIs · Automation',
    summary:
      'Reusable integration and security engineering spanning payroll automation, geospatial route tracking, barcode traceability, and multi-layered authentication across enterprise platforms.',
    scope:
      'Consolidated experience integrating third-party business services and hardening multi-user enterprise portals against unauthorized access.',
    highlights: [
      'Google Maps API: Real-time route tracking and dynamic stop-assignment logic for dispatch and scheduling teams.',
      'PayChex API: Automated payroll updates and weekly employee activity synchronization inside the HR/Payroll workflow.',
      'ASP.NET Identity: Role-based and policy-based authorization with strict tenant boundary enforcement.',
      '2FA & SSO: Email/mobile OTP Two-Factor Authentication and Single Sign-On for seamless cross-platform access.',
      'Barcode Systems: End-to-end barcode generation and scanning to trace orders and improve warehouse inventory accuracy.',
    ],
    integrations: ['Google Maps API', 'PayChex API', 'Email/Mobile OTP', 'SSO'],
    stack: [
      'ASP.NET Identity',
      'RBAC & Policy Auth',
      'Two-Factor Auth',
      'SSO',
      'RESTful APIs',
      'Caching',
      'Exception Handling',
    ],
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'chetu-ats',
    role: 'Software Engineer',
    company: 'Chetu India Pvt. Ltd.',
    focus: 'Applicant Tracking System & Integrations',
    period: 'Dec 2024 – Oct 2026',
    responsibilities: [
      'Developed and maintained an Applicant Tracking System in ASP.NET Core using Onion Architecture for modular, testable, maintainable code.',
      'Implemented multi-tenant architecture with strict data isolation and role-based access control across organizations.',
      'Built the Applicant module to streamline hiring workflows and applicant lifecycle management.',
      'Integrated Google Maps API for real-time route tracking and stop-assignment logic in the Shipping & Scheduling module.',
      'Integrated PayChex API into the Payroll module to automate payroll updates and record weekly employee activity.',
      'Applied async/await, caching and query optimization to improve API performance; added structured logging and exception handling for monitoring.',
      'Participated in code reviews, GitHub pull requests and branch management; wrote unit and integration tests to maintain code quality.',
      'Investigated production issues through debugging and root cause analysis within Agile sprints.',
      'Worked directly with clients and stakeholders to gather requirements, demo features and resolve issues.',
    ],
    keyStack: [
      'ASP.NET Core',
      'Onion Architecture',
      'Multi-Tenant',
      'EF Core',
      'SQL Server',
      'Google Maps API',
      'PayChex API',
    ],
  },
  {
    id: 'chetu-scm',
    role: 'Software Engineer',
    company: 'Chetu India Pvt. Ltd.',
    focus: 'Supply Chain Management System',
    period: 'Jul 2023 – Nov 2024',
    responsibilities: [
      'Built a Supply Chain Management System from scratch (.NET Core, Angular 18, SQL Server) using Microservices Architecture for modularity and scalability.',
      'Developed REST APIs with ASP.NET Core Web API and consumed external services, with Entity Framework Core, LINQ and SQL Server for data access.',
      'Built responsive Angular 18 front-end screens for order processing, shipping and scheduling, integrated with the ASP.NET Core REST APIs.',
      'Applied SOLID principles, separation of concerns and dependency injection so modules could be developed, tested and scaled independently.',
      'Implemented barcode generation and scanning for order processing, improving traceability and inventory accuracy.',
      'Developed the Shipping module (driver, truck, trailer and address management) to streamline delivery workflows.',
      'Integrated Google Maps API for route tracking and dynamic stop assignment in Shipping & Scheduling.',
      'Implemented ASP.NET Identity for secure authentication, policy-based authorization and account management.',
      'Added Two-Factor Authentication (email/mobile OTP) and Single Sign-On for cross-platform access.',
    ],
    keyStack: [
      '.NET Core',
      'Angular 18',
      'Microservices',
      'ASP.NET Identity',
      '2FA & SSO',
      'SQL Server',
      'Google Maps API',
    ],
  },
  {
    id: 'sanchay-erp',
    role: 'Software Engineer',
    company: 'Sanchay Tech Pvt. Ltd.',
    focus: 'Enterprise Resource Planning (ERP)',
    period: 'Sep 2021 – Apr 2023',
    responsibilities: [
      'Developed and maintained an ERP spanning Accounts, Warehouse, MRP and Shipping using Onion Architecture.',
      'Implemented the Generic Repository Pattern to centralize data access, reduce duplication and improve reuse.',
      'Applied the Unit of Work Pattern for transaction management and data consistency across repositories.',
      'Wrote stored procedures and optimized SQL queries for ERP transactions and reporting.',
      'Built a background data-synchronization scheduler that periodically pulled and updated data from third-party APIs and web services.',
    ],
    keyStack: [
      'Onion Architecture',
      'Generic Repository',
      'Unit of Work',
      'SQL Server',
      'Stored Procedures',
      'Sync Scheduler',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    category: 'Backend',
    items: [
      'C#',
      'ASP.NET Core MVC',
      'ASP.NET Core Web API (.NET 6+ / .NET 8)',
      'RESTful APIs',
      'ASP.NET MVC',
      '.NET Framework',
      'LINQ',
      'ADO.NET',
      'Dapper',
      'Dependency Injection',
      'async/await',
    ],
    appliedIn: 'ATS Platform, Supply Chain System & ERP Suite',
  },
  {
    id: 'orm-db',
    category: 'ORM & Databases',
    items: [
      'Entity Framework Core',
      'NHibernate',
      'Microsoft SQL Server',
      'Stored Procedures',
      'Indexing',
      'Query & Database Optimization',
      'Database Design',
    ],
    appliedIn: 'High-volume ERP transactions, multi-tenant isolation & reporting',
  },
  {
    id: 'architecture',
    category: 'Design & Architecture',
    items: [
      'OOP',
      'SOLID Principles',
      'Clean Architecture',
      'Onion Architecture',
      'Repository & Unit of Work Patterns',
      'Microservices',
      'Multi-Tenant Architecture',
    ],
    appliedIn: 'Modular core design across Chetu India & Sanchay Tech',
  },
  {
    id: 'devops',
    category: 'DevOps & Cloud',
    items: [
      'Git',
      'GitHub',
      'Azure DevOps',
      'CI/CD Pipelines',
      'Azure (basic exposure)',
      'Docker',
    ],
    appliedIn: 'Pull requests, branch management & Agile sprint delivery',
  },
  {
    id: 'testing',
    category: 'Testing & Quality',
    items: [
      'Unit Testing',
      'Integration Testing',
      'Debugging',
      'Code Reviews',
      'Troubleshooting',
      'Production Support',
      'Logging & Exception Handling',
    ],
    appliedIn: 'Root cause analysis, monitoring & release quality checks',
  },
  {
    id: 'frontend',
    category: 'Front-End',
    items: [
      'JavaScript',
      'HTML5',
      'CSS3',
      'Angular 18+',
      'TypeScript',
      'jQuery',
      'Bootstrap',
    ],
    appliedIn: 'Order processing, shipping & scheduling screens',
  },
  {
    id: 'security',
    category: 'Security',
    items: [
      'ASP.NET Identity',
      'Role-Based and Policy-Based Authorization',
      'Two-Factor Authentication (2FA)',
      'Single Sign-On (SSO)',
    ],
    appliedIn: 'Multi-tenant RBAC, email/mobile OTP & cross-platform access',
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: 'btech',
    degree: 'B.Tech, Computer Science & Engineering',
    institution: 'Dr. M.C. Saxena Group of Engineering and Technology, Lucknow',
    boardOrUniversity: 'A.K.T. University',
  },
  {
    id: 'bsc',
    degree: 'B.Sc.',
    institution: 'Shakti Smarak Sansthan, Balrampur',
    boardOrUniversity: 'Dr. R.M.L. University',
  },
  {
    id: 'class-12',
    degree: 'Class 12th',
    institution: 'Balrampur Modern School, Balrampur',
    boardOrUniversity: 'U.P. Board',
  },
  {
    id: 'class-10',
    degree: 'Class 10th',
    institution: 'Balrampur Modern School, Balrampur',
    boardOrUniversity: 'U.P. Board',
  },
];
