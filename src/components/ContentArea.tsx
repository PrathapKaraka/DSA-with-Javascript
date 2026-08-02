import { useEffect, useRef } from 'react';
import { SubModule } from '@/types/module';
import { Topic } from '@/content/topics';
import { CodeBlock } from './CodeBlock';
import { CodeSandbox } from './CodeSandbox';
import { DsaVisualizer } from './DsaVisualizer';
import { TopicQuiz } from './TopicQuiz';
import { BookOpen, CheckCircle2, Bookmark, Clock, Cpu } from 'lucide-react';
import { useProgress } from '@/contexts/ProgressContext';
import { Button } from '@/components/ui/button';

interface ContentAreaProps {
  subModule: SubModule | null;
  topic?: Topic;
}

export function ContentArea({ subModule, topic }: ContentAreaProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { isCompleted, toggleComplete, isBookmarked, toggleBookmark } = useProgress();

  // Instantly scroll to top when subModule changes
  useEffect(() => {
    const resetScroll = () => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
        scrollContainerRef.current.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      if (document.documentElement) document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;
    };

    resetScroll();
    // Double check on next animation frame after React completes DOM render
    const rafId = requestAnimationFrame(resetScroll);
    return () => cancelAnimationFrame(rafId);
  }, [subModule?.id]);

  if (!subModule) {
    return (
      <div className="flex-1 flex flex-col bg-gradient-to-br from-background via-background to-blue-50/20 dark:to-blue-950/20 overflow-hidden">
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-xl px-6 py-8 rounded-2xl card-elevated card-modern">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl gradient-primary flex items-center justify-center glow-primary shadow-lg">
              <BookOpen className="h-10 w-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gradient mb-3">
              {topic ? `Welcome to ${topic.title}` : 'Welcome to DSA with JavaScript'}
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed">
              Select any topic or module from the sidebar to dive in. Take advantage of interactive code execution, visual step-by-step algorithms, progress tracking, and quizzes.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const completed = isCompleted(subModule.id);
  const bookmarked = isBookmarked(subModule.id);

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-br from-background via-background to-blue-50/10 dark:to-blue-950/10 min-h-0 overflow-hidden smooth-transition">
      {/* Static SubModule Header Bar (Never Scrolls) */}
      <div className="shrink-0 z-10 px-4 sm:px-8 py-3.5 bg-background/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="text-lg font-bold text-foreground truncate">{subModule.title}</h1>
          {subModule.difficulty && (
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                subModule.difficulty === 'Easy'
                  ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                  : subModule.difficulty === 'Medium'
                  ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                  : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
              }`}
            >
              {subModule.difficulty}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Bookmark Button */}
          <Button
            size="sm"
            variant="outline"
            onClick={() => toggleBookmark(subModule.id)}
            className={`h-8 text-xs gap-1.5 ${
              bookmarked ? 'border-amber-400 text-amber-500 bg-amber-500/10' : 'text-slate-500'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-amber-400' : ''}`} />
            {bookmarked ? 'Bookmarked' : 'Bookmark'}
          </Button>

          {/* Complete Button */}
          <Button
            size="sm"
            onClick={() => toggleComplete(subModule.id)}
            className={`h-8 text-xs font-semibold gap-1.5 transition-all ${
              completed
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-500/20'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-md'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {completed ? 'Completed ✓' : 'Mark Complete'}
          </Button>
        </div>
      </div>

      {/* Main Content Area (Scrolls independently while header remains static) */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto w-full scrollbar-thin">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-subtle-fade">
          {/* Complexity Badges */}
          {(subModule.timeComplexity || subModule.spaceComplexity) && (
            <div className="mb-6 flex flex-wrap items-center gap-4 p-4 rounded-xl bg-blue-500/5 dark:bg-blue-950/20 border border-blue-500/20 text-xs">
              {subModule.timeComplexity && (
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span className="text-muted-foreground">Time Complexity:</span>
                  <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
                    {subModule.timeComplexity}
                  </span>
                </div>
              )}
              {subModule.spaceComplexity && (
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-purple-500" />
                  <span className="text-muted-foreground">Space Complexity:</span>
                  <span className="font-mono font-bold text-purple-600 dark:text-purple-400">
                    {subModule.spaceComplexity}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Sections */}
          {subModule.sections.map((section, index) => (
            <section
              key={index}
              className="mb-12 last:mb-2 card-modern p-6 bg-white/40 dark:bg-slate-900/40 border-white/20 dark:border-white/10 rounded-xl hover-lift"
            >
              {section.heading && (
                <h2 className="text-2xl sm:text-3xl font-bold text-gradient mb-6 flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold text-sm">
                    #{index + 1}
                  </span>
                  {section.heading}
                </h2>
              )}

              {/* Markdown text content */}
              <article className="prose prose-slate dark:prose-invert max-w-none mb-6 text-base leading-relaxed">
                <MarkdownContent content={section.content} />
              </article>

              {/* Visualizer if available */}
              {section.visualizerType && (
                <div className="my-6">
                  <DsaVisualizer type={section.visualizerType} />
                </div>
              )}

              {/* Live Code Sandbox & Code Example */}
              {section.codeExample && (
                <div className="mt-6">
                  <CodeSandbox initialCode={section.codeExample} />
                </div>
              )}
            </section>
          ))}

          {/* Quiz Section */}
          {subModule.quiz && subModule.quiz.length > 0 && (
            <TopicQuiz questions={subModule.quiz} />
          )}
        </div>
      </div>
    </div>
  );
}

function MarkdownContent({ content }: { content: string }) {
  const lines = content.trim().split('\n');
  const elements: JSX.Element[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith('# ')) {
      elements.push(
        <h1 key={i} className="text-3xl font-bold text-gradient mb-5 mt-8 first:mt-0">
          {line.slice(2)}
        </h1>
      );
      i++;
      continue;
    }

    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={i} className="text-xl font-bold text-foreground mb-3 mt-6 flex items-center gap-2">
          <span className="inline-block w-1 h-5 rounded-full bg-gradient-to-b from-blue-500 to-purple-600" />
          {line.slice(3)}
        </h2>
      );
      i++;
      continue;
    }

    if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className="text-base font-semibold text-foreground mb-2 mt-4">
          {line.slice(4)}
        </h3>
      );
      i++;
      continue;
    }

    if (line.includes('|') && lines[i + 1]?.includes('---')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].includes('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      elements.push(<TableComponent key={`table-${i}`} lines={tableLines} />);
      continue;
    }

    if (line.startsWith('- ') || line.match(/^\d+\./)) {
      const listItems: string[] = [];
      const isOrdered = line.match(/^\d+\./);
      while (
        i < lines.length &&
        (lines[i].startsWith('- ') || lines[i].match(/^\d+\./) || lines[i].startsWith('  '))
      ) {
        listItems.push(lines[i]);
        i++;
      }
      elements.push(<ListComponent key={`list-${i}`} items={listItems} ordered={!!isOrdered} />);
      continue;
    }

    if (line.trim()) {
      elements.push(
        <p key={i} className="text-foreground/80 mb-4 leading-relaxed text-base">
          <InlineMarkdown text={line} />
        </p>
      );
    }
    i++;
  }

  return <>{elements}</>;
}

function InlineMarkdown({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={idx} className="font-bold text-gradient">
              {part.slice(2, -2)}
            </strong>
          );
        }
        const codeParts = part.split(/(`[^`]+`)/g);
        return codeParts.map((codePart, codeIdx) => {
          if (codePart.startsWith('`') && codePart.endsWith('`')) {
            return (
              <code
                key={`${idx}-${codeIdx}`}
                className="px-2 py-0.5 rounded-md bg-blue-500/15 dark:bg-blue-400/20 text-blue-600 dark:text-blue-300 font-mono text-sm font-semibold border border-blue-200/50 dark:border-blue-400/30"
              >
                {codePart.slice(1, -1)}
              </code>
            );
          }
          return <span key={`${idx}-${codeIdx}`}>{codePart}</span>;
        });
      })}
    </>
  );
}

