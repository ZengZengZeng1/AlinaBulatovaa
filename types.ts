
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  link: string;
  category: 'web' | 'mobile' | 'ai' | 'design';
}

export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export enum Section {
  HERO = 'hero',
  ABOUT = 'about',
  SKILLS = 'skills',
  PROJECTS = 'projects',
  EXPERIENCE = 'experience',
  CONTACT = 'contact'
}

export interface CaseStudy {
  id: string;
  company: string;
  tagline?: string;
  role: string;
  period: string;
  task: string;
  taskPoints?: string[];
  idea?: string;
  reasons?: { title: string; text: string }[];
  realization: string[];
  imageUrl: string;
  imageSide?: 'left' | 'right';
  folderUrl: string;
  images?: string[];
  presentations?: { title: string; url: string }[];
}
