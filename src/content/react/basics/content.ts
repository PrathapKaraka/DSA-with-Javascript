import { ContentSection } from '@/types/module';

// ============================================
// 1. REACT FUNDAMENTALS - Introduction
// ============================================
export const reactIntroSections: ContentSection[] = [
  {
    content: `
# React Fundamentals - Getting Started

React is a JavaScript library for building user interfaces using components. Learn the core concepts that power modern web development.

## Why React?

- **Component-Based Architecture**: Build encapsulated components that manage their own state
- **Declarative**: Describe what your UI should look like, not how to build it
- **Learn Once, Write Anywhere**: React Web, React Native, Next.js, Gatsby
- **Huge Ecosystem**: Thousands of libraries and tools
- **Industry Standard**: Used by Facebook, Netflix, Uber, Airbnb, Discord
- **Performance**: Virtual DOM for optimized rendering

## Key Concepts You'll Learn

- Components: Functional and class-based
- JSX: Write HTML-like syntax in JavaScript
- Props: Pass data from parent to child
- State: Component-specific data that changes
- Lifecycle: Component birth, growth, death
- Hooks: Modern way to use state and effects
`
  },
  {
    heading: 'What is React?',
    content: `React is a declarative, component-based library maintained by Facebook. It uses a virtual DOM to efficiently update the user interface.

## Core Philosophy

React follows three main principles:
1. **Components are reusable** - Build once, use everywhere
2. **Data flows one direction** - Props flow down, events flow up
3. **Separate concerns** - Each component manages one thing

## Functional vs Class Components

Modern React uses functional components with hooks, but class components are still used in legacy code.

### Functional Components (Recommended)
- Simpler syntax
- Use hooks for state and effects
- Better for performance
- Easier to test

### Class Components (Legacy)
- More verbose
- Use lifecycle methods
- State through this.state
- Still widely used in older projects`,
    codeExample: `// Functional Component (Modern)
import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app">
      <h1>Counter: {count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

export default App;

// =====================================================

// Class Component (Legacy)
class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  handleIncrement = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div className="app">
        <h1>Counter: {this.state.count}</h1>
        <button onClick={this.handleIncrement}>
          Increment
        </button>
      </div>
    );
  }
}

export default App;`
  },
  {
    heading: 'Component Lifecycle',
    content: `All components go through a lifecycle: mounting, updating, and unmounting. Understanding this helps you manage state, subscriptions, and cleanup properly.

## Functional Components (Hooks)

Functional components use hooks to replicate lifecycle behavior:
- **useEffect**: Handles mounting, updating, and cleanup
- **Multiple effects**: Separate concerns into different effects

## Class Components

Class components have explicit lifecycle methods:
- **componentDidMount**: After component mounts
- **componentDidUpdate**: After component updates
- **componentWillUnmount**: Before component unmounts`,
    codeExample: `import React, { useState, useEffect } from 'react';

// Functional Component Lifecycle
function LifecycleDemo() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(null);

  // Runs after EVERY render
  useEffect(() => {
    console.log('Component rendered/updated');
  });

  // Runs ONLY on mount (empty deps)
  useEffect(() => {
    console.log('Component mounted');
    return () => {
      console.log('Component will unmount');
    };
  }, []);

  // Runs when count CHANGES
  useEffect(() => {
    console.log('Count changed to:', count);
  }, [count]);

  // Fetch data on mount
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('/api/data');
      const result = await response.json();
      setData(result);
    };

    fetchData();
  }, []);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      {data && <pre>{JSON.stringify(data)}</pre>}
    </div>
  );
}

// =====================================================

// Class Component Lifecycle
class LifecycleDemo extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0, data: null };
  }

  componentDidMount() {
    console.log('Component mounted');
    this.fetchData();
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log('Count changed to:', this.state.count);
    }
  }

  componentWillUnmount() {
    console.log('Component will unmount');
  }

  fetchData = async () => {
    const response = await fetch('/api/data');
    const data = await response.json();
    this.setState({ data });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
      </div>
    );
  }
}`
  },
];

// ============================================
// 2. JSX & CONDITIONAL RENDERING
// ============================================
export const jsxSections: ContentSection[] = [
  {
    content: `
# JSX - Write HTML in JavaScript

JSX is a syntax extension that lets you write HTML-like code in JavaScript. It gets compiled to JavaScript function calls.

## What is JSX?

- HTML-like syntax embedded in JavaScript
- Gets transpiled to React.createElement() calls
- Not valid JavaScript by itself
- Makes components more readable and expressive

## JSX Rules

1. Single root element (or Fragment)
2. All tags must be properly closed
3. camelCase for attributes (className, onClick)
4. Use curly braces for JavaScript expressions
5. Comments use {/* */} syntax
`
  },
  {
    heading: 'JSX Syntax & Rules',
    content: `JSX looks like HTML but it's actually JavaScript. Understanding how JSX compiles helps you write better React code.

## JSX Compilation

JSX is transpiled to React.createElement() calls:
- \`<h1>Hello</h1>\` → \`React.createElement('h1', null, 'Hello')\`
- \`<Component />\` → \`React.createElement(Component, null)\`
- \`<Component prop="value">\` → \`React.createElement(Component, { prop: 'value' })\`

## Key Rules

- Single root element
- All tags must close
- camelCase attributes
- JavaScript expressions in curly braces`,
    codeExample: `import React from 'react';

function JSXDemo() {
  const message = 'Hello React!';
  const items = ['React', 'Vue', 'Angular'];

  return (
    <div className="container">
      {/* This is a comment */}
      <h1>{message}</h1>

      {/* Lists with keys */}
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      {/* JavaScript expressions */}
      <p>5 + 3 = {5 + 3}</p>
      <p>Status: {true ? 'Active' : 'Inactive'}</p>

      {/* Self-closing tags */}
      <input type="text" placeholder="Enter text" />
      <img src="image.jpg" alt="Description" />

      {/* Fragment - no extra wrapper */}
      <>
        <p>These elements</p>
        <p>don't have a parent div</p>
      </>
    </div>
  );
}

export default JSXDemo;`
  },
  {
    heading: 'Conditional Rendering',
    content: `Rendering different content based on conditions is one of the most common patterns in React. Learn multiple techniques for conditional rendering.

## Patterns

1. **if/else** - Logic outside JSX
2. **Ternary operator** - Simple conditions
3. **Logical AND** - Show/hide elements
4. **Switch statement** - Multiple conditions
5. **Render props** - Dynamic components`,
    codeExample: `import React from 'react';

function ConditionalRendering({ user, role, items }) {
  // Pattern 1: if/else (outside JSX)
  if (!user) {
    return <div>Please log in</div>;
  }

  // Pattern 2: Ternary operator
  return (
    <div>
      <h1>{user.name ? user.name : 'Guest'}</h1>

      {/* Pattern 3: Logical AND - show/hide */}
      {user.email && <p>Email: {user.email}</p>}
      {user.premium && <span className="badge">Premium</span>}

      {/* Pattern 4: Multiple ternaries */}
      {role === 'admin' ? (
        <div>Admin Dashboard</div>
      ) : role === 'user' ? (
        <div>User Dashboard</div>
      ) : (
        <div>Guest Dashboard</div>
      )}

      {/* Pattern 5: Switch with helper function */}
      {renderContent(role)}

      {/* Pattern 6: List rendering */}
      {items.length > 0 ? (
        <ul>
          {items.map(item => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      ) : (
        <p>No items found</p>
      )}
    </div>
  );
}

function renderContent(role) {
  switch (role) {
    case 'admin':
      return <div>Admin Panel</div>;
    case 'moderator':
      return <div>Moderator Tools</div>;
    case 'user':
      return <div>User Menu</div>;
    default:
      return <div>Public Content</div>;
  }
}

export default ConditionalRendering;`
  },
];

