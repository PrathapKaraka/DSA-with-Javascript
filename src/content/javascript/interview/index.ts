import { SubModule } from '@/types/module';
import {
  interviewConceptsSections,
  codingProblemsSections,
  advancedTopicsSections,
  essentialQuestionsSection,
  designPatternsSection,
  commonMistakesSection,
  jsWebAPIsSection,
  performanceOptimizationSection,
  trickyQuestionsMANGSection
} from './content';

export const jsInterviewConcepts: SubModule = {
  id: 'js-interview-concepts',
  title: 'Interview Concepts',
  sections: interviewConceptsSections,
};

export const jsCodingProblems: SubModule = {
  id: 'js-coding-problems',
  title: 'Coding Problems',
  sections: codingProblemsSections,
};

export const jsAdvancedTopics: SubModule = {
  id: 'js-advanced-topics',
  title: 'Advanced Topics',
  sections: advancedTopicsSections,
};

export const jsEssentialQuestions: SubModule = {
  id: 'js-essential-questions',
  title: '100+ Essential Questions',
  sections: essentialQuestionsSection,
};

export const jsDesignPatterns: SubModule = {
  id: 'js-design-patterns',
  title: 'Design Patterns',
  sections: designPatternsSection,
};

export const jsCommonMistakes: SubModule = {
  id: 'js-common-mistakes',
  title: 'Common Mistakes',
  sections: commonMistakesSection,
};

export const jsWebAPIs: SubModule = {
  id: 'js-web-apis',
  title: 'Web APIs',
  sections: jsWebAPIsSection,
};

export const jsPerformance: SubModule = {
  id: 'js-performance',
  title: 'Performance Optimization',
  sections: performanceOptimizationSection,
};

export const jsTrickyQuestions: SubModule = {
  id: 'js-tricky-questions',
  title: 'MAANG Tricky Questions',
  sections: trickyQuestionsMANGSection,
};
