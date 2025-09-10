export type SkillCategory = 'Frontend' | 'Cloud & DevOps' | 'Languages' | 'Backend' | 'Databases' | 'Tools';

export interface Skill {
  name: string;
  category: SkillCategory;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  location: string;
}

export interface Education {
  degree: string;
  institution: string;
}
