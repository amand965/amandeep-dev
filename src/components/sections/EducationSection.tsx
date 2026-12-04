import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FluidType } from '@/components/ui/fluid-type';
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card';
import { RESUME_DATA } from '@/data/resume';
import { SectionShell } from './SectionShell';

const EDU_PALETTES: [string, string][] = [
  ['#2563eb', '#06b6d4'],
  ['#9333ea', '#ec4899'],
  ['#ea580c', '#ff4829'],
];

interface EducationSectionProps {
  onOpenWhatsApp?: () => void;
}

export function EducationSection({ onOpenWhatsApp }: EducationSectionProps) {
  return (
    <>
      <SectionShell
        id="education"
        index="04"
        eyebrow="Academic Foundation"
        titleLines={['EDUCATION']}
        fluidColors={['#2563eb', '#a855f7', '#ff4829', '#facc15']}
        accentColor="#2563eb"
        description="B.Tech in Computer Science and Engineering with strong foundations in Clean Architecture, databases, and full-stack software systems."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {RESUME_DATA.education.map((edu, index) => {
            const [fromColor, toColor] = EDU_PALETTES[index % EDU_PALETTES.length];
            return (
              <LiquidGlassCard
                key={edu.institution}
                accentFrom={fromColor}
                accentTo={toColor}
                className="p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between font-['IBM_Plex_Mono',monospace] text-xs uppercase tracking-[0.16em] text-[#77716e]">
                    <span className="font-semibold" style={{ color: fromColor }}>
                      0{index + 1}
                    </span>
                    <span>{edu.period}</span>
                  </div>
                  <h3 className="liquid-text font-['Inter',sans-serif] text-lg font-black leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#171412]/85">{edu.institution}</p>
                  <p className="mt-1 text-xs text-[#77716e]">{edu.location}</p>
                </div>

                <p
                  className="mt-6 border-t border-[#171412]/10 pt-4 font-['IBM_Plex_Mono',monospace] text-sm font-semibold"
                  style={{ color: fromColor }}
                >
                  {edu.score}
                </p>
              </LiquidGlassCard>
            );
          })}
        </div>

        <LiquidGlassCard
          as="div"
          accentFrom="#0a45ff"
          accentTo="#ff4829"
          className="mt-8 p-6 sm:p-8"
        >
          <div className="grid gap-4 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="font-['IBM_Plex_Mono',monospace] text-xs font-semibold uppercase tracking-[0.18em] text-[#0a45ff]">
                Professional Summary
              </p>
              <h3 className="liquid-text mt-2 font-['Inter',sans-serif] text-xl font-black tracking-tight">
                {RESUME_DATA.profile.name}
              </h3>
              <p className="mt-1 text-xs text-[#77716e]">
                {RESUME_DATA.profile.title} · {RESUME_DATA.profile.location}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-[#171412]/85 sm:text-base lg:col-span-8">
              {RESUME_DATA.profile.summary}
            </p>
          </div>
        </LiquidGlassCard>
      </SectionShell>

      <footer
        id="contact"
        className="scroll-mt-6 overflow-x-clip border-t border-white/10 bg-[#0b0b0f] text-[#f4f4f6]"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <p className="mb-4 font-['IBM_Plex_Mono',monospace] text-xs font-semibold uppercase tracking-[0.2em] text-[#ec4899]">
            05 / Get In Touch
          </p>

          <div className="relative mb-10 h-24 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#121115] sm:h-32 lg:h-40">
            <FluidType
              lines={["LET'S BUILD"]}
              colors={['#0a45ff', '#22d3ee', '#ec4899', '#ff8a1f']}
              outline="rgba(255,255,255,0.34)"
              spill={0.22}
              linger={1.15}
              swirl={1.2}
              aberration={65}
              className="font-['Inter',sans-serif] font-black tracking-[-0.03em] uppercase"
            />
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="flex flex-wrap gap-6 text-sm text-white/80 lg:col-span-7">
              <a
                href={`mailto:${RESUME_DATA.profile.email}`}
                className="inline-flex items-center gap-2 transition hover:text-[#22d3ee]"
              >
                <Mail className="h-4 w-4 text-[#22d3ee]" aria-hidden />
                <span className="break-all">{RESUME_DATA.profile.email}</span>
              </a>
              <a
                href={`tel:${RESUME_DATA.profile.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 transition hover:text-[#a855f7]"
              >
                <Phone className="h-4 w-4 text-[#a855f7]" aria-hidden />
                <span>{RESUME_DATA.profile.phone}</span>
              </a>
              <span className="inline-flex items-center gap-2 text-white/65">
                <MapPin className="h-4 w-4 text-[#ff4829]" aria-hidden />
                <span>{RESUME_DATA.profile.location}</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              {onOpenWhatsApp && (
                <button
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/50 bg-[#25D366]/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#6ee7b7] transition hover:bg-[#25D366] hover:text-[#09090d]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden />
                  <span>WhatsApp Form</span>
                </button>
              )}
              <a
                href={RESUME_DATA.profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:border-[#22d3ee] hover:text-[#22d3ee]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
              <a
                href={RESUME_DATA.profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:border-[#a855f7] hover:text-[#a855f7]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </a>
              <a
                href="#top"
                className="inline-flex items-center rounded-full bg-gradient-to-r from-[#22d3ee] via-[#a855f7] to-[#ff4829] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#09090d] transition hover:opacity-90"
              >
                Back to top
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-['IBM_Plex_Mono',monospace] text-xs text-white/45">
            <span>{RESUME_DATA.profile.name}</span>
            <span>Full Stack Web Developer · B.Tech CSE (2022–2026)</span>
          </div>
        </div>
      </footer>
    </>
  );
}
