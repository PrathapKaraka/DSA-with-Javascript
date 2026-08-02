import { SubModule } from '@/types/module';
import {
  reactMANGTrickySections,
  reactCodingProblemsMANG
} from './content';

export const reactTrickyQuestions: SubModule = {
  id: 'react-tricky-questions',
  title: 'MAANG Tricky Questions',
  sections: reactMANGTrickySections,
};

export const reactCodingProblems: SubModule = {
  id: 'react-coding-problems',
  title: 'Coding Problems',
  sections: reactCodingProblemsMANG,
};
