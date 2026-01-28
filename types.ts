
export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  graduationDate: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link?: string;
}

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  summary: string;
  jobTitle: string;
  industry: string;
  careerGoals: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
}

export interface AtsAnalysis {
  score: number;
  matchingKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
  jobTitleMatch: boolean;
  contentQuality: number;
}

export type TemplateId = 'modern' | 'classic' | 'creative';
