import type { CSSProperties } from 'react';
import type { Project } from '../data/types';
import { ArrowUpRight, Code } from './Icons';
import { StatusBadge } from './StatusBadge';

export function ProjectCard({ project }: { project: Project }) {
  const style = { '--hue': project.hue } as CSSProperties;

  return (
    <article className={`card card--${project.status}`} style={style}>
      <div className="card__art" aria-hidden="true">
        <span className="card__monogram">{project.title.slice(0, 2)}</span>
      </div>
      <div className="card__body">
        <StatusBadge status={project.status} />
        <h3 className="card__title">{project.title}</h3>
        <p className="card__tagline">{project.tagline}</p>
        <p className="card__desc">{project.description}</p>
        {project.progressNote && <p className="card__note mono">→ {project.progressNote}</p>}
        <ul className="tags tags--sm" aria-label="Tech stack">
          {project.stack.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
        {project.links && project.links.length > 0 && (
          <div className="card__links">
            {project.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link">
                {l.kind === 'code' ? <Code /> : <ArrowUpRight />}
                {l.label}
                <span className="sr-only"> for {project.title}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
