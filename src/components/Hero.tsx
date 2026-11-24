import type { Profile } from '../data/types';
import { GitHub } from './Icons';

interface HeroProps {
  profile: Profile;
  stats: { label: string; value: number }[];
}

export function Hero({ profile, stats }: HeroProps) {
  const firstName = profile.name.split(' ')[0];

  return (
    <section className="hero container" aria-labelledby="hero-title">
      <p className="pill">
        <span className="pulse" aria-hidden="true" />
        {profile.availability}
      </p>
      <h1 id="hero-title" className="hero__title">
        Hi, I&rsquo;m {firstName}.
        <br />
        <span className="gradient-text">{profile.headline}</span>
      </h1>
      <p className="hero__role mono">
        {profile.role}
        {profile.location ? ` · ${profile.location}` : ''}
      </p>
      <p className="hero__summary">{profile.summary}</p>

      <div className="hero__actions">
        <a href="#work" className="btn btn--primary">
          See featured work
        </a>
        <a href={profile.github} className="btn btn--ghost" target="_blank" rel="noreferrer">
          <GitHub /> GitHub
        </a>
        {profile.resumeUrl && (
          <a href={profile.resumeUrl} className="btn btn--ghost" target="_blank" rel="noreferrer">
            Résumé
          </a>
        )}
      </div>

      <dl className="hero__stats">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
