import { Module } from '@/types/module';
import { dsaMANGQuestionsSections } from './content';

export const dsaMANGQuestions: Module = {
  id: 'dsa-maang-questions',
  title: 'MAANG Questions',
  icon: '⚡',
  subModules: [
    {
      id: 'maang-questions-tricky',
      title: 'Tricky Questions',
      sections: dsaMANGQuestionsSections,
    },
  ],
};
