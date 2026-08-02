import { ContentSection } from '@/types/module';

export const interviewConceptsSections: ContentSection[] = [
  {
    content: `
# JavaScript Interview Concepts

Key concepts frequently asked in technical interviews.

## Topics Covered

- Hoisting
- Scope and Closures
- this keyword
- Event Loop
- Prototypes
- Memory Management
`
  },
  {
    heading: 'Hoisting',
    content: `Variables and functions are moved to the top during compilation.`,
    codeExample: `// Function declarations are fully hoisted
console.log(greet()); // "Hello!"

function greet() {
  return "Hello!";
}

// var is hoisted but undefined
console.log(x); // undefined
var x = 5;
console.log(x); // 5

// Equivalent to:
var x;
console.log(x); // undefined
x = 5;

// let and const are hoisted but in TDZ
// console.log(y); // ReferenceError: Cannot access 'y' before initialization
let y = 10;

// Function expressions are NOT hoisted
// console.log(add(2, 3)); // TypeError: add is not a function
var add = function(a, b) {
  return a + b;
};

// Interview Question: What's the output?
var a = 1;
function foo() {
  console.log(a); // undefined (hoisted local 'a')
  var a = 2;
  console.log(a); // 2
}
foo();
console.log(a); // 1`
  },
  {
    heading: 'Scope Chain and Closures',
    content: `How JavaScript resolves variable references.`,
    codeExample: `// Scope chain
const global = "global";

function outer() {
  const outerVar = "outer";
  
  function inner() {
    const innerVar = "inner";
    console.log(innerVar);  // "inner" (local)
    console.log(outerVar);  // "outer" (closure)
    console.log(global);    // "global" (global)
  }
  
  inner();
}

outer();

// Closure - function remembers its lexical scope
function createMultiplier(multiplier) {
  return function(number) {
    return number * multiplier; // 'multiplier' is remembered
  };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15

// Classic interview question: Loop with var
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Output: 3, 3, 3 (i is shared, loop finishes before setTimeout)

// Fix 1: Use let (block scope)
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
// Output: 0, 1, 2

// Fix 2: IIFE (creates new scope)
for (var i = 0; i < 3; i++) {
  ((j) => {
    setTimeout(() => console.log(j), 100);
  })(i);
}
// Output: 0, 1, 2`
  },
  {
    heading: 'The "this" Keyword',
    content: `\`this\` refers to the execution context.`,
    codeExample: `// Global context
console.log(this); // window (browser) or {} (Node.js module)

// Object method
const obj = {
  name: "Object",
  getName() {
    return this.name; // 'this' is obj
  }
};
console.log(obj.getName()); // "Object"

// Lost context
const getName = obj.getName;
console.log(getName()); // undefined (this is window/global)

// Fix with bind
const boundGetName = obj.getName.bind(obj);
console.log(boundGetName()); // "Object"

// Arrow function - no own 'this'
const obj2 = {
  name: "Object2",
  getName: () => {
    return this.name; // 'this' from enclosing scope
  },
  getNameRegular() {
    const arrow = () => this.name; // 'this' is obj2
    return arrow();
  }
};
console.log(obj2.getName()); // undefined
console.log(obj2.getNameRegular()); // "Object2"

// Event handlers
button.addEventListener("click", function() {
  console.log(this); // button element
});

button.addEventListener("click", () => {
  console.log(this); // window (arrow function)
});

// Constructor
function Person(name) {
  this.name = name;
}
const john = new Person("John");
console.log(john.name); // "John"

// Explicit binding
function greet() {
  return \`Hello, \${this.name}\`;
}
const user = { name: "Jane" };
console.log(greet.call(user));  // "Hello, Jane"
console.log(greet.apply(user)); // "Hello, Jane"
console.log(greet.bind(user)()); // "Hello, Jane"`
  },
  {
    heading: 'Debouncing and Throttling',
    content: `Rate-limiting function execution - common interview question.`,
    codeExample: `// Debounce - execute after delay, reset on new calls
function debounce(fn, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

// Usage: Search input
const searchInput = document.getElementById("search");
const debouncedSearch = debounce((query) => {
  console.log("Searching:", query);
  // API call here
}, 300);

searchInput.addEventListener("input", (e) => {
  debouncedSearch(e.target.value);
});

// Throttle - execute at most once per interval
function throttle(fn, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

// Usage: Scroll handler
const throttledScroll = throttle(() => {
  console.log("Scroll position:", window.scrollY);
}, 100);

window.addEventListener("scroll", throttledScroll);

// Throttle with trailing call
function throttleWithTrailing(fn, limit) {
  let lastCall = 0;
  let lastArgs = null;
  let timeoutId = null;

  return function(...args) {
    const now = Date.now();
    const remaining = limit - (now - lastCall);

    if (remaining <= 0) {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      lastCall = now;
      fn.apply(this, args);
    } else {
      lastArgs = args;
      if (!timeoutId) {
        timeoutId = setTimeout(() => {
          lastCall = Date.now();
          timeoutId = null;
          fn.apply(this, lastArgs);
        }, remaining);
      }
    }
  };
}`
  }
];

