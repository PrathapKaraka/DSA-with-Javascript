import { Module } from '@/types/module';

export const arraysModule: Module = {
  id: 'arrays',
  title: 'Arrays & Matrices',
  icon: '📊',
  subModules: [
    {
      id: 'arrays-basics',
      title: 'Two Pointers & Basics',
      difficulty: 'Easy',
      tags: ['Array', 'Two Pointers', 'LeetCode 1'],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      sections: [
        {
          heading: 'Array Fundamentals',
          content: [
            '# Array Fundamentals in JavaScript',
            '',
            'Arrays store elements in contiguous memory locations. In JavaScript, arrays are dynamic objects with high performance for index access.',
            '',
            '## Time Complexities',
            '',
            '| Operation | Time Complexity | Notes |',
            '|-----------|----------------|-------|',
            '| Index Access (`arr[i]`) | **O(1)** | Constant time direct lookup |',
            '| Push/Pop | **O(1)** amortized | Fast tail operations |',
            '| Shift/Unshift | **O(N)** | Requires re-indexing all elements |',
            '| Search (Unsorted) | **O(N)** | Linear scan |',
            '| Search (Sorted) | **O(log N)** | Binary search |'
          ].join('\n'),
          visualizerType: 'sorting'
        },
        {
          heading: 'Two Pointers Pattern (Two Sum / Reverse Array)',
          content: 'The **Two Pointers** pattern involves maintaining two indices (usually left and right) that move toward each other or in parallel to solve problems without extra space.',
          codeExample: [
            '// Two Sum II - Input Array Is Sorted (O(N) Time, O(1) Space)',
            'function twoSumSorted(arr, target) {',
            '  let left = 0;',
            '  let right = arr.length - 1;',
            '',
            '  while (left < right) {',
            '    const currentSum = arr[left] + arr[right];',
            '    if (currentSum === target) {',
            '      console.log("Found target " + target + " at indices [" + left + ", " + right + "]");',
            '      return [left, right];',
            '    } else if (currentSum < target) {',
            '      left++;',
            '    } else {',
            '      right--;',
            '    }',
            '  }',
            '  return [-1, -1];',
            '}',
            '',
            '// Test with sorted array',
            'twoSumSorted([2, 7, 11, 15], 9);'
          ].join('\n')
        }
      ],
      quiz: [
        {
          id: 'q1',
          question: 'What is the time complexity of looking up an element by index in a JavaScript array?',
          options: ['O(N)', 'O(1)', 'O(log N)', 'O(N²)'],
          correctAnswer: 1,
          explanation: 'Array index access is O(1) constant time because array elements are accessed directly by offset memory index.'
        },
        {
          id: 'q2',
          question: 'Which operation on JavaScript arrays takes O(N) linear time?',
          options: ['pop()', 'push()', 'shift()', 'length property lookup'],
          correctAnswer: 2,
          explanation: 'shift() removes the first element, requiring every remaining element in the array to be re-indexed, taking O(N) time.'
        }
      ]
    },
    {
      id: 'arrays-sliding-window',
      title: 'Sliding Window Pattern',
      difficulty: 'Medium',
      tags: ['Sliding Window', 'MAANG', 'Subarrays'],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      sections: [
        {
          heading: 'Sliding Window Mechanics',
          content: [
            '# Sliding Window Pattern',
            '',
            'The **Sliding Window** technique reduces nested loop solutions from **O(N²)** down to **O(N)** by keeping track of a contiguous subarray window.',
            '',
            '### Fixed Window vs Dynamic Window',
            '- **Fixed Window**: The size K of the window is constant (e.g. Max Sum of Subarray of size K).',
            '- **Dynamic Window**: The window expands (right pointer) until a condition is broken, then shrinks (left pointer).'
          ].join('\n')
        },
        {
          heading: 'Max Sum Subarray of Size K Example',
          content: 'Here is a complete live JS implementation of the fixed sliding window technique:',
          codeExample: [
            'function maxSumSubarray(arr, k) {',
            '  if (arr.length < k) return 0;',
            '',
            '  let maxSum = 0;',
            '  let windowSum = 0;',
            '',
            '  // Build first window',
            '  for (let i = 0; i < k; i++) {',
            '    windowSum += arr[i];',
            '  }',
            '  maxSum = windowSum;',
            '',
            '  // Slide window across array',
            '  for (let i = k; i < arr.length; i++) {',
            '    windowSum += arr[i] - arr[i - k];',
            '    maxSum = Math.max(maxSum, windowSum);',
            '  }',
            '',
            '  console.log("Max sum of window size", k, "is:", maxSum);',
            '  return maxSum;',
            '}',
            '',
            'maxSumSubarray([2, 1, 5, 1, 3, 2], 3);'
          ].join('\n')
        }
      ],
      quiz: [
        {
          id: 'sw1',
          question: 'Why does the Sliding Window pattern reduce time complexity from O(N²) to O(N)?',
          options: [
            'It sorts the array first',
            'It reuses calculations of overlapping elements between adjacent windows',
            'It uses recursion',
            'It allocates an extra 2D array'
          ],
          correctAnswer: 1,
          explanation: 'Instead of recalculating the sum of all elements in every window from scratch, sliding window adds the new incoming element and subtracts the outgoing element.'
        }
      ]
    }
  ]
};
