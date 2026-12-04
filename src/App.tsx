import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { MessageCircle } from 'lucide-react';
import { PortfolioHeroDemo } from '@/components/PortfolioHeroDemo';
import { Cube3DView } from '@/components/three/Cube3DView';
import { WhatsAppModal } from '@/components/ui/WhatsAppModal';
import { RESUME_DATA } from '@/data/resume';

gsap.registerPlugin(useGSAP);

function ThreeStagePreview() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from('.hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className="relative min-h-screen w-full bg-[#09090d] text-neutral-100">
      <div className="fixed inset-0 z-0">
        <Cube3DView interactive />
      </div>

      <main className="pointer-events-none relative z-10 flex min-h-screen flex-col justify-between p-8 md:p-14">
        <header className="hero-stagger flex items-center justify-between text-xs uppercase tracking-[0.2em] text-neutral-400">
          <span>{RESUME_DATA.profile.name}</span>
          <span>Interactive 3D Cube · Drag to Orbit</span>
        </header>

        <section className="max-w-xl space-y-4">
          <p className="hero-stagger text-xs font-medium uppercase tracking-[0.25em] text-[#22d3ee]">
            {RESUME_DATA.profile.title} · {RESUME_DATA.profile.location}
          </p>
          <h1 className="hero-stagger font-['Inter',sans-serif] text-4xl font-black tracking-tight text-white md:text-6xl">
            {RESUME_DATA.profile.name}
          </h1>
          <p className="hero-stagger text-sm leading-relaxed text-neutral-300 md:text-base">
            Interactive 3D glass &amp; GLSL multicolor cube built with Three.js, React Three Fiber, and Drei.
          </p>
        </section>

        <footer className="hero-stagger flex flex-wrap gap-3 pb-12 text-xs text-neutral-400 md:pb-0">
          <span>{RESUME_DATA.projects.length} Projects</span>
          <span>·</span>
          <span>{RESUME_DATA.experience.length} Experience Entries</span>
          <span>·</span>
          <span>{RESUME_DATA.education[0].score}</span>
        </footer>
      </main>
    </div>
  );
}

export function App() {
  const [view, setView] = useState<'elias' | 'stage'>('elias');
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);

  return (
    <>
      {view === 'elias' ? (
        <PortfolioHeroDemo onOpenWhatsApp={() => setWhatsAppOpen(true)} />
      ) : (
        <ThreeStagePreview />
      )}

      <div className="fixed bottom-4 right-4 z-[70] flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={() => setWhatsAppOpen(true)}
          aria-label="Open WhatsApp contact form"
          title="Message on WhatsApp"
          className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#25D366]/45 bg-neutral-950/90 text-[#25D366] shadow-[0_10px_28px_-6px_rgba(37,211,102,0.5)] backdrop-blur transition hover:scale-105 hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#09090d]"
        >
          <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#25D366] ring-2 ring-neutral-950" />
          <MessageCircle className="h-5 w-5" aria-hidden />
        </button>

        <div className="flex gap-1 rounded-full border border-white/15 bg-neutral-950/85 p-1 text-xs font-medium text-neutral-200 backdrop-blur">
          <button
            type="button"
            onClick={() => setView('elias')}
            className={`rounded-full px-3 py-1.5 transition ${
              view === 'elias'
                ? 'bg-gradient-to-r from-[#22d3ee] via-[#a855f7] to-[#ff4829] font-semibold text-[#09090d]'
                : 'hover:text-white'
            }`}
          >
            Editorial Hero
          </button>
          <button
            type="button"
            onClick={() => setView('stage')}
            className={`rounded-full px-3 py-1.5 transition ${
              view === 'stage'
                ? 'bg-gradient-to-r from-[#22d3ee] via-[#a855f7] to-[#ff4829] font-semibold text-[#09090d]'
                : 'hover:text-white'
            }`}
          >
            3D Stage
          </button>
        </div>
      </div>

      <WhatsAppModal open={whatsAppOpen} onClose={() => setWhatsAppOpen(false)} />
    </>
  );
}

export default App;
