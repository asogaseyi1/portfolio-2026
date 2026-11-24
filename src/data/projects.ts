import type { Project } from './types';

const gh = (repo: string) => `https://github.com/asogaseyi1/${repo}`;

export const featuredProject: Project = {
  id: 'parkshare',
  title: 'ParkShare',
  tagline: 'Peer-to-peer parking space sharing',
  description:
    'A marketplace where drivers find and book spaces from hosts nearby. Hosts list a spot, set their own rates, and get paid through Stripe. Guests search on a map, book a time window and message the host, all in one app.',
  status: 'completed',
  stack: ['React 19', 'TypeScript', 'Spring Boot 3', 'Java 21', 'MongoDB Atlas', 'Stripe', 'Google Maps API', 'JWT'],
  highlights: [
    'Real-time reservations with double-booking protection',
    'Airbnb-style pricing: itemised guest and host fees plus country-based tax',
    'Live Stripe charges, with automatic refunds when a guest or host cancels',
    'Map-based location search and autocomplete with Google Maps',
    'In-app messaging between guests and hosts on each listing',
    'Hosts can set special rates and per-guest discounts',
  ],
  links: [
    { label: 'Live demo', href: 'https://parkshare-repo.vercel.app/', kind: 'live' },
    { label: 'Source code', href: gh('Parkshare-repo'), kind: 'code' },
  ],
  hue: 145,
};

export const projects: Project[] = [
  {
    id: 'statlineguessr',
    title: 'StatLineGuessr',
    tagline: 'Sports trivia built on box scores',
    description:
      'A full-stack guessing game. You are shown a stat line or an iconic moment and have to name the NBA or NFL player behind it.',
    status: 'completed',
    stack: ['Java', 'React', 'REST API', 'Vercel'],
    links: [
      { label: 'Live', href: 'https://stat-line-guessr.vercel.app', kind: 'live' },
      { label: 'Code', href: gh('StatLineGuessr'), kind: 'code' },
    ],
    hue: 20,
  },
  {
    id: 'smart-food-inventory',
    title: 'Smart Food Inventory',
    tagline: 'Computer vision for your fridge',
    description:
      'A reCamera-powered system that recognises food items and keeps a live inventory, so you can see what you have before you shop.',
    status: 'completed',
    stack: ['Python', 'Computer Vision', 'reCamera', 'Web dashboard'],
    links: [
      { label: 'Live', href: 'https://smart-food-inventory-system.vercel.app', kind: 'live' },
      { label: 'Code', href: gh('reCamera_Project'), kind: 'code' },
    ],
    hue: 190,
  },
  {
    id: 'synrgy',
    title: 'Synrgy',
    tagline: 'HR management, simplified',
    description:
      'An HR tool for small teams that covers employee records, onboarding checklists, time-off requests and approvals in one dashboard.',
    status: 'in-progress',
    stack: ['React', 'TypeScript', 'REST API', 'SQL'],
    progressNote: 'Building the core employee and time-off workflows',
    links: [{ label: 'Code', href: gh('Synrgy'), kind: 'code' }],
    hue: 265,
  },
  {
    id: 'civix',
    title: 'Civix',
    tagline: 'On-demand help for snow and yard work',
    description:
      'A peer-to-peer marketplace. Residents post snow-shovelling and yard jobs, and local workers accept them in real time.',
    status: 'in-progress',
    stack: ['JavaScript', 'Node.js', 'Real-time updates', 'Geolocation'],
    progressNote: 'Building real-time job matching',
    links: [{ label: 'Code', href: gh('Civix'), kind: 'code' }],
    hue: 210,
  },
  {
    id: 'hirelens',
    title: 'HireLens',
    tagline: 'A job-search copilot',
    description:
      'Tracks your job applications, writes tailored resumes and cover letters, and generates AI-driven interview prep questions for each role.',
    status: 'in-progress',
    stack: ['C#', '.NET', 'LLM APIs', 'SQL'],
    progressNote: 'Building the AI resume and interview prep features',
    links: [{ label: 'Code', href: gh('HireLens'), kind: 'code' }],
    hue: 320,
  },
  {
    id: 'idea-devpulse',
    title: 'DevPulse',
    tagline: 'A GitHub activity dashboard',
    description:
      'Connects to the GitHub API and turns commits, PRs and review turnaround into clear charts, with a public profile page you can share.',
    status: 'idea',
    stack: ['React', 'TypeScript', 'GitHub GraphQL API', 'Charts'],
    progressNote: 'Good for showing data visualisation and OAuth',
    hue: 95,
  },
  {
    id: 'idea-splitwise-lite',
    title: 'TabSplit',
    tagline: 'Shared expenses for groups',
    description:
      'A mobile-first PWA for splitting bills between roommates and on group trips. It works offline, syncs once you reconnect, and calculates who owes whom.',
    status: 'idea',
    stack: ['React', 'PWA', 'IndexedDB', 'Spring Boot'],
    progressNote: 'Good for showing offline-first design and sync',
    hue: 45,
  },
];
