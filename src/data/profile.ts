import type { Profile, SkillGroup } from './types';

/**
 * Edit this file to personalise the site.
 * Leave optional fields (email, linkedin, resumeUrl, location) undefined to hide them.
 */
export const profile: Profile = {
  name: 'Oluwaseyi Asoga',
  role: 'Full-Stack Software Developer',
  headline: 'I build products people can actually use.',
  summary:
    'Full-stack developer working across React and TypeScript on the front end and Spring Boot, .NET and Node on the back end. I like taking an idea from a blank repo to a deployed product with payments, auth and real-time features.',
  location: undefined, // e.g. 'Toronto, ON'
  email: undefined, // e.g. 'you@example.com'
  github: 'https://github.com/asogaseyi1',
  linkedin: undefined, // e.g. 'https://www.linkedin.com/in/your-handle'
  resumeUrl: undefined, // e.g. '/resume.pdf' (drop the file in /public)
  availability: 'Open to new-grad and junior software roles',
};

export const skills: SkillGroup[] = [
  {
    label: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML & CSS', 'Responsive design', 'Accessibility'],
  },
  {
    label: 'Backend',
    items: ['Java · Spring Boot', 'C# · .NET', 'Node.js · Express', 'Python', 'REST API design', 'JWT auth'],
  },
  {
    label: 'Data & Cloud',
    items: ['MongoDB Atlas', 'SQL', 'Vercel', 'GitHub Actions', 'Docker'],
  },
  {
    label: 'Integrations',
    items: ['Stripe payments', 'Google Maps API', 'LLM APIs', 'WebSockets'],
  },
];
