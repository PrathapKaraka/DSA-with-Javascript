import { Module, SubModule } from '@/types/module';

export const htmlCssMasterclass: SubModule = {
  id: 'html-css-complex-masterclass',
  title: 'Complex HTML5, CSS Architecture & Critical Rendering Path',
  difficulty: 'Hard',
  tags: ['HTML5', 'CSS Grid', 'Flexbox', 'Stacking Context', 'Critical Rendering Path', 'Shadow DOM', 'a11y'],
  sections: [
    {
      heading: '1. Virtual DOM vs Real DOM & React Fiber Architecture',
      content: [
        '# Virtual DOM vs Real DOM & Reconciliation',
        '',
        '### Comparison Matrix',
        '| Metric | Real DOM | Virtual DOM (vDOM) |',
        '|--------|----------|-------------------|',
        '| **Representation** | Direct browser C++ tree object (`HTMLDocument`) | Lightweight in-memory JS object tree (`ReactElement`) |',
        '| **Update Cost** | Slow (Triggers Reflow & Repaint immediately) | Fast (Batched in-memory diffing before DOM commit) |',
        '| **Memory** | High (Heavy node properties and event targets) | Low (Plain JS objects `{ type, props, children }`) |',
        '| **Diffing** | No diffing (Direct DOM mutation) | Heuristic $O(n)$ Reconciliation algorithm |',
        '',
        '### Reconciliation & Key Prop Rule',
        'React uses an $O(n)$ heuristic diffing algorithm based on two assumptions:',
        '1. Two elements of different types produce different trees (destroys old tree and mounts new tree).',
        '2. The developer can hint child stability using the `key` prop.',
        '',
        '```js',
        '// Virtual DOM Representation of <div className="card"><h1>Hello</h1></div>',
        'const vNode = {',
        '  type: "div",',
        '  props: {',
        '    className: "card",',
        '    children: [{ type: "h1", props: { children: "Hello" } }]',
        '  }',
        '};',
        '```'
      ].join('\n')
    },
    {
      heading: '2. Critical Rendering Path (CRP) & CSS Stacking Context',
      content: [
        '# Critical Rendering Path & CSS Architecture',
        '',
        '### The 6 Stages of Browser Rendering',
        '1. **DOM Construction**: HTML parsed into Document Object Model.',
        '2. **CSSOM Construction**: CSS styles parsed into CSS Object Model.',
        '3. **Render Tree**: DOM + CSSOM combined (omits `display: none` elements).',
        '4. **Layout (Reflow)**: Browser calculates exact width, height, and coordinates for each element.',
        '5. **Paint**: Filling in pixels (colors, borders, shadows, text).',
        '6. **Compositing**: Layers drawn to GPU textures (`transform`, `opacity`, `will-change`).',
        '',
        '### CSS Stacking Context & z-index Traps',
        'An element creates a new Stacking Context if:',
        '- `position: absolute/relative` with `z-index` other than `auto`.',
        '- `position: fixed` or `sticky`.',
        '- `opacity` less than `1`.',
        '- `transform`, `filter`, `perspective`, or `clip-path` not `none`.',
        '- `will-change` specifying any non-initial value.',
        '',
        '> **Rule**: An element with `z-index: 9999` inside a parent with lower stacking context will STILL render BELOW an element with `z-index: 1` in a higher stacking context!'
      ].join('\n')
    },
    {
      heading: '3. Flexbox Math, CSS Grid (1D vs 2D) & BFC',
      content: [
        '# Modern CSS Layout Engines',
        '',
        '### Flexbox Math (`flex: flex-grow flex-shrink flex-basis`)',
        '- `flex: 1 1 0px` (equal distribution regardless of content size).',
        '- `flex: 1 1 auto` (distribution based on initial content width).',
        '',
        '### Block Formatting Context (BFC)',
        'A BFC prevents margin collapsing and clears internal floats. Created by:',
        '- `display: flow-root` (Modern recommended way).',
        '- `overflow: hidden / auto`.',
        '- `display: flex / grid` items.',
        '- `position: absolute / fixed`.'
      ].join('\n'),
    codeExample: [
      '/* CSS Grid 2D Responsive Layout without Media Queries */',
      '.grid-container {',
      '  display: grid;',
      '  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));',
      '  gap: 1.5rem;',
      '}',
      '',
      '/* Centering in CSS (Modern 2026 Grid & Flexways) */',
      '.center-grid { display: grid; place-items: center; }',
      '.center-flex { display: flex; justify-content: center; align-items: center; }'
    ].join('\n')
    },
    {
      heading: '4. Shadow DOM, Custom Elements & HTML5 Accessibility (a11y)',
      content: [
        '# Web Components & Accessibility (a11y)',
        '',
        '### Shadow DOM Encapsulation',
        'Shadow DOM encapsulates styles and markup inside a isolated sub-tree.',
        '',
        '### ARIA & Keyboard Accessibility Rules',
        '- **Screen Reader Announcements**: `aria-live="polite"` vs `aria-live="assertive"`.',
        '- **Dialog Accessibility**: `role="dialog"`, `aria-modal="true"`, focus trapping (`tabIndex="0"` vs `tabIndex="-1"`).'
      ].join('\n'),
      codeExample: [
        '// Web Component with Shadow DOM Encapsulation',
        'class CustomCard extends HTMLElement {',
        '  constructor() {',
        '    super();',
        '    const shadow = this.attachShadow({ mode: "open" });',
        '    shadow.innerHTML = `',
        '      <style>',
        '        .card { padding: 1rem; border-radius: 8px; background: #1e293b; color: white; }',
        '      </style>',
        '      <div class="card"><slot></slot></div>',
        '    `;',
        '  }',
        '}',
        'customElements.define("custom-card", CustomCard);',
        'console.log("Custom Web Component Registered!");'
      ].join('\n')
    }
  ]
};

export const htmlCssModule: Module = {
  id: 'html-css',
  title: 'HTML5, CSS Architecture & CRP',
  icon: '🎨',
  subModules: [htmlCssMasterclass],
};
