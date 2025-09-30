import type { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'MoodMatch: AI Music Recommendation System',
    description: 'A full-stack mobile application that generates AI-based music and caption suggestions from uploaded images for personalized content creation. Awarded a gold medal for innovation.',
    mediaUrl: 'https://picsum.photos/seed/moodmatch/600/400',
    mediaType: 'image',
    projectUrl: '#',
    tags: ['React Native', 'Firebase', 'Python', 'FastAPI', 'Machine Learning', 'BLIP & CLIP'],
  },
  {
    id: 2,
    title: 'SkinSafe Mobile Application',
    description: 'A beauty and dermatology mobile application built with a 4-person agile development team. Served as the primary Frontend Developer, responsible for UI/UX design and development.',
    mediaUrl: 'https://picsum.photos/seed/skinsafe/600/400',
    mediaType: 'image',
    projectUrl: '#',
    tags: ['React.js', 'TypeScript', 'Mobile Development', 'Agile'],
  },
  {
    id: 3,
    title: 'CLC Utility Tool',
    description: 'A critical web-based utility tool for Micron Technology to manage SMT line drivers across multiple global sites, reducing manual checking time by 87%.',
    mediaUrl: 'https://picsum.photos/seed/clc-tool/600/400',
    mediaType: 'image',
    projectUrl: '#',
    tags: ['Angular', 'ASP.NET', 'C#', 'Bash Scripting', 'Scrum'],
  },
];