export const essentialQuestionsSection: ContentSection[] = [
  {
    content: `
# 100+ Essential JavaScript Questions & Answers

An exhaustive, categorized collection of **105 top-tier JavaScript interview questions** ranging from core mechanics to advanced architecture, async patterns, and Web Security.
`
  },
  {
    heading: 'Category 1: Variables, Types & Coercion (Q1 - Q15)',
    content: `Fundamental questions on JS type system, hoisting, and scope bindings.`,
    codeExample: `// Q1: Difference between var, let, and const?
// var: function-scoped, hoisted as undefined, re-declarable.
// let/const: block-scoped, hoisted in Temporal Dead Zone (TDZ), non-re-declarable.

// Q2: What are primitive vs reference types?
// Primitives (by value): number, string, boolean, undefined, null, symbol, bigint.
// Reference (by pointer): object, array, function, Map, Set.

// Q3: What is typeof null bug?
console.log(typeof null); // "object" (Legacy bug since JS 1995)

// Q4: Difference between == and ===?
console.log(0 == false);  // true (type coercion)
console.log(0 === false); // false (strict check)

// Q5: What are the 6 falsy values in JS?
// false, 0, -0, 0n, "", null, undefined, NaN

// Q6: How to reliably check for NaN?
console.log(Number.isNaN(NaN)); // true (strict, does not coerce)

// Q7: What is Temporal Dead Zone (TDZ)?
// Accessing let/const before declaration throws ReferenceError.

// Q8: Difference between undefined and null?
// undefined = variable declared but uninitialized.
// null = intentional assignment of no value.

// Q9: What is BigInt and when to use it?
const maxBig = 9007199254740991n + 2n; // Precision beyond 2^53 - 1

// Q10: What is Symbol and why is it unique?
const sym1 = Symbol("id");
const sym2 = Symbol("id");
console.log(sym1 === sym2); // false

// Q11: How does Object.is differ from ===?
console.log(Object.is(NaN, NaN)); // true (unlike ===)
console.log(Object.is(-0, +0));   // false (unlike ===)

// Q12: What is implicit type coercion in + vs -?
console.log("5" + 3); // "53"
console.log("5" - 3); // 2

// Q13: How does pass-by-value vs pass-by-reference work in JS functions?
// All parameters are passed by value; for objects, the value is the memory reference copy.

// Q14: What is strict mode ('use strict')?
// Prevents accidental global variables, silent failures, and duplicate parameter names.

// Q15: What is wrapper object auto-boxing?
// Primitive strings/numbers get temporary object wrappers when methods like .toUpperCase() are called.`
  },
  {
    heading: 'Category 2: Scopes, Closures & Execution Context (Q16 - Q30)',
    content: `Questions covering lexical scope, closures, function execution stack, and 'this' binding rules.`,
    codeExample: `// Q16: What is Execution Context?
// Environment where JS code is evaluated (Creation Phase & Execution Phase).

// Q17: What is a Closure?
// Function bundled with references to its lexical environment even after parent returned.

// Q18: Classic Closure Loop Trap & Fix:
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("Var Loop:", i), 100); // Logs 3, 3, 3
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("Let Loop:", j), 100); // Logs 0, 1, 2
}

// Q19: What are the 4 'this' binding rules?
// 1. Default (global/undefined), 2. Implicit (obj.fn()), 3. Explicit (call/apply/bind), 4. New (constructor).

// Q20: Arrow Functions vs Regular Functions 'this'?
// Arrow functions lexically inherit 'this' from surrounding outer scope.

// Q21: What is Function Currying?
const multiply = a => b => c => a * b * c;
console.log(multiply(2)(3)(4)); // 24

// Q22: What is Function Hoisting order?
// Function declarations are hoisted before variable declarations.

// Q23: What is Call Stack Overflow?
// Exceeding maximum call stack size via un-terminated recursion.

// Q24: What is Function Composition?
const compose = (f, g) => x => f(g(x));

// Q25: Difference between call, apply, and bind?
// call(thisArg, arg1, arg2), apply(thisArg, [args]), bind returns new bound function.

// Q26: What is a Higher-Order Function (HOF)?
// Function taking or returning another function.

// Q27: What is an IIFE (Immediately Invoked Function Expression)?
(() => console.log("IIFE Executed"))();

// Q28: Can arrow functions be used as constructors?
// No, they lack [[Construct]] slot and .prototype property.

// Q29: What is Garbage Collection Lexical Scope Retention?
// Closures keep outer scope variables alive in memory as long as inner function reference exists.

// Q30: What is Method Chaining?
// Returning 'this' or object instance from methods.`
  },
  {
    heading: 'Category 3: Prototypes, OOP & Classes (Q31 - Q45)',
    content: `Questions on prototypal inheritance, Object prototype chain, ES6 Class syntax, and Object static methods.`,
    codeExample: `// Q31: What is Prototype Chain?
// Mechanism where objects inherit properties from prototype objects up to Object.prototype.

// Q32: Difference between __proto__ and prototype?
// prototype is property on constructor functions; __proto__ is accessor link on instance.

// Q33: How to create object without prototype?
const pureObj = Object.create(null); // No Object.prototype methods!

// Q34: What is Object.freeze vs Object.seal?
// freeze: prevents additions, deletions, & modifications.
// seal: prevents additions & deletions, but allows value mutations.

// Q35: How does ES6 class inheritance (extends & super) work under the hood?
class Animal { constructor(name) { this.name = name; } }
class Dog extends Animal { constructor(name, breed) { super(name); this.breed = breed; } }

// Q36: What are private class fields (#)?
class BankAccount {
  #balance = 0;
  getBalance() { return this.#balance; }
}

// Q37: How to check if property belongs to object itself?
const obj = { a: 1 };
console.log(Object.hasOwn(obj, "a")); // true

// Q38: What is Object.defineProperty?
Object.defineProperty(obj, "b", { value: 2, writable: false, enumerable: true });

// Q39: What is Proxy API?
const proxy = new Proxy({}, { get: (target, prop) => prop in target ? target[prop] : "Default" });

// Q40: What is Reflect API?
// Provides static methods for interceptable JavaScript operations corresponding to Proxy traps.

// Q41: How does instanceof operator work?
// Tests if constructor.prototype appears in instance's prototype chain.

// Q42: What is Mixin Pattern?
// Copying reusable properties from target objects into class prototype.

// Q43: Difference between Object.keys, Object.values, and Object.entries?
console.log(Object.entries({ x: 10 })); // [["x", 10]]

// Q44: What is Polymorphism in JavaScript?
// Subclasses overriding superclass methods.

// Q45: How to implement a Singleton Pattern in ES6?
class Singleton {
  static #instance;
  constructor() {
    if (Singleton.#instance) return Singleton.#instance;
    Singleton.#instance = this;
  }
}`
  },
  {
    heading: 'Category 4: Asynchronous JS, Promises & Async/Await (Q46 - Q60)',
    content: `Questions covering Promises, microtasks, async/await error handling, and concurrency methods.`,
    codeExample: `// Q46: What is Event Loop order of execution?
// Synchronous script -> Microtask queue (Promises, queueMicrotask) -> Macrotask queue (setTimeout, setInterval).

// Q47: What are 3 Promise states?
// Pending, Fulfilled, Rejected.

// Q48: Promise.all vs Promise.allSettled vs Promise.race vs Promise.any?
// Promise.all: Resolves if ALL resolve; rejects on FIRST rejection.
// Promise.allSettled: Resolves when ALL settle (returns array of status objects).
// Promise.race: Settles as soon as FIRST promise settles.
// Promise.any: Resolves as soon as FIRST promise fulfills; rejects if ALL reject.

// Q49: What is Callback Hell & Pyramids of Doom?
// Deeply nested asynchronous callbacks causing unreadable code.

// Q50: How to promisify a node-style callback function?
const promisify = fn => (...args) => new Promise((res, rej) => fn(...args, (err, val) => err ? rej(err) : res(val)));

// Q51: How does async/await handle errors?
// Using try/catch blocks or appending .catch() to returned Promise.

// Q52: What is queueMicrotask()?
queueMicrotask(() => console.log("Microtask executed"));

// Q53: What happens when an async function returns a value vs throws?
// Returning value resolves returned Promise; throwing error rejects returned Promise.

// Q54: What is unhandledrejection event?
// Fired on window/process when a Promise is rejected without a .catch() handler.

// Q55: How to cancel a fetch request?
const controller = new AbortController();
fetch("/api", { signal: controller.signal });
controller.abort(); // Cancels fetch!

// Q56: Sequential vs Parallel async execution?
// Sequential: await p1; await p2;
// Parallel: await Promise.all([p1, p2]);

// Q57: What is Top-Level await?
// Modules can use await outside async functions.

// Q58: Can setTimeout guarantee exact delay execution?
// No, minimum delay guaranteed; actual execution delayed if main thread is busy.

// Q59: Difference between microtasks and macrotasks?
// Microtasks run continuously until queue is empty before browser paint or macrotask processing.

// Q60: What is Promise Chaining return value forwarding?
// Value returned inside .then() is wrapped in resolved Promise for next .then().`
  },
  {
    heading: 'Category 5: DOM, Web APIs & Event Loop (Q61 - Q75)',
    content: `Questions covering Event Propagation, DOM Manipulation, Web APIs, and Observer patterns.`,
    codeExample: `// Q61: What is Event Bubbling vs Event Capturing?
// Capturing: Event travels down from Window to Target.
// Bubbling: Event travels up from Target to Window.

// Q62: What is Event Delegation?
// Attaching single event listener to parent container to handle events from child elements via bubbling.

// Q63: Difference between e.target and e.currentTarget?
// e.target = element that triggered event.
// e.currentTarget = element holding event listener.

// Q64: stopPropagation vs preventDefault?
// stopPropagation: stops event from bubbling up DOM.
// preventDefault: cancels browser default action (e.g., form submit navigation).

// Q65: What is IntersectionObserver API?
// Asynchronously monitors element visibility relative to viewport for lazy loading/infinite scroll.

// Q66: What is MutationObserver API?
// Watches DOM tree changes (attribute modifications, node insertion/removal).

// Q67: What is ResizeObserver API?
// Detects changes to an element's bounding box dimensions.

// Q68: What is requestAnimationFrame (rAF)?
// Schedules callback before next screen repaint (60fps/120fps smooth animations).

// Q69: Difference between innerHTML, textContent, and innerText?
// innerHTML: parses HTML strings (XSS risk!).
// textContent: returns raw text including hidden elements.
// innerText: returns rendered human-readable text (triggers layout computation).

// Q70: What is DocumentFragment?
// Lightweight off-screen DOM node container for batching DOM insertions without reflow.

// Q71: What is Reflow vs Repaint?
// Reflow: Recalculating element geometry & layout.
// Repaint: Updating visual pixel styles (color, visibility) without layout changes.

// Q72: How to prevent Layout Thrashing?
// Batch DOM reads before DOM writes; avoid alternating offsetHeight & style updates.

// Q73: What is Web Worker API?
// Enables running background JS scripts in worker thread off main UI looper.

// Q74: Difference between localStorage, sessionStorage, and IndexedDB?
// localStorage: 5MB, persists across sessions.
// sessionStorage: 5MB, cleared on tab close.
// IndexedDB: >250MB, structured transactional NoSQL DB.

// Q75: What is Service Worker API?
// Network proxy for offline caching, background sync, and push notifications.`
  },
  {
    heading: 'Category 6: Objects, Arrays & Functional Patterns (Q76 - Q90)',
    content: `Questions covering functional array utilities, immutability, destructuring, and iterators.`,
    codeExample: `// Q76: Difference between map, filter, and reduce?
// map: 1-to-1 transform. filter: N-to-M filter. reduce: aggregates array to single value.

// Q77: What are sparse arrays?
// Arrays with empty slots: Array(3) creates [empty × 3].

// Q78: Difference between Array.from and Array.of?
console.log(Array.from("123")); // ["1", "2", "3"]
console.log(Array.of(7));       // [7]

// Q79: How does Array.prototype.flat work?
console.log([1, [2, [3]]].flat(2)); // [1, 2, 3]

// Q80: Shallow Copy vs Deep Copy?
// Shallow: copies first level properties (Object.assign, spread).
// Deep: recursively clones all nested structures (structuredClone, deepClone).

// Q81: What is structuredClone()?
const deepCopy = structuredClone({ a: 1, b: new Date() });

// Q82: What is Map vs Object?
// Map allows ANY key type (objects, functions), maintains insertion order, has .size.

// Q83: What is Set vs Array?
// Set stores unique primitive/reference values without duplicates.

// Q84: What is WeakMap & WeakSet?
// Stores weak references to OBJECT keys; garbage collected when key reference is dropped.

// Q85: What are Generator Functions (function*) and yield?
function* idMaker() {
  let id = 1;
  while (true) yield id++;
}

// Q86: What is Symbol.iterator?
// Protocol making object iterable via for...of loop or spread operator.

// Q87: Difference between for...in and for...of?
// for...in: iterates over enumerable PROPERTY KEYS.
// for...of: iterates over ITERABLE VALUES.

// Q88: What is Optional Chaining (?.) & Nullish Coalescing (??)?
const name = user?.profile?.name ?? "Guest";

// Q89: What is Immutability & why is it useful?
// Objects cannot be modified after creation; prevents unexpected side-effects & simplifies state tracking.

// Q90: What is Memoization?
// Caching expensive function call results based on parameters.`
  },
  {
    heading: 'Category 7: Security, Auth, Web Crypto & Modern JS (Q91 - Q105)',
    content: `Questions covering Web Cryptography, JWT tokens, Web Security defenses, and modern ES2024+ features.`,
    codeExample: `// Q91: What is JWT (JSON Web Token) structure?
// Header.Payload.Signature (Base64URL encoded).

// Q92: Where should JWT tokens be stored?
// HttpOnly + SameSite=Strict cookies (Immune to XSS token theft & protected against CSRF).

// Q93: What is Cross-Site Scripting (XSS)?
// Injecting malicious scripts into web apps (Stored, Reflected, DOM-based).

// Q94: What is Cross-Site Request Forgery (CSRF)?
// Unauthorized requests sent from trusted user browser to web app using stored cookies.

// Q95: What is Content Security Policy (CSP)?
// HTTP header dictating trusted origins for scripts, styles, images, & connections.

// Q96: What is Web Cryptography API (crypto.subtle)?
// Native browser API for AES-GCM 256-bit encryption, RSA/ECDSA signing, & PBKDF2 hashing.

// Q97: What is CORS (Cross-Origin Resource Sharing)?
// HTTP-header mechanism allowing server to indicate origin browser should permit loading resources from.

// Q98: What is Preflight Request (OPTIONS)?
// Browser sending preliminary OPTIONS request before non-simple cross-origin requests.

// Q99: What is OAuth 2.0 PKCE Flow?
// Proof Key for Code Exchange for SPAs avoiding client secret exposure.

// Q100: What is SameSite cookie attribute (Strict vs Lax vs None)?
// Controls whether cookies are sent with cross-site requests.

// Q101: What is Object.groupBy (ES2024)?
const items = [{ cat: "A", val: 1 }, { cat: "A", val: 2 }, { cat: "B", val: 3 }];
console.log(Object.groupBy(items, item => item.cat));

// Q102: What is Promise.withResolvers() (ES2024)?
const { promise, resolve, reject } = Promise.withResolvers();

// Q103: What is Array.prototype.toSorted / toSpliced (ES2023)?
// Non-mutating immutable array operations.

// Q104: What is Trusted Types API?
// Browser security feature locking down DOM sinks like innerHTML to typed objects.

// Q105: What is Same-Origin Policy (SOP)?
// Fundamental browser security mechanism restricting scripts on one origin from accessing data on another.`
  }
];

