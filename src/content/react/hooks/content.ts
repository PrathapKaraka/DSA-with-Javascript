import { ContentSection } from '@/types/module';

export const reactHooksSections: ContentSection[] = [
  {
    content: `
# React Hooks Deep Dive

Modern way to use state, effects, context, and other React features in functional components.
`
  },
  {
    heading: 'useState & useEffect',
    content: `Core hooks for state management and side effects.`,
    codeExample: `// useState - Add state to functional components
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
}

// useEffect - Run side effects after render
function DataFetcher() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Run after every render
    console.log('Component rendered');
  }); // No dependency array

  useEffect(() => {
    // Run only once (on mount)
    fetch('/api/data')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, []); // Empty dependency array

  useEffect(() => {
    // Run when dependencies change
    console.log('Count changed:', count);
  }, [count]); // Dependency array

  return (
    <div>
      {loading ? <p>Loading...</p> : <p>{JSON.stringify(data)}</p>}
    </div>
  );
}

// Cleanup function
function EventListener() {
  useEffect(() => {
    const handleResize = () => console.log('Resized');

    window.addEventListener('resize', handleResize);

    // Cleanup function (runs on unmount or before re-effect)
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <div>Window resize listener</div>;
}

// Multiple setState calls (batched in React 18+)
function MultipleState() {
  const [count, setCount] = useState(0);
  const [toggle, setToggle] = useState(false);

  const handleClick = () => {
    setCount(count + 1); // Batched
    setToggle(!toggle);  // Batched
    // Both updates happen in single render
  };

  return <button onClick={handleClick}>Click</button>;
}

// Functional update to avoid stale closures
function Counter2() {
  const [count, setCount] = useState(0);

  const increment = () => {
    // Use function to get latest state
    setCount(prevCount => prevCount + 1);
    setCount(prevCount => prevCount + 1);
    // Result: +2 (not +1)
  };

  return <button onClick={increment}>Count: {count}</button>;
}`
  },
  {
    heading: 'useContext & useReducer',
    content: `Advanced state management hooks.`,
    codeExample: `// useContext - Share data without prop drilling
import { createContext, useContext } from 'react';

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const value = {
    theme,
    toggleTheme: () => setTheme(t => t === 'light' ? 'dark' : 'light')
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  return useContext(ThemeContext);
}

function App() {
  return (
    <ThemeProvider>
      <Header />
      <Main />
      <Footer />
    </ThemeProvider>
  );
}

function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <header style={{ background: theme === 'light' ? '#fff' : '#333' }}>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </header>
  );
}

// useReducer - Complex state logic
const initialState = { count: 0, error: null };

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, count: state.count + 1 };
    case 'DECREMENT':
      return { ...state, count: state.count - 1 };
    case 'RESET':
      return initialState;
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

function Counter3() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <p>Count: {state.count}</p>
      <p>{state.error}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
      <button onClick={() => dispatch({
        type: 'SET_ERROR',
        payload: 'Something went wrong'
      })}>Error</button>
    </div>
  );
}

// Combining useReducer with useContext for state management
const StateContext = createContext();

function StateProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <StateContext.Provider value={{ state, dispatch }}>
      {children}
    </StateContext.Provider>
  );
}

function useAppState() {
  const context = useContext(StateContext);
  if (!context) {
    throw new Error('useAppState must be used within StateProvider');
  }
  return context;
}`
  },
  {
    heading: 'useMemo, useCallback & Custom Hooks',
    content: `Performance optimization and creating reusable logic.`,
    codeExample: `// useMemo - Memoize expensive computations
import { useMemo, useCallback } from 'react';

function ExpensiveComputation() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([1, 2, 3, 4, 5]);

  // Without useMemo - recalculates on every render
  const expensive = () => {
    console.log('Computing...');
    return items.reduce((sum, item) => sum + item, 0);
  };

  // With useMemo - only recalculates when items change
  const memoizedSum = useMemo(() => {
    console.log('Computing sum...');
    return items.reduce((sum, item) => sum + item, 0);
  }, [items]);

  return (
    <div>
      <p>Sum: {memoizedSum}</p>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
    </div>
  );
}

// useCallback - Memoize functions
function ChildComponent({ onDelete }) {
  console.log('ChildComponent rendered');
  return <button onClick={onDelete}>Delete</button>;
}

function Parent() {
  const [items, setItems] = useState([1, 2, 3]);

  // Without useCallback - creates new function on every render
  const handleDelete = () => {
    setItems([]);
  };

  // With useCallback - same function reference
  const memoizedDelete = useCallback(() => {
    setItems([]);
  }, []);

  return (
    <div>
      <ChildComponent onDelete={memoizedDelete} />
    </div>
  );
}

// Custom Hooks - Encapsulate reusable logic
function useFormInput(initialValue) {
  const [value, setValue] = useState(initialValue);

  return {
    value,
    setValue,
    bind: {
      value,
      onChange: e => setValue(e.target.value)
    },
    reset: () => setValue(initialValue)
  };
}

function LoginForm() {
  const email = useFormInput('');
  const password = useFormInput('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login:', email.value, password.value);
    email.reset();
    password.reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input {...email.bind} type="email" placeholder="Email" />
      <input {...password.bind} type="password" placeholder="Password" />
      <button type="submit">Login</button>
    </form>
  );
}

// Custom hook: useFetch
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch');
        const json = await res.json();
        setData(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}

// Using custom hook
function UserList() {
  const { data: users, loading, error } = useFetch('/api/users');

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <ul>
      {users?.map(user => <li key={user.id}>{user.name}</li>)}
    </ul>
  );
}

// Custom hook: useLocalStorage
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

function Preferences() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={() => setTheme('dark')}>Dark</button>
      <button onClick={() => setTheme('light')}>Light</button>
    </div>
  );
}`
  },
  {
    heading: 'useRef & useLayoutEffect',
    content: `Direct DOM access and layout effects.`,
    codeExample: `// useRef - Get direct access to DOM element
import { useRef, useLayoutEffect } from 'react';

function TextInput() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

// Storing mutable value that doesn't cause re-render
function Timer() {
  const countRef = useRef(0);
  const [, setUpdate] = useState();

  useEffect(() => {
    const interval = setInterval(() => {
      countRef.current++;
      if (countRef.current % 5 === 0) {
        setUpdate({}); // Force update only every 5 ticks
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return <p>Ticks: {countRef.current}</p>;
}

// Accessing previous value
function usePreivous(value) {
  const ref = useRef();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}

function Counter() {
  const [count, setCount] = useState(0);
  const prevCount = usePreivous(count);

  return (
    <div>
      <p>Now: {count}, Before: {prevCount}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

// useLayoutEffect - Runs synchronously after DOM mutations
function LayoutEffect() {
  const divRef = useRef();

  useLayoutEffect(() => {
    // Runs BEFORE browser paints
    console.log('Layout effect');
    const div = divRef.current;
    console.log('Height:', div.offsetHeight);
  }, []);

  useEffect(() => {
    // Runs AFTER browser paints
    console.log('Effect');
  }, []);

  return <div ref={divRef}>Content</div>;
}

// Imperative handle with forwardRef
import { forwardRef, useImperativeHandle } from 'react';

const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef();

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    clear: () => inputRef.current.value = '',
    getValue: () => inputRef.current.value
  }));

  return <input ref={inputRef} {...props} />;
});

function FormWithCustomInput() {
  const inputRef = useRef();

  return (
    <div>
      <CustomInput ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
      <button onClick={() => inputRef.current.clear()}>Clear</button>
      <button onClick={() => alert(inputRef.current.getValue())}>
        Get Value
      </button>
    </div>
  );
}`
  }
];
