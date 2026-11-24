import { useMemo, useState } from 'react';
import type { Project, ProjectStatus } from '../data/types';
import { ProjectCard } from './ProjectCard';
import { Reveal } from './Reveal';
import { statusLabel } from './StatusBadge';

type Filter = 'all' | ProjectStatus;
const filters: Filter[] = ['all', 'completed', 'in-progress', 'idea'];

export function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>('all');

  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: projects.length, completed: 0, 'in-progress': 0, idea: 0 };
    for (const p of projects) c[p.status]++;
    return c;
  }, [projects]);

  const visible = filter === 'all' ? projects : projects.filter((p) => p.status === filter);

  return (
    <section id="projects" className="section container" aria-labelledby="projects-title">
      <Reveal className="section__head">
        <p className="eyebrow">More work</p>
        <h2 id="projects-title" className="section__title">
          Shipped, in progress, and up next
        </h2>
        <p className="section__lead">
          Some of these are live, some are still being built, and the last group is what I plan to build next.
        </p>
      </Reveal>

      <div className="filters" role="group" aria-label="Filter projects by status">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className={`filter ${filter === f ? 'is-active' : ''}`}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f === 'all' ? 'All' : statusLabel[f]}
            <span className="filter__count">{counts[f]}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
      </p>

      <div className="grid">
        {visible.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 70} className="grid__item">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