export const designPatternsSection: ContentSection[] = [
  {
    content: `
# JavaScript Design Patterns

Common design patterns used in production code.
`
  },
  {
    heading: 'Singleton Pattern',
    content: `Ensure only one instance of a class exists.`,
    codeExample: `// Singleton Pattern
class DatabaseConnection {
  static instance;

  private constructor() {
    // Private constructor prevents direct instantiation
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new DatabaseConnection();
    }
    return this.instance;
  }

  connect() {
    console.log("Connected to database");
  }
}

const db1 = DatabaseConnection.getInstance();
const db2 = DatabaseConnection.getInstance();
console.log(db1 === db2); // true (same instance)

// Using IIFE
const Singleton = (() => {
  let instance;

  function createInstance() {
    return {
      connect() {
        console.log("Connected");
      }
    };
  }

  return {
    getInstance() {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    }
  };
})();

const s1 = Singleton.getInstance();
const s2 = Singleton.getInstance();
console.log(s1 === s2); // true`
  },
  {
    heading: 'Factory Pattern',
    content: `Create objects without specifying exact classes.`,
    codeExample: `// Factory Pattern
function createUser(type) {
  let user;

  if (type === 'admin') {
    user = {
      role: 'admin',
      permissions: ['read', 'write', 'delete'],
      name: 'Admin User'
    };
  } else if (type === 'user') {
    user = {
      role: 'user',
      permissions: ['read'],
      name: 'Regular User'
    };
  } else if (type === 'guest') {
    user = {
      role: 'guest',
      permissions: [],
      name: 'Guest User'
    };
  }

  user.canAccess = (resource) => {
    return user.permissions.includes(resource);
  };

  return user;
}

const admin = createUser('admin');
const guest = createUser('guest');

console.log(admin.canAccess('delete'));  // true
console.log(guest.canAccess('delete'));  // false

// Class-based factory
class UserFactory {
  static create(type) {
    const users = {
      admin: () => new Admin(),
      user: () => new RegularUser(),
      guest: () => new Guest()
    };

    return users[type]?.() || null;
  }
}

class Admin {
  constructor() {
    this.role = 'admin';
  }
}

class RegularUser {
  constructor() {
    this.role = 'user';
  }
}

class Guest {
  constructor() {
    this.role = 'guest';
  }
}

const user = UserFactory.create('admin');`
  },
  {
    heading: 'Observer Pattern',
    content: `Notify multiple objects about state changes.`,
    codeExample: `// Observer Pattern
class Subject {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  notify(data) {
    this.observers.forEach(observer => {
      observer.update(data);
    });
  }
}

class Observer {
  constructor(name) {
    this.name = name;
  }

  update(data) {
    console.log(\`\${this.name} received: \${data}\`);
  }
}

const subject = new Subject();
const observer1 = new Observer('Observer 1');
const observer2 = new Observer('Observer 2');

subject.subscribe(observer1);
subject.subscribe(observer2);

subject.notify('New data!'); // Both observers notified

// Real-world example: Event Emitter
class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(listener);
  }

  emit(event, data) {
    if (this.events[event]) {
      this.events[event].forEach(listener => listener(data));
    }
  }

  off(event, listenerToRemove) {
    if (this.events[event]) {
      this.events[event] = this.events[event].filter(
        listener => listener !== listenerToRemove
      );
    }
  }
}

const emitter = new EventEmitter();
emitter.on('message', (data) => console.log('Received:', data));
emitter.emit('message', 'Hello!');`
  },
  {
    heading: 'Strategy Pattern',
    content: `Define family of algorithms and make them interchangeable.`,
    codeExample: `// Strategy Pattern
class PaymentProcessor {
  constructor(strategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy) {
    this.strategy = strategy;
  }

  pay(amount) {
    return this.strategy.pay(amount);
  }
}

class CreditCardStrategy {
  pay(amount) {
    return \`Paid \${amount} via Credit Card\`;
  }
}

class PayPalStrategy {
  pay(amount) {
    return \`Paid \${amount} via PayPal\`;
  }
}

class BitcoinStrategy {
  pay(amount) {
    return \`Paid \${amount} via Bitcoin\`;
  }
}

// Usage
const processor = new PaymentProcessor(new CreditCardStrategy());
console.log(processor.pay(100)); // Paid 100 via Credit Card

processor.setStrategy(new PayPalStrategy());
console.log(processor.pay(100)); // Paid 100 via PayPal

// Sorting strategies
class SortProcessor {
  constructor(strategy) {
    this.strategy = strategy;
  }

  sort(array) {
    return this.strategy.sort(array);
  }
}

class QuickSort {
  sort(array) {
    return \`Sorted with QuickSort: \${array.sort()}\`;
  }
}

class MergeSort {
  sort(array) {
    return \`Sorted with MergeSort: \${array.sort()}\`;
  }
}

const sorter = new SortProcessor(new QuickSort());
console.log(sorter.sort([3, 1, 2]));`
  }
];

export const commonMistakesSection: ContentSection[] = [
  {
    content: `
# Common JavaScript Mistakes & Pitfalls

Learn what NOT to do in JavaScript.
`
  },
  {
    heading: 'Common Mistakes',
    content: `Frequently encountered bugs and how to avoid them.`,
    codeExample: `// Mistake 1: Forgetting 'return' statement
function getValue() {
  { name: "John" }  // Creates object but doesn't return
}
console.log(getValue()); // undefined

// Fix
function getValueFixed() {
  return { name: "John" };
}

// Mistake 2: Modifying array while iterating
const arr = [1, 2, 3, 4, 5];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] === 2) {
    arr.splice(i, 1); // Changes arr.length, skips elements
  }
}

// Fix
const filtered = arr.filter(x => x !== 2);

// Mistake 3: Using for...in for arrays
const items = ['a', 'b', 'c'];
for (const index in items) {
  console.log(index); // "0", "1", "2" (strings)
}

// Fix - use for...of
for (const item of items) {
  console.log(item); // 'a', 'b', 'c'
}

// Mistake 4: Not handling async errors
async function risky() {
  await fetch('/api/data'); // If fails, uncaught rejection
}

// Fix
async function safe() {
  try {
    await fetch('/api/data');
  } catch (error) {
    console.error(error);
  }
}

// Mistake 5: Closure in loops
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i); // 3, 3, 3
  }, 100);
}

// Fix 1: Use let
for (let i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log(i); // 0, 1, 2
  }, 100);
}

// Fix 2: Use IIFE
for (var i = 0; i < 3; i++) {
  ((j) => {
    setTimeout(() => {
      console.log(j); // 0, 1, 2
    }, 100);
  })(i);
}

// Mistake 6: Comparing arrays/objects
console.log([1, 2] === [1, 2]); // false (different references)
console.log({a: 1} === {a: 1}); // false

// Fix
JSON.stringify([1, 2]) === JSON.stringify([1, 2]); // true

// Mistake 7: Not using strict equality
console.log(0 == false);   // true (coerced)
console.log("" == false);  // true (coerced)

// Fix
console.log(0 === false);  // false
console.log("" === false); // false

// Mistake 8: Modifying global scope
function bad() {
  globalVar = 5; // Creates global without var/let/const
}

// Fix
function good() {
  const localVar = 5;
}

// Mistake 9: Not validating function arguments
function divide(a, b) {
  return a / b; // What if b is 0 or not a number?
}

// Fix
function divideSafe(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Arguments must be numbers');
  }
  if (b === 0) {
    throw new Error('Division by zero');
  }
  return a / b;
}`
  }
];

