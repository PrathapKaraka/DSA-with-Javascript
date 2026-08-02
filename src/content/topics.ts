import { Topic } from '@/types/topic';
import { dsaModules } from './dsa';
import { javascriptModules } from './javascript';
import { reactModules } from './react';

export const topics: Topic[] = [
  {
    id: 'javascript',
    title: 'JavaScript',
    icon: '📜',
    description: 'JavaScript Fundamentals',
    modules: javascriptModules,
  },
  {
    id: 'react',
    title: 'React',
    icon: '⚛️',
    description: 'React.js Library',
    modules: reactModules,
  },
  {
    id: 'dsa',
    title: 'DSA',
    icon: '🧮',
    description: 'Data Structures & Algorithms',
    modules: dsaModules,
  },
];

export type { Topic } from '@/types/topic';
