export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  stack: string[];
  highlights: string[];
  category: 'enterprise' | 'ecommerce' | 'booking' | 'mobile' | 'web';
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
        'React.js',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Mongoose',
        'JWT',
        'Docker',
        'Jest',
      ],
      highlights: [
        'Built a 40+ component React.js UI with Tailwind CSS and dynamic JSON branding over 18 Express REST APIs.',
        'Created ADR/RevPAR analytics dashboards, itemized folios, payment ledgers, date guards, and CSV exports.',
        'Secured with JWT RBAC (9 roles, 30 permissions), rate limiting, Helmet CSP, Docker, and 48 Jest tests.',
      ],
    },
    {
      id: 'admission-expert-ledgerflow',
      title: 'Admission Expert (LedgerFlow)',
      subtitle: 'Enterprise Fee & Accounts Management System',
      year: '2026',
      category: 'enterprise',
      stack: [
        'React.js',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Mongoose',
        'JWT',
        'bcrypt',
      ],
      highlights: [
        'Built a role-based React SPA (Admin, Employee, Developer) with cascading dropdowns and fee waivers.',
        'Implemented debounced party search APIs, ledger CSV reports, and atomic MongoDB voucher transactions.',
        'Added JWT role-guard middleware, bcrypt hashing, SVG CAPTCHA, and idempotency submission guards.',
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
      title: 'Sonandi Dairy Farm & Commercial Livestock Management Platform',
      subtitle: 'AgriTech Full-Stack E-Commerce Platform',
      year: '2026',
      category: 'ecommerce',
      stack: [
        'ASP.NET Web Forms',
        'C#',
        'ADO.NET',
        'HTML5',
        'CSS3',
        'JavaScript',
        'Bootstrap',
        'SQL Server',
        'Razorpay',
        'Leaflet.js',
      ],
      highlights: [
        'Built an AgriTech full-stack e-commerce platform for livestock sales and consultation using ASP.NET Web Forms, C#, ADO.NET, and SQL Server.',
        'Implemented customer authentication, shopping cart, Cash-on-Delivery (COD), and Razorpay API checkout workflows.',
        'Integrated GPS address auto-fill using Leaflet.js, OpenStreetMap, and browser Geolocation APIs.',
        'Built a secure admin dashboard for managing inventory, livestock catalogs, orders, customer inquiries, and subscriptions.',
        'Implemented custom image optimization, CAPTCHA verification, SHA-256 password hashing, and ACID SQL transactions.',
        'Leveraged prompt engineering to accelerate C# Data Access Layer (DAL) scripts and relational database schema design.',
      ],
    },
    {
      id: 'blogs-website-cms',
      title: 'Blogs Website – Financial Research & Content Management System',
      subtitle: 'Full-Stack Financial News & Blogging Platform',
      year: '2026',
      category: 'web',
      stack: [
        'ASP.NET Web Forms',
        'C#',
        'ADO.NET',
        'HTML5',
        'CSS3',
        'JavaScript',
        'jQuery',
        'Bootstrap',
        'SQL Server',
      ],
      highlights: [
        'Developed a full-stack financial news and research blogging platform using ASP.NET Web Forms, C#, ADO.NET, and SQL Server.',
        'Built a secure CMS supporting article publishing, media categories, comment moderation, and subscriber tracking.',
        'Implemented SEO-friendly URL routing, dynamic content pages, embedded YouTube media, and automated newsletter workflows.',
        'Designed a responsive frontend interface with Bootstrap, jQuery, and CSS3.',
        'Used Generative AI tooling to draft sanitized SQL queries, regex validation patterns, and database storage optimizations.',
      ],
    },
    {
      id: 'urban-nest-hotel',
      title: 'Hotel Website – Urban Nest',
      subtitle: 'Responsive Hospitality Showcase & Room Catalog',
      year: '2026',
      category: 'web',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
      highlights: [
        'Designed and built a responsive hotel website featuring dynamic room cataloging, photo galleries, contact forms, and SEO-friendly structure.',
        'Customized Bootstrap templates with interactive JavaScript media galleries for room and amenity browsing.',
        'Optimized cross-browser compatibility, layout rendering speed, and web accessibility.',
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
      title: 'Aqua Pure Water – RO Service Management System',
      subtitle: 'Cross-Platform Mobile CRM & Field Service App',
      year: '2026',
      category: 'mobile',
      stack: [
        'Flutter',
        'Dart',
        'Firebase Firestore',
        'Firebase Auth',
        'Firebase Storage',
        'Provider',
        'WhatsApp API',
      ],
      highlights: [
        'Developed a cross-platform mobile CRM and RO service management application using Flutter, Dart, and Provider state management.',
        'Built customer tracking, warranty monitoring, installation logs, and multi-month maintenance scheduling workflows.',
        'Enabled offline-first Cloud Firestore persistence so field technicians can log service updates without active connectivity.',
        'Integrated push notifications, WhatsApp API triggers, phone/SMS actions, photo uploads via Firebase Storage, and OTA updates.',
        'Implemented service history dashboards along with payment and pending balance tracking.',
        'Used prompt engineering to streamline Provider state management architecture and responsive Flutter UI layouts.',
      ],
    },
    {
      id: 'student-record-management',
      title: 'Student Record Management System',
      subtitle: 'Database-Driven Academic Administration Web App',
      year: '2026',
      category: 'enterprise',
      stack: ['ASP.NET', 'C#', 'ADO.NET', 'SQL Server'],
      highlights: [
        'Built a database-driven web application for managing academic student records using ASP.NET and C#.',
        'Implemented end-to-end CRUD operations connected to SQL Server via ADO.NET Data Access Layers.',
        'Designed normalized relational tables with primary/foreign key constraints and optimized SQL queries.',
      ],
    },
    {
      id: 'banking-management-system',
      title: 'Banking Management System',
      subtitle: 'Flask & MySQL Core Transaction Platform',
      year: '2025',
      category: 'enterprise',
      stack: ['Python', 'Flask', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'MySQL'],
      highlights: [
        'Built a secure web banking application using Python Flask and MySQL.',
        'Implemented user authentication, account creation, funds transfer, deposit/withdrawal routines, and transaction audit logs.',
        'Created a responsive client interface using HTML5, CSS3, JavaScript, and Bootstrap.',
        'Implemented database connection pooling and optimized SQL queries for reliable transaction handling.',
      ],
    },
  ] satisfies ProjectItem[],
  skills: {
    languages: ['JavaScript (ES6+)', 'TypeScript', 'C#', 'Python', 'Java', 'Dart', 'HTML5', 'CSS3', 'SQL'],
    frontend: [
      'React.js',
      'TypeScript',
      'Redux Toolkit',
      'Context API',
      'React Router',
      'Tailwind CSS',
      'Three.js',
      'React Three Fiber',
      'GSAP (ScrollTrigger)',
      'WebGL2 / GLSL',
      'HTML5 / CSS3',
      'jQuery',
      'Bootstrap',
      'Razor Views',
      'Responsive UI Design',
    ],
    backend: [
      'Node.js',
      'Express.js',
      'JWT Auth',
      'ASP.NET Core MVC',
      'ASP.NET Web Forms',
      '.NET Framework',
      'Entity Framework Core',
      'ADO.NET',
      'REST APIs',
    ],
    frameworks: [
      'React.js',
      'Express.js',
      'Vite',
      'Jest',
      'Supertest',
      'Axios',
      '.NET Framework',
      'ASP.NET Core Identity',
      'Flutter',
      'Flask',
      'Django (Basics)',
      'xUnit',
    ],
    databases: [
      'MongoDB (Mongoose)',
      'Microsoft SQL Server (SSMS)',
      'SQLite',
      'MySQL',
      'Firebase Firestore',
    ],
    integrations: [
      'REST APIs',
      'JWT & RBAC',
      'Razorpay Payment Gateway',
      'EmailJS',
      'Firebase Authentication',
      'Firebase Storage',
      'Leaflet.js / OpenStreetMap',
      'Browser Geolocation API',
      'WhatsApp API',
    ],
    aiTools: [
      'ChatGPT',
      'Google Gemini',
      'Antigravity IDE',
      'Prompt Engineering',
      'AI-Assisted Coding',
      'AI-Assisted Debugging',
    ],
    devTools: [
      'Vite',
      'Docker',
      'Git',
      'GitHub',
      'GitHub Actions',
      'Postman',
      'VS Code',
      'Visual Studio',
      'SQL Server Management Studio',
      'XAMPP',
      'Canva',
    ],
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
  languagesKnown: ['English', 'Hindi', 'Punjabi'],
} as const;
