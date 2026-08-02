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

export const jsPolyfills: SubModule = {
  id: 'js-polyfills-master',
  title: 'Hand-Written JavaScript Polyfills (MAANG)',
  difficulty: 'Hard',
  tags: ['Polyfills', 'Promise.all', 'bind', 'debounce', 'throttle', 'MAANG'],
  sections: [
    {
      heading: 'Hand-Written Polyfill Guide',
      content: [
        '# Machine Coding: Hand-Written Polyfills',
        '',
        'In top frontend interviews, you are expected to write polyfills from scratch without using built-in methods.'
      ].join('\n')
    },
    {
      heading: 'Polyfill 1: Promise.all',
      content: 'Implementation of `Promise.all` taking array of promises:',
      codeExample: [
        '// Production Polyfill for Promise.all',
        'Promise.myAll = function (promises) {',
        '  return new Promise((resolve, reject) => {',
        '    if (!Array.isArray(promises)) {',
        '      return reject(new TypeError("Argument must be an Array"));',
        '    }',
        '    const results = [];',
        '    let completedCount = 0;',
        '    if (promises.length === 0) return resolve(results);',
        '',
        '    promises.forEach((promiseItem, index) => {',
        '      Promise.resolve(promiseItem)',
        '        .then((val) => {',
        '          results[index] = val;',
        '          completedCount++;',
        '          if (completedCount === promises.length) {',
        '            resolve(results);',
        '          }',
        '        })',
        '        .catch((err) => reject(err));',
        '    });',
        '  });',
        '};',
        '',
        '// Test Promise.myAll using await',
        'console.log("Running Promise.myAll test...");',
        'const res = await Promise.myAll([',
        '  Promise.resolve(10),',
        '  new Promise(r => setTimeout(() => r(20), 100)),',
        '  30',
        ']);',
        'console.log("Promise.myAll Result:", res);'
      ].join('\n')
    },
    {
      heading: 'Polyfill 2: Debounce & Throttle',
      content: 'Debounce vs Throttle hand-written implementations:',
      codeExample: [
        '// Debounce: Delays execution until ms after last invocation',
        'function debounce(fn, delay) {',
        '  let timer = null;',
        '  return function (...args) {',
        '    const context = this;',
        '    clearTimeout(timer);',
        '    timer = setTimeout(() => {',
        '      fn.apply(context, args);',
        '    }, delay);',
        '  };',
        '}',
        '',
        '// Throttle: Guarantees execution at most once per delay ms',
        'function throttle(fn, delay) {',
        '  let lastCall = 0;',
        '  return function (...args) {',
        '    const now = Date.now();',
        '    if (now - lastCall >= delay) {',
        '      lastCall = now;',
        '      fn.apply(this, args);',
        '    }',
        '  };',
        '}',
        '',
        'const logMsg = debounce((msg) => console.log("Debounced:", msg), 300);',
        'logMsg("Event 1"); logMsg("Event 2"); logMsg("Event 3");'
      ].join('\n')
    }
  ]
};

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