function TableComponent({ lines }: { lines: string[] }) {
  const headers = lines[0].split('|').filter((h) => h.trim());
  const rows = lines.slice(2).map((row) => row.split('|').filter((c) => c.trim()));

  return (
    <div className="overflow-x-auto my-6 rounded-xl border border-white/30 dark:border-white/10 card-modern bg-white/20 dark:bg-slate-900/30">
      <table className="w-full text-xs sm:text-sm">
        <thead>
          <tr className="bg-gradient-to-r from-blue-500/10 to-purple-600/10 border-b border-white/20 dark:border-white/10">
            {headers.map((header, idx) => (
              <th key={idx} className="px-3 sm:px-4 py-3 text-left font-bold text-foreground">
                {header.trim()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className="border-b border-white/10 dark:border-white/5 last:border-0 hover:bg-blue-500/5 dark:hover:bg-blue-400/5 smooth-transition"
            >
              {row.map((cell, cellIdx) => (
                <td key={cellIdx} className="px-3 sm:px-4 py-3 text-foreground/80 break-words">
                  <InlineMarkdown text={cell.trim()} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ListComponent({ items, ordered }: { items: string[]; ordered: boolean }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag className={`my-4 space-y-2 ${ordered ? 'list-decimal' : 'list-disc'} list-inside`}>
      {items.map((item, idx) => {
        const text = item.replace(/^[-\d.]+\s*/, '').trim();
        return (
          <li key={idx} className="text-foreground/80 leading-relaxed marker:text-blue-500 marker:font-bold">
            <InlineMarkdown text={text} />
          </li>
        );
      })}
    </Tag>
  );
}
