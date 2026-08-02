import { Module } from '@/types/module';

export const systemDesignArchitectureModule: Module = {
  id: 'sys-architecture',
  title: 'High-Level Frontend Architecture',
  icon: '🏗️',
  subModules: [
    {
      id: 'sys-design-foundations',
      title: 'Frontend System Design Framework',
      difficulty: 'Hard',
      tags: ['System Design', 'Architecture', '5+ YOE', 'Staff Engineer'],
      sections: [
        {
          heading: 'Frontend System Design Framework (RADIO)',
          content: [
            '# Frontend System Design Framework',
            '',
            'In senior/staff frontend interviews (Google, Meta, Netflix), system design problems are evaluated using structured frameworks like **RADIO**:',
            '',
            '1. **R - Requirements Exploration**: Clarify functional vs non-functional requirements (device targets, offline support, peak traffic, latency SLAs).',
            '2. **A - Architecture & Data Flow**: Component tree, Data flow (Unidirectional vs Bidirectional), Client-Server boundary, API schemas (REST, GraphQL, gRPC-Web).',
            '3. **D - Data Model & State**: Normalized vs Denormalized Client State, Local vs Global State, Persistence (IndexedDB/LocalForage).',
            '4. **I - Interface / API Contracts**: Component Props interface, REST endpoints, WebSocket payloads, Error handling schemas.',
            '5. **O - Optimization & Performance**: Code-splitting, Virtualization, Rendering strategies (SSR, SSG, ISR, Streaming), Caching layers.'
          ].join('\n')
        }
      ]
    },
    {
      id: 'sys-design-collaborative-doc',
      title: 'Design Google Docs / Figma Collaborative Canvas',
      difficulty: 'Hard',
      tags: ['System Design', 'WebSockets', 'CRDT', 'Operational Transformation', 'Figma'],
      sections: [
        {
          heading: 'Collaborative Real-Time Canvas / Document Architecture',
          content: [
            '# Designing a Real-Time Collaborative Canvas / Doc Editor',
            '',
            '### 1. Requirements',
            '- Multi-user real-time cursor tracking & concurrent typing.',
            '- Conflict resolution without data corruption.',
            '- Offline editing mode with automatic re-syncing upon network recovery.',
            '',
            '### 2. Conflict Resolution: OT vs CRDT',
            '- **Operational Transformation (OT)** (Google Docs): Requires a central server to order operations.',
            '- **Conflict-free Replicated Data Types (CRDT)** (Figma/Yjs): Peer-to-peer or server-assisted math structures where updates commute automatically.',
            '',
            '### 3. Rendering Engine: HTML DOM vs Canvas / WebGL',
            '- DOM elements fail at $> 10,000$ active nodes due to layout reflow.',
            '- **Figma Strategy**: Custom C++ WebAssembly engine rendering directly to `<canvas>` via WebGL.'
          ].join('\n')
        },
        {
          heading: 'Undo / Redo Stack with Command Pattern',
          content: 'Here is a production Command Pattern implementation for infinite Undo/Redo stacks in complex UIs:',
          codeExample: [
            '// Undo / Redo Command History Engine for Canvas / Rich Text Editors',
            'class CommandHistory {',
            '  constructor() {',
            '    this.undoStack = [];',
            '    this.redoStack = [];',
            '  }',
            '',
            '  execute(command) {',
            '    command.execute();',
            '    this.undoStack.push(command);',
            '    this.redoStack = []; // Clear redo stack on new action',
            '    console.log("Executed action:", command.name);',
            '  }',
            '',
            '  undo() {',
            '    if (this.undoStack.length === 0) return;',
            '    const command = this.undoStack.pop();',
            '    command.undo();',
            '    this.redoStack.push(command);',
            '    console.log("Undid action:", command.name);',
            '  }',
            '',
            '  redo() {',
            '    if (this.redoStack.length === 0) return;',
            '    const command = this.redoStack.pop();',
            '    command.execute();',
            '    this.undoStack.push(command);',
            '    console.log("Redid action:", command.name);',
            '  }',
            '}',
            '',
            '// Test canvas shape action',
            'const history = new CommandHistory();',
            'let canvasState = [];',
            '',
            'const addRectCommand = {',
            '  name: "Add Rectangle",',
            '  execute: () => { canvasState.push("Rectangle"); },',
            '  undo: () => { canvasState.pop(); }',
            '};',
            '',
            'history.execute(addRectCommand);',
            'console.log("Canvas:", canvasState); // ["Rectangle"]',
            'history.undo();',
            'console.log("Canvas after undo:", canvasState); // []',
            'history.redo();',
            'console.log("Canvas after redo:", canvasState); // ["Rectangle"]'
          ].join('\n')
        }
      ]
    },
    {
      id: 'sys-design-netflix-streaming',
      title: 'Design Netflix Video Player & Streaming Platform',
      difficulty: 'Hard',
      tags: ['System Design', 'HLS', 'DASH', 'Video Streaming', 'Netflix'],
      sections: [
        {
          heading: 'Video Streaming Architecture (HLS / DASH)',
          content: [
            '# Designing a Video Streaming Platform (Netflix / YouTube)',
            '',
            '### Key Technical Components:',
            '1. **Transcoding & Chunking**: Video files are split into small 2-6 second chunks (`.ts` or `.m4s`) at multiple resolutions (360p, 720p, 1080p, 4K).',
            '2. **Adaptive Bitrate Streaming (ABR)**: Video player dynamically measures bandwidth throughput and switches video chunk quality seamlessly without buffering.',
            '3. **CDN Edge Prefetching**: Prefetch next 3 video chunks in background via `<link rel="preload">` or HTML5 `MediaSource` API buffer.'
          ].join('\n')
        }
      ]
    }
  ]
};

export const systemDesignBrowserModule: Module = {
  id: 'sys-browser-v8',
  title: 'V8 Engine & Memory Profiling',
  icon: '⚡',
  subModules: [
    {
      id: 'sys-v8-gc-memory',
      title: 'V8 Architecture, GC & Memory Leaks',
      difficulty: 'Hard',
      tags: ['V8 Engine', 'Garbage Collection', 'Memory Leaks', 'Performance'],
      sections: [
        {
          heading: 'V8 Internals & Garbage Collection Mechanics',
          content: [
            '# V8 Engine Architecture & Garbage Collection',
            '',
            '### 1. Ignition Interpreter & TurboFan JIT Compiler',
            '- V8 parses JS into Abstract Syntax Tree (AST), then **Ignition** generates bytecode.',
            '- Frequently called "hot functions" are passed to **TurboFan** which compiles them directly to optimized Machine Code.',
            '',
            '### 2. Generational Garbage Collection',
            '- **Young Generation (Scavenger)**: Small memory space for short-lived objects. Uses fast Cheney\'s copying algorithm.',
            '- **Old Generation (Mark-Sweep-Compact)**: Memory space for surviving long-lived objects.',
            '',
            '### 3. Common Memory Leaks in JavaScript Applications',
            '1. **Uncleared Timers / Intervals**: `setInterval` holding closures of large outer scope objects.',
            '2. **Detached DOM Nodes**: Keeping JS object references to DOM elements removed from document.',
            '3. **Forgotten Event Listeners**: `window.addEventListener` without corresponding `removeEventListener` on component unmount.'
          ].join('\n')
        }
      ]
    }
  ]
};

export const systemDesignModules: Module[] = [
  systemDesignArchitectureModule,
  systemDesignBrowserModule,
];
