import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, ChevronRight, BarChart2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DsaVisualizerProps {
  type?: 'sorting' | 'two-pointers' | 'stack-queue' | 'binary-search';
}

export const DsaVisualizer: React.FC<DsaVisualizerProps> = ({ type = 'sorting' }) => {
  const [array, setArray] = useState<number[]>([40, 20, 60, 10, 50, 30, 70, 25]);
  const [activeIndices, setActiveIndices] = useState<number[]>([]);
  const [comparedIndices, setComparedIndices] = useState<number[]>([]);
  const [sortedIndices, setSortedIndices] = useState<number[]>([]);
  const [stepMessage, setStepMessage] = useState<string>('Ready to visualize execution.');
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(600);

  // Reset visualization
  const handleReset = () => {
    setIsPlaying(false);
    setArray([40, 20, 60, 10, 50, 30, 70, 25]);
    setActiveIndices([]);
    setComparedIndices([]);
    setSortedIndices([]);
    setStepMessage('Reset complete. Click Play to start visual step-by-step execution.');
  };

  // Bubble Sort Visualization
  const runBubbleSort = async () => {
    setIsPlaying(true);
    let arr = [...array];
    const n = arr.length;
    let localSorted: number[] = [];

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        setComparedIndices([j, j + 1]);
        setStepMessage(`Comparing elements at index ${j} (${arr[j]}) and index ${j + 1} (${arr[j + 1]})`);
        await new Promise((r) => setTimeout(r, speed));

        if (arr[j] > arr[j + 1]) {
          setStepMessage(`Swap needed! ${arr[j]} > ${arr[j + 1]}`);
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          setArray([...arr]);
          setActiveIndices([j, j + 1]);
          await new Promise((r) => setTimeout(r, speed));
        }
      }
      localSorted.push(n - 1 - i);
      setSortedIndices([...localSorted]);
    }
    setStepMessage('Array successfully sorted!');
    setComparedIndices([]);
    setActiveIndices([]);
    setIsPlaying(false);
  };

  // Binary Search Visualization
  const runBinarySearch = async () => {
    setIsPlaying(true);
    const sortedArr = [10, 20, 25, 30, 40, 50, 60, 70];
    setArray(sortedArr);
    const target = 50;
    setStepMessage(`Searching for target value = ${target} using Binary Search...`);
    await new Promise((r) => setTimeout(r, speed));

    let low = 0;
    let high = sortedArr.length - 1;

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      setComparedIndices([low, high]);
      setActiveIndices([mid]);
      setStepMessage(`Low = ${low} (${sortedArr[low]}), High = ${high} (${sortedArr[high]}), Mid = ${mid} (${sortedArr[mid]})`);
      await new Promise((r) => setTimeout(r, speed));

      if (sortedArr[mid] === target) {
        setSortedIndices([mid]);
        setStepMessage(`Target ${target} FOUND at index ${mid}!`);
        setIsPlaying(false);
        return;
      } else if (sortedArr[mid] < target) {
        setStepMessage(`${sortedArr[mid]} < ${target}. Target is in right half.`);
        low = mid + 1;
      } else {
        setStepMessage(`${sortedArr[mid]} > ${target}. Target is in left half.`);
        high = mid - 1;
      }
      await new Promise((r) => setTimeout(r, speed));
    }
    setIsPlaying(false);
  };

  const handlePlay = () => {
    if (type === 'binary-search') {
      runBinarySearch();
    } else {
      runBubbleSort();
    }
  };

  return (
    <div className="my-6 rounded-2xl border border-blue-200/50 dark:border-blue-900/50 bg-gradient-to-b from-blue-50/50 via-background to-purple-50/30 dark:from-slate-900/90 dark:via-slate-900 dark:to-slate-950 p-5 shadow-xl">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 border-b border-blue-200/30 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <BarChart2 className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-foreground">Interactive DSA Visualizer</h4>
            <p className="text-xs text-muted-foreground">Mode: {type.replace('-', ' ').toUpperCase()}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={handleReset}
            disabled={isPlaying}
            className="h-8 text-xs gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </Button>
          <Button
            size="sm"
            onClick={handlePlay}
            disabled={isPlaying}
            className="h-8 text-xs bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold gap-1 shadow-md shadow-blue-500/20"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
            {isPlaying ? 'Visualizing...' : 'Start Playback'}
          </Button>
        </div>
      </div>

      {/* Visualizer Bars Area */}
      <div className="h-44 flex items-end justify-center gap-3 p-4 bg-slate-950/80 dark:bg-slate-950 rounded-xl border border-slate-800">
        {array.map((val, idx) => {
          const isCompared = comparedIndices.includes(idx);
          const isActive = activeIndices.includes(idx);
          const isSorted = sortedIndices.includes(idx);

          let barBg = 'bg-blue-500/70';
          if (isSorted) barBg = 'bg-emerald-500 animate-pulse';
          else if (isActive) barBg = 'bg-purple-500 scale-105';
          else if (isCompared) barBg = 'bg-amber-400';

          return (
            <div key={idx} className="flex flex-col items-center gap-1 group flex-1 max-w-[48px]">
              <span className="text-[10px] font-mono text-slate-300 font-bold">{val}</span>
              <div
                style={{ height: `${val * 1.8}px` }}
                className={`w-full rounded-t-md transition-all duration-300 ${barBg}`}
              />
              <span className="text-[9px] font-mono text-slate-500">[{idx}]</span>
            </div>
          );
        })}
      </div>

      {/* Legend & Step Message */}
      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs bg-white/50 dark:bg-slate-900/50 p-3 rounded-xl border border-slate-200/50 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Default
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Comparing
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Active/Swapping
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Sorted/Found
          </span>
        </div>

        <div className="font-mono text-blue-600 dark:text-blue-400 font-medium flex items-center gap-1.5 truncate max-w-md">
          <ChevronRight className="w-4 h-4 shrink-0 text-purple-500" />
          <span className="truncate">{stepMessage}</span>
        </div>
      </div>
    </div>
  );
};