export const advancedTopicsSections: ContentSection[] = [
  {
    content: `
# Advanced JavaScript Topics

Deep dive into advanced concepts frequently asked in senior-level interviews.

## Topics Covered

- Prototypes and Inheritance
- Event Loop and Concurrency
- Promise and Async/Await
- Generators and Iterators
- WeakMap and WeakSet
- Proxy and Reflect
`
  },
  {
    heading: 'Prototypes and Inheritance',
    content: `Understanding the prototype chain and inheritance patterns.`,
    codeExample: `// Prototype chain
function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function() {
  console.log(this.name + " makes a sound");
};

function Dog(name, breed) {
  Animal.call(this, name); // Call parent constructor
  this.breed = breed;
}

// Set up inheritance
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

Dog.prototype.bark = function() {
  console.log(this.name + " barks");
};

const dog = new Dog("Buddy", "Golden");
dog.speak(); // "Buddy makes a sound"
dog.bark();  // "Buddy barks"

// Check prototype chain
console.log(dog instanceof Dog);    // true
console.log(dog instanceof Animal); // true

// Prototype chain lookup
console.log(dog.hasOwnProperty("name"));    // true
console.log(dog.hasOwnProperty("speak"));   // false (inherited)

// Class syntax (ES6) - syntactic sugar over prototypes
class Cat extends Animal {
  constructor(name, color) {
    super(name);
    this.color = color;
  }

  speak() {
    console.log(this.name + " meows");
  }
}

const cat = new Cat("Whiskers", "Orange");
cat.speak(); // "Whiskers meows"

// Getters and setters
class Person {
  constructor(firstName, lastName) {
    this._firstName = firstName;
    this._lastName = lastName;
  }

  get fullName() {
    return \`\${this._firstName} \${this._lastName}\`;
  }

  set fullName(name) {
    [this._firstName, this._lastName] = name.split(" ");
  }
}

const person = new Person("John", "Doe");
console.log(person.fullName);     // "John Doe"
person.fullName = "Jane Smith";
console.log(person.fullName);     // "Jane Smith"`
  },
  {
    heading: 'Promises and Async/Await',
    content: `Master asynchronous programming patterns.`,
    codeExample: `// Basic Promise
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Success!");
  }, 1000);
});

promise.then(result => {
  console.log(result); // "Success!" after 1 second
});

// Promise chaining
fetch('/api/users')
  .then(response => response.json())
  .then(users => console.log(users))
  .catch(error => console.error(error));

// Promise.all - wait for all
Promise.all([
  fetch('/api/users'),
  fetch('/api/posts'),
  fetch('/api/comments')
])
.then(responses => responses.map(r => r.json()))
.then(jsons => Promise.all(jsons))
.then(data => console.log(data));

// Promise.race - first to settle
Promise.race([
  new Promise(resolve => setTimeout(() => resolve("A"), 100)),
  new Promise(resolve => setTimeout(() => resolve("B"), 50))
])
.then(result => console.log(result)); // "B"

// Async/Await - cleaner syntax
async function fetchUserData(userId) {
  try {
    const response = await fetch(\`/api/users/\${userId}\`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch:", error);
  }
}

// Parallel async operations
async function fetchMultiple() {
  const [users, posts] = await Promise.all([
    fetch('/api/users').then(r => r.json()),
    fetch('/api/posts').then(r => r.json())
  ]);
  return { users, posts };
}

// Error handling
async function withErrorHandling() {
  try {
    const data = await fetchUserData(1);
    console.log(data);
  } catch (error) {
    console.error(error);
  } finally {
    console.log("Cleanup");
  }
}

// Async iteration
async function* asyncGenerator() {
  yield 1;
  await new Promise(resolve => setTimeout(resolve, 100));
  yield 2;
  yield 3;
}

(async () => {
  for await (const value of asyncGenerator()) {
    console.log(value);
  }
})();`
  },
  {
    heading: 'Generators and Iterators',
    content: `Implement and use generators for advanced control flow.`,
    codeExample: `// Basic generator
function* simpleGenerator() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = simpleGenerator();
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: undefined, done: true }

// Generator with loop
function* range(start, end) {
  for (let i = start; i < end; i++) {
    yield i;
  }
}

for (const num of range(1, 4)) {
  console.log(num); // 1, 2, 3
}

// Generator with send
function* counter() {
  let count = 0;
  while (true) {
    const input = yield count++;
    if (input) count = 0;
  }
}

const c = counter();
console.log(c.next());     // { value: 0, done: false }
console.log(c.next());     // { value: 1, done: false }
console.log(c.next(true)); // { value: 0, done: false }

// Iterable protocol
const customIterable = {
  *[Symbol.iterator]() {
    yield 1;
    yield 2;
    yield 3;
  }
};

for (const value of customIterable) {
  console.log(value); // 1, 2, 3
}

// Infinite generator
function* fibonacci() {
  let [prev, curr] = [0, 1];
  while (true) {
    yield curr;
    [prev, curr] = [curr, prev + curr];
  }
}

const fib = fibonacci();
console.log(fib.next().value); // 1
console.log(fib.next().value); // 1
console.log(fib.next().value); // 2
console.log(fib.next().value); // 3
console.log(fib.next().value); // 5

// Generator delegation
function* delegatingGenerator() {
  yield* [1, 2, 3];
  yield* simpleGenerator();
}

for (const value of delegatingGenerator()) {
  console.log(value); // 1, 2, 3, 1, 2, 3
}`
  },
  {
    heading: 'WeakMap and WeakSet',
    content: `Use WeakMap and WeakSet for memory-efficient collections.`,
    codeExample: `// WeakMap - only objects as keys, garbage collected
const wm = new WeakMap();
const obj1 = { id: 1 };
const obj2 = { id: 2 };

wm.set(obj1, "value1");
wm.set(obj2, "value2");

console.log(wm.get(obj1)); // "value1"
console.log(wm.has(obj2)); // true
wm.delete(obj1);

// Private data using WeakMap
const privateData = new WeakMap();

class User {
  constructor(name) {
    privateData.set(this, { name });
  }

  getName() {
    return privateData.get(this).name;
  }
}

const user = new User("Alice");
console.log(user.getName()); // "Alice"
console.log(privateData.has(user)); // true (only with reference)

// WeakSet - only objects, no duplicates
const ws = new WeakSet();
const a = { x: 1 };
const b = { x: 2 };

ws.add(a);
ws.add(b);

console.log(ws.has(a)); // true
console.log(ws.size);   // undefined (no size property)

// WeakSet for unique objects
function isUsed(obj) {
  return usedObjects.has(obj);
}

const usedObjects = new WeakSet();

class Resource {
  constructor(name) {
    this.name = name;
  }

  use() {
    usedObjects.add(this);
    console.log(\`\${this.name} is used\`);
  }
}

const resource = new Resource("File");
resource.use();
console.log(isUsed(resource)); // true

// Benefits: automatic garbage collection when object is no longer referenced
// Limitations: not enumerable, no iteration, no size property`
  },
  {
    heading: 'Proxy and Reflect',
    content: `Meta-programming with Proxy and Reflect APIs.`,
    codeExample: `// Basic Proxy - intercept object operations
const target = { name: "John", age: 30 };

const handler = {
  get(target, prop) {
    console.log(\`Accessing \${prop}\`);
    return target[prop];
  },
  set(target, prop, value) {
    console.log(\`Setting \${prop} to \${value}\`);
    target[prop] = value;
    return true;
  }
};

const proxy = new Proxy(target, handler);
proxy.name;      // "Accessing name" -> "John"
proxy.age = 31;  // "Setting age to 31"

// Validation with Proxy
const validatedObject = new Proxy({}, {
  set(target, prop, value) {
    if (prop === 'age' && typeof value !== 'number') {
      throw new TypeError('age must be a number');
    }
    target[prop] = value;
    return true;
  }
});

validatedObject.age = 30;     // OK
// validatedObject.age = "30"; // TypeError

// Array validation
const validatedArray = new Proxy([], {
  set(target, prop, value) {
    if (typeof value !== 'number') {
      throw new TypeError('Only numbers allowed');
    }
    target[prop] = value;
    return true;
  }
});

validatedArray[0] = 5; // OK

// Reflect API
const obj = { x: 1, y: 2 };

Reflect.get(obj, 'x');      // 1
Reflect.set(obj, 'x', 10);  // true
Reflect.has(obj, 'x');      // true
Reflect.deleteProperty(obj, 'x'); // true
Reflect.ownKeys(obj);       // ['y']

// Proxy with Reflect
const logged = new Proxy(obj, {
  get(target, prop) {
    console.log(\`Getting \${String(prop)}\`);
    return Reflect.get(target, prop);
  },
  set(target, prop, value) {
    console.log(\`Setting \${String(prop)} to \${value}\`);
    return Reflect.set(target, prop, value);
  }
});

logged.y = 20; // "Setting y to 20"
console.log(logged.y); // "Getting y" -> 20

// Performance observation
const observer = new Proxy({}, {
  get(target, prop) {
    console.time(\`Get \${String(prop)}\`);
    const result = Reflect.get(target, prop);
    console.timeEnd(\`Get \${String(prop)}\`);
    return result;
  }
});`
  }
];