// ============================================
// 3. PROPS & COMPONENT COMMUNICATION
// ============================================
export const propsSections: ContentSection[] = [
  {
    content: `
# Props - Passing Data Between Components

Props are how React components communicate with each other. They allow you to pass data from parent to child components.

## Props Fundamentals

- **Read-only**: Child cannot modify props
- **Immutable**: Never change props directly
- **One-way flow**: Parent → Child only
- **Validation**: Use PropTypes or TypeScript

## When to Use Props vs State

- **Props**: Data from parent, shouldn't change in child
- **State**: Component's own data, can change
- **Neither**: Use Context for avoiding prop drilling
`
  },
  {
    heading: 'Props & Data Flow',
    content: `Props are the primary way React components receive data. They create a clear, predictable data flow through your application.

## Prop Characteristics

- Passed as an object to components
- Usually destructured in function parameters
- Can be any JavaScript value
- Can include functions for communication back to parent
- Should be treated as immutable

## Children Prop

The special \`children\` prop lets you pass content to components.`,
    codeExample: `import React from 'react';
import PropTypes from 'prop-types';

// Basic props usage
function Greeting({ name, age = 25, message = 'Hello' }) {
  return (
    <div>
      <h1>{message}, {name}!</h1>
      <p>Age: {age}</p>
    </div>
  );
}

// Props validation
Greeting.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number,
  message: PropTypes.string,
};

// Default props
Greeting.defaultProps = {
  age: 25,
  message: 'Hello',
};

// =====================================================

// Children prop pattern
function Card({ title, children, variant = 'default' }) {
  return (
    <div className={\`card card-\${variant}\`}>
      {title && <h2>{title}</h2>}
      <div className="card-content">
        {children}
      </div>
    </div>
  );
}

// Usage of Card with children
function App() {
  return (
    <Card title="User Profile" variant="primary">
      <p>This content is passed as children</p>
      <button>Edit Profile</button>
    </Card>
  );
}

// =====================================================

// Multiple slot composition
function Layout({ header, sidebar, main, footer }) {
  return (
    <div className="layout">
      {header && <header>{header}</header>}
      <div className="layout-body">
        {sidebar && <aside>{sidebar}</aside>}
        {main && <main>{main}</main>}
      </div>
      {footer && <footer>{footer}</footer>}
    </div>
  );
}

// Usage
function Page() {
  return (
    <Layout
      header={<h1>My App</h1>}
      sidebar={<nav>Menu</nav>}
      main={<p>Content</p>}
      footer={<p>© 2024</p>}
    />
  );
}

export default Greeting;`
  },
  {
    heading: 'Prop Drilling vs Context',
    content: `Prop drilling occurs when you pass props through many levels of components just to get them to a nested component. This can make code harder to maintain.

## Prop Drilling Problem

Passing props through intermediate components that don't use them is called "prop drilling" or "threading".

## Solutions

1. **Context API** - Avoid prop drilling
2. **State Management** - Redux, Zustand
3. **Component Composition** - Restructure components`,
    codeExample: `// ❌ Prop Drilling (Bad)
function App() {
  const user = { name: 'John', role: 'admin' };
  return <Page user={user} />;
}

function Page({ user }) {
  return <Sidebar user={user} />;
}

function Sidebar({ user }) {
  return <UserMenu user={user} />;
}

function UserMenu({ user }) {
  return <div>{user.name} - {user.role}</div>;
}

// =====================================================

// ✅ Using Context API (Good)
import { createContext, useContext } from 'react';

const UserContext = createContext();

function App() {
  const user = { name: 'John', role: 'admin' };
  return (
    <UserContext.Provider value={user}>
      <Page />
    </UserContext.Provider>
  );
}

function Page() {
  return <Sidebar />;
}

function Sidebar() {
  return <UserMenu />;
}

function UserMenu() {
  const user = useContext(UserContext);
  return <div>{user.name} - {user.role}</div>;
}`
  },
];

// ============================================
// 4. STATE & EVENTS
// ============================================
export const stateSections: ContentSection[] = [
  {
    content: `
# State & Events - Make Components Interactive

State allows components to manage their own data. Events let users interact with your application. Together, they create interactive user experiences.

## State vs Props

- **Props**: Read-only data from parent
- **State**: Mutable data owned by component
- **Immutable**: Never modify state directly
- **Triggers re-render**: Changing state causes re-render

## Event Handling

- Use camelCase for event handlers
- Access event object as first parameter
- Can prevent default behavior
- Can stop event propagation
`
  },
  {
    heading: 'Event Handling in React',
    content: `React events are similar to DOM events but with some differences. Understanding event handling is crucial for interactive components.

## React Events

React uses camelCase for event names:
- onClick (not onclick)
- onChange (not onchange)
- onSubmit (not onsubmit)
- onFocus, onBlur, onKeyDown, etc.

## Common Patterns

1. Arrow functions for binding
2. Event object access
3. Prevent default behavior
4. Stop event propagation`,
    codeExample: `import React, { useState } from 'react';

function EventHandling() {
  const [clicked, setClicked] = useState(0);
  const [text, setText] = useState('');

  // Basic click handler
  const handleClick = () => {
    setClicked(clicked + 1);
  };

  // With parameters
  const handleButtonClick = (value) => {
    setClicked(value);
  };

  // Input change handler
  const handleChange = (e) => {
    setText(e.target.value);
  };

  // Form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    console.log('Form submitted:', text);
  };

  // Stop event propagation
  const handleChildClick = (e) => {
    e.stopPropagation();
    console.log('Child clicked');
  };

  return (
    <div onClick={() => console.log('Parent clicked')}>
      {/* Basic click event */}
      <button onClick={handleClick}>
        Clicked {clicked} times
      </button>

      {/* Click with parameter */}
      <button onClick={() => handleButtonClick(10)}>
        Set to 10
      </button>

      {/* Input change event */}
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Type something"
      />
      <p>You typed: {text}</p>

      {/* Form submission */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={text}
          onChange={handleChange}
        />
        <button type="submit">Submit</button>
      </form>

      {/* Stop propagation */}
      <button onClick={handleChildClick}>
        Child button (won't trigger parent)
      </button>
    </div>
  );
}

export default EventHandling;`
  },
  {
    heading: 'Form Handling',
    content: `Forms are central to most web applications. React provides patterns for handling forms efficiently.

## Controlled vs Uncontrolled

- **Controlled**: React manages form state
- **Uncontrolled**: DOM manages form state

## Form Patterns

1. **Single input field**
2. **Multiple fields** with object state
3. **Form validation**
4. **Conditional fields**`,
    codeExample: `import React, { useState } from 'react';

// Controlled Form Component
function LoginForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email required';
    if (!formData.password) newErrors.password = 'Password required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    console.log('Form submitted:', formData);
    // Submit to API
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div>
        <label>Password:</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
        {errors.password && <span className="error">{errors.password}</span>}
      </div>

      <label>
        <input
          type="checkbox"
          name="rememberMe"
          checked={formData.rememberMe}
          onChange={handleChange}
        />
        Remember me
      </label>

      <button type="submit">Login</button>
    </form>
  );
}

export default LoginForm;`
  },
];

