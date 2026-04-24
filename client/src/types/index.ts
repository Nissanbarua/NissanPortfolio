export interface SocialLink {
  platform: string;
  url: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Introduction {
  _id?: string;
  name: string;
  tagline: string;
  bio: string;
  avatarUrl: string;
  socialLinks: SocialLink[];
  resumeUrl: string;
}

export interface Study {
  _id?: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startYear: number;
  endYear: number;
  description: string;
  logoUrl: string;
}

export interface Experience {
  _id?: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string | null;
  description: string;
  technologies: string[];
  logoUrl: string;
}

export interface Project {
  _id?: string;
  title: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  thumbnailUrl: string;
  featured: boolean;
}

export interface Header {
  _id?: string;
  logoText: string;
  navLinks: NavLink[];
}

export interface Footer {
  _id?: string;
  copyrightText: string;
  socialLinks: SocialLink[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
