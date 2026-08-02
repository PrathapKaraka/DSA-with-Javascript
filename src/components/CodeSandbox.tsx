import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Copy, Check, Terminal, Sparkles, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CodeSandboxProps {
  initialCode: string;
}

export const CodeSandbox: React.FC<CodeSandboxProps> = ({ initialCode }) => {
  const [code, setCode] = useState(initialCode);
  const [logs, setLogs] = useState<{ type: 'log' | 'error' | 'warn' | 'info'; text: string }[]>([]);
  const [copied, setCopied] = useState(false);
  const [executionTime, setExecutionTime] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    setCode(initialCode);
    setLogs([]);
    setExecutionTime(null);
  }, [initialCode]);

  const handleRun = async () => {
    setIsRunning(true);
    setLogs([]);
    setExecutionTime(null);
    const startTime = performance.now();

    const appendLog = (type: 'log' | 'error' | 'warn' | 'info', text: string) => {
      setLogs((prev) => [...prev, { type, text }]);
    };

    const customConsole = {
      log: (...args: any[]) => {
        const text = args.map((arg) => (typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg))).join(' ');
        appendLog('log', text);
      },
      error: (...args: any[]) => {
        const text = args.map((arg) => (typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg))).join(' ');
        appendLog('error', text);
      },
      warn: (...args: any[]) => {
        const text = args.map((arg) => (typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg))).join(' ');
        appendLog('warn', text);
      },
      info: (...args: any[]) => {
        const text = args.map((arg) => (typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg))).join(' ');
        appendLog('info', text);
      },
    };

    const mockContext = {
      Provider: ({ children }: any) => children,
      Consumer: ({ children }: any) => children,
    };

    const mockReactHooks = {
      useState: (initialVal: any) => {
        let stateVal = typeof initialVal === 'function' ? initialVal() : initialVal;
        appendLog('info', `[useState] Initialized -> ${typeof stateVal === 'object' ? JSON.stringify(stateVal) : String(stateVal)}`);
        const setStateVal = (newVal: any) => {
          stateVal = typeof newVal === 'function' ? newVal(stateVal) : newVal;
          appendLog('log', `[useState update] -> ${typeof stateVal === 'object' ? JSON.stringify(stateVal) : String(stateVal)}`);
        };
        return [stateVal, setStateVal];
      },
      useEffect: (effectCb: Function) => {
        appendLog('info', '[useEffect] Executing side effect...');
        try {
          const cleanup = effectCb();
          if (typeof cleanup === 'function') {
            appendLog('info', '[useEffect] Registered cleanup handler');
          }
        } catch (e: any) {
          appendLog('warn', `[useEffect execution note]: ${e.message}`);
        }
      },
      useLayoutEffect: (cb: Function) => mockReactHooks.useEffect(cb),
      useRef: (initial: any) => ({ current: initial }),
      useCallback: (fn: Function) => fn,
      useMemo: (fn: Function) => fn(),
      useReducer: (reducer: Function, initial: any) => [initial, () => {}],
      createContext: () => mockContext,
      useContext: () => ({}),
      useTransition: () => [false, (cb: Function) => cb()],
      useDeferredValue: (val: any) => val,
      useId: () => ':r0:',
    };

    const mockPropTypes = {
      string: { isRequired: true },
      number: { isRequired: true },
      func: { isRequired: true },
      array: { isRequired: true },
      object: { isRequired: true },
      node: { isRequired: true },
      element: { isRequired: true },
      bool: { isRequired: true },
    };

    const mockReactDOM = {
      createPortal: (children: any) => '[React Portal UI]',
      render: () => {},
    };

    class MockComponent {
      props: any;
      state: any;
      constructor(props: any) {
        this.props = props || {};
        this.state = {};
      }
      setState(newState: any) {
        this.state = typeof newState === 'function' ? newState(this.state) : { ...this.state, ...newState };
        appendLog('log', `[Component setState] -> ${JSON.stringify(this.state)}`);
      }
      render() {
        return '[Rendered Component UI (JSX)]';
      }
    }

    const mockReact = {
      Component: MockComponent,
      createElement: (type: any, props: any, ...children: any[]) => '[JSX Element]',
      createContext: mockReactHooks.createContext,
      useState: mockReactHooks.useState,
      useEffect: mockReactHooks.useEffect,
      useRef: mockReactHooks.useRef,
      useCallback: mockReactHooks.useCallback,
      useMemo: mockReactHooks.useMemo,
      useReducer: mockReactHooks.useReducer,
      memo: (comp: any) => comp,
    };

    // 1. Strip top-level import & export statements
    let executableCode = code
      .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?/gm, '')
      .replace(/^\s*import\s+['"][^'"]+['"];?/gm, '')
      .replace(/^\s*export\s+default\s+/gm, '')
      .replace(/^\s*export\s+/gm, '');

    // 2. Clean template literal backslash escapes
    executableCode = executableCode
      .replace(/\\`/g, '`')
      .replace(/\\\$/g, '$')
      .replace(/\\$/gm, '');

    // 3. Parenthetical Balancing Parser for multi-line return ( ... ) containing JSX
    const replaceJsxReturns = (src: string) => {
      let result = src;
      let idx = result.indexOf('return (');
      while (idx !== -1) {
        let parenDepth = 0;
        const startParen = idx + 7;
        let endParen = -1;

        for (let i = startParen; i < result.length; i++) {
          if (result[i] === '(') parenDepth++;
          else if (result[i] === ')') {
            parenDepth--;
            if (parenDepth === 0) {
              endParen = i;
              break;
            }
          }
        }

        if (endParen !== -1) {
          const innerContent = result.substring(startParen + 1, endParen);
          if (innerContent.includes('<')) {
            let afterEnd = endParen + 1;
            if (result[afterEnd] === ';') afterEnd++;
            result = result.substring(0, idx) + 'return "[Rendered Component UI (JSX)]";' + result.substring(afterEnd);
            idx = result.indexOf('return (', idx + 1);
            continue;
          }
        }
        idx = result.indexOf('return (', idx + 1);
      }

      result = result.replace(/return\s+<[A-Za-z0-9_.]+(?:\s+[^>]*?)?(?:\/>|>[\s\S]*?<\/[A-Za-z0-9_.]+>);?/g, 'return "[Rendered Component UI (JSX)]";');
      return result;
    };

    executableCode = replaceJsxReturns(executableCode);

    // 4. Index-based paired tag cleaner for all JSX elements anywhere in the snippet
    const cleanJsxTags = (src: string) => {
      let str = src.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
      str = str.replace(/<>/g, '"[JSX Fragment]"').replace(/<\/>/g, '');
      str = str.replace(/<[A-Za-z][A-Za-z0-9_.]*(?:\s+[^>]*?)?\/>/g, '"[JSX Element]"');

      let iterations = 0;
      while (iterations < 15) {
        let replacedAny = false;
        const re = /<([A-Za-z][A-Za-z0-9_.]*)(?:\s+[^>]*?)?>/g;
        let match: RegExpExecArray | null;
        while ((match = re.exec(str)) !== null) {
          const tagName = match[1];
          const startIdx = match.index;
          const closeTag = `</${tagName}>`;
          const endIdx = str.indexOf(closeTag, startIdx);
          if (endIdx !== -1) {
            str = str.substring(0, startIdx) + '"[JSX Element]"' + str.substring(endIdx + closeTag.length);
            replacedAny = true;
            break;
          }
        }
        if (!replacedAny) break;
        iterations++;
      }

      str = str.replace(/<[A-Za-z][A-Za-z0-9_.]*(?:\s+[^>]*?)?>/g, '"[JSX Element]"');
      str = str.replace(/<\/[A-Za-z][A-Za-z0-9_.]*>/g, '');
      return str;
    };

    executableCode = cleanJsxTags(executableCode);

    // 5. Disambiguate duplicate function/class declarations in single snippet
    const declaredNames = new Set<string>();
    executableCode = executableCode.replace(
      /(function|class)\s+([a-zA-Z0-9_]+)/g,
      (match, type, name) => {
        if (declaredNames.has(name) && name !== 'console' && name !== 'undefined' && name !== 'null') {
          const newName = `${name}_${declaredNames.size + 1}`;
          return `${type} ${newName}`;
        }
        declaredNames.add(name);
        return `${type} ${name}`;
      }
    );

    // 6. Auto-detect & auto-invoke all standalone functions (DSA functions & React components)
    const functionMatches = Array.from(executableCode.matchAll(/(?:function\s+([a-zA-Z0-9_]+)|const\s+([a-zA-Z0-9_]+)\s*=\s*(?:function|\(.*?\)\s*=>|\([a-zA-Z0-9_,\s]*\)\s*=>))/g));
    const allDeclaredFunctions = Array.from(new Set(functionMatches.map((m) => m[1] || m[2]).filter(Boolean)));

    if (allDeclaredFunctions.length > 0) {
      let autoInvocations = '\n\n// --- Auto-executing Functions for Playground Demonstration ---\n';
      allDeclaredFunctions.forEach((name) => {
        if (name === 'console' || name === 'React' || name === 'ReactDOM' || name.startsWith('mock')) return;

        // Check if function name is already called in the original snippet code
        const callRegex = new RegExp(`\\b${name}\\s*\\(`, 'g');
        const matches = Array.from(code.matchAll(callRegex));
        if (matches.length > 1) return; // Already explicitly invoked by the author

        if (/^[A-Z]/.test(name)) {
          // React Component
          autoInvocations += `if (typeof ${name} === 'function') { console.log("⚛️ [Component Render] <${name} />"); try { if (${name}.prototype && ${name}.prototype.render) { const inst = new ${name}({}); inst.render(); } else { ${name}(); } } catch (err) {} }\n`;
        } else {
          // DSA / JS Function
          autoInvocations += `if (typeof ${name} === 'function') { try { const res = ${name}([64, 34, 25, 12, 22, 11, 90], 25); if (res !== undefined) console.log("▶ Output of ${name}([64, 34, ...], 25):", res); } catch (e) { try { const res2 = ${name}(10); if (res2 !== undefined) console.log("▶ Output of ${name}(10):", res2); } catch (e2) {} } }\n`;
        }
      });
      executableCode += autoInvocations;
    }

    try {
      const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
      const runFn = new AsyncFunction(
        'console',
        'React',
        'ReactDOM',
        'PropTypes',
        'useState',
        'useEffect',
        'useLayoutEffect',
        'useRef',
        'useCallback',
        'useMemo',
        'useReducer',
        'createContext',
        'useContext',
        'useTransition',
        'useDeferredValue',
        'useId',
        executableCode
      );

      const result = await runFn(
        customConsole,
        mockReact,
        mockReactDOM,
        mockPropTypes,
        mockReactHooks.useState,
        mockReactHooks.useEffect,
        mockReactHooks.useLayoutEffect,
        mockReactHooks.useRef,
        mockReactHooks.useCallback,
        mockReactHooks.useMemo,
        mockReactHooks.useReducer,
        mockReactHooks.createContext,
        mockReactHooks.useContext,
        mockReactHooks.useTransition,
        mockReactHooks.useDeferredValue,
        mockReactHooks.useId
      );

      const endTime = performance.now();
      setExecutionTime(Number((endTime - startTime).toFixed(2)));

      if (result !== undefined) {
        appendLog('info', `▶ Return value: ${typeof result === 'object' ? JSON.stringify(result, null, 2) : String(result)}`);
      }
    } catch (err: any) {
      const endTime = performance.now();
      setExecutionTime(Number((endTime - startTime).toFixed(2)));
      appendLog('error', `Runtime Error: ${err.message || String(err)}`);
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setCode(initialCode);
    setLogs([]);
    setExecutionTime(null);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 rounded-2xl overflow-hidden border border-slate-700/60 bg-slate-950 shadow-2xl">
      {/* Sandbox Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="ml-2 text-xs font-mono font-semibold text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" /> Live JS & DSA Playground
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={handleCopy}
            className="h-8 px-2.5 text-xs text-slate-300 hover:text-white hover:bg-slate-800"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400 mr-1" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
            {copied ? 'Copied' : 'Copy'}
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={handleReset}
            className="h-8 px-2.5 text-xs text-slate-300 hover:text-white hover:bg-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1" /> Reset
          </Button>

          <Button
            size="sm"
            onClick={handleRun}
            disabled={isRunning}
            className="h-8 px-3 text-xs bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold shadow-md shadow-blue-500/20"
          >
            <Play className="w-3.5 h-3.5 mr-1 fill-white" /> {isRunning ? 'Running...' : 'Run Code'}
          </Button>
        </div>
      </div>

      {/* Code Editor Area */}
      <div className="relative">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          className="w-full h-56 p-4 font-mono text-sm bg-slate-950 text-slate-100 resize-y focus:outline-none scrollbar-thin focus:ring-1 focus:ring-blue-500/50"
        />
      </div>

      {/* Console Output Area */}
      <div className="border-t border-slate-800 bg-slate-900/90 p-3">
        <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
          <span className="flex items-center gap-1.5 text-blue-400 font-semibold">
            <Terminal className="w-4 h-4" /> Console Output
          </span>
          {executionTime !== null && (
            <span className="flex items-center gap-1 text-slate-400">
              <Clock className="w-3 h-3 text-emerald-400" /> {executionTime} ms
            </span>
          )}
        </div>

        <div className="bg-slate-950 rounded-lg p-3 font-mono text-xs max-h-40 overflow-y-auto scrollbar-thin min-h-[60px]">
          {logs.length === 0 ? (
            <span className="text-slate-600 italic">Click "Run Code" to execute code and see console output...</span>
          ) : (
            logs.map((log, idx) => (
              <div
                key={idx}
                className={`py-1 border-b border-slate-900 last:border-0 whitespace-pre-wrap ${
                  log.type === 'error'
                    ? 'text-red-400 font-semibold'
                    : log.type === 'warn'
                    ? 'text-yellow-400'
                    : log.type === 'info'
                    ? 'text-purple-300 font-semibold'
                    : 'text-emerald-300'
                }`}
              >
                {log.text}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