// ============================================
// 5. BASIC HOOKS - useState & useEffect
// ============================================
export const hooksSections: ContentSection[] = [
  {
    content: `
# React Hooks - useState & useEffect

Hooks let you use state and other React features in functional components. useState and useEffect are the most fundamental hooks.

## What are Hooks?

- Functions that let you "hook into" React features
- Only work in functional components
- Must be called at the top level
- Custom hooks let you extract logic

## Rules of Hooks

1. Only call hooks at the top level (not in loops/conditions)
2. Only call hooks from React function components
3. Use ESLint plugin to enforce rules
`
  },
  {
    heading: 'useState - Managing State',
    content: `useState is the most important hook. It lets functional components have state that persists between renders.

## State Basics

- \`const [state, setState] = useState(initialValue)\`
- State updates are asynchronous
- Multiple useState calls create separate state
- Use functional updates when state depends on previous

## Common Patterns

1. Simple state
2. Multiple state variables
3. State objects
4. Functional updates
5. Lazy initialization`,
    codeExample: `import React, { useState } from 'react';

// Simple useState
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  );
}

// =====================================================

// Multiple state variables
function Form() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState(0);

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
        placeholder="Age"
      />
    </div>
  );
}

// =====================================================

// Functional updates (for complex state)
function AdvancedCounter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    // Use functional update when new state depends on old
    setCount(prev => prev + 1);
  };

  const addMultiple = () => {
    setCount(prev => prev + 5);
    setCount(prev => prev + 5);
    // Result: count + 10
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+1</button>
      <button onClick={addMultiple}>+10</button>
    </div>
  );
}

// =====================================================

// Lazy initialization
function ExpensiveComponent() {
  const [data, setData] = useState(() => {
    console.log('Computing expensive initial state...');
    return expensiveCalculation();
  });

  return <div>{data}</div>;
}

function expensiveCalculation() {
  let sum = 0;
  for (let i = 0; i < 1000000; i++) {
    sum += i;
  }
  return sum;
}

export default Counter;`
  },
  {
    heading: 'useEffect - Side Effects',
    content: `useEffect lets you perform side effects (data fetching, subscriptions, timers) in functional components.

## Dependency Array

The dependency array controls when effects run:
- **No array**: Runs after every render
- **[]**: Runs only once after mount
- **[dep1, dep2]**: Runs when dependencies change

## Cleanup

Return a cleanup function to remove subscriptions, timers, etc.`,
    codeExample: `import React, { useState, useEffect } from 'react';

// Effect runs after every render
function RenderCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Component rendered!');
  });

  return (
    <button onClick={() => setCount(count + 1)}>
      Rendered {count} times
    </button>
  );
}

// =====================================================

// Effect runs only on mount
function DataFetcher() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(setData);
  }, []); // Empty deps = run once

  return <div>{data && JSON.stringify(data)}</div>;
}

// =====================================================

// Effect with cleanup
function TimerComponent() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(t => t + 1);
    }, 1000);

    // Cleanup function - runs before effect runs again or component unmounts
    return () => clearInterval(timer);
  }, []);

  return <p>Seconds: {time}</p>;
}

// =====================================================

// Effect depends on prop
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(\`/api/users/\${userId}\`)
      .then(res => res.json())
      .then(setUser);
  }, [userId]); // Re-run when userId changes

  return <div>{user && user.name}</div>;
}

// =====================================================

// Multiple effects
function ComplexComponent() {
  const [count, setCount] = useState(0);
  const [title, setTitle] = useState('App');

  // Effect 1: Update title
  useEffect(() => {
    document.title = title;
  }, [title]);

  // Effect 2: Track count changes
  useEffect(() => {
    console.log('Count changed to:', count);
  }, [count]);

  // Effect 3: Setup only once
  useEffect(() => {
    console.log('Component mounted');
    return () => console.log('Component unmounted');
  }, []);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

export default DataFetcher;`
  },
];

// ============================================
// 6. ADVANCED HOOKS
// ============================================
export const advancedHooksSections: ContentSection[] = [
  {
    content: `
# Advanced Hooks - useReducer, useContext, useRef

Advanced hooks provide powerful patterns for complex state management, sharing data across components, and working with DOM references.

## When to Use Advanced Hooks

- **useReducer**: Complex state with multiple actions
- **useContext**: Share data without prop drilling
- **useRef**: Direct DOM access or mutable values

## Hook Rules (Critical!)

1. Only call hooks at top level
2. Only call from functional components
3. Use ESLint plugin to catch violations
`
  },
  {
    heading: 'useReducer - Complex State',
    content: `useReducer is an alternative to useState for managing complex state. It's ideal when you have multiple state values that are updated together.

## Reducer Pattern

A pure function: (state, action) => newState

Actions have a type and optional payload.`,
    codeExample: `import React, { useReducer } from 'react';

// Simple reducer
function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    case 'RESET':
      return { count: 0 };
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
    </div>
  );
}

// =====================================================

// Complex form with useReducer
const initialFormState = {
  name: '',
  email: '',
  password: '',
  errors: {},
};

function formReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD':
      return {
        ...state,
        [action.field]: action.value,
        errors: { ...state.errors, [action.field]: null },
      };
    case 'SET_ERRORS':
      return { ...state, errors: action.payload };
    case 'RESET':
      return initialFormState;
    default:
      return state;
  }
}

function ComplexForm() {
  const [state, dispatch] = useReducer(formReducer, initialFormState);

  const handleChange = (e) => {
    dispatch({
      type: 'SET_FIELD',
      field: e.target.name,
      value: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting:', state);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={state.name}
        onChange={handleChange}
        placeholder="Name"
      />
      {state.errors.name && <span>{state.errors.name}</span>}

      <input
        name="email"
        value={state.email}
        onChange={handleChange}
        placeholder="Email"
      />
      {state.errors.email && <span>{state.errors.email}</span>}

      <button type="submit">Submit</button>
      <button type="button" onClick={() => dispatch({ type: 'RESET' })}>
        Clear
      </button>
    </form>
  );
}

export default Counter;`
  },
  {
    heading: 'useContext - Share Data Globally',
    content: `useContext lets you consume context values without nesting Consumer components. Perfect for theme, auth, and other global data.

## Context Patterns

1. **Theme context**: Dark/light mode
2. **Auth context**: User data, login/logout
3. **Language context**: i18n
4. **UI context**: Modal state, notifications

## Optimization

Use useMemo to prevent unnecessary re-renders.`,
    codeExample: `import React, { createContext, useContext, useState, useMemo } from 'react';

// Create context
const ThemeContext = createContext();

// Provider component
function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);

  const value = useMemo(() => ({
    isDark,
    toggleTheme: () => setIsDark(!isDark),
  }), [isDark]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook for consuming context
function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }
  return context;
}

// Consumer component
function Header() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header style={{
      background: isDark ? '#333' : '#fff',
      color: isDark ? '#fff' : '#000',
    }}>
      <h1>My App</h1>
      <button onClick={toggleTheme}>
        Switch to {isDark ? 'Light' : 'Dark'} Mode
      </button>
    </header>
  );
}

// =====================================================

// Auth context example
const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  const value = { user, login, logout };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  return useContext(AuthContext);
}

function Profile() {
  const { user, logout } = useAuth();

  if (!user) return <p>Please log in</p>;

  return (
    <div>
      <h2>{user.name}</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default ThemeProvider;`
  },
  {
    heading: 'useRef - DOM Access & Mutable Values',
    content: `useRef returns a mutable object that persists across renders. Updating a ref doesn't cause a re-render.

## Common Uses

- Focus input elements
- Trigger animations
- Store mutable values
- Manage timers
- Access third-party libraries

## Key Difference from State

- Updating ref doesn't trigger re-render
- Same object reference always
- Can be mutated directly (but shouldn't usually)`,
    codeExample: `import React, { useRef, useState } from 'react';

// Focus input example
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

// =====================================================

// Store mutable value (timer)
function Stopwatch() {
  const [time, setTime] = useState(0);
  const timerRef = useRef(null);

  const start = () => {
    timerRef.current = setInterval(() => {
      setTime(t => t + 1);
    }, 1000);
  };

  const stop = () => {
    clearInterval(timerRef.current);
  };

  const reset = () => {
    setTime(0);
    clearInterval(timerRef.current);
  };

  return (
    <div>
      <p>Time: {time}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

// =====================================================

// Track previous value
function Counter() {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef();

  React.useEffect(() => {
    prevCountRef.current = count;
  }, [count]);

  return (
    <div>
      <p>Now: {count}, Before: {prevCountRef.current}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}

export default TextInput;`
  },
];

