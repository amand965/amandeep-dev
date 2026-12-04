import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, LazyMotion, domAnimation, m } from 'motion/react';
import { FluidType } from '@/components/ui/fluid-type';
import { GALLERY_SLIDES } from '@/data/gallery';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ScrollZoomGallery() {
  const stageRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current) return;

      const slideEls = gsap.utils.toArray<HTMLElement>('.zoom-slide', stageRef.current);
      if (slideEls.length < 2) return;

      gsap.set(slideEls, {
        scale: (i) => (i === 0 ? 1 : 0.72),
        opacity: (i) => (i === 0 ? 1 : 0),
        zIndex: (i) => slideEls.length - i,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: () => `+=${(slideEls.length - 1) * 580}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          onUpdate: (self) => {
            const nextIdx = Math.min(
              slideEls.length - 1,
              Math.max(0, Math.round(self.progress * (slideEls.length - 1))),
            );
            setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      for (let i = 0; i < slideEls.length - 1; i++) {
        tl.to(
          slideEls[i],
          {
            scale: 2.35,
            opacity: 0,
            duration: 1,
            ease: 'power1.inOut',
          },
          i,
        ).fromTo(
          slideEls[i + 1],
          { scale: 0.72, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: 'power1.inOut',
          },
          i,
        );
      }

      const refreshId = window.requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => window.cancelAnimationFrame(refreshId);
    },
    { scope: stageRef, dependencies: [reducedMotion], revertOnUpdate: true },
  );

  const activeSlide = GALLERY_SLIDES[activeIndex];

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="relative scroll-mt-6 border-t border-[#171412]/12 bg-[#f6f4f0] text-[#171412]"
    >
      {/* Editorial Section Intro Header */}
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-20 pb-10 sm:px-6 md:pt-28 lg:px-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-['IBM_Plex_Mono',monospace] text-xs uppercase tracking-[0.2em]">
            <span className="font-semibold text-[#ff4829]">01B</span>
            <span aria-hidden className="text-[#171412]/35">
              /
            </span>
            <span className="text-[#77716e]">Scroll Zoom Gallery</span>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-[#77716e] sm:text-base">
            Scroll through the pinned stage to zoom through each showcase frame one by one.
          </p>
        </div>

        <div className="relative h-24 w-full overflow-hidden rounded-2xl border border-[#171412]/15 bg-[#121115] shadow-sm sm:h-32 lg:h-40">
          <h2 id="gallery-heading" className="sr-only">
            Showcase Gallery
          </h2>
          <FluidType
            lines={['SHOWCASE']}
            colors={['#0a45ff', '#22d3ee', '#ec4899', '#ff8a1f']}
            outline="rgba(255,255,255,0.34)"
            spill={0.22}
            linger={1.15}
            swirl={1.2}
            aberration={65}
            className="font-['Inter',sans-serif] font-black tracking-[-0.03em] uppercase"
          />
        </div>
      </div>

      {/* Reduced-motion fallback grid */}
      {reducedMotion ? (
        <div className="mx-auto grid w-full max-w-[1440px] gap-6 px-4 pb-20 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-10">
          {GALLERY_SLIDES.map((slide) => (
            <figure
              key={slide.id}
              className="overflow-hidden rounded-2xl border border-[#171412]/15 bg-[#121115] text-white"
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="aspect-video w-full object-cover"
              />
              <figcaption className="p-5">
                <p
                  className="font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-[0.16em]"
                  style={{ color: slide.accent }}
                >
                  {slide.tag}
                </p>
                <h3 className="mt-1 font-['Inter',sans-serif] text-xl font-black">
                  {slide.title}
                </h3>
                <p className="mt-1 text-xs text-white/70">{slide.subtitle}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        /* Pinned Scroll Zoom Stage */
        <div
          ref={stageRef}
          className="relative h-svh w-full overflow-hidden bg-[#09090d] text-white"
        >
          {/* Ambient glow behind active frame */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 transition-colors duration-700"
            style={{
              background: `radial-gradient(circle at 50% 48%, ${activeSlide.accent}24, transparent 62%)`,
            }}
          />

          {/* Stacked Zoom Slides */}
          <div className="relative h-full w-full">
            {GALLERY_SLIDES.map((slide) => (
              <div
                key={slide.id}
                className="zoom-slide pointer-events-none absolute inset-0 flex items-center justify-center px-4 pb-24 pt-16 sm:px-10 md:px-16"
              >
                <div className="relative aspect-video max-h-[68svh] w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#111118] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)] sm:rounded-3xl">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-[#09090d]/80 via-transparent to-black/25"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Always-Visible Synchronized Title HUD */}
          <LazyMotion features={domAnimation}>
            <div className="pointer-events-none absolute inset-x-0 top-0 z-30 mx-auto flex max-w-[1440px] items-center justify-between px-4 pt-6 sm:px-6 lg:px-10">
              <span className="rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 font-['IBM_Plex_Mono',monospace] text-xs uppercase tracking-[0.18em] text-white/85 backdrop-blur">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(GALLERY_SLIDES.length).padStart(2, '0')}
              </span>
              <span className="rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 font-['IBM_Plex_Mono',monospace] text-[11px] uppercase tracking-[0.16em] text-white/70 backdrop-blur">
                Keep scrolling to zoom
              </span>
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#09090d] via-[#09090d]/85 to-transparent pt-12 pb-6">
              <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-4 sm:px-6 lg:px-10">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <AnimatePresence mode="wait">
                    <m.div
                      key={activeSlide.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <p
                        className="font-['IBM_Plex_Mono',monospace] text-xs font-semibold uppercase tracking-[0.2em]"
                        style={{ color: activeSlide.accent }}
                      >
                        {activeSlide.tag}
                      </p>
                      <h3 className="mt-1 font-['Inter',sans-serif] text-2xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                        {activeSlide.title}
                      </h3>
                      <p className="mt-1 text-sm text-white/75 sm:text-base">
                        {activeSlide.subtitle}
                      </p>
                    </m.div>
                  </AnimatePresence>

                  {/* Slide step pills */}
                  <div className="flex items-center gap-2">
                    {GALLERY_SLIDES.map((slide, idx) => (
                      <span
                        key={slide.id}
                        aria-hidden
                        className="h-2 rounded-full transition-all duration-300"
                        style={{
                          width: idx === activeIndex ? '28px' : '8px',
                          backgroundColor:
                            idx === activeIndex ? slide.accent : 'rgba(255,255,255,0.28)',
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Scrub progress bar */}
                <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left"
                    style={{
                      transform: 'scaleX(0)',
                      background: 'linear-gradient(90deg, #0a45ff, #22d3ee, #a855f7, #ff4829)',
                    }}
                  />
                </div>
              </div>
            </div>
          </LazyMotion>
        </div>
      )}
    </section>
  );
}
