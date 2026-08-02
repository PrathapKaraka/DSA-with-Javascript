import { Module } from '@/types/module';
import { dsaInterviewPatternsSections } from './content';

export const dsaInterviewPatterns: Module = {
  id: 'dsa-interview-patterns',
  title: 'Interview Patterns',
  icon: '🎯',
  subModules: [
    {
      id: 'interview-patterns-techniques',
      title: 'Techniques & Problems',
      sections: dsaInterviewPatternsSections,
    },
  ],
};