// ============================================
// 7. COMPONENT PATTERNS
// ============================================
export const componentPatternsSections: ContentSection[] = [
  {
    content: `
# Component Patterns & Composition

Learn professional patterns for composing, reusing, and structuring React components in scalable applications.

## Key Patterns

- **Composition**: Build from simpler components
- **Higher-Order Components**: Wrap components with logic
- **Render Props**: Share logic with functions
- **Compound Components**: Flexible component groups
- **Container Pattern**: Separate logic from presentation
`
  },
  {
    heading: 'Component Composition',
    content: `Composition is the recommended way to reuse logic in React. Build complex components from simpler, focused ones.

## Composition vs Inheritance

React favors composition - combine components instead of inheritance.

## Benefits

- Easier to understand
- More flexible
- Better code reuse
- Simpler testing`,
    codeExample: `import React, { useState } from 'react';

// Small, reusable components
function Button({ children, onClick, variant = 'primary' }) {
  return (
    <button className={\`btn btn-\${variant}\`} onClick={onClick}>
      {children}
    </button>
  );
}

function Input({ value, onChange, placeholder }) {
  return (
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="input"
    />
  );
}

// Composed component
function SearchForm({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch(query);
    setQuery('');
  };

  return (
    <div className="search">
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <Button onClick={handleSearch}>Search</Button>
    </div>
  );
}

// =====================================================

// Card component with children
function Card({ children, title, footer }) {
  return (
    <div className="card">
      {title && <h2>{title}</h2>}
      <div className="card-body">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
}

// Composed usage
function UserCard() {
  return (
    <Card title="User Profile">
      <p>Name: John Doe</p>
      <p>Email: john@example.com</p>
      <Button>Edit Profile</Button>
    </Card>
  );
}

export default SearchForm;`
  },
  {
    heading: 'Higher-Order Components',
    content: `A Higher-Order Component (HOC) is a function that takes a component and returns an enhanced component. Advanced pattern for reusing logic.

## Common Use Cases

- Authentication wrappers
- Theme providers
- Data fetching
- Logging/monitoring
- Permission checks

## Note

Modern React favors custom hooks over HOC for most cases.`,
    codeExample: `import React from 'react';

// withAuth - Authentication HOC
function withAuth(Component) {
  return function ProtectedComponent(props) {
    const [isLoggedIn, setIsLoggedIn] = React.useState(false);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
      // Check authentication
      checkAuth();
    }, []);

    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/me');
        setIsLoggedIn(response.ok);
      } finally {
        setLoading(false);
      }
    };

    if (loading) return <p>Loading...</p>;
    if (!isLoggedIn) return <p>Please log in</p>;

    return <Component {...props} />;
  };
}

function Dashboard() {
  return <h1>Dashboard</h1>;
}

// Protected dashboard
export const ProtectedDashboard = withAuth(Dashboard);

// =====================================================

// withTheme - Theme HOC
function withTheme(Component) {
  return function ThemedComponent(props) {
    const [isDark, setIsDark] = React.useState(false);

    return (
      <Component
        {...props}
        isDark={isDark}
        toggleTheme={() => setIsDark(!isDark)}
        theme={{
          bg: isDark ? '#333' : '#fff',
          color: isDark ? '#fff' : '#000',
        }}
      />
    );
  };
}

function Header({ isDark, toggleTheme, theme }) {
  return (
    <header style={{ background: theme.bg, color: theme.color }}>
      <h1>My App</h1>
      <button onClick={toggleTheme}>
        Toggle {isDark ? 'Light' : 'Dark'}
      </button>
    </header>
  );
}

export const ThemedHeader = withTheme(Header);`
  },
];

// ============================================
// 8. PERFORMANCE & OPTIMIZATION
// ============================================
export const performanceOptimizationSections: ContentSection[] = [
  {
    content: `
# Performance Optimization

Learn techniques to optimize React applications for maximum performance and smooth user experiences.

## Key Optimization Techniques

- **React.memo**: Prevent unnecessary re-renders
- **useMemo**: Memoize expensive computations
- **useCallback**: Memoize function references
- **Code Splitting**: Lazy load components
- **Error Boundaries**: Graceful error handling
- **Virtual Scrolling**: Render large lists efficiently
`
  },
  {
    heading: 'React.memo & Memoization',
    content: `React.memo prevents unnecessary re-renders by memoizing components. useMemo and useCallback memoize values and functions.

## When to Use

- Heavy computations
- Expensive renders
- Optimize lists
- Pass to React.memo components`,
    codeExample: `import React, { useState, useMemo, useCallback } from 'react';

// React.memo - prevent re-renders
const UserCard = React.memo(({ user }) => {
  console.log('UserCard rendered');
  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
});

function App() {
  const [count, setCount] = useState(0);
  const user = { name: 'John', email: 'john@example.com' };

  return (
    <div>
      <UserCard user={user} />
      <button onClick={() => setCount(count + 1)}>
        Update ({count})
      </button>
    </div>
  );
  // UserCard re-renders every time (user is new object)
}

// =====================================================

// Solution: useMemo for objects
function OptimizedApp() {
  const [count, setCount] = useState(0);
  const user = useMemo(() => ({
    name: 'John',
    email: 'john@example.com',
  }), []);

  return (
    <div>
      <UserCard user={user} />
      <button onClick={() => setCount(count + 1)}>
        Update ({count})
      </button>
    </div>
  );
  // UserCard doesn't re-render
}

// =====================================================

// useCallback for functions
const Item = React.memo(({ item, onSelect }) => (
  <div onClick={() => onSelect(item.id)}>
    {item.name}
  </div>
));

function ItemList() {
  const [selected, setSelected] = useState(null);
  const items = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
  ];

  const handleSelect = useCallback((id) => {
    setSelected(id);
  }, []);

  return (
    <div>
      {items.map(item => (
        <Item
          key={item.id}
          item={item}
          onSelect={handleSelect}
        />
      ))}
    </div>
  );
}

export default OptimizedApp;`
  },
  {
    heading: 'Code Splitting & Lazy Loading',
    content: `Code splitting breaks your bundle into smaller chunks that load only when needed. Lazy loading defers component loading until necessary.

## Benefits

- Faster initial load
- Better performance
- Reduced memory usage
- Faster interactions`,
    codeExample: `import React, { Suspense, lazy } from 'react';

// Lazy load components
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));
const Profile = lazy(() => import('./pages/Profile'));

function App() {
  const [page, setPage] = React.useState('dashboard');

  return (
    <Suspense fallback={<p>Loading page...</p>}>
      {page === 'dashboard' && <Dashboard />}
      {page === 'settings' && <Settings />}
      {page === 'profile' && <Profile />}
    </Suspense>
  );
}

// =====================================================

// Error Boundary for lazy components
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong</h1>;
    }
    return this.props.children;
  }
}

function SafeApp() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<p>Loading...</p>}>
        <Dashboard />
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;`
  },
];

