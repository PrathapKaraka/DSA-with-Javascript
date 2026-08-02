import { Module } from '@/types/module';
import { dsaOptimizationSections } from './content';

export const dsaOptimization: Module = {
  id: 'dsa-optimization',
  title: 'Optimization & Complexity',
  icon: '🚀',
  subModules: [
    {
      id: 'optimization-analysis',
      title: 'Analysis & Optimization',
      sections: dsaOptimizationSections,
    },
  ],
};
