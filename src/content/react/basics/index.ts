import { SubModule } from '@/types/module';
import {
  reactIntroSections,
  jsxSections,
  propsSections,
  stateSections,
  hooksSections,
  advancedHooksSections,
  componentPatternsSections,
  performanceOptimizationSections,
  commonComponentsSections,
  interviewQuestionsSections,
  interviewChallengesSections,
} from './content';

export const reactIntroduction: SubModule = {
  id: 'react-introduction',
  title: 'React Fundamentals',
  sections: reactIntroSections,
};

export const reactJSX: SubModule = {
  id: 'react-jsx',
  title: 'JSX & Props',
  sections: jsxSections,
};

export const reactProps: SubModule = {
  id: 'react-props-communication',
  title: 'Props & Communication',
  sections: propsSections,
};

export const reactState: SubModule = {
  id: 'react-state-events',
  title: 'State & Events',
  sections: stateSections,
};

export const reactBasicHooks: SubModule = {
  id: 'react-basic-hooks',
  title: 'Basic Hooks (useState, useEffect)',
  sections: hooksSections,
};

export const reactAdvancedHooks: SubModule = {
  id: 'react-advanced-hooks',
  title: 'Advanced Hooks (useReducer, useContext, useRef)',
  sections: advancedHooksSections,
};

export const reactComponentPatterns: SubModule = {
  id: 'react-component-patterns',
  title: 'Component Patterns & Composition',
  sections: componentPatternsSections,
};

export const reactPerformance: SubModule = {
  id: 'react-performance',
  title: 'Performance & Optimization',
  sections: performanceOptimizationSections,
};

export const reactCommonComponents: SubModule = {
  id: 'react-common-components',
  title: 'Building Common Components',
  sections: commonComponentsSections,
};

export const reactInterviewQuestions: SubModule = {
  id: 'react-interview-questions',
  title: 'Interview Questions & Answers',
  sections: interviewQuestionsSections,
};

export const reactInterviewChallenges: SubModule = {
  id: 'react-interview-challenges',
  title: 'Coding Challenges & Practice',
  sections: interviewChallengesSections,
};
