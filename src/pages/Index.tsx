import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { ContentArea } from '@/components/ContentArea';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SearchDialog } from '@/components/SearchDialog';
import { SubModule } from '@/types/module';
import { topics, Topic } from '@/content/topics';
import { useProgress } from '@/contexts/ProgressContext';
import { BookOpen, Sparkles, Trophy, Code2, Zap, ArrowRight, CheckCircle2, Flame, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Index = () => {
  const [selectedTopic, setSelectedTopic] = useState<Topic>(topics[0]);
  const [selectedSubModule, setSelectedSubModule] = useState<SubModule | null>(
    topics[0].modules[0]?.subModules[0] || null
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const { completedSubModules } = useProgress();

  const handleTopicChange = (topic: Topic) => {
    setSelectedTopic(topic);
    setSelectedSubModule(topic.modules[0]?.subModules[0] || null);
  };

  const handleSelectSearchResult = (topic: Topic, subModule: SubModule) => {
    setSelectedTopic(topic);
    setSelectedSubModule(subModule);
  };

  // Calculate total submodules count across all topics
  const allSubModuleIds = topics.flatMap((t) =>
    t.modules.flatMap((m) => m.subModules.map((s) => s.id))
  );
  const totalCompleted = completedSubModules.size;
  const overallPercentage = allSubModuleIds.length
    ? Math.round((totalCompleted / allSubModuleIds.length) * 100)
    : 0;

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header
        showTopicNav
        selectedTopic={selectedTopic}
        onSelectTopic={handleTopicChange}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <div className="flex flex-1 min-h-0">
        <Sidebar
          selectedSubModule={selectedSubModule}
          onSelectSubModule={setSelectedSubModule}
          topic={selectedTopic}
        />

        <main className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {selectedSubModule === null ? (
            /* Home Dashboard View */
            <div className="flex-1 overflow-y-auto p-6 lg:p-10 bg-gradient-to-br from-background via-background to-blue-50/20 dark:to-blue-950/20 scrollbar-thin">
              <div className="max-w-5xl mx-auto space-y-8 animate-subtle-fade">
                {/* Hero Banner */}
                <div className="relative overflow-hidden rounded-3xl p-8 lg:p-12 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white shadow-2xl">
                  <div className="absolute -right-10 -bottom-10 w-72 h-72 rounded-full bg-white/10 blur-2xl pointer-events-none" />
                  <div className="relative z-10 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold mb-4">
                      <Sparkles className="w-3.5 h-3.5 text-yellow-300" /> Complete DSA & Frontend Engineering Portal
                    </div>
                    <h1 className="text-3xl lg:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
                      Master Data Structures, Algorithms & Modern JS
                    </h1>
                    <p className="text-blue-100 text-sm sm:text-base leading-relaxed mb-6">
                      Interactive code sandboxes, visual step-by-step algorithm visualizers, MAANG interview patterns, and progress tracking designed for top tech interviews.
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                      <Button
                        onClick={() => {
                          setSelectedTopic(topics[0]);
                          setSelectedSubModule(topics[0].modules[0]?.subModules[0] || null);
                        }}
                        className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-6 py-2.5 rounded-xl shadow-lg transition-all"
                      >
                        Start Learning JavaScript <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                      <Button
                        onClick={() => setIsSearchOpen(true)}
                        className="bg-white/20 hover:bg-white/30 text-white font-semibold border border-white/40 px-5 py-2.5 rounded-xl backdrop-blur-md shadow-md transition-all flex items-center gap-2"
                      >
                        Quick Search (⌘K)
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Dashboard Stats Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-5 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 font-bold">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-2xl font-black text-foreground">{allSubModuleIds.length}</div>
                      <div className="text-xs text-muted-foreground font-medium">Total Sub-modules</div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 font-bold">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-2xl font-black text-foreground">{totalCompleted}</div>
                      <div className="text-xs text-muted-foreground font-medium">Completed Modules</div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-purple-500/10 text-purple-500 font-bold">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-2xl font-black text-foreground">{overallPercentage}%</div>
                      <div className="text-xs text-muted-foreground font-medium">Overall Progress</div>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800 shadow-sm flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500 font-bold">
                      <Flame className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-2xl font-black text-foreground">Top 75</div>
                      <div className="text-xs text-muted-foreground font-medium">MAANG Patterns</div>
                    </div>
                  </div>
                </div>

                {/* Topics Grid */}
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-blue-500" /> Explore Learning Tracks
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {topics.map((t) => (
                      <div
                        key={t.id}
                        onClick={() => handleTopicChange(t)}
                        className="group cursor-pointer p-6 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between"
                      >
                        <div>
                          <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300 inline-block">
                            {t.icon}
                          </div>
                          <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-blue-500 transition-colors">
                            {t.title}
                          </h3>
                          <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                            {t.description}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-200/50 dark:border-slate-800 text-xs font-semibold text-blue-600 dark:text-blue-400">
                          <span>{t.modules.length} Modules</span>
                          <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                            Explore <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <ContentArea subModule={selectedSubModule} topic={selectedTopic} />
          )}
        </main>
      </div>

      <SearchDialog
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        topics={topics}
        onSelectResult={handleSelectSearchResult}
      />

      <Footer />
    </div>
  );
};

export default Index;
