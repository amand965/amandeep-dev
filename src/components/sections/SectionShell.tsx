import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FluidType } from '@/components/ui/fluid-type';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface SectionShellProps {
  id: string;
  index: string;
  eyebrow: string;
  titleLines: string[];
  description?: string;
  fluidColors: [string, string, string, string];
  accentColor?: string;
  children: ReactNode;
}

export function SectionShell({
  id,
  index,
  eyebrow,
  titleLines,
  description,
  fluidColors,
  accentColor = '#ff4829',
  children,
}: SectionShellProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.from('.section-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={`${id}-heading`}
      className="relative scroll-mt-6 overflow-x-clip border-t border-[#171412]/12 bg-[#f6f4f0] text-[#171412]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 md:py-28 lg:px-10">
        <div className="section-reveal mb-12 border-b border-[#171412]/12 pb-8 lg:mb-16">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 font-['IBM_Plex_Mono',monospace] text-xs uppercase tracking-[0.2em]">
              <span style={{ color: accentColor }} className="font-semibold">
                {index}
              </span>
              <span aria-hidden className="text-[#171412]/35">
                /
              </span>
              <span className="text-[#77716e]">{eyebrow}</span>
            </div>

            {description && (
              <p className="max-w-lg text-sm leading-relaxed text-[#77716e] sm:text-base">
                {description}
              </p>
            )}
          </div>

          <div
            className={`relative w-full overflow-hidden rounded-2xl border border-[#171412]/15 bg-[#121115] shadow-sm ${
              titleLines.length > 1 ? 'h-32 sm:h-44 lg:h-52' : 'h-24 sm:h-32 lg:h-40'
            }`}
          >
            <h2 id={`${id}-heading`} className="sr-only">
              {titleLines.join(' ')}
            </h2>
            <FluidType
              lines={titleLines}
              colors={fluidColors}
              outline="rgba(255,255,255,0.34)"
              spill={0.22}
              linger={1.15}
              swirl={1.2}
              aberration={65}
              className="font-['Inter',sans-serif] font-black tracking-[-0.03em] uppercase"
            />
          </div>
        </div>

        <div className="section-reveal">{children}</div>
      </div>
    </section>
  );
}
