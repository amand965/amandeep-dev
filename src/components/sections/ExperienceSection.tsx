import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card';
import { RESUME_DATA } from '@/data/resume';
import { SectionShell } from './SectionShell';

const EXP_PALETTES: [string, string][] = [
  ['#2563eb', '#9333ea'],
  ['#db2777', '#ea580c'],
];

export function ExperienceSection() {
  return (
    <SectionShell
      id="experience"
      index="02"
      eyebrow="Industry & Training"
      titleLines={['EXPERIENCE']}
      fluidColors={['#7c3aed', '#38bdf8', '#ec4899', '#fbbf24']}
      accentColor="#9333ea"
      description="Hands-on enterprise software engineering paired with intensive Python full-stack training and AI-accelerated workflows."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {RESUME_DATA.experience.map((item, idx) => {
          const isWork = item.type === 'work';
          const [fromColor, toColor] = EXP_PALETTES[idx % EXP_PALETTES.length];

          return (
            <LiquidGlassCard
              key={`${item.company}-${item.period}`}
              accentFrom={fromColor}
              accentTo={toColor}
              className="p-6 sm:p-8"
            >
              <div>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-['IBM_Plex_Mono',monospace] text-[11px] font-semibold uppercase tracking-[0.14em]"
                    style={{
                      borderColor: `${fromColor}44`,
                      backgroundColor: `${fromColor}12`,
                      color: fromColor,
                    }}
                  >
                    {isWork ? (
                      <Briefcase className="h-3.5 w-3.5" aria-hidden />
                    ) : (
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden />
                    )}
                    {isWork ? 'Full-Time Experience' : 'Internship & Training'}
                  </span>
                  <span className="font-['IBM_Plex_Mono',monospace] text-xs text-[#77716e]">
                    {item.period}
                  </span>
                </div>

                <h3 className="liquid-text font-['Inter',sans-serif] text-2xl font-black tracking-tight">
                  {item.role}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#57514e]">
                  <span className="font-semibold text-[#171412]">{item.company}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" style={{ color: toColor }} aria-hidden />
                    {item.location}
                  </span>
                </div>

                <ul className="mt-6 space-y-3 border-t border-[#171412]/10 pt-5 text-sm leading-relaxed text-[#171412]/80">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span
                        aria-hidden
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{
                          background: `linear-gradient(135deg, ${fromColor}, ${toColor})`,
                        }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </LiquidGlassCard>
          );
        })}
      </div>
    </SectionShell>
  );
}
