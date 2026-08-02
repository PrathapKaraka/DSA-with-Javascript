import { Module } from '@/types/module';

export const systemDesignArchitectureModule: Module = {
  id: 'sys-architecture',
  title: 'High-Level Frontend Architecture',
  icon: '🏗️',
  subModules: [
    {
      id: 'sys-design-foundations',
      title: 'Frontend System Design Foundations',
      difficulty: 'Hard',
      tags: ['System Design', 'Architecture', '5+ YOE', 'Staff Engineer'],
      sections: [
        {
          heading: 'Frontend System Design Framework (RADIO Framework)',
          content: [
            '# Frontend System Design Framework',
            '',
            'In senior/staff frontend interviews (Google, Meta, Amazon, Netflix), system design questions are evaluated using structured frameworks like **RADIO**:',
            '',
            '1. **R - Requirements Exploration**: Clarify functional vs non-functional requirements (device targets, offline support, peak traffic, latency SLAs).',
            '2. **A - Architecture & Data Flow**: Component tree, Data flow (Unidirectional vs Bidirectional), Client-Server boundary, API schemas (REST, GraphQL, gRPC-Web).',
            '3. **D - Data Model & State**: Normalized vs Denormalized Client State, Local vs Global State, Persistence (IndexedDB/LocalForage).',
            '4. **I - Interface / API Contracts**: Component Props interface, REST endpoints, WebSocket payloads, Error handling schemas.',
            '5. **O - Optimization & Performance**: Code-splitting, Virtualization, Rendering strategies (SSR, SSG, ISR, Streaming), Caching layers.'
          ].join('\n')
        },
        {
          heading: 'Designing an Infinite Scroll Newsfeed System',
          content: 'Here is how to design a high-throughput infinite scroll feed (e.g. LinkedIn / Facebook Feed) at scale:',
          codeExample: [
            '// High-Performance Virtualized Feed Manager with IntersectionObserver',
            'class InfiniteFeedManager {',
            '  constructor(fetchBatchFn, batchSize = 20) {',
            '    this.fetchBatchFn = fetchBatchFn;',
            '    this.batchSize = batchSize;',
            '    this.items = [];',
            '    this.page = 1;',
            '    this.isLoading = false;',
            '    this.hasMore = true;',
            '  }',
            '',
            '  async loadNextBatch() {',
            '    if (this.isLoading || !this.hasMore) return;',
            '    this.isLoading = true;',
            '    try {',
            '      const newItems = await this.fetchBatchFn(this.page, this.batchSize);',
            '      if (newItems.length < this.batchSize) this.hasMore = false;',
            '      this.items = [...this.items, ...newItems];',
            '      this.page++;',
            '      console.log("Loaded batch:", newItems.length, "items. Total:", this.items.length);',
            '      return this.items;',
            '    } catch (err) {',
            '      console.error("Failed to load feed batch:", err);',
            '    } finally {',
            '      this.isLoading = false;',
            '    }',
            '  }',
            '}',
            '',
            '// Test simulated API load',
            'const feed = new InfiniteFeedManager((page, limit) => {',
            '  return new Promise(resolve => {',
            '    setTimeout(() => {',
            '      resolve(Array.from({ length: limit }, (_, i) => ({ id: (page - 1) * limit + i + 1, text: "Post #" + ((page - 1) * limit + i + 1) })));',
            '    }, 300);',
            '  });',
            '});',
            '',
            'feed.loadNextBatch().then(() => feed.loadNextBatch());'
          ].join('\n')
        }
      ],
      quiz: [
        {
          id: 'sys-q1',
          question: 'In Frontend System Design, what is the primary benefit of normalizing client-side state (e.g., storing entities by ID)?',
          options: [
            'It decreases CSS bundle size',
            'It prevents duplicate data inconsistencies across multiple UI components when an entity updates',
            'It replaces the need for HTTPS',
            'It automatically creates service workers'
          ],
          correctAnswer: 1,
          explanation: 'Normalizing state ensures a single source of truth for each entity ID, preventing UI desynchronization when an item is edited or updated.'
        }
      ]
    },
    {
      id: 'sys-performance-vitals',
      title: 'Web Vitals & Performance Engineering',
      difficulty: 'Hard',
      tags: ['Core Web Vitals', 'LCP', 'INP', 'CLS', 'Performance'],
      sections: [
        {
          heading: 'Core Web Vitals Metric Deep Dive',
          content: [
            '# Core Web Vitals & Critical Rendering Path',
            '',
            'Google Core Web Vitals determine SEO ranking and user experience metrics:',
            '',
            '| Metric | Good Threshold | What it Measures | Optimization Strategy |',
            '|--------|----------------|-------------------|-----------------------|',
            '| **LCP** (Largest Contentful Paint) | $\\le 2.5s$ | Loading performance | Preload main hero image, inline critical CSS, CDN edge caching |',
            '| **INP** (Interaction to Next Paint) | $\\le 200ms$ | Responsiveness | Break long tasks with `requestIdleCallback` / Web Workers |',
            '| **CLS** (Cumulative Layout Shift) | $\\le 0.1$ | Visual stability | Set explicit width/height on images & reserved layout skeletons |'
          ].join('\n')
        },
        {
          heading: 'Long Task Scheduling Strategy',
          content: 'Breaking heavy CPU computations into non-blocking chunks using `setTimeout` yield or `scheduler.yield()`:',
          codeExample: [
            '// Yielding main thread execution to keep UI responsive (Low INP)',
            'async function processHeavyDataInYield(items, processItemFn) {',
            '  const yieldToMain = () => new Promise(resolve => setTimeout(resolve, 0));',
            '  let lastYieldTime = performance.now();',
            '',
            '  for (let i = 0; i < items.length; i++) {',
            '    processItemFn(items[i]);',
            '',
            '    // Yield if working for more than 16ms (1 frame @ 60fps)',
            '    if (performance.now() - lastYieldTime > 16) {',
            '      console.log("Yielding main thread at item index:", i);',
            '      await yieldToMain();',
            '      lastYieldTime = performance.now();',
            '    }',
            '  }',
            '  console.log("Finished processing all items without blocking UI!");',
            '}',
            '',
            'processHeavyDataInYield(Array.from({ length: 50000 }, (_, i) => i), (val) => Math.sqrt(val));'
          ].join('\n')
        }
      ]
    }
  ]
};

