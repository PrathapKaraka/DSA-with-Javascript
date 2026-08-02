import { ThemeToggle } from './ThemeToggle';
import { TopicNav } from './TopicNav';
import { Code2, Home, User, Search, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Topic, topics } from '@/content/topics';
import { useProgress } from '@/contexts/ProgressContext';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  title?: string;
  selectedTopic?: Topic;
  onSelectTopic?: (topic: Topic) => void;
  showTopicNav?: boolean;
  onOpenSearch?: () => void;
}

export function Header({ title, selectedTopic, onSelectTopic, showTopicNav = false, onOpenSearch }: HeaderProps) {
  const { completedSubModules, getProgressPercentage } = useProgress();

  // Get total submodules count across current topic
  const currentTopicSubModuleIds = selectedTopic
    ? selectedTopic.modules.flatMap((m) => m.subModules.map((s) => s.id))
    : [];

  const progressPercentage = getProgressPercentage(currentTopicSubModuleIds);

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3 glass-effect border-b border-white/20 dark:border-white/10 h-16 smooth-transition">
      <div className="flex items-center gap-2 sm:gap-4 pl-12 sm:pl-10 lg:pl-0 flex-1 sm:flex-initial min-w-0">
        <Link to="/" className="flex items-center gap-3 group hover:opacity-90 smooth-transition">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 dark:from-blue-400 dark:to-purple-500 flex items-center justify-center glow-primary shadow-lg group-hover:shadow-xl smooth-transition">
            <Code2 className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gradient hidden md:block">
            {title || 'DSA Mastery Portal'}
          </h1>
        </Link>

        {showTopicNav && selectedTopic && onSelectTopic && (
          <TopicNav
            topics={topics}
            selectedTopic={selectedTopic}
            onSelectTopic={onSelectTopic}
          />
        )}
      </div>

      <div className="flex items-center gap-2">
        {/* Search trigger */}
        {onOpenSearch && (
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenSearch}
            className="hidden sm:flex items-center gap-2 h-9 px-3 rounded-xl border-slate-200/80 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-all"
          >
            <Search className="w-4 h-4 text-blue-500" />
            <span className="text-xs font-medium">Search...</span>
            <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-[10px] font-mono text-slate-500 border border-slate-300 dark:border-slate-700">
              ⌘K
            </kbd>
          </Button>
        )}

        {/* Progress badge */}
        {selectedTopic && currentTopicSubModuleIds.length > 0 && (
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-300 text-xs font-semibold">
            <Trophy className="w-3.5 h-3.5 text-amber-500" />
            <span>{progressPercentage}% Completed</span>
          </div>
        )}

        <Link
          to="/"
          className="p-2 rounded-lg hover:bg-primary/10 dark:hover:bg-primary/20 transition-all duration-200 group"
          title="Home"
        >
          <Home className="h-5 w-5 text-primary group-hover:scale-110 smooth-transition" />
        </Link>
        <Link
          to="/about"
          className="p-2 rounded-lg hover:bg-primary/10 dark:hover:bg-primary/20 transition-all duration-200 group"
          title="About"
        >
          <User className="h-5 w-5 text-primary group-hover:scale-110 smooth-transition" />
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