export const jsWebAPIsSection: ContentSection[] = [
  {
    content: `
# JavaScript Web APIs

Browser APIs frequently asked about in interviews.
`
  },
  {
    heading: 'DOM Manipulation & Events',
    content: `Working with the Document Object Model.`,
    codeExample: `// Q: What is the difference between querySelector and getElementById?
// querySelector - more powerful, uses CSS selectors
document.querySelector('#myId');           // #id
document.querySelector('.myClass');        // .class
document.querySelector('div.class');       // element.class
document.querySelectorAll('div.class');    // all matching elements

// getElementById - faster, ID only
document.getElementById('myId');           // faster but less flexible

// Q: Event delegation
// Bad - multiple listeners
document.querySelectorAll('.item').forEach(item => {
  item.addEventListener('click', handler);
});

// Good - single listener (event delegation)
document.addEventListener('click', (e) => {
  if (e.target.matches('.item')) {
    handler(e);
  }
});

// Q: Event phases
// 1. Capture phase - event travels down
// 2. Target phase - reaches target
// 3. Bubble phase - travels back up

element.addEventListener('click', handler, true);  // Capture
element.addEventListener('click', handler, false); // Bubble (default)

// Q: stopPropagation vs preventDefault
element.addEventListener('click', (e) => {
  e.stopPropagation();  // Stop bubbling to parent
  e.preventDefault();   // Prevent default action
});

// Q: localStorage vs sessionStorage vs cookies
// localStorage - persists until manually cleared
localStorage.setItem('key', 'value');
const value = localStorage.getItem('key');

// sessionStorage - clears when tab closes
sessionStorage.setItem('key', 'value');

// cookies - sent with every request, can have expiry
document.cookie = "name=value; expires=...";

// Q: MutationObserver
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    console.log(mutation.type); // attributes, childList, subtree, etc
  });
});

observer.observe(element, {
  attributes: true,
  childList: true,
  subtree: true,
  characterData: true
});

// Q: IntersectionObserver
const intersectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      console.log('Element is visible');
      // Load lazy images, infinite scroll, etc
    }
  });
});

intersectionObserver.observe(element);`
  },
  {
    heading: 'Fetch API & AJAX',
    content: `Making HTTP requests.`,
    codeExample: `// Q: Fetch vs XMLHttpRequest
// Fetch - modern, promise-based
fetch('/api/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

// XMLHttpRequest - older, callback-based
const xhr = new XMLHttpRequest();
xhr.open('GET', '/api/data');
xhr.onload = () => console.log(xhr.responseText);
xhr.onerror = () => console.error(xhr.error);
xhr.send();

// Q: Fetch with options
fetch('/api/data', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer token'
  },
  body: JSON.stringify({ key: 'value' }),
  mode: 'cors',
  credentials: 'include'
})
.then(res => {
  if (!res.ok) throw new Error('HTTP error');
  return res.json();
})
.catch(err => console.error(err));

// Q: Handling fetch errors
const fetchWithErrorHandling = async (url) => {
  try {
    const res = await fetch(url);

    // Fetch doesn't reject on HTTP errors
    if (!res.ok) {
      throw new Error(\`HTTP \${res.status}: \${res.statusText}\`);
    }

    return await res.json();
  } catch (error) {
    if (error instanceof TypeError) {
      console.error('Network error:', error);
    } else {
      console.error('Error:', error);
    }
    throw error;
  }
};

// Q: Request timeout
const fetchWithTimeout = (url, timeout = 5000) => {
  return Promise.race([
    fetch(url),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Timeout')), timeout)
    )
  ]);
};

// Q: Multiple requests in parallel
Promise.all([
  fetch('/api/users').then(r => r.json()),
  fetch('/api/posts').then(r => r.json()),
  fetch('/api/comments').then(r => r.json())
])
.then(([users, posts, comments]) => {
  console.log({ users, posts, comments });
});`
  }
];

export const performanceOptimizationSection: ContentSection[] = [
  {
    content: `
# Performance Optimization

Techniques to make JavaScript applications faster.
`
  },
  {
    heading: 'Performance Tips',
    content: `Best practices for optimizing JavaScript.`,
    codeExample: `// 1. Minimize DOM access
// Bad - multiple DOM queries
for (let i = 0; i < 1000; i++) {
  document.getElementById('container').innerHTML += i;
}

// Good - cache reference
const container = document.getElementById('container');
for (let i = 0; i < 1000; i++) {
  container.innerHTML += i;
}

// Best - use single write
const container = document.getElementById('container');
const fragment = document.createDocumentFragment();
for (let i = 0; i < 1000; i++) {
  const div = document.createElement('div');
  div.textContent = i;
  fragment.appendChild(div);
}
container.appendChild(fragment);

// 2. Use const/let instead of var
// var - function scoped, slower
// let/const - block scoped, optimized by engines

// 3. Avoid memory leaks
// Bad
const users = [];
function addUser(user) {
  users.push(user); // Reference keeps growing
}

// Good
function addUser(user) {
  return { ...user }; // Create new object, let old ones be GC'd
}

// 4. Use efficient data structures
// Set for uniqueness - O(1) lookup
const seen = new Set();
seen.has(value); // O(1)

// Array - O(n) lookup
const arr = [];
arr.includes(value); // O(n)

// 5. Debounce/Throttle expensive operations
function debounce(fn, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

function throttle(fn, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// 6. Use Web Workers for heavy computation
const worker = new Worker('worker.js');
worker.postMessage({ data: largeArray });
worker.onmessage = (e) => {
  console.log('Result:', e.data);
};

// 7. Lazy load with IntersectionObserver
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      observer.unobserve(img);
    }
  });
});

document.querySelectorAll('img[data-src]').forEach(img => {
  observer.observe(img);
});

// 8. Use requestAnimationFrame for animations
// Bad - runs as fast as possible
function animate() {
  element.style.left = element.offsetLeft + 1 + 'px';
  animate();
}

// Good - synced with browser
function animateSmooth() {
  element.style.left = element.offsetLeft + 1 + 'px';
  requestAnimationFrame(animateSmooth);
}

// 9. Profile with performance API
performance.mark('operation-start');
// ... do something ...
performance.mark('operation-end');
performance.measure('operation', 'operation-start', 'operation-end');

const measure = performance.getEntriesByName('operation')[0];
console.log('Duration:', measure.duration);`
  }
];

