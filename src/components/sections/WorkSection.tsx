import { useState } from 'react';
import { ChevronDown, ChevronUp, Layers } from 'lucide-react';
import { LiquidGlassCard } from '@/components/ui/liquid-glass-card';
import { RESUME_DATA, type ProjectItem } from '@/data/resume';
import { SectionShell } from './SectionShell';

type CategoryFilter = 'all' | ProjectItem['category'];

const FILTERS: { key: CategoryFilter; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'enterprise', label: 'Enterprise' },
  { key: 'ecommerce', label: 'E-Commerce' },
  { key: 'booking', label: 'Booking' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'web', label: 'Web & CMS' },
];

const PROJECT_PALETTES: [string, string][] = [
  ['#0a45ff', '#22d3ee'],
  ['#9333ea', '#ec4899'],
  ['#059669', '#06b6d4'],
  ['#ff4829', '#f59e0b'],
  ['#2563eb', '#7c3aed'],
  ['#e11d48', '#f97316'],
  ['#0d9488', '#3b82f6'],
];

export function WorkSection() {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(() => new Set());

  const toggleProject = (id: string) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const visibleProjects =
    filter === 'all'
      ? RESUME_DATA.projects
      : RESUME_DATA.projects.filter((project) => project.category === filter);

  return (
    <SectionShell
      id="work"
      index="01"
      eyebrow="Selected Engineering Work · Sweep Cursor Over Title"
      titleLines={['PROJECTS']}
      fluidColors={['#0a45ff', '#22d3ee', '#e8321f', '#ff8a1f']}
      accentColor="#0a45ff"
      description="Production-grade enterprise portals, relational SQL Server systems, Clean Architecture web apps, and cross-platform mobile tools."
    >
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-10 flex flex-wrap gap-2.5"
      >
        {FILTERS.map((item) => {
          const active = filter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item.key)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                active
                  ? 'border-transparent bg-gradient-to-r from-[#0a45ff] via-[#a855f7] to-[#ff4829] text-[#f6f4f0] shadow-sm'
                  : 'border-[#171412]/20 bg-[#efe9df]/60 text-[#171412] hover:border-[#171412]/50'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visibleProjects.map((project, idx) => {
          const isExpanded = !collapsedIds.has(project.id);
          const numberLabel = String(idx + 1).padStart(2, '0');
          const [fromColor, toColor] = PROJECT_PALETTES[idx % PROJECT_PALETTES.length];

          return (
            <LiquidGlassCard
              key={project.id}
              accentFrom={fromColor}
              accentTo={toColor}
              className="p-6 sm:p-8"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-4 font-['IBM_Plex_Mono',monospace] text-xs uppercase tracking-[0.16em] text-[#77716e]">
                  <span className="inline-flex items-center gap-2">
                    <span className="font-semibold" style={{ color: fromColor }}>
                      {numberLabel}
                    </span>
                    <span>·</span>
                    <span>{project.category}</span>
                  </span>
                  <span>{project.year}</span>
                </div>

                <h3 className="liquid-text font-['Inter',sans-serif] text-xl font-black tracking-tight sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-semibold" style={{ color: fromColor }}>
                  {project.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#171412]/85">
                  {project.highlights[0]}
                </p>

                {isExpanded && project.highlights.length > 1 && (
                  <ul className="mt-4 space-y-2.5 border-t border-[#171412]/10 pt-4 text-sm leading-relaxed text-[#57514e]">
                    {project.highlights.slice(1).map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span
                          aria-hidden
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{
                            background: `linear-gradient(135deg, ${fromColor}, ${toColor})`,
                          }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 border-t border-[#171412]/10 pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#171412]/10 bg-[#f6f4f0] px-2.5 py-1 font-['IBM_Plex_Mono',monospace] text-[11px] font-medium text-[#171412] transition group-hover:border-[#171412]/25"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.highlights.length > 1 && (
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleProject(project.id)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#171412] transition hover:opacity-75"
                  >
                    <Layers className="h-3.5 w-3.5" style={{ color: fromColor }} aria-hidden />
                    <span>{isExpanded ? 'Hide architecture details' : 'View architecture details'}</span>
                    {isExpanded ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden />
                    )}
                  </button>
                )}
              </div>
            </LiquidGlassCard>
          );
        })}
      </div>
    </SectionShell>
  );
}