// ============================================
// 9. COMMON COMPONENTS - Practical Examples
// ============================================
export const commonComponentsSections: ContentSection[] = [
  {
    content: `
# Building Common Components

Learn to build reusable, production-ready components that you'll use in real applications.

## Common Components You'll Build

- Text Input & Forms
- Radio Buttons & Checkboxes
- Select Dropdowns (Single & Multiple)
- Buttons with variants
- Cards & Containers
- Tags & Badges
- Alerts & Notifications
- Spinners & Loaders
`
  },
  {
    heading: 'Form Components - Input & Textarea',
    content: `Build flexible text input and textarea components with validation and states.`,
    codeExample: `import React, { useState } from 'react';

// Basic Text Input Component
function TextInput({
  label,
  placeholder,
  value,
  onChange,
  error,
  disabled = false,
  type = 'text',
}) {
  return (
    <div className="form-group">
      {label && <label>{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={\`input \${error ? 'input-error' : ''}\`}
      />
      {error && <span className="error-text">{error}</span>}
    </div>
  );
}

// Usage
function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!email) newErrors.email = 'Email required';
    if (!password) newErrors.password = 'Password required';

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      console.log('Form valid:', { email, password });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <TextInput
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        placeholder="Enter your email"
      />

      <TextInput
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
        placeholder="Enter your password"
      />

      <button type="submit">Login</button>
    </form>
  );
}

// =====================================================

// Textarea Component
function Textarea({
  label,
  placeholder,
  value,
  onChange,
  rows = 4,
  error,
  maxLength,
}) {
  return (
    <div className="form-group">
      {label && <label>{label}</label>}
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        className={error ? 'textarea-error' : ''}
      />
      {maxLength && (
        <p className="char-count">
          {value.length}/{maxLength}
        </p>
      )}
      {error && <span className="error-text">{error}</span>}
    </div>
  );
}

// Usage
function CommentForm() {
  const [comment, setComment] = useState('');

  return (
    <Textarea
      label="Your Comment"
      value={comment}
      onChange={(e) => setComment(e.target.value)}
      placeholder="Write your feedback..."
      rows={5}
      maxLength={500}
    />
  );
}

export default LoginForm;`
  },
  {
    heading: 'Radio Buttons & Checkboxes',
    content: `Build reusable radio button and checkbox components with proper styling.`,
    codeExample: `import React, { useState } from 'react';

// Radio Button Component
function RadioButton({
  id,
  name,
  value,
  checked,
  onChange,
  label,
  disabled = false,
}) {
  return (
    <div className="radio-wrapper">
      <input
        type="radio"
        id={id}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="radio-input"
      />
      {label && (
        <label htmlFor={id} className="radio-label">
          {label}
        </label>
      )}
    </div>
  );
}

// Radio Group Component
function RadioGroup({
  label,
  name,
  options,
  value,
  onChange,
  error,
}) {
  return (
    <div className="form-group">
      {label && <label className="group-label">{label}</label>}
      <div className="radio-group">
        {options.map((option) => (
          <RadioButton
            key={option.value}
            id={\`\${name}-\${option.value}\`}
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={(e) => onChange(e.target.value)}
            label={option.label}
          />
        ))}
      </div>
      {error && <span className="error-text">{error}</span>}
    </div>
  );
}

// Usage
function SurveyForm() {
  const [satisfaction, setSatisfaction] = useState('good');

  return (
    <RadioGroup
      label="How satisfied are you?"
      name="satisfaction"
      value={satisfaction}
      onChange={setSatisfaction}
      options={[
        { value: 'poor', label: 'Poor' },
        { value: 'good', label: 'Good' },
        { value: 'excellent', label: 'Excellent' },
      ]}
    />
  );
}

// =====================================================

// Checkbox Component
function Checkbox({
  id,
  checked,
  onChange,
  label,
  disabled = false,
}) {
  return (
    <div className="checkbox-wrapper">
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        className="checkbox-input"
      />
      {label && (
        <label htmlFor={id} className="checkbox-label">
          {label}
        </label>
      )}
    </div>
  );
}

// Checkbox Group Component
function CheckboxGroup({
  label,
  options,
  values,
  onChange,
}) {
  const toggleValue = (optionValue) => {
    if (values.includes(optionValue)) {
      onChange(values.filter(v => v !== optionValue));
    } else {
      onChange([...values, optionValue]);
    }
  };

  return (
    <div className="form-group">
      {label && <label className="group-label">{label}</label>}
      <div className="checkbox-group">
        {options.map((option) => (
          <Checkbox
            key={option.value}
            id={option.value}
            checked={values.includes(option.value)}
            onChange={() => toggleValue(option.value)}
            label={option.label}
          />
        ))}
      </div>
    </div>
  );
}

// Usage
function PreferencesForm() {
  const [preferences, setPreferences] = useState([]);

  return (
    <CheckboxGroup
      label="Select your interests"
      values={preferences}
      onChange={setPreferences}
      options={[
        { value: 'sports', label: 'Sports' },
        { value: 'music', label: 'Music' },
        { value: 'tech', label: 'Technology' },
        { value: 'travel', label: 'Travel' },
      ]}
    />
  );
}

export default SurveyForm;`
  },
  {
    heading: 'Select Dropdowns - Single & Multiple',
    content: `Build custom select components with single and multiple selection support.`,
    codeExample: `import React, { useState } from 'react';

// Single Select Dropdown
function Select({
  label,
  options,
  value,
  onChange,
  placeholder = 'Select...',
  disabled = false,
  error,
}) {
  return (
    <div className="form-group">
      {label && <label>{label}</label>}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={error ? 'select-error' : ''}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="error-text">{error}</span>}
    </div>
  );
}

// Usage
function CountrySelector() {
  const [country, setCountry] = useState('');

  const countries = [
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
    { value: 'au', label: 'Australia' },
  ];

  return (
    <Select
      label="Country"
      value={country}
      onChange={setCountry}
      options={countries}
      placeholder="Choose a country"
    />
  );
}

// =====================================================

// Multiple Select Component (with custom styling)
function MultiSelect({
  label,
  options,
  values,
  onChange,
  placeholder = 'Select items...',
}) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOption = (optionValue) => {
    if (values.includes(optionValue)) {
      onChange(values.filter(v => v !== optionValue));
    } else {
      onChange([...values, optionValue]);
    }
  };

  const selectedLabels = options
    .filter(opt => values.includes(opt.value))
    .map(opt => opt.label)
    .join(', ');

  return (
    <div className="form-group">
      {label && <label>{label}</label>}
      <div className="multi-select">
        <div
          className="multi-select-trigger"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>{selectedLabels || placeholder}</span>
          <span className="chevron">{isOpen ? '▲' : '▼'}</span>
        </div>

        {isOpen && (
          <div className="multi-select-dropdown">
            {options.map((option) => (
              <label key={option.value} className="multi-select-option">
                <input
                  type="checkbox"
                  checked={values.includes(option.value)}
                  onChange={() => toggleOption(option.value)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Usage
function SkillsForm() {
  const [skills, setSkills] = useState([]);

  const availableSkills = [
    { value: 'js', label: 'JavaScript' },
    { value: 'react', label: 'React' },
    { value: 'node', label: 'Node.js' },
    { value: 'python', label: 'Python' },
    { value: 'sql', label: 'SQL' },
  ];

  return (
    <MultiSelect
      label="Select your skills"
      options={availableSkills}
      values={skills}
      onChange={setSkills}
      placeholder="Choose one or more..."
    />
  );
}

export default CountrySelector;`
  },
  {
    heading: 'Button Variants & States',
    content: `Build flexible button component with multiple variants and states.`,
    codeExample: `import React from 'react';

// Button Component with Variants
function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  isLoading = false,
  onClick,
  type = 'button',
  fullWidth = false,
  icon,
}) {
  const className = \`
    btn
    btn-\${variant}
    btn-\${size}
    \${disabled ? 'btn-disabled' : ''}
    \${fullWidth ? 'btn-full-width' : ''}
  \`.trim();

  return (
    <button
      className={className}
      disabled={disabled || isLoading}
      onClick={onClick}
      type={type}
    >
      {isLoading && <span className="spinner">⟳</span>}
      {icon && <span className="icon">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}

// Usage Examples
function ButtonShowcase() {
  const [isLoading, setIsLoading] = React.useState(false);

  const handleClick = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
  };

  return (
    <div className="button-showcase">
      {/* Variants */}
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="success">Success</Button>
      <Button variant="outline">Outline</Button>

      {/* Sizes */}
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>

      {/* States */}
      <Button disabled>Disabled</Button>
      <Button isLoading={isLoading} onClick={handleClick}>
        {isLoading ? 'Loading...' : 'Submit'}
      </Button>

      {/* With Icons */}
      <Button icon="✓">Save</Button>
      <Button icon="✕" variant="danger">
        Delete
      </Button>

      {/* Full Width */}
      <Button fullWidth>Full Width Button</Button>
    </div>
  );
}

// CSS Example
const buttonStyles = \`
.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-primary {
  background-color: #007bff;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #0056b3;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
}

.btn-danger {
  background-color: #dc3545;
  color: white;
}

.btn-success {
  background-color: #28a745;
  color: white;
}

.btn-outline {
  border: 2px solid #007bff;
  color: #007bff;
  background-color: transparent;
}

.btn-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-full-width {
  width: 100%;
}

.btn-sm { font-size: 0.875rem; padding: 0.25rem 0.75rem; }
.btn-lg { font-size: 1.125rem; padding: 0.75rem 1.5rem; }

.spinner {
  display: inline-block;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
\`;

export default ButtonShowcase;`
  },
  {
    heading: 'Cards, Badges & Tags',
    content: `Build container components for organizing content.`,
    codeExample: `import React from 'react';

// Card Component
function Card({
  children,
  title,
  subtitle,
  image,
  footer,
  variant = 'default',
  onClick,
}) {
  return (
    <div className={\`card card-\${variant}\`} onClick={onClick}>
      {image && <img src={image} alt={title} className="card-image" />}
      <div className="card-body">
        {title && <h3 className="card-title">{title}</h3>}
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
        <div className="card-content">{children}</div>
      </div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
}

// Usage
function ProductCard() {
  return (
    <Card
      title="Product Name"
      subtitle="Category"
      image="https://via.placeholder.com/300x200"
      footer={<button>Learn More</button>}
    >
      <p>Product description goes here</p>
      <p>Price: \$99.99</p>
    </Card>
  );
}

// =====================================================

// Badge Component
function Badge({
  children,
  variant = 'default',
  size = 'md',
}) {
  return (
    <span className={\`badge badge-\${variant} badge-\${size}\`}>
      {children}
    </span>
  );
}

// Usage
function BadgeShowcase() {
  return (
    <div>
      <Badge variant="primary">New</Badge>
      <Badge variant="success">Active</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="danger">Urgent</Badge>
      <Badge size="sm">Small</Badge>
      <Badge size="lg">Large</Badge>
    </div>
  );
}

// =====================================================

// Tag Component (Removable)
function Tag({
  label,
  onRemove,
  variant = 'default',
}) {
  return (
    <div className={\`tag tag-\${variant}\`}>
      <span>{label}</span>
      {onRemove && (
        <button
          className="tag-remove"
          onClick={onRemove}
          aria-label={\`Remove \${label}\`}
        >
          ✕
        </button>
      )}
    </div>
  );
}

// Tag List Component
function TagList({
  tags,
  onRemoveTag,
  addable = false,
}) {
  const [newTag, setNewTag] = React.useState('');

  const handleAddTag = () => {
    if (newTag.trim()) {
      // Implement add logic
      setNewTag('');
    }
  };

  return (
    <div className="tag-list">
      {tags.map((tag, index) => (
        <Tag
          key={index}
          label={tag}
          onRemove={() => onRemoveTag(index)}
        />
      ))}
      {addable && (
        <div className="tag-input">
          <input
            type="text"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
            placeholder="Add tag..."
          />
          <button onClick={handleAddTag}>Add</button>
        </div>
      )}
    </div>
  );
}

// Usage
function TagDemo() {
  const [tags, setTags] = React.useState(['React', 'JavaScript', 'UI']);

  return (
    <TagList
      tags={tags}
      onRemoveTag={(index) => {
        setTags(tags.filter((_, i) => i !== index));
      }}
      addable
    />
  );
}

export default ProductCard;`
  },
  {
    heading: 'Modal, Alert & Notification',
    content: `Build overlay and notification components for user feedback.`,
    codeExample: `import React, { useState } from 'react';
import ReactDOM from 'react-dom';

// Modal Component
function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md',
}) {
  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={\`modal modal-\${size}\`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>,
    document.body
  );
}

// Usage
function ModalDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Confirm Action"
        footer={
          <>
            <button onClick={() => setIsOpen(false)}>Cancel</button>
            <button
              onClick={() => {
                console.log('Confirmed');
                setIsOpen(false);
              }}
            >
              Confirm
            </button>
          </>
        }
      >
        <p>Are you sure you want to continue?</p>
      </Modal>
    </>
  );
}

// =====================================================

// Alert Component
function Alert({
  type = 'info',
  title,
  message,
  dismissible = true,
  onDismiss,
}) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const handleDismiss = () => {
    setVisible(false);
    onDismiss?.();
  };

  return (
    <div className={\`alert alert-\${type}\`}>
      <div className="alert-content">
        {title && <strong>{title}</strong>}
        {message && <p>{message}</p>}
      </div>
      {dismissible && (
        <button className="alert-close" onClick={handleDismiss}>
          ✕
        </button>
      )}
    </div>
  );
}

// Usage
function AlertDemo() {
  return (
    <>
      <Alert
        type="success"
        title="Success!"
        message="Your changes have been saved."
      />
      <Alert
        type="error"
        title="Error"
        message="Something went wrong. Please try again."
      />
      <Alert
        type="warning"
        title="Warning"
        message="This action cannot be undone."
      />
      <Alert
        type="info"
        message="Here's some helpful information."
      />
    </>
  );
}

// =====================================================

// Toast/Notification Component
function Toast({
  message,
  type = 'info',
  duration = 3000,
  onClose,
}) {
  React.useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className={\`toast toast-\${type}\`}>
      <span>{message}</span>
    </div>
  );
}

// Toast Container
function ToastContainer() {
  const [toasts, setToasts] = React.useState([]);

  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts([...toasts, { id, message, type }]);
  };

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() =>
            setToasts(toasts.filter((t) => t.id !== toast.id))
          }
        />
      ))}
    </div>
  );
}

export default ModalDemo;`
  },
  {
    heading: 'Loading Spinner & Skeleton',
    content: `Show loading states with spinners and skeleton loaders.`,
    codeExample: `import React from 'react';

// Spinner Component
function Spinner({
  size = 'md',
  color = 'primary',
}) {
  return (
    <div className={\`spinner spinner-\${size} spinner-\${color}\`}>
      <div className="spinner-circle"></div>
    </div>
  );
}

// Usage
function LoadingExample() {
  return (
    <div>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </div>
  );
}

// =====================================================

// Skeleton Loader Component
function SkeletonLoader({
  width = '100%',
  height = '20px',
  count = 1,
}) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="skeleton"
          style={{ width, height, marginBottom: '10px' }}
        />
      ))}
    </>
  );
}

// Skeleton Card
function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-image" />
      <div className="skeleton-content">
        <SkeletonLoader height="24px" width="60%" />
        <SkeletonLoader height="16px" width="100%" count={2} />
        <SkeletonLoader height="40px" width="100%" />
      </div>
    </div>
  );
}

// Usage in Data Fetch
function DataDisplay({ isLoading, data }) {
  if (isLoading) {
    return (
      <div>
        <SkeletonCard />
        <SkeletonCard />
      </div>
    );
  }

  return (
    <div>
      {data.map((item) => (
        <div key={item.id} className="card">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}

// CSS Example
const spinnerStyles = \`
.spinner {
  display: inline-block;
}

.spinner-circle {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #007bff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.spinner-sm .spinner-circle { width: 20px; height: 20px; }
.spinner-md .spinner-circle { width: 40px; height: 40px; }
.spinner-lg .spinner-circle { width: 60px; height: 60px; }

.skeleton {
  background: linear-gradient(
    90deg,
    #f0f0f0 25%,
    #e0e0e0 50%,
    #f0f0f0 75%
  );
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
\`;

export default LoadingExample;`
  },
];

