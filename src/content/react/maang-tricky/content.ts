import { ContentSection } from '@/types/module';

export const reactMANGTrickySections: ContentSection[] = [
  {
    content: `
# React MAANG & MNC Tricky Questions

50+ actual tricky questions from Google, Meta, Amazon, Netflix, Apple, Microsoft interviews.
`
  },
  {
    heading: 'Rendering & Re-rendering Tricky Questions',
    content: `Questions about React's rendering behavior and optimization.`,
    codeExample: `// Q1: How many times does this render?
function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Child1 />
      <Child2 count={count} />
      <button onClick={() => setCount(count + 1)}>Click</button>
    </div>
  );
}

// Answer: Child1 renders every time (no memo)
// Child2 renders only when count changes
// App always renders (state change)

// Q2: What's the output?
function Parent() {
  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    console.log('Parent effect');
  });

  return (
    <Child key={toggle} />
  );
}

// Answer: New Child instance created on toggle
// Old Child unmounts, new Child mounts
// Effects run in order: cleanup, new effect

// Q3: Stale closure in effects
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      console.log(count); // Always logs 0
    }, 1000);

    return () => clearInterval(interval);
  }, []); // Missing count dependency

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

// Fix: Add count to dependency array
useEffect(() => {
  const interval = setInterval(() => {
    console.log(count); // Logs current count
  }, 1000);

  return () => clearInterval(interval);
}, [count]);

// Q4: Batching behavior
function Form() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleChange = (e) => {
    setName(e.target.value);
    setEmail(e.target.value);
    // React 18: Both batched into single render
    // React 17: Separate renders if async
  };

  return <input onChange={handleChange} />;
}

// Q5: Ref stability
function Component() {
  const ref1 = useRef(null);
  const ref2 = useRef(() => {});

  useEffect(() => {
    console.log('Ref changed'); // Never logs
  }, [ref1, ref2]); // Same reference every render

  return <div ref={ref1}>Content</div>;
}

// Q6: useMemo dependency trap
function List() {
  const [items, setItems] = useState([1, 2, 3]);

  const sortedItems = useMemo(() => {
    console.log('Sorting');
    return [...items].sort();
  }, [items]); // items is object, always changes

  return <div>{sortedItems.join(',')}</div>;
}

// Q7: useCallback with missing dependencies
function Parent2() {
  const [count, setCount] = useState(0);

  const callback = useCallback(() => {
    console.log(count); // Always logs 0
  }, []); // Missing count dependency

  return (
    <Child callback={callback} />
  );
}

// Q8: Context provider re-renders children
function AppProvider() {
  const [theme, setTheme] = useState('light');

  const value = {
    theme,
    toggleTheme: () => setTheme(t => t === 'light' ? 'dark' : 'light')
  };

  return (
    <ThemeContext.Provider value={value}>
      <Header /> {/* Re-renders on theme change */}
      <Main /> {/* Re-renders on theme change */}
      <Footer /> {/* Re-renders on theme change */}
    </ThemeContext.Provider>
  );
}

// Fix: Memoize value object
const value = useMemo(
  () => ({ theme, toggleTheme }),
  [theme]
);

// Q9: Key prop change
function List2() {
  const [items, setItems] = useState([
    { id: 1, name: 'A' },
    { id: 2, name: 'B' }
  ]);

  return (
    <ul>
      {items.map(item => (
        <li key={Math.random()}>{item.name}</li>
        // New key on every render - unmounts/remounts components!
      ))}
    </ul>
  );
}

// Q10: Infinite loop with useEffect
function BadComponent() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/data')
      .then(r => r.json())
      .then(setData);
    // Missing dependency array - runs every render - INFINITE LOOP!
  });

  return <div>{data}</div>;
}

// Fix: Add empty dependency array
useEffect(() => {
  fetch('/api/data')
    .then(r => r.json())
    .then(setData);
}, []); // Runs once on mount`
  },
  {
    heading: 'State Management & Hooks Tricky',
    content: `Advanced state management edge cases.`,
    codeExample: `// Q1: setState not updating immediately
function Counter() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
    console.log(count); // Still logs old value
    // State update is asynchronous
  };

  return (
    <div>
      <p>{count}</p>
      <button onClick={handleClick}>Click</button>
    </div>
  );
}

// Q2: Multiple setState in batch
function Handler() {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);

  const handleClick = () => {
    setX(x + 1);
    setY(y + 1);
    // React 18: Automatically batched
    // React 17: Batched in events, not in async callbacks
  };

  return <button onClick={handleClick}>Click</button>;
}

// Q3: setState in async callback NOT batched (React 17)
function AsyncHandler() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setTimeout(() => {
      setCount(count + 1); // Not batched
      setCount(count + 1); // Causes 2 renders
    }, 0);
  };

  return <button onClick={handleClick}>Click</button>;
}

// Q4: setState with object mutation
function BadState() {
  const [state, setState] = useState({ count: 0 });

  const increment = () => {
    state.count++; // Wrong - mutating state
    setState(state); // React thinks nothing changed
  };

  return (
    <button onClick={increment}>Count: {state.count}</button>
  );
}

// Fix:
const increment = () => {
  setState({ ...state, count: state.count + 1 });
};

// Q5: useReducer with complex actions
const initialState = { count: 0, loading: false, error: null };

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, count: state.count + 1 };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      throw new Error('Unknown action');
  }
}

function Component() {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Q: What if we forget break/return in switch?
  // Answer: Falls through to next case (common bug)
}

// Q6: Custom hook state isolation
function useCounter() {
  const [count, setCount] = useState(0);
  return { count, increment: () => setCount(count + 1) };
}

function Component1() {
  const counter1 = useCounter(); // Separate state
}

function Component2() {
  const counter2 = useCounter(); // Separate state
}

// Q7: Stale closure in event handlers
function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s + 1); // Correct - uses functional update
      // Not: setSeconds(seconds + 1); // Wrong - stale closure
    }, 1000);

    return () => clearInterval(interval);
  }, []); // Safe - no dependency needed with functional update

  return <p>{seconds}s</p>;
}

// Q8: Custom hook with closure
function useAsync(fn, dependencies = []) {
  const [state, setState] = useState('idle');

  useEffect(() => {
    setState('pending');
    let isMounted = true;

    fn().then(result => {
      if (isMounted) {
        setState('success');
      }
    });

    return () => {
      isMounted = false; // Prevent setState after unmount
    };
  }, dependencies);

  return state;
}

// Q9: Dependencies array gotchas
function Component2() {
  const object = { id: 1 }; // New object every render

  useEffect(() => {
    console.log('Effect');
  }, [object]); // Always runs - different reference each render

  // Fix:
  useEffect(() => {
    console.log('Effect');
  }, [object.id]); // Only primitive value
}

// Q10: Hook order matters
function BadOrder() {
  if (condition) {
    const [state, setState] = useState(0); // Wrong! Conditional hook
  }

  // React can't track hook calls if order changes
  // Rules of Hooks: always call at top level
}`
  },
  {
    heading: 'Performance & Optimization Tricky',
    content: `Common performance pitfalls.`,
    codeExample: `// Q1: Inline object as prop
function Parent() {
  return <Child style={{ color: 'red' }} />; // New object every render
}

// Child re-renders even if memo'd
const Child = memo(function({ style }) {
  return <div style={style}>Child</div>;
});

// Fix: Move outside or useMemo
const style = useMemo(() => ({ color: 'red' }), []);
return <Child style={style} />;

// Q2: Inline function as prop
function Parent2() {
  return (
    <Child onClick={() => console.log('clicked')} />
    // New function every render
  );
}

// Fix: useCallback
const handleClick = useCallback(() => {
  console.log('clicked');
}, []);
return <Child onClick={handleClick} />;

// Q3: Map without key
function List() {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li> // Bad! Use unique ID
      ))}
    </ul>
  );
}

// Q4: Big useMemo dependency array
function Component3() {
  const dependencies = [obj.a, obj.b, obj.c, obj.d];

  const result = useMemo(() => {
    return complexCalculation(dependencies);
  }, dependencies); // Large array - recalculates often

  // Better: Wrap object or use useCallback
}

// Q5: Missing async cleanup
function DataFetcher() {
  useEffect(() => {
    fetch('/api/data')
      .then(r => r.json())
      .then(setData); // Can set state after unmount!

    // Missing cleanup - memory leak
  }, []);

  // Fix:
  useEffect(() => {
    let isMounted = true;

    fetch('/api/data')
      .then(r => r.json())
      .then(data => {
        if (isMounted) setData(data);
      });

    return () => {
      isMounted = false;
    };
  }, []);
}

// Q6: Large context value
function AppProvider() {
  const [state, dispatch] = useReducer(reducer, initialState);

  // All context consumers re-render on any state change
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// Fix: Split contexts or memoize value
const value = useMemo(() => ({ state, dispatch }), [state]);

// Q7: Refs with dependencies
function Component4() {
  const ref = useRef();

  useEffect(() => {
    ref.current = new Listener();

    return () => ref.current?.cleanup();
  }, []); // Ref doesn't need dependency

  // But if ref depends on state...
  const stateRef = useRef(null);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);
}

// Q8: useReducer with stale closure
function Reducer() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const handler = () => {
      dispatch({ type: 'ACTION', payload: state }); // Stale state
    };

    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []); // Missing state dependency

  // Fix: Include state in dependencies
}

// Q9: Debounce in effect
function SearchComponent() {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      search(query);
    }, 500);

    return () => clearTimeout(timer); // Cleanup important
  }, [query]); // Timeout created on every keystroke

  // Better: Custom useDebounce hook
}

// Q10: Race conditions in effects
function UserProfile() {
  const [user, setUser] = useState(null);
  const [userId, setUserId] = useState(1);

  useEffect(() => {
    fetch(\`/api/user/\${userId}\`)
      .then(r => r.json())
      .then(setUser); // If userId changes - race condition!
  }, [userId]);

  // Fix: Abort controller
  useEffect(() => {
    const controller = new AbortController();

    fetch(\`/api/user/\${userId}\`, { signal: controller.signal })
      .then(r => r.json())
      .then(setUser);

    return () => controller.abort();
  }, [userId]);
}`
  },
  {
    heading: 'Type Coercion & Edge Cases',
    content: `React-specific type coercion and edge cases.`,
    codeExample: `// Q1: Children prop type
function Component({ children }) {
  console.log(typeof children); // "object" for single, array for multiple
  return <div>{children}</div>;
}

// Q2: Fragment with key
<React.Fragment key={id}> {/* Only key prop allowed */}
  <Header />
</React.Fragment>

// Q3: className with object
<div className={{ color: 'red' }}> {/* Wrong - classNames library */}
  Content
</div>

// Use classNames library or:
<div className={condition ? 'red' : 'blue'}>
  Content
</div>

// Q4: Event object in async
function Handler() {
  const handleClick = (e) => {
    setTimeout(() => {
      console.log(e.type); // null! Event object is recycled
    }, 0);
  };

  // Fix: Store event value
  const handleClick2 = (e) => {
    const type = e.type;
    setTimeout(() => {
      console.log(type); // Works
    }, 0);
  };
}

// Q5: SVG attributes
<svg>
  <circle r={5} className="circle" /> {/* camelCase for attributes */}
</svg>

// Q6: Data attributes
<div data-testid="button"> {/* data-* kebab-case */}
  Click me
</div>

// Q7: Controlled input with value prop
<input value={undefined} /> {/* Becomes uncontrolled! */}
<input value={value || ''} /> {/* Better - always string */}

// Q8: Boolean attributes
<input disabled /> {/* True */}
<input disabled={true} /> {/* True */}
<input disabled={false} /> {/* Still True in HTML! */}

// Fix: Use ternary or conditional rendering
{condition && <input disabled />}

// Q9: Promise in JSX
function Component2() {
  return (
    <div>
      {Promise.resolve('text')} {/* Renders empty! */}
    </div>
  );
}

// Q10: Function as child
<Component>{() => <div>Child</div>}</Component> {/* Renders function! */}
// Need to call it in render method`
  }
];