export const systemDesignSecurityModule: Module = {
  id: 'sys-security',
  title: 'Web Security & Resiliency',
  icon: '🛡️',
  subModules: [
    {
      id: 'sys-security-auth',
      title: 'Web Security, OAuth2 & CSP',
      difficulty: 'Hard',
      tags: ['Security', 'XSS', 'CSRF', 'OAuth2', 'JWT'],
      sections: [
        {
          heading: 'Security Threats & Defense in Depth',
          content: [
            '# Modern Web Security Architecture',
            '',
            '### 1. Cross-Site Scripting (XSS)',
            '- **Stored vs Reflected vs DOM XSS**.',
            '- **Defense**: HTML entity encoding, React auto-escaping, Content Security Policy (`Content-Security-Policy: default-src \'self\'`).',
            '',
            '### 2. Cross-Site Request Forgery (CSRF)',
            '- **Defense**: `SameSite=Strict` or `SameSite=Lax` cookies, Anti-CSRF Token headers (`X-CSRF-Token`).',
            '',
            '### 3. Authentication Storage (JWT vs HttpOnly Cookies)',
            '- **LocalStorage**: Vulnerable to XSS token theft.',
            '- **HttpOnly + Secure + SameSite Cookies**: Recommended for storing auth tokens safely against JavaScript access.'
          ].join('\n')
        }
      ]
    }
  ]
};

export const systemDesignModules: Module[] = [
  systemDesignArchitectureModule,
  systemDesignSecurityModule,
];