// ============================================
// 10. INTERVIEW QUESTIONS & ANSWERS
// ============================================
export const interviewQuestionsSections: ContentSection[] = [
  {
    content: `
# React Interview Questions & Answers

Essential questions asked by top tech companies. Master these to ace your React interviews.

## Question Categories

- Core Concepts
- State & Lifecycle
- Hooks & Performance
- Component Architecture
- Common Mistakes
- Output-based Questions
- Debugging & Troubleshooting
`
  },
  {
    heading: 'Core React Concepts',
    content: `Fundamental questions about React's architecture and how it works.`,
    codeExample: `// Q1: What is Virtual DOM and why is it important?
// A: Virtual DOM is a lightweight JavaScript representation of the real DOM.
// React uses it to improve performance by batching updates and
// calculating the minimal set of changes needed.

// Q2: What is the difference between controlled and uncontrolled components?
// Controlled: React manages the component state
function ControlledInput() {
  const [value, setValue] = useState('');
  return (
    <input value={value} onChange={(e) => setValue(e.target.value)} />
  );
}

// Uncontrolled: DOM manages the state
function UncontrolledInput() {
  const inputRef = useRef();
  const getValue = () => console.log(inputRef.current.value);
  return <input ref={inputRef} />;
}

// Q3: What are React keys and why are they important?
// A: Keys help React identify which items have changed.
// Use unique IDs, NOT array indices (unless list is static)
function GoodKeyUsage() {
  const items = [
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' },
  ];
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}

// ❌ BAD - Using index as key
function BadKeyUsage() {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item.name}</li>
      ))}
    </ul>
  );
}

// Q4: What is JSX?
// A: JSX is syntactic sugar for React.createElement()
// <h1>Hello</h1> becomes React.createElement('h1', null, 'Hello')

// Q5: What's the difference between React.Fragment and empty <>?
// A: They're the same. <></> is shorthand for <React.Fragment>
function WithFragment() {
  return (
    <>
      <p>No extra div wrapper</p>
      <p>Cleaner DOM</p>
    </>
  );
}

// Q6: What are props and state?
// Props: Immutable data from parent component
// State: Mutable data owned by the component
// Props flow DOWN, events flow UP

// Q7: What is prop drilling and how to avoid it?
// A: Passing props through multiple levels of components.
// Solution: Use Context API, Redux, or Zustand

// Q8: What's the difference between class and functional components?
// Functional: Simpler, uses hooks, better performance
// Class: More verbose, has lifecycle methods, legacy

// Q9: What is reconciliation?
// A: React's algorithm for updating the DOM efficiently.
// React compares old and new render outputs and only updates what changed.

// Q10: What is strict mode?
// A: Development tool that identifies potential problems
import { StrictMode } from 'react';

function App() {
  return (
    <StrictMode>
      <YourApp />
    </StrictMode>
  );
}`
  },
  {
    heading: 'State & Lifecycle Questions',
    content: `Deep dive into state management and component lifecycle.`,
    codeExample: `// Q1: What's the difference between useState and useReducer?
// useState: Simple state management
const [count, setCount] = useState(0);

// useReducer: Complex state with predictable transitions
const [state, dispatch] = useReducer(reducer, initialState);

// Q2: Why do you need the dependency array in useEffect?
// A: Controls when the effect runs
// [] = only on mount
// [dep] = when dep changes
// no array = every render (usually wrong)

// Q3: What happens if you forget the dependency array?
// A: Effect runs after every render, can cause infinite loops
useEffect(() => {
  fetchData(); // Runs every render - BAD!
}); // Missing dependency array

// Q4: How to prevent memory leaks with useEffect?
// A: Return cleanup function
useEffect(() => {
  const subscription = API.subscribe(handleUpdate);

  // Cleanup function
  return () => {
    subscription.unsubscribe();
  };
}, []);

// Q5: Can you use hooks in loops or conditions?
// NO - Hooks must be called at top level
// ❌ WRONG
function BadHooks() {
  if (condition) {
    useState(0); // ERROR!
  }
}

// ✅ CORRECT
function GoodHooks() {
  const [state, setState] = useState(0);
  if (condition) {
    // use state here
  }
}

// Q6: What's the difference between componentDidMount and useEffect with []?
// componentDidMount: Runs once after mount
componentDidMount() {
  console.log('Mounted');
}

// useEffect with []: Same behavior
useEffect(() => {
  console.log('Mounted');
}, []);

// Q7: How to run effect only on prop change?
useEffect(() => {
  console.log('userId changed to:', userId);
}, [userId]);

// Q8: What's closure in React hooks?
// A: Hooks capture their outer scope variables
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(c => c + 1); // Closure captures count
    }, 1000);
    return () => clearInterval(timer);
  }, []);
}

// Q9: What if a dependency is missing from useEffect?
// A: Stale closures - using old values
useEffect(() => {
  fetch(\`/api/user/\${userId}\`); // userId is missing from deps!
}, []); // BUG: userId never updates

// Q10: How to safely update state in useEffect?
// Use cleanup and isMounted flag
useEffect(() => {
  let isMounted = true;

  fetchData().then(data => {
    if (isMounted) {
      setData(data);
    }
  });

  return () => {
    isMounted = false;
  };
}, []);`
  },
  {
    heading: 'Hooks & Performance Questions',
    content: `Advanced questions about React Hooks and optimization.`,
    codeExample: `// Q1: What's the difference between useMemo and useCallback?
// useMemo: Memoizes a VALUE
const expensiveValue = useMemo(() => {
  return computeExpensive(data);
}, [data]);

// useCallback: Memoizes a FUNCTION
const memoizedCallback = useCallback(() => {
  doSomething();
}, [dependency]);

// Q2: When should you use React.memo?
// A: When component is expensive and receives same props
// Only use if you can prove it's needed (measure first!)
const UserCard = React.memo(({ user }) => {
  return <div>{user.name}</div>;
});

// Q3: Why does React.memo not work sometimes?
// A: Props are compared by shallow equality
// Objects and functions are always "different"
const Component = React.memo(({ obj }) => ...);
// obj={} creates new object every render - memo doesn't help!

// Solution: Use useMemo for objects/functions
const obj = useMemo(() => ({ name: 'John' }), []);

// Q4: What's the performance impact of creating functions in render?
// Creating new function every render:
// - React.memo doesn't work
// - Child components re-render unnecessarily
// - Uses more memory

// Q5: How to optimize a large list?
// A: Use windowing/virtual scrolling
// Only render visible items
const VirtualList = ({ items }) => {
  const [scrollTop, setScrollTop] = useState(0);
  const itemHeight = 50;
  const visibleCount = Math.ceil(height / itemHeight);
  const startIndex = Math.floor(scrollTop / itemHeight);

  return (
    <div onScroll={(e) => setScrollTop(e.target.scrollTop)}>
      {items.slice(startIndex, startIndex + visibleCount)}
    </div>
  );
};

// Q6: What's the cost of Context API?
// A: All consumers re-render when value changes
// Even if they don't use that part of the value
// Solution: Split contexts by concern

// Q7: How to debug why a component is re-rendering?
// Use React DevTools Profiler or add console logs
function Component() {
  console.log('Rendered'); // Track renders
  return <div>Content</div>;
}

// Q8: What causes unnecessary re-renders?
// - Parent re-renders (even if props don't change)
// - State update (always causes re-render)
// - Context value change (all consumers)
// - Props object/function created inline

// Q9: How to batch state updates?
// React automatically batches in event handlers and lifecycle
// Manual batching with unstable_batchedUpdates
import { unstable_batchedUpdates } from 'react-dom';

unstable_batchedUpdates(() => {
  setState1(value1);
  setState2(value2);
  // Only 1 re-render
});

// Q10: What's concurrent rendering?
// A: React can pause and resume rendering
// Allows for better performance and user experience
// Enabled by default in React 18+`
  },
  {
    heading: 'Component Architecture Questions',
    content: `Questions about designing and structuring React components.`,
    codeExample: `// Q1: What's a pure component?
// A component that always renders the same output for the same props/state
// No side effects, no external dependencies
function PureComponent({ name }) {
  return <h1>Hello {name}</h1>;
}

// Q2: What's the Container/Presentational pattern?
// Container: Handles logic, data fetching
function UserContainer() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser().then(setUser);
  }, []);

  return <UserPresentation user={user} />;
}

// Presentational: Pure UI component
function UserPresentation({ user }) {
  return <div>{user?.name}</div>;
}

// Q3: What's a Render Prop?
// A: A function prop that returns JSX
function DataProvider({ children }) {
  const [data, setData] = useState(null);
  return children(data);
}

<DataProvider>
  {(data) => <div>{data}</div>}
</DataProvider>

// Q4: What's a Higher-Order Component?
// A: A function that takes a component and returns enhanced component
function withAuth(Component) {
  return function Protected(props) {
    const [isAuth, setIsAuth] = useState(false);
    return isAuth ? <Component {...props} /> : <Login />;
  };
}

const ProtectedDashboard = withAuth(Dashboard);

// Q5: When to use HOC vs Render Props vs Hooks?
// HOC: Less common now, can cause wrapper hell
// Render Props: More flexible, slightly verbose
// Hooks: Preferred modern approach, cleanest

// Q6: What's the Compound Component pattern?
// Components work together, sharing implicit state
function Tabs({ children }) {
  const [active, setActive] = useState(0);
  return (
    <TabsContext.Provider value={{ active, setActive }}>
      {children}
    </TabsContext.Provider>
  );
}

function TabButton({ children, index }) {
  const { active, setActive } = useContext(TabsContext);
  return (
    <button
      onClick={() => setActive(index)}
      className={active === index ? 'active' : ''}
    >
      {children}
    </button>
  );
}

<Tabs>
  <TabButton index={0}>Tab 1</TabButton>
  <TabButton index={1}>Tab 2</TabButton>
</Tabs>

// Q7: How to avoid prop drilling?
// Use Context API, custom hooks, or state management
// Put shared state as high as needed (not global unless necessary)

// Q8: Should you put all state in one place?
// NO - State should be placed where it's needed
// Keep state as local as possible
// Only lift state when multiple components need it

// Q9: How to structure large React applications?
// - Group by feature/domain (not by type)
// - Each feature has components, hooks, utils
// - Clear separation of concerns
// - Reusable UI components library

// Q10: What's Error Boundary?
// A: Class component that catches errors in render
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? <ErrorUI /> : this.props.children;
  }
}`
  },
];

