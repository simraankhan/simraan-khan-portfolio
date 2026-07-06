/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface ResponseList<T> {
  response: {
    data: T[];
    total: number;
  };
  statusCode: number;
  timestamp: Date;
  requestId: string;
}

interface ResponseData<T> {
  response: T;
  statusCode: number;
  timestamp: Date;
  requestId: string;
}

interface ErroResponse {
  success: boolean;
  statusCode: number;
  path: string;
  timestamp: Date;
  message: string;
}

interface Profile {
  id: string;
  name: string;
  email: string;
  location: string;
  experience: number;
  education: string;
  visaStatus: string;
  aboutProfile: string;
  topSkills: string[];
  roles: string[];
  title: string;
  resumeUrl: string;
  educationCountry: string;
  educationInstitue: string;
}

interface SocialLink {
  id: string;
  title: string;
  label: string;
  url: string;
  platform: string;
}

interface Experience {
  id: string;
  role: string;
  company: string;
  country: string;
  startDate: Date;
  endDate?: Date;
  isCurrent?: boolean;
  responsibilities: Responsibility[];
  technologies: Technology[];
  title: string;
}

interface Responsibility {
  id: string;
  content: string;
  experienceId: string;
}

interface Technology {
  id: string;
  name: string;
  experienceId: string;
}

interface Card {
  id: string;
  title: string;
  description: string;
  slug: string;
  cardCategoryId: string;
  cardCategory: CardCategory;
}

interface CardCategory {
  id: string;
  name: string;
  description: string;
  slug: string;
}
