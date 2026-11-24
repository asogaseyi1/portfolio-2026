export type ProjectStatus = 'completed' | 'in-progress' | 'idea';

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'live' | 'code' | 'other';
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  status: ProjectStatus;
  stack: string[];
  highlights?: string[];
  links?: ProjectLink[];
  /** Short progress note shown on in-progress and idea cards. */
  progressNote?: string;
  /** Accent hue (0–360) used for the card's gradient art. */
  hue: number;
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  summary: string;
  location?: string;
  email?: string;
  github: string;
  linkedin?: string;
  resumeUrl?: string;
  availability: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}
