import { Module } from '@/types/module';
import {
  reactIntroduction,
  reactJSX,
  reactProps,
  reactState,
  reactBasicHooks,
  reactAdvancedHooks,
  reactComponentPatterns,
  reactPerformance,
  reactCommonComponents,
  reactInterviewQuestions,
  reactInterviewChallenges,
} from './basics';
import { reactHooks } from './hooks';
import { reactAdvanced, reactAdvancedQuestions } from './advanced';
import { reactTrickyQuestions, reactCodingProblems } from './maang-tricky';

export const reactBasicsModule: Module = {
  id: 'react-basics',
  title: 'React Fundamentals',
  icon: '⚛️',
  subModules: [
    reactIntroduction,
    reactJSX,
    reactProps,
    reactState,
    reactBasicHooks,
    reactAdvancedHooks,
    reactComponentPatterns,
    reactPerformance,
    reactCommonComponents,
    reactInterviewQuestions,
    reactInterviewChallenges,
  ],
};

export const reactHooksModule: Module = {
  id: 'react-hooks',
  title: 'React Hooks Deep Dive',
  icon: '🪝',
  subModules: [reactHooks],
};

export const reactAdvancedModule: Module = {
  id: 'react-advanced',
  title: 'Advanced React',
  icon: '🚀',
  subModules: [reactAdvanced, reactAdvancedQuestions],
};

export const reactInterviewModule: Module = {
  id: 'react-interview',
  title: 'Interview Preparation',
  icon: '🎓',
  subModules: [reactTrickyQuestions, reactCodingProblems],
};

export const reactModules: Module[] = [
  reactBasicsModule,
  reactHooksModule,
  reactAdvancedModule,
  reactInterviewModule,
];
