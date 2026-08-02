import { Module } from '@/types/module';

export const microFrontendsArchitectureModule: Module = {
  id: 'mfe-architecture',
  title: 'Micro-Frontend Architecture',
  icon: '🧩',
  subModules: [
    {
      id: 'mfe-foundations',
      title: 'Micro-Frontends & Module Federation',
      difficulty: 'Hard',
      tags: ['Micro-Frontends', 'Module Federation', 'Webpack 5', 'Vite', 'Architecture'],
      sections: [
        {
          heading: 'Micro-Frontend Core Concepts',
          content: [
            '# Micro-Frontend Architecture',
            '',
            'Micro-Frontends decompose a monolithic frontend codebase into independently deliverable, autonomous web applications maintained by separate cross-functional teams.',
            '',
            '## Integration Strategies Comparison',
            '',
            '| Approach | Pros | Cons | Ideal For |',
            '|----------|------|------|-----------|',
            '| **Module Federation (Webpack/Vite)** | Shared runtime dependencies, seamless UX, zero iframe overhead | Build tool coupling, shared dependency version lock | Enterprise SPA Apps |',
            '| **Single-SPA** | Framework agnostic (React + Vue + Angular together) | Global event bus routing setup required | Migrating legacy codebases |',
            '| **Iframes / Web Components** | Complete hard isolation | Poor SEO, modal height sync issues, duplicated vendor bundles | Third-party widget embeds |'
          ].join('\n')
        },
        {
          heading: 'Cross-Micro-Frontend Event Bus Pattern',
          content: 'Here is a decoupled publish-subscribe Event Bus for communication between independent micro-frontend apps:',
          codeExample: [
            '// Decoupled Global Event Bus for Micro-Frontend Inter-App Communication',
            'class MfeEventBus {',
            '  constructor() {',
            '    this.listeners = new Map();',
            '  }',
            '',
            '  subscribe(event, callback) {',
            '    if (!this.listeners.has(event)) {',
            '      this.listeners.set(event, new Set());',
            '    }',
            '    this.listeners.get(event).add(callback);',
            '    return () => this.listeners.get(event)?.delete(callback);',
            '  }',
            '',
            '  publish(event, payload) {',
            '    console.log("[MfeEventBus] Publishing event:", event, payload);',
            '    if (this.listeners.has(event)) {',
            '      this.listeners.get(event).forEach(cb => cb(payload));',
            '    }',
            '  }',
            '}',
            '',
            '// Singleton shared on window scope',
            'window.__MFE_EVENT_BUS__ = window.__MFE_EVENT_BUS__ || new MfeEventBus();',
            '',
            '// Host App subscribes to Cart updates from Checkout Micro-Frontend',
            'const unsubscribe = window.__MFE_EVENT_BUS__.subscribe("CART_UPDATED", (data) => {',
            '  console.log("Host Header received Cart count:", data.count);',
            '});',
            '',
            '// Checkout Remote MFE publishes event when user adds item',
            'window.__MFE_EVENT_BUS__.publish("CART_UPDATED", { count: 3, item: "MacBook Pro" });'
          ].join('\n')
        }
      ],
      quiz: [
        {
          id: 'mfe-q1',
          question: 'What is the primary advantage of Webpack 5 / Vite Module Federation over iframe-based Micro-Frontends?',
          options: [
            'It allows sharing common libraries (like React or React-DOM) at runtime to avoid loading duplicate vendor code',
            'It forces all micro-apps to be built in the exact same git repository',
            'It replaces the need for WebSockets',
            'It converts JS code to WebAssembly automatically'
          ],
          correctAnswer: 0,
          explanation: 'Module Federation allows container and remote applications to share vendor dependencies at runtime (e.g. sharing single instance of React), eliminating duplicate script downloads.'
        }
      ]
    }
  ]
};

export const microFrontendModules: Module[] = [
  microFrontendsArchitectureModule,
];
