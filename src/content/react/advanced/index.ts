import { SubModule } from '@/types/module';
import { reactAdvancedSections, reactInterviewQuestionsAdvanced } from './content';

export const reactStateManagement: SubModule = {
  id: 'react-state-architecture',
  title: 'State Management & Machine Coding (Zustand vs Redux vs React Query)',
  difficulty: 'Hard',
  tags: ['React', 'Zustand', 'Redux Toolkit', 'React Query', 'State Management'],
  sections: [
    {
      heading: 'State Management Comparison Framework',
      content: [
        '# React State Management Architecture',
        '',
        '| Solution | Model | Best For | Server State Sync | Micro-Re-renders |',
        '|----------|-------|----------|-------------------|------------------|',
        '| **Context + useReducer** | Tree-scoped React state | Simple global theme/user | Manual `useEffect` | Re-renders all context consumers |',
        '| **Zustand** | Atomic / Un-directional store | Complex client state | Manual | Selector-based fine-grained re-renders |',
        '| **Redux Toolkit (RTK)** | Single immutable store tree | Large enterprise teams | RTK Query | Selector-based fine-grained re-renders |',
        '| **TanStack React Query** | Cache manager | Server Data / APIs | Auto background refetch & caching | Selector-based fine-grained re-renders |'
      ].join('\n')
    },
    {
      heading: 'Zustand Store Implementation Pattern',
      content: 'Here is a production Zustand store with middleware, selectors, and async actions:',
      codeExample: [
        '// Simulated Zustand Store Architecture',
        'function createZustandStore(createStateFn) {',
        '  let state;',
        '  const listeners = new Set();',
        '',
        '  const setState = (partial, replace) => {',
        '    const nextState = typeof partial === "function" ? partial(state) : partial;',
        '    if (!Object.is(nextState, state)) {',
        '      state = replace ? nextState : Object.assign({}, state, nextState);',
        '      listeners.forEach((listener) => listener(state));',
        '    }',
        '  };',
        '',
        '  const getState = () => state;',
        '  const subscribe = (listener) => {',
        '    listeners.add(listener);',
        '    return () => listeners.delete(listener);',
        '  };',
        '',
        '  state = createStateFn(setState, getState);',
        '  return { setState, getState, subscribe };',
        '}',
        '',
        '// Create User Store',
        'const useUserStore = createZustandStore((set) => ({',
        '  user: null,',
        '  isLoggedIn: false,',
        '  login: (name) => set({ user: { name }, isLoggedIn: true }),',
        '  logout: () => set({ user: null, isLoggedIn: false })',
        '}));',
        '',
        'useUserStore.subscribe((state) => console.log("Zustand State Update:", state));',
        'useUserStore.getState().login("Prathap Karaka");'
      ].join('\n')
    }
  ]
};

export const reactMachineCoding: SubModule = {
  id: 'react-machine-coding-autocomplete',
  title: 'Machine Coding: Custom Autocomplete & Focus Trap Modal',
  difficulty: 'Hard',
  tags: ['Machine Coding', 'Autocomplete', 'Modal', 'Focus Trap', 'Interview'],
  sections: [
    {
      heading: 'Designing a Custom Autocomplete / Typeahead Component',
      content: 'Key interview requirements: Debounce input, Keyboard navigation (ArrowUp/ArrowDown/Enter), Highlight search query text, Cache responses.',
      codeExample: [
        '// Autocomplete Logic & Controller Engine',
        'class AutocompleteEngine {',
        '  constructor(fetchSuggestionsFn, debounceMs = 300) {',
        '    this.fetchSuggestionsFn = fetchSuggestionsFn;',
        '    this.cache = new Map();',
        '    this.selectedIndex = -1;',
        '    this.suggestions = [];',
        '  }',
        '',
        '  async onInputChange(query) {',
        '    if (!query.trim()) {',
        '      this.suggestions = [];',
        '      return [];',
        '    }',
        '    if (this.cache.has(query)) {',
        '      console.log("Serving suggestions from cache for:", query);',
        '      return this.cache.get(query);',
        '    }',
        '    const results = await this.fetchSuggestionsFn(query);',
        '    this.cache.set(query, results);',
        '    this.suggestions = results;',
        '    return results;',
        '  }',
        '',
        '  handleKeyDown(key) {',
        '    if (key === "ArrowDown") {',
        '      this.selectedIndex = Math.min(this.selectedIndex + 1, this.suggestions.length - 1);',
        '    } else if (key === "ArrowUp") {',
        '      this.selectedIndex = Math.max(this.selectedIndex - 1, 0);',
        '    } else if (key === "Enter" && this.selectedIndex >= 0) {',
        '      return this.suggestions[this.selectedIndex];',
        '    }',
        '    return null;',
        '  }',
        '}',
        '',
        'const engine = new AutocompleteEngine(async (q) => ["React", "React Native", "Redux"].filter(item => item.toLowerCase().includes(q.toLowerCase())));',
        'engine.onInputChange("Rea").then(res => console.log("Suggestions:", res));'
      ].join('\n')
    }
  ]
};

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
