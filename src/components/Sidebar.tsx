import { useState, useEffect } from 'react';
import { ChevronDown, ChevronRight, Menu, X, Home, PanelLeftClose, PanelLeft, CheckCircle2, Bookmark, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Module, SubModule } from '@/types/module';
import { Topic } from '@/content/topics';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useProgress } from '@/contexts/ProgressContext';

interface SidebarProps {
  selectedSubModule: SubModule | null;
  onSelectSubModule: (subModule: SubModule | null) => void;
  topic: Topic;
}

export function Sidebar({ selectedSubModule, onSelectSubModule, topic }: SidebarProps) {
  const [expandedModules, setExpandedModules] = useState<Set<string>>(new Set());
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [filterText, setFilterText] = useState('');
  const { isCompleted, isBookmarked } = useProgress();

  useEffect(() => {
    if (topic.modules.length > 0) {
      setExpandedModules(new Set([topic.modules[0].id]));
    }
  }, [topic.id]);

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(moduleId)) {
        newSet.delete(moduleId);
      } else {
        newSet.add(moduleId);
      }
      return newSet;
    });
  };

  const handleSelectSubModule = (subModule: SubModule) => {
    onSelectSubModule(subModule);
    setIsMobileOpen(false);
  };

  const handleGoHome = () => {
    onSelectSubModule(null);
    setIsMobileOpen(false);
  };

  // Filter modules based on filterText
  const filteredModules = topic.modules
    .map((m) => {
      const matchingSub = m.subModules.filter((sub) =>
        sub.title.toLowerCase().includes(filterText.toLowerCase())
      );
      if (
        m.title.toLowerCase().includes(filterText.toLowerCase()) ||
        matchingSub.length > 0
      ) {
        return { ...m, subModules: filterText ? matchingSub : m.subModules };
      }
      return null;
    })
    .filter(Boolean) as Module[];

  const SidebarContent = () => (
    <div className={cn("flex-1 overflow-y-auto scrollbar-thin p-4", isCollapsed && "px-2")}>
      {/* Header with collapse toggle */}
      <div
        className={cn(
          "mb-4 flex items-center rounded-xl p-3 bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-950/30 dark:to-purple-950/30 border border-white/20 dark:border-white/10 shadow-sm",
          isCollapsed ? "justify-center" : "justify-between"
        )}
      >
        {!isCollapsed && (
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-bold text-gradient mb-0.5 flex items-center gap-2 truncate">
              <span className="text-xl">{topic.icon}</span>
              <span className="truncate">{topic.title}</span>
            </h2>
            <p className="text-xs text-muted-foreground line-clamp-1">{topic.description}</p>
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="hidden lg:flex h-8 w-8 shrink-0 hover:bg-primary/20 smooth-transition"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? (
            <PanelLeft className="h-4 w-4 text-primary" />
          ) : (
            <PanelLeftClose className="h-4 w-4 text-primary" />
          )}
        </Button>
      </div>

      {/* Filter Input */}
      {!isCollapsed && (
        <div className="relative mb-3">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter modules..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg text-xs bg-slate-100/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      )}

      {/* Home Button */}
      {isCollapsed ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={handleGoHome}
              className={cn(
                "flex items-center justify-center w-full p-2 mb-3 rounded-lg smooth-transition",
                selectedSubModule === null
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl"
                  : "text-sidebar-foreground hover:bg-blue-100 dark:hover:bg-blue-950/40"
              )}
            >
              <Home className="h-4 w-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right">Home Dashboard</TooltipContent>
        </Tooltip>
      ) : (
        <button
          onClick={handleGoHome}
          className={cn(
            "flex items-center w-full px-3 py-2 mb-3 text-xs font-semibold rounded-lg smooth-transition",
            selectedSubModule === null
              ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              : "text-sidebar-foreground hover:bg-blue-100 dark:hover:bg-blue-950/40 hover:text-primary"
          )}
        >
          <Home className="h-4 w-4 mr-2" />
          <span>Home Dashboard</span>
        </button>
      )}

      <nav className="space-y-1">
        {filteredModules.map((module) => (
          <ModuleItem
            key={module.id}
            module={module}
            isExpanded={filterText ? true : expandedModules.has(module.id)}
            selectedSubModuleId={selectedSubModule?.id}
            onToggle={() => toggleModule(module.id)}
            onSelectSubModule={handleSelectSubModule}
            isCollapsed={isCollapsed}
            isCompleted={isCompleted}
            isBookmarked={isBookmarked}
          />
        ))}
      </nav>
    </div>
  );

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-16 left-4 z-50 lg:hidden"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 top-16 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed lg:sticky top-16 lg:top-0 left-0 z-35 h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)] bg-gradient-to-b from-sidebar/95 to-sidebar/90 dark:from-slate-950/95 dark:to-slate-950/90 border-r border-white/20 dark:border-white/10 smooth-transition flex flex-col shadow-xl",
          isCollapsed ? "w-14" : "w-72",
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <SidebarContent />
      </aside>
    </>
  );
}

