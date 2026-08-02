import { cn } from '@/lib/utils';
import { Topic } from '@/content/topics';

interface TopicNavProps {
  topics: Topic[];
  selectedTopic: Topic;
  onSelectTopic: (topic: Topic) => void;
}

export function TopicNav({ topics, selectedTopic, onSelectTopic }: TopicNavProps) {
  return (
    <nav className="flex items-center gap-2 px-2 py-1.5 bg-white/10 dark:bg-white/5 rounded-xl border border-white/20 dark:border-white/10 overflow-x-auto max-w-[calc(100vw-200px)] scrollbar-thin">
      {topics.map((topic) => (
        <button
          key={topic.id}
          onClick={() => onSelectTopic(topic)}
          className={cn(
            "flex items-center gap-2 px-3 sm:px-4 py-2 text-sm font-semibold rounded-lg smooth-transition whitespace-nowrap hover-lift",
            selectedTopic.id === topic.id
              ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl"
              : "text-foreground/70 hover:text-foreground hover:bg-white/10 dark:hover:bg-white/10"
          )}
        >
          <span className="text-lg">{topic.icon}</span>
          <span className="hidden sm:inline">{topic.title}</span>
        </button>
      ))}
    </nav>
  );
}