export const trickyQuestionsMANGSection: ContentSection[] = [
  {
    content: `
# Tricky Questions Asked in MAANG & MNC Companies

These are the trickiest JavaScript questions from actual interviews at Google, Meta, Amazon, Apple, Netflix, Microsoft, etc.
`
  },
  {
    heading: 'Output-Based Tricky Questions (Google, Meta)',
    content: `Predict the output - Tests understanding of core concepts.`,
    codeExample: `// Q1: What will be the output?
console.log(typeof typeof 1); // "string"
// typeof 1 = "number", typeof "number" = "string"

// Q2: Surprising array behavior
const arr = [1, 2, 3];
arr[10] = 10;
console.log(arr.length); // 11
console.log(arr.filter(x => x === undefined).length); // 0 (sparse array)

// Q3: What's the value of x?
var x = 5;
function test() {
  console.log(x); // undefined (hoisted x shadows global)
  var x = 10;
}
test();

// Q4: Tricky coercion
console.log([] + []); // "" (empty string)
console.log([] + {}); // "[object Object]"
console.log({} + []); // 0 (in some contexts) or "[object Object]"
console.log({} + {}); // "[object Object][object Object]"

// Q5: Function declaration vs expression hoisting
console.log(typeof foo); // "function" (hoisted)
console.log(typeof bar); // "undefined" (not hoisted)

function foo() {}
var bar = function() {};

// Q6: this binding in different contexts
const obj = {
  name: "obj",
  func: function() {
    return () => this.name;
  }
};
console.log(obj.func()()); // "obj" (arrow inherits this)

const normalFunc = obj.func;
console.log(normalFunc()()); // undefined (this is window/global)

// Q7: Promise and setTimeout order
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve()
  .then(() => console.log("3"))
  .then(() => console.log("4"));
console.log("5");
// Output: 1, 5, 3, 4, 2

// Q8: What will this print?
var a = 1;
var obj = {
  a: 2,
  foo: () => console.log(this.a) // arrow function
};
obj.foo(); // 1 (or undefined in strict mode)

// Q9: Tricky closure
const funcs = [];
for (var i = 0; i < 3; i++) {
  funcs.push(() => i);
}
console.log(funcs[0]()); // 3 (not 0! i is 3 after loop)
console.log(funcs[1]()); // 3
console.log(funcs[2]()); // 3

// Q10: Object property access
const obj = {};
obj[1] = "a";
obj["1"] = "b";
console.log(obj[1]); // "b" (same property, string "1")
console.log(Object.keys(obj)); // ["1"]

// Q11: NaN comparison
console.log(NaN === NaN); // false
console.log(Object.is(NaN, NaN)); // true
console.log(NaN == NaN); // false

// Q12: Floating point arithmetic
console.log(0.1 + 0.2); // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3); // false
console.log(Math.abs(0.1 + 0.2 - 0.3) < 1e-10); // true (correct way)

// Q13: Function length property
function foo(a, b, c = 3) {}
console.log(foo.length); // 2 (doesn't count default params)

function bar(a, b, ...rest) {}
console.log(bar.length); // 2 (doesn't count rest params)

// Q14: Array.from behavior
const arr = Array.from({ length: 3 }, (_, i) => i);
console.log(arr); // [0, 1, 2]

// Q15: Map vs Object keys
const map = new Map();
map.set(1, "a");
map.set("1", "b");
console.log(map.get(1)); // "a"
console.log(map.get("1")); // "b" (different keys)

const obj = {};
obj[1] = "a";
obj["1"] = "b";
console.log(obj[1]); // "b" (same key)`
  },
  {
    heading: 'Scope & Closure Tricky Questions (Amazon, Netflix)',
    content: `Advanced scope and closure scenarios.`,
    codeExample: `// Q1: Complex closure
function outer(x) {
  return function inner(y) {
    return function(z) {
      return x + y + z;
    };
  };
}

const f = outer(1)(2);
console.log(f(3)); // 6

// Q2: Closure memory leak
function createFunctions() {
  const funcs = [];
  for (var i = 0; i < 3; i++) {
    funcs.push(() => {
      return () => i;
    });
  }
  return funcs;
}

const fs = createFunctions();
console.log(fs[0]()()); // 3
console.log(fs[1]()()); // 3

// Q3: Module pattern
const counter = (() => {
  let count = 0;

  return {
    increment() {
      return ++count;
    },
    decrement() {
      return --count;
    },
    get() {
      return count;
    }
  };
})();

console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1
console.log(counter.get()); // 1

// Q4: Closure in setTimeout
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100); // prints 3, 3, 3
}

// Fix with let
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100); // prints 0, 1, 2
}

// Fix with IIFE
for (var i = 0; i < 3; i++) {
  ((j) => {
    setTimeout(() => console.log(j), 100);
  })(i); // prints 0, 1, 2
}

// Q5: Scope chain lookup
const globalVar = "global";

function outer() {
  const outerVar = "outer";

  function middle() {
    const middleVar = "middle";

    function inner() {
      const innerVar = "inner";

      console.log(innerVar);    // "inner"
      console.log(middleVar);   // "middle"
      console.log(outerVar);    // "outer"
      console.log(globalVar);   // "global"
    }

    inner();
  }

  middle();
}

outer();

// Q6: Variable shadowing
let x = "global";

function test() {
  console.log(x); // ReferenceError: Cannot access 'x' before initialization
  let x = "local";
}

// test(); // uncomment to see error - TDZ (Temporal Dead Zone)

// Q7: Function scope vs block scope
function blockScope() {
  if (true) {
    var x = 1;
    let y = 2;
  }

  console.log(x); // 1 (function scoped)
  console.log(y); // ReferenceError (block scoped)
}

// Q8: Closure with async
const callbacks = [];

for (var i = 0; i < 3; i++) {
  callbacks.push(() => {
    console.log(i);
  });
}

callbacks.forEach(cb => cb()); // 3, 3, 3

// Q9: Lexical this
const obj = {
  name: "Object",

  regularMethod: function() {
    console.log(this.name); // "Object"

    const arrow = () => {
      console.log(this.name); // "Object" (lexical this)
    };

    const regular = function() {
      console.log(this.name); // undefined (new context)
    };

    arrow();
    regular();
  }
};

obj.regularMethod();

// Q10: Call, Apply, Bind with closures
const person = {
  name: "John",
  greet() {
    console.log(\`Hello, \${this.name}\`);
  }
};

const anotherPerson = { name: "Jane" };

person.greet(); // "Hello, John"
person.greet.call(anotherPerson); // "Hello, Jane"
person.greet.apply(anotherPerson); // "Hello, Jane"

const boundGreet = person.greet.bind(anotherPerson);
boundGreet(); // "Hello, Jane"`
  },
  {
    heading: 'Async/Promise Tricky Questions (Google, Apple)',
    content: `Advanced async patterns and edge cases.`,
    codeExample: `// Q1: Promise chaining vs nesting
// Chaining (better)
fetch('/users')
  .then(res => res.json())
  .then(users => fetch(\`/posts/\${users[0].id}\`))
  .then(res => res.json())
  .then(posts => console.log(posts));

// Q2: Promise rejection handling
Promise.reject("error")
  .then(() => console.log("won't execute"))
  .catch(err => console.log("caught:", err));

// Q3: Promise.all vs Promise.allSettled
// Promise.all - fails if ANY promise rejects
Promise.all([p1, p2, p3]).then(results => {
  // all succeeded or at least one failed
});

// Promise.allSettled - waits for all to settle
Promise.allSettled([p1, p2, p3]).then(results => {
  // [
  //   { status: "fulfilled", value: ... },
  //   { status: "rejected", reason: ... }
  // ]
});

// Q4: Async/Await with loops
// Sequential execution
async function sequential(ids) {
  for (const id of ids) {
    const data = await fetch(\`/api/\${id}\`);
  }
}

// Parallel execution
async function parallel(ids) {
  const promises = ids.map(id => fetch(\`/api/\${id}\`));
  const results = await Promise.all(promises);
}

// Q5: Race condition
Promise.race([
  new Promise(resolve => setTimeout(() => resolve("first"), 100)),
  new Promise(resolve => setTimeout(() => resolve("second"), 50))
]).then(result => console.log(result)); // "second"

// Q6: Error propagation
async function test() {
  try {
    const res = await fetch('/error');
    const data = await res.json(); // Error here
    return data;
  } catch (err) {
    console.error(err);
    throw err; // Re-throw
  } finally {
    console.log("cleanup");
  }
}

// Q7: Multiple async operations
async function complex() {
  const [user, posts, comments] = await Promise.all([
    fetch('/users/1').then(r => r.json()),
    fetch('/posts/1').then(r => r.json()),
    fetch('/comments/1').then(r => r.json())
  ]);

  return { user, posts, comments };
}

// Q8: Async iterator
async function* asyncGen() {
  yield 1;
  await new Promise(r => setTimeout(r, 100));
  yield 2;
  yield 3;
}

(async () => {
  for await (const value of asyncGen()) {
    console.log(value); // 1, 2, 3
  }
})();

// Q9: Promise swallow errors
// Dangerous - error not handled
Promise.reject("error"); // Unhandled rejection warning

// Q10: Resolve with promise
new Promise(resolve => {
  resolve(new Promise(r => r("value")));
}).then(result => console.log(result)); // "value"

// Q11: Timeout implementation
function timeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Timeout")), ms)
    )
  ]);
}

// Q12: Retry pattern
async function retryAsync(fn, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === maxRetries - 1) throw err;
      await new Promise(r => setTimeout(r, 100 * Math.pow(2, i)));
    }
  }
}

// Q13: Abort signal
const controller = new AbortController();
setTimeout(() => controller.abort(), 5000);

fetch('/api/data', { signal: controller.signal })
  .then(r => r.json())
  .catch(err => {
    if (err.name === 'AbortError') {
      console.log('Fetch aborted');
    }
  });`
  },
  {
    heading: 'Object & Type Coercion Tricky (Microsoft, Amazon)',
    content: `Advanced type coercion and object behavior.`,
    codeExample: `// Q1: valueOf vs toString
const obj = {
  valueOf() {
    return 5;
  },
  toString() {
    return "[object Custom]";
  }
};

console.log(obj + 0); // 5 (valueOf called)
console.log(obj + ""); // "5[object Custom]" (toString called)
console.log(String(obj)); // "[object Custom]" (toString)

// Q2: Implicit type conversion rules
console.log(1 + 2); // 3 (number)
console.log("1" + 2); // "12" (string)
console.log(1 + "2"); // "12" (string)
console.log(1 - "2"); // -1 (number subtraction)
console.log(true + true); // 2 (true = 1)
console.log([] + 1); // "1" ([] toString = "")

// Q3: Object equality
const a = {};
const b = {};
const c = a;

console.log(a === b); // false (different references)
console.log(a === c); // true (same reference)
console.log(a == b); // false

// Q4: instanceof with primitives
console.log(1 instanceof Number); // false
console.log(new Number(1) instanceof Number); // true
console.log("hello" instanceof String); // false
console.log(new String("hello") instanceof String); // true

// Q5: Symbol
const sym1 = Symbol("id");
const sym2 = Symbol("id");

console.log(sym1 === sym2); // false (unique)
console.log(typeof sym1); // "symbol"

const obj = { [sym1]: "value" };
console.log(obj[sym1]); // "value"
console.log(Object.keys(obj)); // [] (symbols are hidden)

// Q6: Property descriptor
const obj = {};
Object.defineProperty(obj, "prop", {
  value: 42,
  writable: false,
  enumerable: false,
  configurable: true
});

console.log(obj.prop); // 42
obj.prop = 100; // Silently fails in non-strict mode
console.log(obj.prop); // 42

// Q7: Object.freeze vs Object.seal
const frozen = Object.freeze({ a: 1 });
frozen.a = 2; // Fails silently
frozen.b = 2; // Fails silently

const sealed = Object.seal({ a: 1 });
sealed.a = 2; // OK
sealed.b = 2; // Fails silently

// Q8: Prototype pollution
const obj = {};
obj.__proto__.x = 10;

const obj2 = {};
console.log(obj2.x); // 10 (prototype polluted!)

// Q9: Constructor property
const arr = [1, 2, 3];
console.log(arr.constructor === Array); // true
console.log(arr instanceof Array); // true

// Q10: Getter/Setter pitfall
const obj = {
  _value: 0,

  get value() {
    console.log("getting");
    return this._value;
  },

  set value(v) {
    console.log("setting");
    this._value = v;
  }
};

obj.value = 5; // "setting"
console.log(obj.value); // "getting" then 5`
  },
  {
    heading: 'Algorithm & Data Structure Tricky Questions (Google, Facebook)',
    content: `Hard algorithmic questions frequently asked.`,
    codeExample: `// Q1: Implement LRU Cache
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return -1;

    // Move to end (most recently used)
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value);

    return value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      // Remove least recently used (first item)
      const lruKey = this.cache.keys().next().value;
      this.cache.delete(lruKey);
    }

    this.cache.set(key, value);
  }
}

// Usage
const cache = new LRUCache(2);
cache.put(1, "a");
cache.put(2, "b");
console.log(cache.get(1)); // "a"
cache.put(3, "c"); // Evicts key 2
console.log(cache.get(2)); // -1

// Q2: Implement Promise.all (polyfill)
Promise.all = function(promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new TypeError("promises must be iterable"));
    }

    const results = [];
    let resolved = 0;

    if (promises.length === 0) {
      return resolve([]);
    }

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then(value => {
          results[index] = value;
          resolved++;
          if (resolved === promises.length) {
            resolve(results);
          }
        })
        .catch(reject);
    });
  });
};

// Q3: Implement throttle with trailing
function throttle(fn, delay) {
  let lastCall = 0;
  let timeoutId = null;
  let lastArgs = null;

  return function(...args) {
    const now = Date.now();

    if (now - lastCall >= delay) {
      fn.apply(this, args);
      lastCall = now;
      clearTimeout(timeoutId);
    } else {
      clearTimeout(timeoutId);
      lastArgs = args;
      timeoutId = setTimeout(() => {
        fn.apply(this, lastArgs);
        lastCall = Date.now();
      }, delay - (now - lastCall));
    }
  };
}

// Q4: Implement debounce with immediate option
function debounce(fn, delay, immediate = false) {
  let timeoutId = null;
  let hasBeenCalled = false;

  return function(...args) {
    const later = () => {
      timeoutId = null;
      if (!immediate) {
        fn.apply(this, args);
      }
    };

    if (timeoutId) clearTimeout(timeoutId);

    if (immediate && !hasBeenCalled) {
      fn.apply(this, args);
      hasBeenCalled = true;
    }

    timeoutId = setTimeout(later, delay);
  };
}

// Q5: Implement compose and pipe
const compose = (...fns) => x =>
  fns.reduceRight((acc, fn) => fn(acc), x);

const pipe = (...fns) => x =>
  fns.reduce((acc, fn) => fn(acc), x);

const add2 = x => x + 2;
const multiply3 = x => x * 3;
const subtract1 = x => x - 1;

const composed = compose(subtract1, multiply3, add2);
console.log(composed(5)); // ((5 + 2) * 3) - 1 = 20

const piped = pipe(add2, multiply3, subtract1);
console.log(piped(5)); // ((5 + 2) * 3) - 1 = 20

// Q6: Implement memoization with object key
function memoize(fn) {
  const cache = {};

  return function(...args) {
    const key = JSON.stringify(args);

    if (key in cache) {
      console.log("cached");
      return cache[key];
    }

    console.log("computing");
    const result = fn.apply(this, args);
    cache[key] = result;
    return result;
  };
}

const expensiveFn = memoize((a, b) => a + b);
console.log(expensiveFn(1, 2)); // computing 3
console.log(expensiveFn(1, 2)); // cached 3
console.log(expensiveFn(2, 3)); // computing 5

// Q7: Implement Promise with timeout
function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Timeout")), ms)
    )
  ]);
}

// Q8: Implement call, apply, bind
Function.prototype.call = function(context, ...args) {
  const symbol = Symbol();
  context[symbol] = this;
  const result = context[symbol](...args);
  delete context[symbol];
  return result;
};

Function.prototype.apply = function(context, args = []) {
  const symbol = Symbol();
  context[symbol] = this;
  const result = context[symbol](...args);
  delete context[symbol];
  return result;
};

Function.prototype.bind = function(context, ...args) {
  const fn = this;
  return function(...nextArgs) {
    return fn.apply(context, [...args, ...nextArgs]);
  };
};`
  }
];

