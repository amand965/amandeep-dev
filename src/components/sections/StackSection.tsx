import { LiquidGlassCard } from '@/components/ui/liquid-glass-card';
import { RESUME_DATA } from '@/data/resume';
import { SectionShell } from './SectionShell';

const SKILL_GROUPS: { label: string; items: readonly string[]; palette: [string, string] }[] = [
  { label: 'Programming Languages', items: RESUME_DATA.skills.languages, palette: ['#0a45ff', '#22d3ee'] },
  { label: 'Backend & Architecture', items: RESUME_DATA.skills.backend, palette: ['#9333ea', '#ec4899'] },
  { label: 'Frontend & React', items: RESUME_DATA.skills.frontend, palette: ['#059669', '#06b6d4'] },
  { label: 'Frameworks & Testing', items: RESUME_DATA.skills.frameworks, palette: ['#ff4829', '#f59e0b'] },
  { label: 'Databases', items: RESUME_DATA.skills.databases, palette: ['#2563eb', '#7c3aed'] },
  { label: 'APIs & Integrations', items: RESUME_DATA.skills.integrations, palette: ['#e11d48', '#f97316'] },
  { label: 'AI Development Workflows', items: RESUME_DATA.skills.aiTools, palette: ['#0d9488', '#9333ea'] },
  { label: 'Design & Video Editing', items: RESUME_DATA.skills.creative, palette: ['#ec4899', '#8b5cf6'] },
  { label: 'Developer Tools', items: RESUME_DATA.skills.devTools, palette: ['#d97706', '#ff4829'] },
];

export function StackSection() {
  return (
    <SectionShell
      id="stack"
      index="03"
      eyebrow="Capabilities & Tooling"
      titleLines={['TECHNICAL', 'STACK']}
      fluidColors={['#059669', '#22d3ee', '#f97316', '#f43f5e']}
      accentColor="#059669"
      description="Core engineering technologies from React.js, TypeScript, Node.js & MongoDB to ASP.NET Core, SQL Server, 3D shaders, and creative design tooling including Canva, Google Flow AI, and video editing."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group) => (
          <LiquidGlassCard
            key={group.label}
            as="div"
            accentFrom={group.palette[0]}
            accentTo={group.palette[1]}
            className="p-5"
          >
            <div>
              <h3
                className="mb-4 font-['IBM_Plex_Mono',monospace] text-xs font-semibold uppercase tracking-[0.16em]"
                style={{ color: group.palette[0] }}
              >
                {group.label}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-[#171412]/10 bg-[#f6f4f0] px-2.5 py-1 text-xs font-medium text-[#171412] transition group-hover:border-[#171412]/25"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </LiquidGlassCard>
        ))}
      </div>

      <LiquidGlassCard
        as="div"
        accentFrom="#0a45ff"
        accentTo="#ff4829"
        className="mt-8 p-6 sm:p-8"
      >
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h3 className="liquid-text mb-3 font-['IBM_Plex_Mono',monospace] text-xs font-semibold uppercase tracking-[0.18em]">
              Core Competencies
            </h3>
            <div className="flex flex-wrap gap-2">
              {RESUME_DATA.skills.competencies.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#171412]/15 bg-[#f6f4f0] px-3.5 py-1.5 text-xs font-medium text-[#171412]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-['IBM_Plex_Mono',monospace] text-xs font-semibold uppercase tracking-[0.18em] text-[#0a45ff]">
              Soft Skills &amp; Languages
            </h3>
            <p className="text-sm leading-relaxed text-[#171412]/80">
              {RESUME_DATA.softSkills.join(' · ')}
            </p>
            <p className="mt-2 font-['IBM_Plex_Mono',monospace] text-xs text-[#77716e]">
              Languages: {RESUME_DATA.languagesKnown.join(', ')}
            </p>
          </div>
        </div>
      </LiquidGlassCard>
    </SectionShell>
  );
}
