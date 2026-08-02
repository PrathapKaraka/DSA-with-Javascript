import React, { createContext, useContext, useState, useEffect } from 'react';

interface ProgressContextType {
  completedSubModules: Set<string>;
  bookmarkedSubModules: Set<string>;
  toggleComplete: (subModuleId: string) => void;
  toggleBookmark: (subModuleId: string) => void;
  isCompleted: (subModuleId: string) => boolean;
  isBookmarked: (subModuleId: string) => boolean;
  getProgressPercentage: (totalSubModuleIds: string[]) => number;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

const STORAGE_KEY_COMPLETED = 'dsa_portal_completed_v1';
const STORAGE_KEY_BOOKMARKS = 'dsa_portal_bookmarks_v1';

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [completedSubModules, setCompletedSubModules] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_COMPLETED);
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [bookmarkedSubModules, setBookmarkedSubModules] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_BOOKMARKS);
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_COMPLETED, JSON.stringify(Array.from(completedSubModules)));
    } catch (e) {
      console.error('Failed to save completion status', e);
    }
  }, [completedSubModules]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_BOOKMARKS, JSON.stringify(Array.from(bookmarkedSubModules)));
    } catch (e) {
      console.error('Failed to save bookmarks', e);
    }
  }, [bookmarkedSubModules]);

  const toggleComplete = (subModuleId: string) => {
    setCompletedSubModules((prev) => {
      const next = new Set(prev);
      if (next.has(subModuleId)) {
        next.delete(subModuleId);
      } else {
        next.add(subModuleId);
      }
      return next;
    });
  };

  const toggleBookmark = (subModuleId: string) => {
    setBookmarkedSubModules((prev) => {
      const next = new Set(prev);
      if (next.has(subModuleId)) {
        next.delete(subModuleId);
      } else {
        next.add(subModuleId);
      }
      return next;
    });
  };

  const isCompleted = (subModuleId: string) => completedSubModules.has(subModuleId);
  const isBookmarked = (subModuleId: string) => bookmarkedSubModules.has(subModuleId);

  const getProgressPercentage = (totalSubModuleIds: string[]) => {
    if (totalSubModuleIds.length === 0) return 0;
    const completedCount = totalSubModuleIds.filter((id) => completedSubModules.has(id)).length;
    return Math.round((completedCount / totalSubModuleIds.length) * 100);
  };

  return (
    <ProgressContext.Provider
      value={{
        completedSubModules,
        bookmarkedSubModules,
        toggleComplete,
        toggleBookmark,
        isCompleted,
        isBookmarked,
        getProgressPercentage,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
