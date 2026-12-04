export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  stack: string[];
  highlights: string[];
  category: 'enterprise' | 'ecommerce' | 'booking' | 'mobile';
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  type: 'work' | 'training';
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  score: string;
  period: string;
}

export const RESUME_DATA = {
  profile: {
    name: 'Amandeep Sagar',
    title: 'Full Stack Web Developer',
    location: 'Jammu, Jammu and Kashmir, India',
    phone: '+91 7051668920',
    email: 'mr.sgar965@gmail.com',
    githubHandle: 'amand965',
    githubUrl: 'https://github.com/amand965',
    linkedinHandle: 'amandeep-sagar-344b17238',
    linkedinUrl: 'https://www.linkedin.com/in/amandeep-sagar-344b17238',
    summary:
      'Full Stack Web Developer and Computer Science and Engineering graduate specializing in enterprise web application development, Clean Architecture, relational databases, and AI-assisted software workflows. Proficient in C#, ASP.NET Core MVC, ASP.NET Web Forms, Entity Framework Core, ADO.NET, Python, JavaScript, HTML5, CSS3, Bootstrap, and Microsoft SQL Server, with hands-on experience in REST APIs, payment gateways, Docker, and xUnit testing. Skilled in leveraging Generative AI platforms (ChatGPT, Google Gemini, Antigravity IDE) to accelerate development, automated debugging, and scalable delivery.',
  },
  education: [
    {
      institution: "SVERI's College of Engineering, Pandharpur",
      location: 'Pandharpur',
      degree: 'B.Tech in Computer Science and Engineering',
      score: 'CGPA: 8.67',
      period: '2022–2026',
    },
    {
      institution: 'Govt. Higher Secondary School Dablehar',
      location: 'RS Pura',
      degree: 'Higher Secondary (12th)',
      score: 'Percentage: 82%',
      period: '2021–2022',
    },
    {
      institution: 'New Naveen Model High School',
      location: 'Rathana Morh',
      degree: 'Secondary (10th)',
      score: 'Percentage: 77%',
      period: '2019–2020',
    },
  ] satisfies EducationItem[],
  experience: [
    {
      company: 'INERT IT Pvt. Ltd.',
      role: 'Full Stack Web Developer',
      location: 'Jammu, India',
      period: 'March 2026 – July 2026',
      type: 'work',
      highlights: [
        'Engineered and customized enterprise web applications and responsive UIs using ASP.NET Web Forms, C#, HTML5, CSS3, JavaScript, and Bootstrap.',
        'Developed backend business logic, CRUD workflows, and relational database integrations with Microsoft SQL Server and ADO.NET.',
        'Optimized cross-browser performance, debugged complex SQL queries, and accelerated delivery using Generative AI tools (ChatGPT, Google Gemini).',
      ],
    },
    {
      company: 'Kiran Academy',
      role: 'Python Full Stack Trainee',
      location: 'Pune',
      period: '2025–2026',
      type: 'training',
      highlights: [
        'Completed intensive full-stack training in Python, Django, MySQL, HTML5, CSS3, JavaScript, and object-oriented programming.',
        'Built responsive front-end interfaces, REST API fundamentals, and backend relational database integrations.',
        'Applied AI-assisted coding workflows to streamline boilerplate generation, error diagnosis, and script debugging.',
      ],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      id: 'grand-azure-hms',
      title: 'Grand Azure Hotel Management System (HMS)',
      subtitle: 'Property Operations Platform',
      year: '2026',
      category: 'enterprise',
      stack: [
        'C#',
        'ASP.NET Core 10 MVC',
        'EF Core',
        'Identity',
        'SQL Server',
        'SQLite',
        'Docker',
        'xUnit',
      ],
      highlights: [
        'Architected a 4-layer Clean Architecture web app (Domain, Application, Infrastructure, Web) in C# and ASP.NET Core 10 MVC across 18 controllers, 40+ Razor views, CSS3 design tokens, Bootstrap, JavaScript, and hot-reloadable JSON branding.',
        'Designed a 32-table relational schema using EF Core (SQL Server & SQLite), enforcing date-overlap validation to prevent double-bookings and automating check-in, room moves, stay extensions, and housekeeping dispatch.',
        'Built itemized guest folios, tax invoices, multi-method payment/refund ledgers (Cash, Card, Bank Transfer, UPI) with check-out balance guards, ADR/RevPAR analytics dashboards, and CSV report exports.',
        'Implemented ASP.NET Core Identity with dynamic authorization (9 roles, 30 permissions), login rate limiting, CSRF protection, CSP headers, audit trails, Docker Compose deployment, and 48 xUnit tests.',
      ],
    },
    {
      id: 'admission-expert-ledgerflow',
      title: 'Admission Expert (LedgerFlow)',
      subtitle: 'Enterprise Fee & Accounts Management System',
      year: '2026',
      category: 'enterprise',
      stack: ['ASP.NET Web Forms', 'C#', 'ADO.NET', 'SQL Server', 'JavaScript', 'CSS3'],
      highlights: [
        'Architected a role-based enterprise financial and student fee management portal (Admin, Employee, Developer Console) using ASP.NET Web Forms, C#, and SQL Server.',
        'Implemented dynamic category schemas, cascading college/course/package dropdowns, multi-select fee breakdowns with targeted waiver deductions, and atomic voucher generation via stored procedures.',
        'Built consolidated multi-year student fee statements, digital employee-signature receipt slips, running-balance ledger reports with CSV export, and real-time party lookup handlers.',
        'Integrated PBKDF2 password hashing, custom SVG CAPTCHA login verification, session-token anti-duplicate submission guards, and white-label system configuration.',
      ],
    },
    {
      id: 'life-changer-marketing',
      title: 'Life Changer Marketing',
      subtitle: 'MLM & Distributor Management Platform',
      year: '2026',
      category: 'enterprise',
      stack: ['ASP.NET Web Forms', 'C#', 'ADO.NET', 'SQL Server', 'JavaScript', 'Bootstrap', 'EmailJS'],
      highlights: [
        'Architected an enterprise full-stack MLM platform featuring isolated Member and Admin portals using ASP.NET Web Forms, C#, and Microsoft SQL Server.',
        'Implemented 3-level referral commissions, downline genealogy trees, 10-character PIN generation/transfer lifecycles, and a real-time wallet ledger.',
        'Built automated payout processing with 5% service charge calculations, transactional refund state-machine handling on rejections, EmailJS notifications, and anti-duplicate reload guards.',
      ],
    },
    {
      id: 'buy-share-earn',
      title: 'BUY SHARE EARN',
      subtitle: 'MLM & E-Commerce Platform',
      year: '2026',
      category: 'ecommerce',
      stack: ['ASP.NET Web Forms', 'C#', 'ADO.NET', 'SQL Server', 'JavaScript', 'Bootstrap', 'EmailJS'],
      highlights: [
        'Developed a full-stack e-commerce and distributor management platform using ASP.NET Web Forms, C#, ADO.NET, and Microsoft SQL Server.',
        'Built role-based Customer and Admin portals supporting product catalog management, 3-level genealogy tracking, wallet balances, withdrawals, and milestone rewards.',
        'Secured backend database operations with parameterized SQL queries, session isolation, responsive Bootstrap UI, and EmailJS transactional notifications.',
      ],
    },
    {
      id: 'sonandi-dairy-farm',
      title: 'Sonandi Dairy Farm & Commercial Livestock Platform',
      subtitle: 'AgriTech Full-Stack E-Commerce Platform',
      year: '2026',
      category: 'ecommerce',
      stack: ['ASP.NET Web Forms', 'C#', 'ADO.NET', 'SQL Server', 'Razorpay'],
      highlights: [
        'Built an AgriTech full-stack e-commerce platform for livestock sales and consultation using ASP.NET Web Forms and SQL Server.',
        'Integrated Razorpay payment gateway alongside Cash-on-Delivery (COD), shopping cart, and end-to-end order management workflows.',
        'Implemented user authentication, SHA-256 password hashing, CAPTCHA verification, GPS address mapping, admin inventory controls, and atomic SQL transactions.',
      ],
    },
    {
      id: 'book-my-tractors',
      title: 'BookMyTractors',
      subtitle: 'Tractor Booking Platform',
      year: '2026',
      category: 'booking',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'ASP.NET', 'SQL Server'],
      highlights: [
        'Designed and developed a multi-role vehicle booking platform connecting customers with tractor and vehicle owners.',
        'Implemented role-based access control for Customer, Vehicle Owner, and Admin portals covering vehicle listings, booking requests, and platform administration.',
        'Developed responsive user interfaces supporting real-time booking workflows, service coordination, and centralized administrative management.',
      ],
    },
    {
      id: 'aqua-pure-water',
      title: 'Aqua Pure Water',
      subtitle: 'RO Service Management System',
      year: '2026',
      category: 'mobile',
      stack: ['Flutter', 'Dart', 'Firebase Firestore', 'Firebase Auth', 'Provider'],
      highlights: [
        'Developed a cross-platform mobile CRM and RO service management application using Flutter, Dart, and Provider state management.',
        'Implemented customer tracking, warranty monitoring, installation logs, maintenance scheduling, and payment tracking.',
        'Integrated Firebase Authentication and Cloud Firestore with offline synchronization, push notifications, and photo upload workflows.',
      ],
    },
  ] satisfies ProjectItem[],
  skills: {
    languages: ['C#', 'Python', 'Java', 'Dart', 'JavaScript', 'HTML5', 'CSS3', 'SQL'],
    frontend: ['HTML5', 'CSS3', 'JavaScript', 'Razor Views', 'Bootstrap', 'Responsive Web Design'],
    backend: [
      'ASP.NET Core MVC',
      'ASP.NET Web Forms',
      '.NET Framework',
      'Entity Framework Core',
      'ADO.NET',
      'REST APIs',
    ],
    frameworks: [
      '.NET Framework',
      'ASP.NET Core Identity',
      'Bootstrap',
      'Flutter',
      'Flask',
      'Django (Basics)',
      'xUnit',
    ],
    databases: ['Microsoft SQL Server (SSMS)', 'SQLite', 'MySQL', 'Firebase Firestore'],
    integrations: ['REST APIs', 'Razorpay Payment Gateway', 'EmailJS', 'Firebase Authentication'],
    aiTools: ['ChatGPT', 'Google Gemini', 'Antigravity IDE', 'Prompt Engineering', 'AI-Assisted Debugging'],
    devTools: ['Visual Studio', 'VS Code', 'SQL Server Management Studio', 'Docker', 'Git', 'GitHub', 'Postman', 'XAMPP'],
    competencies: [
      'Clean Architecture',
      'Full-Stack Web Development',
      'Relational Database Design',
      'CRUD Operations',
      'Role-Based Access Control',
      'Unit Testing',
    ],
  },
  softSkills: [
    'Problem Solving',
    'Team Leadership',
    'Technical Communication',
    'Time Management',
    'Adaptability',
    'Fast Learner',
  ],
  languagesKnown: ['English', 'Hindi'],
} as const;
