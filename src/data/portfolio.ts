export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  points: string[];
  current?: boolean;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tools';
}

export const personalInfo = {
  name: 'Simraan Khan',
  title: 'Senior Software Engineer',
  tagline: 'Frontend Specialist · React & Next.js Expert',
  about:
    'Experienced and results-oriented Software Engineer with six years of expertise in frontend development, specializing in ReactJS and NextJS. Strong proficiency in NodeJS and hands-on experience with React Native. Proven track record in leading development initiatives within agile teams, delivering robust, scalable solutions across crypto trading, NFT, and Banking domains.',
  phone: '+971 523 209 463',
  email: 'simraankhan358@gmail.com',
  location: 'Dubai, UAE',
  linkedin: 'https://linkedin.com/in/simraan-khan',
  github: 'https://github.com/simraankhan',
  portfolio: 'https://simraan-khan.dev',
  nationality: 'Sri Lankan',
  visaStatus: 'Employment Visa',
  languages: ['Tamil (Native)', 'English (Professional)'],
  yearsOfExperience: 6,
};

export const experiences: Experience[] = [
  {
    title: 'Senior Software Engineer – Frontend',
    company: 'Aria Star Technology',
    location: 'Dubai, UAE',
    period: '2025 – 2026',
    current: true,
    points: [
      'Led frontend development for the crypto trading platform Robi Trader.',
      'Designed and enhanced a scalable application architecture using React.js (TypeScript), React Hooks, Redux, Tailwind CSS, and Ant Design.',
      'Optimized the marketing website, achieving an SEO score of up to 92%, and improved overall performance and accessibility scores to above 90%.',
      'Developed and implemented new features within the Admin Panel and User Dashboard to efficiently manage trading data, support product promotions, and enhance overall user experience.',
    ],
  },
  {
    title: 'Senior Software Engineer – Frontend',
    company: 'Acentura (Pvt) Ltd',
    location: 'Sri Lanka',
    period: '2023 – 2025',
    points: [
      'Frontend development for a core banking & finance system at LOLC Finance PLC.',
      'Developed and enhanced a scalable system leveraging ReactJS (TypeScript), React Hooks, React Redux, TailwindCSS, and Ant Design.',
      'Participated in planning, coordination, and cross-team implementation.',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'Yaala Labs (Pvt) Ltd',
    location: 'UK (Remote)',
    period: '2021 – 2023',
    points: [
      'Built and deployed new features for the NFT Marketplace (p8-NFT) and trading platform (LedgerEdge).',
      'Implemented the frontend using ReactJS (TypeScript), CSS pre-processor (SASS), and Ant Design to deliver a responsive and consistent user interface.',
      'Improved and developed APIs using Node.js and AWS Lambda functions to deliver scalable and serverless backend solutions.',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'Lucky HR Solution',
    location: 'Qatar (Remote)',
    period: '2020 – 2021',
    points: [
      'Designed and developed the Mobile app (VacancySL) and its admin panel.',
      'Developed a mobile application using React Native and an admin panel using ReactJS, integrating Firebase Realtime Database and Node.js Cloud Functions for real-time data synchronization and backend automation.',
      'Enabled job listings and notifications for vacancy alerts in the Sri Lankan job market.',
    ],
  },
];

export const skills: Skill[] = [
  { name: 'TypeScript', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend' },
  { name: 'React.js', category: 'frontend' },
  { name: 'Next.js', category: 'frontend' },
  { name: 'React Native', category: 'frontend' },
  { name: 'Tailwind CSS', category: 'frontend' },
  { name: 'Redux', category: 'frontend' },
  { name: 'React Hooks', category: 'frontend' },
  { name: 'Ant Design', category: 'frontend' },
  { name: 'SASS/SCSS', category: 'frontend' },
  { name: 'Node.js', category: 'backend' },
  { name: 'NestJS', category: 'backend' },
  { name: 'AWS Lambda', category: 'backend' },
  { name: 'Firebase', category: 'backend' },
  { name: 'REST APIs', category: 'backend' },
  { name: 'MySQL', category: 'database' },
  { name: 'PostgreSQL', category: 'database' },
  { name: 'MongoDB', category: 'database' },
  { name: 'Git', category: 'tools' },
  { name: 'Agile/Scrum', category: 'tools' },
];

export const achievements = [
  { metric: '92%', label: 'SEO Score', sublabel: 'Robi Trader Website' },
  { metric: '90%+', label: 'Performance', sublabel: 'Accessibility Score' },
  { metric: '6+', label: 'Years', sublabel: 'of Experience' },
  { metric: '4', label: 'Industries', sublabel: 'Crypto · NFT · Banking · HR' },
];

export const education = {
  degree: 'B.Sc (Hons.) in Information Technology',
  institution: 'University of Moratuwa',
  country: 'Sri Lanka',
};
