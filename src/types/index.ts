export interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
  external?: boolean;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  author: {
    name: string;
    role: string;
    bio: string;
    location: string;
    email: string;
    phone?: string;
  };
  social: {
    github: string;
    linkedin: string;
    codechef?: string;
    leetcode?: string;
    hackerrank?: string;
    twitter?: string;
    whatsapp?: string;
  };
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: "AI/ML" | "Full-Stack" | "Mobile" | "Systems" | "UI/UX";
  tags: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  metrics?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location?: string;
  description: string[];
  technologies: string[];
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    level?: string;
    icon?: string;
  }[];
}

