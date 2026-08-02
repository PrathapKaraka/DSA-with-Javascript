import { Module, SubModule } from '@/types/module';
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
import { reactAdvanced, reactAdvancedQuestions, reactStateManagement, reactMachineCoding } from './advanced';
import { reactTrickyQuestions, reactCodingProblems } from './maang-tricky';
import { htmlCssMasterclass } from '../html-css';

export const react19ModernModule: SubModule = {
  id: 'react-19-concurrent',
  title: 'React 18 & 19 Concurrent Mode, RSC & Actions',
  difficulty: 'Hard',
  tags: ['React 19', 'RSC', 'useTransition', 'useOptimistic', 'Actions'],
  sections: [
    {
      heading: 'React 19 Features & Architecture Overview',
      content: [
        '# React 18 & 19 Architecture',
        '',
        '### 1. React Server Components (RSC)',
        '- Execute exclusively on the server, returning zero JS payload to the client bundle.',
        '- Direct DB/FileSystem access without API boilerplate.',
        '',
        '### 2. Actions & Form Handling (`useActionState`, `useOptimistic`)',
        '- Native form submission state handling with automatic pending states and optimistic UI rollbacks.',
        '',
        '### 3. Concurrent Rendering (`useTransition`, `useDeferredValue`)',
        '- Prevents UI blocking during expensive re-renders by marking state updates as non-urgent transitions.'
      ].join('\n')
    },
    {
      heading: 'Optimistic UI Updates with React 19 useOptimistic Pattern',
      content: 'Here is how to build an optimistic comment list in React 19:',
      codeExample: [
        '// Simulated React 19 Optimistic State Pattern',
        'function createOptimisticState(initialItems) {',
        '  let currentItems = [...initialItems];',
        '',
        '  return {',
        '    getItems: () => currentItems,',
        '    addOptimistic: (newItem) => {',
        '      console.log("⚡ [Optimistic UI] Instantly adding temp item:", newItem.title);',
        '      currentItems = [...currentItems, { ...newItem, pending: true }];',
        '    },',
        '    confirmServerSuccess: (finalServerItem) => {',
        '      console.log("✅ [Server Confirmed] Replaced temp item with DB ID:", finalServerItem.id);',
        '      currentItems = currentItems.map(item => item.pending ? finalServerItem : item);',
        '    }',
        '  };',
        '}',
        '',
        'const commentsState = createOptimisticState([{ id: 1, title: "Great article!" }]);',
        'commentsState.addOptimistic({ title: "Awesome React 19 feature!" });',
        'console.log("UI Renders:", commentsState.getItems());',
        '',
        'setTimeout(() => {',
        '  commentsState.confirmServerSuccess({ id: 999, title: "Awesome React 19 feature!" });',
        '  console.log("Final UI State:", commentsState.getItems());',
        '}, 500);'
      ].join('\n')
    }
  ]
};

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
  title: 'Advanced React & DOM Architecture',
  icon: '🚀',
  subModules: [
    react19ModernModule,
    htmlCssMasterclass,
    reactStateManagement,
    reactMachineCoding,
    reactAdvanced,
    reactAdvancedQuestions
  ],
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