// ============================================
// 10. CODING CHALLENGES & PRACTICE
// ============================================
export const interviewChallengesSections: ContentSection[] = [
  {
    content: `
# React Coding Challenges & Practice

Real interview problems to practice your React skills. These are commonly asked by FAANG companies.

## Challenge Types

- Building custom hooks
- Complex component logic
- State management problems
- Performance optimization
- Real-world scenarios
`
  },
  {
    heading: 'Custom Hooks Challenges',
    content: `Build custom hooks to solve real problems.`,
    codeExample: `// Challenge 1: useFetch Hook
// Build a hook that fetches data and manages loading/error states
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch');
        const result = await res.json();
        if (isMounted) setData(result);
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();
    return () => { isMounted = false; };
  }, [url]);

  return { data, loading, error };
}

// Usage
function UserProfile({ userId }) {
  const { data: user, loading, error } = useFetch(\`/api/users/\${userId}\`);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <div>{user.name}</div>;
}

// =====================================================

// Challenge 2: usePrevious Hook
// Get previous value of any state
function usePrevious(value) {
  const ref = useRef();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
}

// Usage
function Counter() {
  const [count, setCount] = useState(0);
  const prevCount = usePrevious(count);

  return (
    <div>
      <p>Now: {count}</p>
      <p>Before: {prevCount}</p>
    </div>
  );
}

// =====================================================

// Challenge 3: useLocalStorage Hook
// Sync state with localStorage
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

// Usage
function App() {
  const [name, setName] = useLocalStorage('name', 'Guest');

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Hello {name}!</p>
    </div>
  );
}

// =====================================================

// Challenge 4: useDebounce Hook
// Debounce a value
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

// Usage
function SearchUsers({ onSearch }) {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (debouncedSearch) {
      onSearch(debouncedSearch);
    }
  }, [debouncedSearch, onSearch]);

  return (
    <input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search..."
    />
  );
}`
  },
  {
    heading: 'Component Logic Challenges',
    content: `Solve complex component problems.`,
    codeExample: `// Challenge 1: Build an Accordion Component
// Requirements: Multiple expandable sections, one open at a time
function Accordion({ items }) {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <div key={index} className="accordion-item">
          <button
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            className="accordion-title"
          >
            {item.title}
          </button>
          {activeIndex === index && (
            <div className="accordion-content">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// =====================================================

// Challenge 2: Build a Pagination Component
// Requirements: Navigate through pages, disable prev/next appropriately
function Pagination({ items, itemsPerPage = 10 }) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = items.slice(startIndex, endIndex);

  return (
    <div>
      <ul>
        {currentItems.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <div className="pagination">
        <button
          onClick={() => setCurrentPage(p => p - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        <span>{currentPage} / {totalPages}</span>

        <button
          onClick={() => setCurrentPage(p => p + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

// =====================================================

// Challenge 3: Build a Modal Component
// Requirements: Portal rendering, click outside to close
function Modal({ isOpen, onClose, children }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="modal-close">×</button>
        {children}
      </div>
    </div>,
    document.body
  );
}

// =====================================================

// Challenge 4: Build a Todo App with Add/Edit/Delete
function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState(null);

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, { id: Date.now(), text: input }]);
      setInput('');
    }
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(t => t.id === id ? { ...t, text: newText } : t));
    setEditingId(null);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div>
      <div>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Add a todo"
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {editingId === todo.id ? (
              <>
                <input
                  defaultValue={todo.text}
                  onBlur={(e) => editTodo(todo.id, e.target.value)}
                  autoFocus
                />
              </>
            ) : (
              <>
                <span>{todo.text}</span>
                <button onClick={() => setEditingId(todo.id)}>Edit</button>
              </>
            )}
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}`
  },
  {
    heading: 'Output-Based Questions',
    content: `Predict the output of React code - common interview question format.`,
    codeExample: `// Question 1: What's the output?
function Component() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };

  return <button onClick={increment}>Count: {count}</button>;
}

// Answer: Clicking button increments count by 1 (not 3)
// Because setState is batched, all three setCount(count + 1) use the same count value
// They get merged into one setState

// =====================================================

// Question 2: What's the output?
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>+</button>
      <Child count={count} />
    </div>
  );
}

function Child({ count }) {
  useEffect(() => {
    console.log('Child mounted');
  }, []); // Empty dependency - runs once

  useEffect(() => {
    console.log('Count changed:', count);
  }, [count]); // Runs when count changes

  return <div>{count}</div>;
}

// Output:
// 1. "Child mounted" (component mounts)
// 2. Click button
// 3. "Count changed: 1" (count dependency changed)

// =====================================================

// Question 3: What renders?
function Example() {
  const [text, setText] = useState('hello');

  useEffect(() => {
    setText('world');
  }, []);

  return <div>{text}</div>;
}

// Answer: First "hello" (initial render), then "world" (after effect)
// Effect runs after first render, updates state, causes second render

// =====================================================

// Question 4: What's wrong?
function Problem() {
  const [items, setItems] = useState([1, 2, 3]);

  const addItem = () => {
    items.push(4); // ❌ Direct mutation!
    setItems(items); // No state change detected
  };

  return (
    <>
      <button onClick={addItem}>Add</button>
      <div>{items}</div>
    </>
  );
}

// Answer: Button click does nothing (no re-render)
// Must create new array: setItems([...items, 4])

// =====================================================

// Question 5: Infinite loop?
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
  }, [count]); // Infinite loop!

  return <div>{count}</div>;
}

// Answer: YES - infinite loop
// Effect depends on count, effect changes count, causes another effect run
// Solution: Remove count from dependency array if you don't need to track it`
  },
];
