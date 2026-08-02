import { arraysModule } from './arrays';
import { linkedListsModule } from './linked-lists';
import { stacksQueuesModule } from './stacks-queues';
import { treesModule } from './trees';
import { graphsModule } from './graphs';
import { sortingModule } from './sorting';
import { dynamicProgrammingModule } from './dynamic-programming';
import { dsaInterviewPatterns } from './interview-patterns';
import { dsaMANGQuestions } from './maang-questions';
import { dsaOptimization } from './optimization';
import { Module } from '@/types/module';

export const dsaModules: Module[] = [
  arraysModule,
  linkedListsModule,
  stacksQueuesModule,
  treesModule,
  graphsModule,
  sortingModule,
  dynamicProgrammingModule,
  dsaInterviewPatterns,
  dsaMANGQuestions,
  dsaOptimization,
];
