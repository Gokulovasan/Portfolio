export interface PerformanceMetric {
  id: string;
  name: string;
  label: string;
  value: string;
  highlight: string;
  description: string;
  stats: { label: string; value: string }[];
  profileUrl: string;
  iconName?: string;
  badge?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  location: string;
  summary: string;
  impactBadge: string;
  achievements: string[];
  techStack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'all' | 'data-science' | 'full-stack' | 'systems';
  categoryLabel: string;
  tagline: string;
  description: string;
  impactMetric: string;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  gpa: string;
  location: string;
  focus: string[];
}
