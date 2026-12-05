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

const FEATURED_BOOKS: EliasBook[] = RESUME_DATA.projects.slice(0, 4).map((project, index) => ({
  label: project.subtitle,
  title: project.title,
  coverLines: project.title.split(' ').slice(0, 3),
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
    roles: ['Full Stack Developer', 'Clean Architecture', '3D Web'],
    headline: ['Engineering resilient', 'enterprise systems', '& interactive web.'],
    description:
      'B.Tech CSE graduate crafting React.js, Node.js, ASP.NET Core, SQL/MongoDB, and Three.js web applications.',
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
      'Building 40+ component React.js & Tailwind CSS interfaces backed by Node.js, Express, MongoDB, and JWT RBAC.',
      'Designing relational SQL Server & MongoDB schemas with atomic transactions, analytics dashboards, and payment ledgers.',
      'Integrating React Three Fiber, GLSL shaders, GSAP, and Theatre.js for interactive 3D storytelling.',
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