interface ModuleItemProps {
  module: Module;
  isExpanded: boolean;
  selectedSubModuleId?: string;
  onToggle: () => void;
  onSelectSubModule: (subModule: SubModule) => void;
  isCollapsed: boolean;
  isCompleted: (id: string) => boolean;
  isBookmarked: (id: string) => boolean;
}

function ModuleItem({
  module,
  isExpanded,
  selectedSubModuleId,
  onToggle,
  onSelectSubModule,
  isCollapsed,
  isCompleted,
  isBookmarked,
}: ModuleItemProps) {
  const isActive =
    selectedSubModuleId && module?.subModules?.length
      ? module.subModules.some((sub) => sub.id === selectedSubModuleId)
      : false;

  if (isCollapsed) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={onToggle}
            className={cn(
              "flex items-center justify-center w-full p-2 mb-1 rounded-lg smooth-transition",
              isActive
                ? "bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-md"
                : "text-sidebar-foreground hover:bg-blue-100 dark:hover:bg-blue-950/40 hover:text-primary"
            )}
          >
            <span className="text-sm">{module.icon}</span>
          </button>
        </TooltipTrigger>
        <TooltipContent side="right" className="flex flex-col gap-1">
          <span className="font-medium">{module.title}</span>
          <div className="text-xs text-muted-foreground space-y-1">
            {module?.subModules?.map((sub) => (
              <button
                key={sub.id}
                onClick={() => onSelectSubModule(sub)}
                className={cn(
                  "flex items-center justify-between w-full text-left px-2 py-1 rounded smooth-transition gap-2",
                  selectedSubModuleId === sub.id &&
                    "bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium"
                )}
              >
                <span>{sub.title}</span>
                {isCompleted(sub.id) && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
              </button>
            ))}
          </div>
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <div className="mb-1">
      <button
        onClick={onToggle}
        className={cn(
          "flex items-center w-full px-3 py-2 text-xs font-bold rounded-lg smooth-transition",
          isActive
            ? "bg-gradient-to-r from-blue-500/15 to-purple-600/15 text-blue-600 dark:text-blue-400 border border-blue-500/20"
            : "text-sidebar-foreground hover:bg-blue-100/60 dark:hover:bg-blue-950/40 hover:text-primary"
        )}
      >
        <span className="mr-2 text-sm">{module.icon}</span>
        <span className="flex-1 text-left truncate">{module.title}</span>
        {isExpanded ? (
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground ml-1 shrink-0" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground ml-1 shrink-0" />
        )}
      </button>

      {isExpanded && module?.subModules?.length > 0 && (
        <div className="ml-3 mt-1 space-y-0.5 border-l border-blue-500/20 pl-2">
          {module.subModules.map((subModule) => {
            const isSubSelected = selectedSubModuleId === subModule.id;
            const completed = isCompleted(subModule.id);
            const bookmarked = isBookmarked(subModule.id);

            return (
              <button
                key={subModule.id}
                onClick={() => onSelectSubModule(subModule)}
                className={cn(
                  "w-full px-2.5 py-1.5 text-xs text-left rounded-lg smooth-transition flex items-center justify-between group",
                  isSubSelected
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold shadow-md"
                    : "text-muted-foreground hover:text-sidebar-foreground hover:bg-blue-100/50 dark:hover:bg-blue-950/40"
                )}
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="truncate">{subModule.title}</span>
                </div>

                <div className="flex items-center gap-1 shrink-0 ml-1">
                  {bookmarked && (
                    <Bookmark className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
                  )}
                  {completed ? (
                    <CheckCircle2
                      className={cn(
                        "w-3.5 h-3.5 shrink-0",
                        isSubSelected ? "text-white" : "text-emerald-500"
                      )}
                    />
                  ) : subModule.difficulty ? (
                    <span
                      className={cn(
                        "text-[9px] px-1.5 py-0.2 rounded font-semibold",
                        isSubSelected
                          ? "bg-white/20 text-white"
                          : subModule.difficulty === 'Easy'
                          ? 'text-emerald-500'
                          : subModule.difficulty === 'Medium'
                          ? 'text-amber-500'
                          : 'text-rose-500'
                      )}
                    >
                      {subModule.difficulty[0]}
                    </span>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
