export interface GallerySlide {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  image: string;
  accent: string;
}

const base = import.meta.env.BASE_URL;

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'slide-1',
    title: 'Roots in Jammu & RS Pura',
    subtitle: 'Where early curiosity in computing and problem-solving began',
    tag: '01 · Origin Story',
    image: `${base}images/gallery/1.jpg`,
    accent: '#ff4829',
  },
  {
    id: 'slide-2',
    title: 'Engineering Foundation',
    subtitle: "SVERI's College of Engineering, Pandharpur · B.Tech CSE (CGPA 8.67)",
    tag: '02 · 2022–2026',
    image: `${base}images/gallery/2.jpg`,
    accent: '#22d3ee',
  },
  {
    id: 'slide-3',
    title: 'Python Full Stack Sprint',
    subtitle: 'Kiran Academy, Pune · Python, Django, MySQL & REST APIs',
    tag: '03 · Training',
    image: `${base}images/gallery/3.jpg`,
    accent: '#10b981',
  },
  {
    id: 'slide-4',
    title: 'Industry Craft at INERT IT',
    subtitle: 'Full Stack Web Developer · ASP.NET Web Forms, C#, SQL Server & ADO.NET',
    tag: '04 · Experience',
    image: `${base}images/gallery/4.jpg`,
    accent: '#3b82f6',
  },
  {
    id: 'slide-5',
    title: 'Grand Azure HMS',
    subtitle: 'React.js, Tailwind CSS, Node.js & Express · 18 REST APIs, MongoDB, JWT RBAC & Jest',
    tag: '05 · React & Node.js',
    image: `${base}images/gallery/5.jpg`,
    accent: '#22d3ee',
  },
  {
    id: 'slide-6',
    title: 'Admission Expert (LedgerFlow)',
    subtitle: 'Role-Based React SPA · Atomic MongoDB Vouchers, JWT Guards & Debounced Search',
    tag: '06 · React Financial SPA',
    image: `${base}images/gallery/6.jpg`,
    accent: '#a855f7',
  },
  {
    id: 'slide-7',
    title: 'Commerce, Payments & Scale',
    subtitle: 'Sonandi Dairy Farm (Razorpay) & Multi-Level Referral Ledger Systems',
    tag: '07 · E-Commerce & MLM',
    image: `${base}images/gallery/7.jpg`,
    accent: '#10b981',
  },
  {
    id: 'slide-8',
    title: 'Aqua Pure Water Mobile CRM',
    subtitle: 'Flutter, Dart & Firebase Firestore Offline Sync Service Management',
    tag: '08 · Cross-Platform App',
    image: `${base}images/gallery/8.jpg`,
    accent: '#f59e0b',
  },
  {
    id: 'slide-9',
    title: 'AI-Assisted Engineering',
    subtitle: 'Accelerating architecture, debugging & delivery with Gemini, ChatGPT & Antigravity',
    tag: '09 · AI Workflows',
    image: `${base}images/gallery/9.jpg`,
    accent: '#ec4899',
  },
  {
    id: 'slide-10',
    title: 'Interactive 3D & Next Frontier',
    subtitle: 'Merging enterprise backends with Three.js, React Three Fiber, GLSL & Blender',
    tag: '10 · Future Vision',
    image: `${base}images/gallery/10.jpg`,
    accent: '#0a45ff',
  },
];
