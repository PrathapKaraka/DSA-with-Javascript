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
  title: 'Hand-Written JS Polyfills & Machine Coding',
  difficulty: 'Hard',
  tags: ['Polyfills', 'Promise.all', 'deepClone', 'EventEmitter', 'Array.reduce', 'MAANG'],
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
      heading: 'Polyfill 2: Array.prototype.reduce',
      content: 'Hand-written `Array.prototype.reduce` polyfill:',
      codeExample: [
        'Array.prototype.myReduce = function (callback, initialValue) {',
        '  if (typeof callback !== "function") {',
        '    throw new TypeError(callback + " is not a function");',
        '  }',
        '  const array = this;',
        '  let accumulator = initialValue;',
        '  let startIndex = 0;',
        '',
        '  if (accumulator === undefined) {',
        '    if (array.length === 0) {',
        '      throw new TypeError("Reduce of empty array with no initial value");',
        '    }',
        '    accumulator = array[0];',
        '    startIndex = 1;',
        '  }',
        '',
        '  for (let i = startIndex; i < array.length; i++) {',
        '    if (i in array) { // Skip sparse slots',
        '      accumulator = callback(accumulator, array[i], i, array);',
        '    }',
        '  }',
        '  return accumulator;',
        '};',
        '',
        'const sum = [1, 2, 3, 4].myReduce((acc, curr) => acc + curr, 0);',
        'console.log("myReduce Sum:", sum); // 10'
      ].join('\n')
    },
    {
      heading: 'Polyfill 3: Deep Clone with Circular Reference Handling',
      content: 'Production deep clone implementation handling objects, arrays, Maps, Sets, and circular references:',
      codeExample: [
        'function deepClone(obj, hash = new WeakMap()) {',
        '  if (obj === null || typeof obj !== "object") return obj;',
        '  if (obj instanceof Date) return new Date(obj);',
        '  if (obj instanceof RegExp) return new RegExp(obj);',
        '  if (hash.has(obj)) return hash.get(obj); // Handle circular reference',
        '',
        '  if (obj instanceof Map) {',
        '    const copyMap = new Map();',
        '    hash.set(obj, copyMap);',
        '    obj.forEach((val, key) => copyMap.set(deepClone(key, hash), deepClone(val, hash)));',
        '    return copyMap;',
        '  }',
        '',
        '  if (obj instanceof Set) {',
        '    const copySet = new Set();',
        '    hash.set(obj, copySet);',
        '    obj.forEach((val) => copySet.add(deepClone(val, hash)));',
        '    return copySet;',
        '  }',
        '',
        '  const result = Array.isArray(obj) ? [] : {};',
        '  hash.set(obj, result);',
        '',
        '  Reflect.ownKeys(obj).forEach((key) => {',
        '    result[key] = deepClone(obj[key], hash);',
        '  });',
        '',
        '  return result;',
        '}',
        '',
        'const original = { a: 1, b: { c: 2 } };',
        'original.circular = original;',
        'const cloned = deepClone(original);',
        'console.log("Cloned successfully with circular ref:", cloned.b.c === 2);'
      ].join('\n')
    },
    {
      heading: 'Polyfill 4: EventEmitter (Pub-Sub Pattern)',
      content: 'Hand-written `EventEmitter` class with `on`, `off`, `emit`, and `once`:',
      codeExample: [
        'class EventEmitter {',
        '  constructor() {',
        '    this.events = new Map();',
        '  }',
        '',
        '  on(eventName, listener) {',
        '    if (!this.events.has(eventName)) this.events.set(eventName, []);',
        '    this.events.get(eventName).push(listener);',
        '    return () => this.off(eventName, listener);',
        '  }',
        '',
        '  off(eventName, listener) {',
        '    if (!this.events.has(eventName)) return;',
        '    const listeners = this.events.get(eventName).filter(l => l !== listener);',
        '    this.events.set(eventName, listeners);',
        '  }',
        '',
        '  emit(eventName, ...args) {',
        '    if (!this.events.has(eventName)) return;',
        '    this.events.get(eventName).forEach(listener => listener(...args));',
        '  }',
        '',
        '  once(eventName, listener) {',
        '    const wrapper = (...args) => {',
        '      listener(...args);',
        '      this.off(eventName, wrapper);',
        '    };',
        '    return this.on(eventName, wrapper);',
        '  }',
        '}',
        '',
        'const emitter = new EventEmitter();',
        'const unsub = emitter.on("login", user => console.log("User logged in:", user));',
        'emitter.emit("login", "Prathap");',
        'unsub();',
        'emitter.emit("login", "Guest"); // Will not log'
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