export const reactCodingProblemsMANG: ContentSection[] = [
  {
    content: `
# React Coding Problems - MAANG Level

Implement common patterns and utilities.
`
  },
  {
    heading: 'Common React Implementations',
    content: `Frequently asked coding problems in interviews.`,
    codeExample: `// Problem 1: Implement useAsync Hook
function useAsync(asyncFunction, immediate = true) {
  const [status, setStatus] = useState('idle');
  const [value, setValue] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!immediate) return;

    let isMounted = true;
    setStatus('pending');

    asyncFunction()
      .then(response => {
        if (isMounted) {
          setValue(response);
          setStatus('success');
        }
      })
      .catch(error => {
        if (isMounted) {
          setError(error);
          setStatus('error');
        }
      });

    return () => {
      isMounted = false;
    };
  }, [asyncFunction, immediate]);

  return { status, value, error };
}

// Usage
function Component() {
  const { status, value, error } = useAsync(() =>
    fetch('/api/data').then(r => r.json())
  );

  if (status === 'pending') return <p>Loading...</p>;
  if (status === 'error') return <p>Error: {error.message}</p>;
  return <p>Data: {JSON.stringify(value)}</p>;
}

// Problem 2: Implement useDebounce Hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

// Problem 3: Implement useThrottle Hook
function useThrottle(value, interval) {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastUpdated = useRef(Date.now());

  useEffect(() => {
    const now = Date.now();

    if (now >= lastUpdated.current + interval) {
      lastUpdated.current = now;
      setThrottledValue(value);
    } else {
      const handler = setTimeout(() => {
        lastUpdated.current = Date.now();
        setThrottledValue(value);
      }, interval - (now - lastUpdated.current));

      return () => clearTimeout(handler);
    }
  }, [value, interval]);

  return throttledValue;
}

// Problem 4: Implement useFetch Hook
function useFetch(url, options = {}) {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: null
  });

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch(url, {
          ...options,
          signal: controller.signal
        });

        if (!res.ok) throw new Error('Failed to fetch');

        const data = await res.json();

        if (isMounted) {
          setState({ data, loading: false, error: null });
        }
      } catch (error) {
        if (isMounted && error.name !== 'AbortError') {
          setState({ data: null, loading: false, error });
        }
      }
    })();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [url, options]);

  return state;
}

// Problem 5: Implement usePrevious Hook
function usePrevious(value) {
  const ref = useRef();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}

// Problem 6: Implement useLocalStorage Hook
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

// Problem 7: Implement array-like pagination hook
function usePagination(items, itemsPerPage) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = items.slice(startIndex, endIndex);

  return {
    currentPage,
    totalPages,
    currentItems,
    goToPage: (page) => setCurrentPage(Math.min(totalPages, Math.max(1, page))),
    nextPage: () => setCurrentPage(p => Math.min(p + 1, totalPages)),
    prevPage: () => setCurrentPage(p => Math.max(p - 1, 1))
  };
}

// Problem 8: Implement Counter component with all patterns
function Counter() {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  return (
    <div>
      <p>Current: {count}</p>
      <p>Previous: {prevCount}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  );
}

// Problem 9: Implement SearchUsers component with debounce
function SearchUsers() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);
  const { data: results } = useFetch(
    debouncedQuery ? \`/api/users?q=\${debouncedQuery}\` : null
  );

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search users..."
      />
      <ul>
        {results?.map(user => <li key={user.id}>{user.name}</li>)}
      </ul>
    </div>
  );
}

// Problem 10: Implement ClickOutside Hook
function useClickOutside(ref, callback) {
  useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        callback();
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [ref, callback]);
}

// Usage
function Dropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useClickOutside(ref, () => setOpen(false));

  return (
    <div ref={ref}>
      <button onClick={() => setOpen(!open)}>Toggle</button>
      {open && <Menu />}
    </div>
  );
}`
  }
];
