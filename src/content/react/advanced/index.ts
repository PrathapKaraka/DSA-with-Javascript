import { SubModule } from '@/types/module';
import { reactAdvancedSections, reactInterviewQuestionsAdvanced } from './content';

export const reactAdvanced: SubModule = {
  id: 'react-advanced',
  title: 'Advanced Concepts',
  sections: reactAdvancedSections,
};

export const reactAdvancedQuestions: SubModule = {
  id: 'react-advanced-questions',
  title: 'Advanced Questions',
  sections: reactInterviewQuestionsAdvanced,
};
