import Elias from '@/components/ui/elias-author-hero';
import type { EliasBook, EliasProps } from '@/components/ui/elias-author-hero';
import { EducationSection } from '@/components/sections/EducationSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ScrollZoomGallery } from '@/components/sections/ScrollZoomGallery';
import { StackSection } from '@/components/sections/StackSection';
import { WorkSection } from '@/components/sections/WorkSection';
import { RESUME_DATA } from '@/data/resume';

const PROJECT_ART: EliasBook['art'][] = ['sunrise', 'lamp', 'path', 'days'];
const PROJECT_COLORS: EliasBook['colors'][] = [
  { cover: '#dbeafe', type: '#171412', spine: '#0a45ff' },
  { cover: '#d1fae5', type: '#171412', spine: '#10b981' },
  { cover: '#f3e8ff', type: '#171412', spine: '#a855f7' },
  { cover: '#ffedd5', type: '#171412', spine: '#ff4829' },
];

const COVER_LINES_BY_ID: Record<string, string[]> = {
  'community-referral-wallet-platform': ['Community', 'Referral &', 'Wallet'],
  'multi-website-education-franchise-crm': ['Education', 'Franchise', 'CRM'],
  'grand-azure-hms': ['Grand Azure', 'Hotel', 'System'],
  'admission-expert-ledgerflow': ['Admission', 'Expert', 'LedgerFlow'],
};

const FEATURED_BOOKS: EliasBook[] = RESUME_DATA.projects.slice(0, 4).map((project, index) => ({
  label: project.subtitle,
  title: project.title,
  coverLines: COVER_LINES_BY_ID[project.id] ?? project.title.split(' ').slice(0, 3),
  topics: project.stack.slice(0, 2),
  art: PROJECT_ART[index % PROJECT_ART.length],
  colors: PROJECT_COLORS[index % PROJECT_COLORS.length],
  chapter: `Case Study ${String(index + 1).padStart(2, '0')}`,
  chapterTitle: project.title,
  text: project.highlights[0],
}));

const ELIAS_PORTFOLIO_PROPS: EliasProps = {
  brand: { name: 'AMANDEEP', href: '#top' },
  navLinks: {
    left: [
      { label: 'Work', href: '#work', active: true },
      { label: 'Stack', href: '#stack' },
    ],
    right: [
      { label: 'Experience', href: '#experience' },
      { label: 'Education', href: '#education' },
    ],
  },
  navCta: { label: 'Contact', href: '#contact' },
  navStatus: { label: 'Available', detail: 'Jammu, India' },
  name: { first: 'Amandeep', last: 'Sagar' },
  portrait: {
    src: `${import.meta.env.BASE_URL}images/portrait.webp`,
    alt: RESUME_DATA.profile.name,
    width: 1008,
    height: 1210,
  },
  intro: {
    roles: ['Full Stack Developer', 'Graphic & Video Design', '3D Web'],
    headline: ['Engineering resilient', 'enterprise systems', '& interactive web.'],
    description:
      'B.Tech CSE graduate crafting React.js, Node.js, ASP.NET Core, SQL/MongoDB, and Three.js web apps — plus graphic design & video editing with Canva and Google Flow AI.',
  },
  books: FEATURED_BOOKS,
  bookCard: {
    href: '#work',
    open: 'Open',
    close: 'Close and show the next project',
    folio: '01',
  },
  letter: {
    eyebrow: 'Build Note',
    greeting: 'Hello visitor,',
    stamp: 'Shipped 2026',
    postmark: 'Portfolio',
    seal: 'AS',
    sealing: 'Next Build',
    counter: 'Note',
    messages: [
      'Building dual-wallet referral platforms, multi-website franchise CRMs, and 40+ component React.js & Node.js applications.',
      'Designing relational SQL Server & MongoDB schemas with atomic transactions, RBAC security, analytics dashboards, and payment ledgers.',
      'Crafting graphic designs, social creatives, and edited videos with Canva, Google Flow AI, and modern AI-assisted media tools.',
    ],
  },
  socialLinks: [
    { label: 'GitHub', href: RESUME_DATA.profile.githubUrl },
    { label: 'LinkedIn', href: RESUME_DATA.profile.linkedinUrl },
    { label: 'Email', href: `mailto:${RESUME_DATA.profile.email}` },
  ],
};

export function PortfolioHeroDemo({ onOpenWhatsApp }: { onOpenWhatsApp?: () => void }) {
  return (
    <>
      <Elias {...ELIAS_PORTFOLIO_PROPS} />
      <WorkSection />
      <ScrollZoomGallery />
      <ExperienceSection />
      <StackSection />
      <EducationSection onOpenWhatsApp={onOpenWhatsApp} />
    </>
  );
}

export default PortfolioHeroDemo;
