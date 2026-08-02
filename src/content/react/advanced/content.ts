import { ContentSection } from '@/types/module';

export const reactAdvancedSections: ContentSection[] = [
  {
    content: `
# React Advanced Topics

Master performance optimization, state management, and architectural patterns.
`
  },
  {
    heading: 'React.memo, PureComponent & Optimization',
    content: `Prevent unnecessary re-renders and optimize performance.`,
    codeExample: `// React.memo - Memoize functional components
import { memo } from 'react';

function User({ name, age }) {
  console.log('User rendered');
  return <div>{name} - {age}</div>;
}

const MemoizedUser = memo(User);

function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: 'John', age: 30 });

  return (
    <div>
      <MemoizedUser name={user.name} age={user.age} />
      <button onClick={() => setCount(count + 1)}>
        Increment ({count})
      </button>
    </div>
  );
  // MemoizedUser only re-renders if name or age changes
}

// memo with custom comparison
const CustomMemoUser = memo(
  User,
  (prevProps, nextProps) => {
    // Return true if props are equal (skip render)
    return prevProps.name === nextProps.name;
  }
);

// PureComponent - Class component optimization
class PureCounter extends PureComponent {
  render() {
    console.log('PureCounter rendered');
    return <div>Count: {this.props.count}</div>;
  }
}

// shouldComponentUpdate - Fine-grained control
class Counter extends Component {
  shouldComponentUpdate(nextProps, nextState) {
    // Only update if count actually changes
    return this.state.count !== nextState.count;
  }

  render() {
    return <div>{this.state.count}</div>;
  }
}

// Code splitting with React.lazy
const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App2() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HeavyComponent />
    </Suspense>
  );
}

// useDeferredValue - Defer updates
function SearchUsers() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);

  const results = useMemo(
    () => searchUsers(deferredQuery),
    [deferredQuery]
  );

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      <Results results={results} />
    </div>
  );
}

// useTransition - Mark non-urgent updates
function SlowList() {
  const [isPending, startTransition] = useTransition();
  const [filter, setFilter] = useState('');

  const results = useMemo(
    () => expensiveFilter(filter),
    [filter]
  );

  const handleChange = (e) => {
    startTransition(() => {
      setFilter(e.target.value);
    });
  };

  return (
    <div>
      <input onChange={handleChange} />
      {isPending && <span>Loading...</span>}
      <ul>
        {results.map(item => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

// Profiler - Measure performance
function App3() {
  return (
    <Profiler id="app" onRender={onRenderCallback}>
      <Header />
      <Main />
      <Sidebar />
    </Profiler>
  );
}

function onRenderCallback(
  id, // "app"
  phase, // "mount" or "update"
  actualDuration, // Time for render
  baseDuration, // Estimated time
  startTime, // When React started
  commitTime, // When React committed
  interactions // Related interactions
) {
  console.log(\`\${id} (\${phase}) took \${actualDuration}ms\`);
}`
  },
  {
    heading: 'Context API & State Management',
    content: `Manage global state without prop drilling.`,
    codeExample: `// Context API - Simple global state
const AppContext = createContext();

function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  const [notifications, setNotifications] = useState([]);

  const value = {
    user,
    setUser,
    theme,
    setTheme,
    notifications,
    addNotification: (notif) => {
      setNotifications([...notifications, notif]);
    },
    removeNotification: (id) => {
      setNotifications(notifications.filter(n => n.id !== id));
    }
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook for context
function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}

// Using context
function Header() {
  const { user, setUser, theme } = useAppContext();

  return (
    <header style={{ background: theme === 'light' ? '#fff' : '#333' }}>
      {user && <p>Hello, {user.name}</p>}
    </header>
  );
}

// Redux-like state management with useReducer
const initialState = {
  user: null,
  loading: false,
  error: null,
  posts: []
};

function appReducer(state, action) {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true };
    case 'LOGIN_SUCCESS':
      return { ...state, user: action.payload, loading: false };
    case 'LOGIN_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'FETCH_POSTS':
      return { ...state, posts: action.payload };
    case 'LOGOUT':
      return { ...initialState };
    default:
      return state;
  }
}

function AppProvider2({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// Using Redux-like pattern
function LoginComponent() {
  const { state, dispatch } = useAppContext();

  const handleLogin = async (credentials) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const user = await loginAPI(credentials);
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
    } catch (error) {
      dispatch({ type: 'LOGIN_ERROR', payload: error.message });
    }
  };

  return (
    <div>
      {state.loading && <p>Loading...</p>}
      {state.error && <p>Error: {state.error}</p>}
      <button onClick={() => handleLogin({})}>Login</button>
    </div>
  );
}

// Multiple contexts
const UserContext = createContext();
const ThemeContext = createContext();
const NotificationContext = createContext();

function App() {
  return (
    <UserProvider>
      <ThemeProvider>
        <NotificationProvider>
          <Main />
        </NotificationProvider>
      </ThemeProvider>
    </UserProvider>
  );
}

// Combining contexts
function Main() {
  const user = useContext(UserContext);
  const theme = useContext(ThemeContext);
  const notifications = useContext(NotificationContext);

  return (
    <div style={{ background: theme.color }}>
      <h1>Welcome, {user.name}</h1>
      <Notifications items={notifications} />
    </div>
  );
}`
  },
  {
    heading: 'Render Props & Higher-Order Components',
    content: `Advanced patterns for code reuse.`,
    codeExample: `// Render Props Pattern
function MouseTracker() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setPosition({ x: e.clientX, y: e.clientY });
  };

  return (
    <div onMouseMove={handleMouseMove} style={{ height: '100vh' }}>
      {/* Render props - pass component as prop */}
      <Cat position={position} />
      <Display position={position} />
    </div>
  );
}

function Cat({ position }) {
  return (
    <img
      src="/cat.png"
      style={{
        position: 'absolute',
        left: position.x,
        top: position.y
      }}
    />
  );
}

// Render prop with function
function DataFetcher({ url, render }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(url)
      .then(r => r.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, [url]);

  return render(data, loading);
}

function App() {
  return (
    <DataFetcher
      url="/api/users"
      render={(data, loading) => (
        loading ? <p>Loading...</p> : <UserList users={data} />
      )}
    />
  );
}

// Higher-Order Component (HOC)
function withSubscription(Component) {
  return function SubscribedComponent(props) {
    const [subscription, setSubscription] = useState(null);

    useEffect(() => {
      const sub = subscribe();
      setSubscription(sub);

      return () => {
        unsubscribe(sub);
      };
    }, []);

    return <Component subscription={subscription} {...props} />;
  };
}

function Comments({ subscription }) {
  return (
    <div>
      <h3>Comments</h3>
      {subscription && <Comment data={subscription.data} />}
    </div>
  );
}

const SubscribedComments = withSubscription(Comments);

// HOC for theme
function withTheme(Component) {
  return function ThemedComponent(props) {
    const [theme, setTheme] = useState('light');

    return (
      <Component
        theme={theme}
        toggleTheme={() => setTheme(t => t === 'light' ? 'dark' : 'light')}
        {...props}
      />
    );
  };
}

function Button({ theme, toggleTheme }) {
  return (
    <button style={{ background: theme === 'light' ? '#fff' : '#000' }}>
      {theme}
    </button>
  );
}

const ThemedButton = withTheme(Button);

// Combining HOCs
const EnhancedComponent = withTheme(withSubscription(MyComponent));`
  },
  {
    heading: 'Suspense & Error Boundaries',
    content: `Handle async components and errors gracefully.`,
    codeExample: `// Error Boundary - Catch errors in component tree
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.log('Error caught:', error, errorInfo);
    // Log to error reporting service
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h1>Something went wrong</h1>
          <p>{this.state.error?.message}</p>
        </div>
      );
    }

    return this.props.children;
  }
}

// Using Error Boundary
function App() {
  return (
    <ErrorBoundary>
      <Header />
      <Main />
      <Sidebar />
    </ErrorBoundary>
  );
}

// Suspense - Handle async operations
const LazyComponent = lazy(() => import('./LazyComponent'));

function App2() {
  return (
    <Suspense fallback={<Loading />}>
      <LazyComponent />
    </Suspense>
  );
}

// Multiple suspense boundaries
function App3() {
  return (
    <div>
      <Suspense fallback={<HeaderLoader />}>
        <Header />
      </Suspense>

      <Suspense fallback={<MainLoader />}>
        <Main />
      </Suspense>

      <Suspense fallback={<SidebarLoader />}>
        <Sidebar />
      </Suspense>
    </div>
  );
}

// Server Components with Suspense
async function UserProfile() {
  const user = await fetchUser();
  return <h1>{user.name}</h1>;
}

function Page() {
  return (
    <Suspense fallback={<UserSkeleton />}>
      <UserProfile />
    </Suspense>
  );
}

// Error Boundary with Suspense
function App4() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loading />}>
        <Page />
      </Suspense>
    </ErrorBoundary>
  );
}`
  }
];

