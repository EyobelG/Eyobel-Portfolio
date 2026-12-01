export interface Project {
  id: string;
  title: string;
  category: "Systems" | "Theory/Math" | "Web Apps" | "Machine Learning";
  tags: string[];
  description: string;
  details: string[];
  tech: string[];
  github?: string;
  marketplace?: string;
  liveUrl?: string;
  impact?: string;
  metricBadge?: string;
  coursework?: boolean;
  image?: string;
  gallery?: { src: string; caption?: string }[];
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  doi?: string;
  arxiv?: string;
  link?: string;
  description: string;
}

export interface Course {
  name: string;
  description: string;
  syllabus: string[];
  evaluations?: { metric: string; score: string }[];
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "Teaching" | "Research" | "Leadership" | "Engineering";
  bullets: string[];
  skills: string[];
  courses?: Course[];
  logoKey?: string;
}

export interface Education {
  institution: string;
  location: string;
  degree: string;
  period: string;
  website?: string;
  details?: string[];
}

export interface Certification {
  name: string;
  provider?: string;
  date?: string;
  link?: string;
}

export interface Museum {
  id: string;
  name: string;
  city: "Boston" | "New York" | "Los Angeles" | "San Francisco";
  description: string;
  x: number; // relative percentage 0-100 on city map
  y: number; // relative percentage 0-100 on city map
  lat: number;
  lng: number;
  visited: boolean;
  rating: number; // 1-5 stars
  personalNotes: string;
  highlightExhibits: string[];
  imageUrl: string;
  yearVisited?: string;
}

export interface Photo {
  id: string;
  type?: "image" | "video";
  src: string;
  caption: string;
  location: string;
}

export interface OpenSourcePR {
  number: string;
  title: string;
  url: string;
  mergedDate: string;
}

export interface OpenSourceIssue {
  number: string;
  title: string;
  url: string;
  status: string;
  fixedByUrl?: string;
}

export interface OpenSourceContribution {
  id: string;
  project: string;
  repo: string;
  repoUrl: string;
  siteUrl?: string;
  logo?: string;
  date: string;
  stack: string[];
  highlight: string;
  summary: string;
  details: string[];
  prs: OpenSourcePR[];
  issues?: OpenSourceIssue[];
}

