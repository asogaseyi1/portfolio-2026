import type { Project } from '../data/types';
import { ArrowUpRight, Check, Code } from './Icons';
import { Reveal } from './Reveal';
import { StatusBadge } from './StatusBadge';

export function FeaturedProject({ project }: { project: Project }) {
  const live = project.links?.find((l) => l.kind === 'live');
  const code = project.links?.find((l) => l.kind === 'code');

  return (
    <section id="work" className="section container" aria-labelledby="featured-title">
      <Reveal>
        <p className="eyebrow">Featured project</p>
      </Reveal>
      <Reveal delay={80}>
        <article className="featured">
          <div className="featured__body">
            <div className="featured__meta">
              <StatusBadge status={project.status} />
              <span className="mono muted">Full-stack · Payments · Maps</span>
            </div>
            <h2 id="featured-title" className="featured__title">
              {project.title}
            </h2>
            <p className="featured__tagline">{project.tagline}</p>
            <p className="featured__desc">{project.description}</p>

            {project.highlights && (
              <ul className="featured__highlights">
                {project.highlights.map((h) => (
                  <li key={h}>
                    <Check className="featured__check" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}

            <ul className="tags" aria-label="Tech stack">
              {project.stack.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>

            <div className="featured__actions">
              {live && (
                <a href={live.href} className="btn btn--primary" target="_blank" rel="noreferrer">
                  {live.label} <ArrowUpRight />
                </a>
              )}
              {code && (
                <a href={code.href} className="btn btn--ghost" target="_blank" rel="noreferrer">
                  <Code /> {code.label}
                </a>
              )}
            </div>
          </div>

          {live && <FeaturedPreview href={live.href} title={project.title} />}
        </article>
      </Reveal>
    </section>
  );
}

/** A browser-frame mock that previews the product without needing a screenshot asset. */
function FeaturedPreview({ href, title }: { href: string; title: string }) {
  const host = new URL(href).host;

  return (
    <a className="preview" href={href} target="_blank" rel="noreferrer" aria-label={`Open the ${title} live demo`}>
      <div className="preview__chrome" aria-hidden="true">
        <span />
        <span />
        <span />
        <div className="preview__url mono">{host}</div>
      </div>
      <div className="preview__screen" aria-hidden="true">
        <div className="preview__map">
          <div className="preview__road preview__road--h" />
          <div className="preview__road preview__road--v" />
          <div className="preview__road preview__road--d" />
          <span className="pin" style={{ top: '22%', left: '18%' }}>$4/h</span>
          <span className="pin pin--hot" style={{ top: '46%', left: '52%' }}>$6/h</span>
          <span className="pin" style={{ top: '64%', left: '20%' }}>$3/h</span>
          <span className="pin" style={{ top: '16%', left: '68%' }}>$5/h</span>
        </div>
        <div className="preview__sheet">
          <div className="preview__line preview__line--lg" />
          <div className="preview__line" />
          <div className="preview__row">
            <div className="preview__chip" />
            <div className="preview__chip" />
          </div>
          <div className="preview__cta">Reserve · $18.40</div>
        </div>
      </div>
    </a>
  );
}