export const reactInterviewQuestionsAdvanced: ContentSection[] = [
  {
    content: `
# Advanced React Interview Questions

Common difficult questions asked at MAANG companies.
`
  },
  {
    heading: 'Advanced Interview Questions',
    content: `Tricky questions about React internals and optimization.`,
    codeExample: `// Q1: What is the difference between state and props?
// State - component's own data, can be changed
// Props - passed from parent, read-only

// Q2: Why might setState be asynchronous?
// React batches updates for performance
// Allows React to optimize renders

// Q3: What happens when a component doesn't have a key?
// React uses array index as fallback (bad!)
// Can cause issues with reordering, filtering

// Q4: Controlled vs Uncontrolled components
// Controlled - React manages state
function ControlledInput() {
  const [value, setValue] = useState('');
  return (
    <input value={value} onChange={e => setValue(e.target.value)} />
  );
}

// Uncontrolled - DOM manages state
function UncontrolledInput() {
  const inputRef = useRef();
  const getValue = () => inputRef.current.value;
  return <input ref={inputRef} />;
}

// Q5: What is Fragment?
// Render multiple elements without wrapper div
<>
  <Header />
  <Main />
  <Footer />
</>
// Or
<React.Fragment>
  <Header />
  <Main />
  <Footer />
</React.Fragment>

// Q6: What is Portals?
// Render component outside parent DOM hierarchy
function Modal() {
  return ReactDOM.createPortal(
    <div className="modal">Modal content</div>,
    document.getElementById('modal-root')
  );
}

// Q7: Virtual DOM vs Real DOM
// Virtual DOM - lightweight representation
// Real DOM - actual browser DOM
// React reconciliation algorithm updates efficiently

// Q8: What is reconciliation?
// Process of determining which parts of UI change
// React uses "diffing" algorithm
// Keys help identify elements

// Q9: Fiber architecture
// New rendering engine in React 16+
// Allows incremental rendering
// Better error handling and suspense

// Q10: useCallback vs useMemo difference
const memoizedFunc = useCallback(() => {}, []);    // Returns function
const memoizedValue = useMemo(() => ({}), []);     // Returns value`
  }
];
