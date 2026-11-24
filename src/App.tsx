import { Contact } from './components/Contact';
import { FeaturedProject } from './components/FeaturedProject';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { profile, skills } from './data/profile';
import { featuredProject, projects } from './data/projects';

const all = [featuredProject, ...projects];
const stats = [
  { label: 'Projects shipped', value: all.filter((p) => p.status === 'completed').length },
  { label: 'In progress', value: all.filter((p) => p.status === 'in-progress').length },
  { label: 'Live demos', value: all.filter((p) => p.links?.some((l) => l.kind === 'live')).length },
];

const initials = profile.name
  .split(' ')
  .map((n) => n[0])
  .join('')
  .slice(0, 2);

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="backdrop" aria-hidden="true" />
      <Nav initials={initials} />
      <main id="main">
        <span id="top" />
        <Hero profile={profile} stats={stats} />
        <FeaturedProject project={featuredProject} />
        <Projects projects={projects} />
        <Skills groups={skills} />
        <Contact profile={profile} />
      </main>
      <footer className="footer container">
        <p className="muted">
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Vite.
        </p>
        <a href="#top" className="link">
          Back to top ↑
        </a>
      </footer>
    </>
  );
}
