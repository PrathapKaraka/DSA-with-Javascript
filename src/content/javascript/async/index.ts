import { SubModule } from '@/types/module';
import { asyncBasicsSections, promisesSections, asyncAwaitSections } from './content';

export const jsAsyncBasics: SubModule = {
  id: 'js-async-basics',
  title: 'Event Loop & Callbacks',
  difficulty: 'Medium',
  tags: ['JavaScript', 'Async', 'Event Loop', 'Microtasks'],
  timeComplexity: 'O(1) async dispatch',
  sections: asyncBasicsSections,
  quiz: [
    {
      id: 'js-async-q1',
      question: 'Which queue has higher execution priority in the JavaScript Event Loop?',
      options: ['Macrotask Queue (setTimeout)', 'Microtask Queue (Promises)', 'DOM Event Queue', 'Network Queue'],
      correctAnswer: 1,
      explanation: 'Microtask queue (Promises, process.nextTick, queueMicrotask) is completely drained after each call stack frame before processing macrotasks like setTimeout.'
    }
  ]
};

export const jsPromises: SubModule = {
  id: 'js-promises',
  title: 'Promises & Static Methods',
  difficulty: 'Medium',
  tags: ['JavaScript', 'Promise', 'Promise.all', 'Interview'],
  sections: promisesSections,
  quiz: [
    {
      id: 'js-promise-q1',
      question: 'What happens when one Promise in Promise.all() rejects?',
      options: [
        'The entire Promise.all() immediately rejects with that error',
        'It waits for all other promises to finish first',
        'It ignores the rejected promise and returns successful ones',
        'It returns an object with status: rejected'
      ],
      correctAnswer: 0,
      explanation: 'Promise.all() is fail-fast: if any input promise rejects, the returned promise immediately rejects with that rejection reason.'
    }
  ]
};

export const jsAsyncAwait: SubModule = {
  id: 'js-async-await',
  title: 'Async/Await & Error Handling',
  difficulty: 'Medium',
  tags: ['JavaScript', 'Async/Await', 'ES2017', 'Clean Code'],
  sections: asyncAwaitSections,
};
