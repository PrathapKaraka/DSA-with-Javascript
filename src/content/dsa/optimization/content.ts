import { ContentSection } from '@/types/module';

export const dsaOptimizationSections: ContentSection[] = [
  {
    content: `
# DSA Optimization & Complexity Analysis

Master space and time complexity optimization techniques.
`
  },
  {
    heading: 'Time Complexity Analysis',
    content: `Understanding and optimizing time complexity.`,
    codeExample: `// O(1) - Constant Time
function getFirstElement(arr) {
  return arr[0]; // Always 1 operation
}

// O(n) - Linear Time
function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) { // Loop n times
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}

// O(n²) - Quadratic Time (Bubble Sort)
function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) { // n times
    for (let j = 0; j < arr.length - 1 - i; j++) { // n times
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}

// O(log n) - Logarithmic Time (Binary Search)
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    else if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

// O(n log n) - Linearithmic Time (Merge Sort)
function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}

// O(2ⁿ) - Exponential Time (Brute Force)
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2); // Very inefficient!
}

// Fix with Memoization - O(n)
function fibonacciMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;

  memo[n] = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
  return memo[n];
}

// Complexity Comparison
console.log("Time Complexity from best to worst:");
console.log("O(1) - Instant");
console.log("O(log n) - Very fast (binary search)");
console.log("O(n) - Linear (loop)");
console.log("O(n log n) - Fast (sorting)");
console.log("O(n²) - Slow (nested loops)");
console.log("O(2ⁿ) - Very slow (brute force)");`
  },
  {
    heading: 'Space Complexity Optimization',
    content: `Reducing space usage and recognizing space tradeoffs.`,
    codeExample: `// Problem 1: Remove Duplicates - Space Optimization
// O(n) space - extra array
function removeDuplicates(arr) {
  return [...new Set(arr)];
}

// O(1) space - in-place modification (only if allowed)
function removeDuplicatesInPlace(arr) {
  let i = 0;
  for (let j = 1; j < arr.length; j++) {
    if (arr[j] !== arr[i]) {
      i++;
      arr[i] = arr[j];
    }
  }
  return arr.slice(0, i + 1);
}

// Problem 2: Reverse Array
// O(1) space - two pointer approach
function reverseArray(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }

  return arr;
}

// Problem 3: Palindrome Check
// O(1) space - two pointer approach
function isPalindrome(s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++;
    right--;
  }

  return true;
}

// Problem 4: Space-Time Tradeoff - LRU Cache
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map(); // Uses O(capacity) space
  }

  get(key) {
    if (!this.cache.has(key)) return -1;
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value); // Move to end
    return value; // O(1) time, O(capacity) space
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      // Remove least recently used
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    this.cache.set(key, value);
  }
}

// Problem 5: Memoization - Time vs Space Tradeoff
// Without memoization - O(2ⁿ) time, O(n) space (recursion stack)
function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

// With memoization - O(n) time, O(n) space (memo object + stack)
function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  return memo[n];
}

// Tabulation - O(n) time, O(n) space
function fibTab(n) {
  const dp = [0, 1];
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  return dp[n];
}

// Space optimized - O(n) time, O(1) space
function fibOptimized(n) {
  if (n <= 1) return n;
  let prev = 0;
  let curr = 1;
  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }
  return curr;
}`
  },
  {
    heading: 'Big O Cheat Sheet',
    content: `Quick reference for common complexities.`,
    codeExample: `// COMMON TIME COMPLEXITIES

// O(1) - Constant
- Array/Object access by index/key: arr[0], obj.name
- HashMap/Set operations: map.get(), set.has()
- Math operations: a + b, a * b

// O(log n) - Logarithmic
- Binary search: search in sorted array
- Height of balanced tree: traversing tree
- Divide and conquer: each step halves the problem

// O(n) - Linear
- Linear search: finding element in unsorted array
- Traversing array/linked list: for loop through all elements
- String search: simple pattern matching

// O(n log n) - Linearithmic
- Merge sort, Quick sort (average), Heap sort
- Building binary search tree

// O(n²) - Quadratic
- Bubble sort, Selection sort, Insertion sort
- Nested loops: checking all pairs
- Dynamic programming (sometimes)

// O(n³) - Cubic
- Triple nested loops
- Matrix multiplication (naive)

// O(2ⁿ) - Exponential
- Recursive brute force without memoization
- Subset generation

// O(n!) - Factorial
- Permutation generation
- Extremely slow, avoid if possible

// RULES FOR CALCULATING COMPLEXITY

// Drop constants
// O(2n) = O(n)
// O(n + n²) = O(n²)

// Drop lower-order terms
// O(n² + n) = O(n²)
// O(n + log n) = O(n)

// Multiple inputs
function process(arr1, arr2) {
  for (const a of arr1) {     // O(n)
    for (const b of arr2) {   // O(m)
      // process
    }
  }
  // Complexity = O(n * m), not O(n²)
}

// SPACE COMPLEXITY SUMMARY

// O(1) - Constant space
- Single variables, pointers
- Two-pointer technique
- In-place algorithms

// O(n) - Linear space
- Array/List storage
- Recursion call stack (depth n)
- Hash map with n entries

// O(log n) - Logarithmic space
- Recursion with divide and conquer
- Tree recursion depth

// O(n²) - Quadratic space
- 2D array/matrix
- Some dynamic programming approaches`
  }
];
