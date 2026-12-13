export interface ProfileInfo {
  id: string;
  full_name: string;
  title: string;
  location: string;
  college: string;
  degree: string;
  bio: string;
  availability_status: string;
  email: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  portrait_url: string | null;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  objective: string | null;
  problem_statement: string | null;
  build_process: string | null;
  challenges: string | null;
  what_i_learned: string | null;
  tech_stack: string[];
  github_url: string | null;
  live_url: string | null;
  thumbnail_url: string | null;
  featured: boolean;
  sort_order: number;
}

export interface SkillItem {
  id: string;
  name: string;
  category: "core" | "exploring";
  domain: string;
  sort_order: number;
}

export interface TimelineItem {
  id: string;
  year: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  item_type: "education" | "experience" | "project";
  sort_order: number;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}