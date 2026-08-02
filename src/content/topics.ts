import { Topic } from '@/types/topic';
import { dsaModules } from './dsa';
import { javascriptModules } from './javascript';
import { reactModules } from './react';
import { systemDesignModules } from './system-design';
import { microFrontendModules } from './micro-frontends';

export const topics: Topic[] = [
  {
    id: 'javascript',
    title: 'JavaScript',
    icon: '📜',
    description: 'Core JS, ES6+, Event Loop & Security Architecture',
    modules: javascriptModules,
  },
  {
    id: 'react',
    title: 'React 18 & 19',
    icon: '⚛️',
    description: 'Virtual DOM vs Real DOM, Reconciliation, CSS Grid & RSC',
    modules: reactModules,
  },
  {
    id: 'system-design',
    title: 'System Design',
    icon: '🏗️',
    description: 'Frontend System Design & Web Vitals Architecture (5+ YOE)',
    modules: systemDesignModules,
  },
  {
    id: 'micro-frontends',
    title: 'Micro-Frontends',
    icon: '🧩',
    description: 'Module Federation, Single-SPA & Distributed UIs',
    modules: microFrontendModules,
  },
  {
    id: 'dsa',
    title: 'DSA',
    icon: '🧮',
    description: 'Data Structures, Algorithms & LeetCode Top Patterns',
    modules: dsaModules,
  },
];

export type { Topic } from '@/types/topic';