export const codingProblemsSections: ContentSection[] = [
  {
    content: `
# JavaScript Coding Problems

Common coding challenges asked in interviews.

## Problem Categories

- Array manipulation
- String processing
- Object operations
- Algorithm implementation
- Utility functions
`
  },
  {
    heading: 'Array Problems',
    content: `Common array manipulation challenges.`,
    codeExample: `// 1. Flatten nested array
function flatten(arr) {
  return arr.reduce((flat, item) => {
    return flat.concat(Array.isArray(item) ? flatten(item) : item);
  }, []);
}
console.log(flatten([1, [2, [3, [4]]]])); // [1, 2, 3, 4]

// 2. Remove duplicates
function unique(arr) {
  return [...new Set(arr)];
}
// Or without Set
function uniqueWithFilter(arr) {
  return arr.filter((item, index) => arr.indexOf(item) === index);
}

// 3. Find intersection of arrays
function intersection(arr1, arr2) {
  const set = new Set(arr1);
  return arr2.filter(item => set.has(item));
}
console.log(intersection([1, 2, 3], [2, 3, 4])); // [2, 3]

// 4. Chunk array
function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}
console.log(chunk([1, 2, 3, 4, 5], 2)); // [[1, 2], [3, 4], [5]]

// 5. Group by property
function groupBy(arr, key) {
  return arr.reduce((groups, item) => {
    const value = typeof key === "function" ? key(item) : item[key];
    (groups[value] = groups[value] || []).push(item);
    return groups;
  }, {});
}

const users = [
  { name: "John", age: 25 },
  { name: "Jane", age: 30 },
  { name: "Bob", age: 25 }
];
console.log(groupBy(users, "age"));
// { 25: [{...}, {...}], 30: [{...}] }

// 6. Find missing number in sequence
function findMissing(arr) {
  const n = arr.length + 1;
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = arr.reduce((a, b) => a + b, 0);
  return expectedSum - actualSum;
}
console.log(findMissing([1, 2, 4, 5])); // 3`
  },
  {
    heading: 'String Problems',
    content: `String manipulation challenges.`,
    codeExample: `// 1. Reverse string
function reverseString(str) {
  return str.split("").reverse().join("");
}
// Or without built-ins
function reverseStringManual(str) {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}

// 2. Check palindrome
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned === cleaned.split("").reverse().join("");
}
console.log(isPalindrome("A man, a plan, a canal: Panama")); // true

// 3. Find first non-repeating character
function firstUnique(str) {
  const count = {};
  for (const char of str) {
    count[char] = (count[char] || 0) + 1;
  }
  for (const char of str) {
    if (count[char] === 1) return char;
  }
  return null;
}
console.log(firstUnique("aabbcdef")); // "c"

// 4. Anagram check
function areAnagrams(str1, str2) {
  const normalize = s => s.toLowerCase().replace(/[^a-z]/g, "").split("").sort().join("");
  return normalize(str1) === normalize(str2);
}
console.log(areAnagrams("listen", "silent")); // true

// 5. Longest substring without repeating
function longestUnique(str) {
  const seen = new Map();
  let start = 0;
  let maxLength = 0;
  
  for (let end = 0; end < str.length; end++) {
    if (seen.has(str[end]) && seen.get(str[end]) >= start) {
      start = seen.get(str[end]) + 1;
    }
    seen.set(str[end], end);
    maxLength = Math.max(maxLength, end - start + 1);
  }
  
  return maxLength;
}
console.log(longestUnique("abcabcbb")); // 3 ("abc")

// 6. String compression
function compress(str) {
  let result = "";
  let count = 1;
  
  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      count++;
    } else {
      result += str[i] + (count > 1 ? count : "");
      count = 1;
    }
  }
  
  return result.length < str.length ? result : str;
}
console.log(compress("aabbbcccc")); // "a2b3c4"`
  },
  {
    heading: 'Object/Utility Problems',
    content: `Object manipulation and utility implementations.`,
    codeExample: `// 1. Deep clone
function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map(deepClone);
  
  const clone = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clone[key] = deepClone(obj[key]);
    }
  }
  return clone;
}

// 2. Deep equal
function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object") return false;
  if (a === null || b === null) return false;
  
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  
  if (keysA.length !== keysB.length) return false;
  
  return keysA.every(key => deepEqual(a[key], b[key]));
}

// 3. Flatten object
function flattenObject(obj, prefix = "") {
  return Object.keys(obj).reduce((acc, key) => {
    const newKey = prefix ? \`\${prefix}.\${key}\` : key;
    if (typeof obj[key] === "object" && obj[key] !== null && !Array.isArray(obj[key])) {
      Object.assign(acc, flattenObject(obj[key], newKey));
    } else {
      acc[newKey] = obj[key];
    }
    return acc;
  }, {});
}

console.log(flattenObject({ a: { b: { c: 1 } }, d: 2 }));
// { "a.b.c": 1, "d": 2 }

// 4. Memoize function
function memoize(fn) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

const expensiveFn = memoize((n) => {
  console.log("Computing...");
  return n * 2;
});
console.log(expensiveFn(5)); // "Computing..." 10
console.log(expensiveFn(5)); // 10 (cached)

// 5. Curry function
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return (...nextArgs) => curried(...args, ...nextArgs);
  };
}

const add = (a, b, c) => a + b + c;
const curriedAdd = curry(add);
console.log(curriedAdd(1)(2)(3)); // 6
console.log(curriedAdd(1, 2)(3)); // 6
console.log(curriedAdd(1)(2, 3)); // 6

// 6. Compose functions
const compose = (...fns) => x => fns.reduceRight((acc, fn) => fn(acc), x);
const pipe = (...fns) => x => fns.reduce((acc, fn) => fn(acc), x);

const add10 = x => x + 10;
const multiply2 = x => x * 2;
const subtract5 = x => x - 5;

const composed = compose(subtract5, multiply2, add10);
console.log(composed(5)); // ((5 + 10) * 2) - 5 = 25`
  },
  {
    heading: 'Output-Based Questions',
    content: `Predict the output - common interview format.`,
    codeExample: `// Question 1
console.log(1 + "2" + "2");   // "122"
console.log(1 + +"2" + "2");  // "32" (+"2" = 2)
console.log(1 + -"1" + "2");  // "02"
console.log(+"1" + "1" + "2"); // "112"

// Question 2
console.log(typeof null);        // "object"
console.log(typeof undefined);   // "undefined"
console.log(typeof NaN);         // "number"
console.log(typeof []);          // "object"

// Question 3
console.log([] == false);    // true
console.log([] == ![]);      // true ([] == false == true)
console.log({} == {});       // false (different references)

// Question 4
var x = 10;
function foo() {
  console.log(x);
  var x = 20;
}
foo(); // undefined (hoisted x shadows global)

// Question 5
console.log(0.1 + 0.2 === 0.3); // false (floating point)
console.log(0.1 + 0.2);         // 0.30000000000000004

// Question 6
const arr = [1, 2, 3];
arr[10] = 10;
console.log(arr.length); // 11
console.log(arr.filter(x => x === undefined).length); // 0 (holes aren't undefined)

// Question 7
function test() {
  return
  {
    name: "John"
  };
}
console.log(test()); // undefined (ASI inserts semicolon after return)

// Question 8
console.log(1 < 2 < 3); // true (1 < 2 = true, true < 3 = 1 < 3 = true)
console.log(3 > 2 > 1); // false (3 > 2 = true, true > 1 = 1 > 1 = false)

// Question 9
const a = { x: 1 };
const b = { x: 1 };
console.log(a == b);  // false
console.log(a === b); // false
const c = a;
console.log(a === c); // true

// Question 10
console.log("5" - 3);   // 2
console.log("5" + 3);   // "53"
console.log("5" - "3"); // 2
console.log("5" * "3"); // 15`
  },
  {
    heading: 'Frequently Asked Interview Questions',
    content: `Must-know concepts for JavaScript interviews.`,
    codeExample: `// Question: What is the difference between == and ===?
// == performs type coercion, === is strict
console.log(0 == false);   // true (coerced)
console.log(0 === false);  // false (strict)

// Question: What are falsy values?
// false, 0, "", null, undefined, NaN
if (0) console.log("never"); // Never executes
if ("") console.log("never"); // Never executes
if (null) console.log("never"); // Never executes

// Question: What is NaN and how to check it?
console.log(typeof NaN);           // "number"
console.log(NaN === NaN);          // false
console.log(Number.isNaN(NaN));    // true
console.log(isNaN("hello"));       // true (coerces to number)
console.log(Number.isNaN("hello")); // false

// Question: What is the event loop?
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
// Output: 1, 4, 3, 2

// Question: Explain call, apply, bind
function greet(greeting) {
  return \`\${greeting}, \${this.name}\`;
}
const person = { name: "Alice" };

console.log(greet.call(person, "Hi"));    // "Hi, Alice"
console.log(greet.apply(person, ["Hey"])); // "Hey, Alice"
const boundGreet = greet.bind(person);
console.log(boundGreet("Hello"));         // "Hello, Alice"

// Question: What's the difference between null and undefined?
let a; // undefined (declared but not assigned)
let b = null; // null (explicitly set)
console.log(typeof a); // "undefined"
console.log(typeof b); // "object"

// Question: Explain variable hoisting
console.log(x); // undefined (hoisted)
var x = 5;
console.log(x); // 5

// This is equivalent to:
// var x;
// console.log(x);
// x = 5;

// Question: What's the output?
var a = 1;
function test() {
  var a = 2;
  console.log(a); // 2 (local scope)
}
test();
console.log(a); // 1 (global scope)

// Question: Explain array methods - map vs forEach
const arr = [1, 2, 3];
const mapped = arr.map(x => x * 2);    // [2, 4, 6] - returns new array
const forEached = arr.forEach(x => x * 2); // undefined - no return

// Question: How to prevent object mutation?
const obj = { a: 1 };
Object.freeze(obj);
obj.a = 2; // Ignored
console.log(obj.a); // 1

// Question: What is a pure function?
// Pure: No side effects, same input always gives same output
const pure = (x) => x * 2;

// Impure: Has side effects
let counter = 0;
const impure = (x) => {
  counter++;
  return x * 2;
};`
  },
  {
    heading: 'Performance & Optimization',
    content: `Techniques for writing performant JavaScript.`,
    codeExample: `// Avoid creating functions in loops
// Bad
for (let i = 0; i < 10; i++) {
  element.addEventListener("click", () => {
    console.log(i);
  });
}

// Good
const handler = (i) => () => console.log(i);
for (let i = 0; i < 10; i++) {
  element.addEventListener("click", handler(i));
}

// Cache DOM queries
// Bad
for (let i = 0; i < 1000; i++) {
  document.querySelector(".item").style.color = "red";
}

// Good
const item = document.querySelector(".item");
for (let i = 0; i < 1000; i++) {
  item.style.color = "red";
}

// Use event delegation
// Bad - multiple listeners
document.querySelectorAll(".item").forEach(item => {
  item.addEventListener("click", handler);
});

// Good - single listener
document.addEventListener("click", (e) => {
  if (e.target.matches(".item")) {
    handler(e);
  }
});

// Debounce expensive operations
function debounce(fn, delay) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}

window.addEventListener("resize", debounce(() => {
  console.log("Resized");
}, 300));

// Memoization for expensive functions
function memoize(fn) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

const expensiveSum = memoize((a, b) => {
  console.log("Computing...");
  return a + b;
});

console.log(expensiveSum(1, 2)); // Computing... 3
console.log(expensiveSum(1, 2)); // 3 (cached)

// Avoid deeply nested loops
// O(n³) - avoid!
for (let i = 0; i < 100; i++) {
  for (let j = 0; j < 100; j++) {
    for (let k = 0; k < 100; k++) {
      // 1,000,000 iterations
    }
  }
}

// Use appropriate data structures
// Set for uniqueness and lookups
const seen = new Set();
seen.add(1);
console.log(seen.has(1)); // true - O(1)

// Map for key-value with any key type
const map = new Map();
map.set({ id: 1 }, "value");

// Array destructuring vs accessing
// Faster: destructuring
const [first, second] = [1, 2, 3];

// Batch DOM updates
// Bad - reflow/repaint on each change
for (let i = 0; i < 10; i++) {
  element.style.width = i + "px";
}

// Good - batch updates
const style = element.style;
for (let i = 0; i < 10; i++) {
  style.width = i + "px"; // Still causes reflow
}

// Best - use cssText or class
element.style.cssText = \`width: 100px; height: 50px;\`;
// Or change class
element.classList.add("active");`
  }
];
