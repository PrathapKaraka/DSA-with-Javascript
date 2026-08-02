import React, { useState, useEffect } from 'react';
import { Search, BookOpen, ChevronRight, Hash, Sparkles } from 'lucide-react';
import { Topic } from '@/content/topics';
import { SubModule } from '@/types/module';

interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
  topics: Topic[];
  onSelectResult: (topic: Topic, subModule: SubModule) => void;
}

export const SearchDialog: React.FC<SearchDialogProps> = ({
  isOpen,
  onClose,
  topics,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Flatten all submodules for quick search
  const results: { topic: Topic; moduleTitle: string; subModule: SubModule }[] = [];
  topics.forEach((t) => {
    t.modules.forEach((m) => {
      m.subModules.forEach((sub) => {
        const matchesQuery =
          query.trim() === '' ||
          sub.title.toLowerCase().includes(query.toLowerCase()) ||
          m.title.toLowerCase().includes(query.toLowerCase()) ||
          t.title.toLowerCase().includes(query.toLowerCase()) ||
          (sub.tags && sub.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase())));

        if (matchesQuery) {
          results.push({ topic: t, moduleTitle: m.title, subModule: sub });
        }
      });
    });
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-background/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-800 bg-slate-950/80">
          <Search className="w-5 h-5 text-blue-400 mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search algorithms, concepts, LeetCode patterns..."
            autoFocus
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-800 text-[10px] font-mono text-slate-400 border border-slate-700">
            ESC
          </kbd>
        </div>

        {/* Search Results List */}
        <div className="max-h-96 overflow-y-auto p-2 scrollbar-thin">
          {results.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-sm">
              No matching topics found for "{query}"
            </div>
          ) : (
            results.map(({ topic, moduleTitle, subModule }) => (
              <button
                key={`${topic.id}-${subModule.id}`}
                onClick={() => {
                  onSelectResult(topic, subModule);
                  onClose();
                }}
                className="w-full text-left p-3 rounded-xl hover:bg-slate-800/80 transition-colors flex items-center justify-between group border border-transparent hover:border-slate-700/50"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-semibold text-purple-400">{topic.title}</span>
                      <span className="text-slate-600 text-xs">•</span>
                      <span className="text-xs text-slate-400 truncate">{moduleTitle}</span>
                    </div>
                    <h5 className="font-semibold text-sm text-slate-100 truncate group-hover:text-blue-400 transition-colors">
                      {subModule.title}
                    </h5>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {subModule.difficulty && (
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        subModule.difficulty === 'Easy'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : subModule.difficulty === 'Medium'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}
                    >
                      {subModule.difficulty}
                    </span>
                  )}
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400 transition-colors" />
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
