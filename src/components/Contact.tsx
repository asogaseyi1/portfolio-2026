import type { Profile } from '../data/types';
import { GitHub, LinkedIn, Mail } from './Icons';
import { Reveal } from './Reveal';

export function Contact({ profile }: { profile: Profile }) {
  return (
    <section id="contact" className="section container" aria-labelledby="contact-title">
      <Reveal className="contact">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title" className="contact__title">
          Have a role or a project in mind? <span className="gradient-text">Let&rsquo;s talk.</span>
        </h2>
        <p className="section__lead">
          I&rsquo;m looking for software engineering roles where I can work across the stack and ship to real users.
        </p>
        <div className="contact__actions">
          {profile.email && (
            <a href={`mailto:${profile.email}`} className="btn btn--primary">
              <Mail /> {profile.email}
            </a>
          )}
          <a href={profile.github} className="btn btn--ghost" target="_blank" rel="noreferrer">
            <GitHub /> GitHub
          </a>
          {profile.linkedin && (
            <a href={profile.linkedin} className="btn btn--ghost" target="_blank" rel="noreferrer">
              <LinkedIn /> LinkedIn
            </a>
          )}
        </div>
      </Reveal>
    </section>
  );
}
