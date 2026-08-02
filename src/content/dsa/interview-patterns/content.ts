import { ContentSection } from '@/types/module';

export const dsaInterviewPatternsSections: ContentSection[] = [
  {
    content: `
# DSA Interview Patterns & Techniques

Master the most common patterns and techniques asked in MAANG interviews.
`
  },
  {
    heading: 'Two Pointer Technique',
    content: `Efficient technique for problems involving pairs or sequences.`,
    codeExample: `// Problem 1: Two Sum (in sorted array)
function twoSum(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === target) {
      return [left, right];
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  return [-1, -1];
}

// Example: [1, 2, 3, 5, 7], target = 8
// Output: [2, 4] (indices of 3 and 5)
// Time: O(n), Space: O(1)

// Problem 2: Container With Most Water
function maxArea(heights) {
  let left = 0;
  let right = heights.length - 1;
  let maxWater = 0;

  while (left < right) {
    const width = right - left;
    const height = Math.min(heights[left], heights[right]);
    const area = width * height;
    maxWater = Math.max(maxWater, area);

    if (heights[left] < heights[right]) {
      left++;
    } else {
      right--;
    }
  }

  return maxWater;
}

// Problem 3: Remove Duplicates from Sorted Array
function removeDuplicates(nums) {
  let i = 0;

  for (let j = 1; j < nums.length; j++) {
    if (nums[j] !== nums[i]) {
      i++;
      nums[i] = nums[j];
    }
  }

  return i + 1; // Return length
}

// Problem 4: Reverse String
function reverseString(s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    [s[left], s[right]] = [s[right], s[left]];
    left++;
    right--;
  }

  return s;
}

// Problem 5: Valid Palindrome
function isPalindrome(s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    // Skip non-alphanumeric
    while (left < right && !isAlphaNumeric(s[left])) left++;
    while (left < right && !isAlphaNumeric(s[right])) right++;

    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

function isAlphaNumeric(char) {
  return /[a-zA-Z0-9]/.test(char);
}`
  },
  {
    heading: 'Sliding Window Technique',
    content: `Optimize subarray/substring problems with fixed or variable window.`,
    codeExample: `// Problem 1: Maximum Sum of K Elements
function maxSumOfKElements(arr, k) {
  let windowSum = 0;

  // Calculate sum of first k elements
  for (let i = 0; i < k; i++) {
    windowSum += arr[i];
  }

  let maxSum = windowSum;

  // Slide the window
  for (let i = k; i < arr.length; i++) {
    windowSum = windowSum - arr[i - k] + arr[i];
    maxSum = Math.max(maxSum, windowSum);
  }

  return maxSum;
}

// Example: [1, 4, 2, 10, 2, 3, 1, 0, 20], k = 4
// Output: 24 (10 + 2 + 3 + 1 + 8 but max is 10 + 2 + 3 + 1 = 16... wait 4+2+10+2=18, 2+10+2+3=17, 10+2+3+1=16, 2+3+1+0=6, 3+1+0+20=24)

// Problem 2: Longest Substring Without Repeating Characters
function lengthOfLongestSubstring(s) {
  const charMap = {};
  let left = 0;
  let maxLength = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];

    if (char in charMap && charMap[char] >= left) {
      left = charMap[char] + 1;
    }

    charMap[char] = right;
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

// Example: "abcabcbb"
// Output: 3 ("abc")

// Problem 3: Minimum Window Substring
function minWindow(s, t) {
  if (s.length < t.length) return "";

  const tCount = {};
  const windowCount = {};

  for (const char of t) {
    tCount[char] = (tCount[char] || 0) + 1;
  }

  let formed = 0;
  let required = Object.keys(tCount).length;
  let minLen = Infinity;
  let minStart = 0;
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    windowCount[char] = (windowCount[char] || 0) + 1;

    if (char in tCount && windowCount[char] === tCount[char]) {
      formed++;
    }

    while (left <= right && formed === required) {
      if (right - left + 1 < minLen) {
        minLen = right - left + 1;
        minStart = left;
      }

      const leftChar = s[left];
      windowCount[leftChar]--;
      if (leftChar in tCount && windowCount[leftChar] < tCount[leftChar]) {
        formed--;
      }

      left++;
    }
  }

  return minLen === Infinity ? "" : s.substring(minStart, minStart + minLen);
}

// Problem 4: Sliding Window Maximum
function slidingWindowMaximum(nums, k) {
  const result = [];
  const deque = []; // Store indices

  for (let i = 0; i < nums.length; i++) {
    // Remove indices outside window
    while (deque.length > 0 && deque[0] < i - k + 1) {
      deque.shift();
    }

    // Remove smaller elements
    while (deque.length > 0 && nums[deque[deque.length - 1]] < nums[i]) {
      deque.pop();
    }

    deque.push(i);

    if (i >= k - 1) {
      result.push(nums[deque[0]]);
    }
  }

  return result;
}`
  },
  {
    heading: 'Binary Search Variations',
    content: `Master binary search and its variations.`,
    codeExample: `// Problem 1: Basic Binary Search
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}

// Problem 2: First Occurrence of Target
function findFirst(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let result = -1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      result = mid;
      right = mid - 1; // Continue searching left
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return result;
}

// Problem 3: Last Occurrence of Target
function findLast(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let result = -1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      result = mid;
      left = mid + 1; // Continue searching right
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return result;
}

// Problem 4: Search in Rotated Sorted Array
function searchRotated(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) return mid;

    // Determine which side is sorted
    if (arr[left] <= arr[mid]) {
      // Left side is sorted
      if (arr[left] <= target && target < arr[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      // Right side is sorted
      if (arr[mid] < target && target <= arr[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return -1;
}

// Problem 5: Find Peak Element
function findPeak(arr) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] > arr[mid + 1]) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;
}`
  },
  {
    heading: 'Dynamic Programming Patterns',
    content: `Common DP patterns and optimizations.`,
    codeExample: `// Problem 1: Climbing Stairs (Fibonacci)
function climbStairs(n) {
  if (n <= 1) return n;

  const dp = [0, 1];

  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }

  return dp[n];
}

// Space optimized
function climbStairsOptimized(n) {
  if (n <= 1) return n;

  let prev = 1;
  let curr = 1;

  for (let i = 2; i <= n; i++) {
    [prev, curr] = [curr, prev + curr];
  }

  return curr;
}

// Problem 2: House Robber
function rob(nums) {
  if (nums.length === 0) return 0;
  if (nums.length === 1) return nums[0];

  const dp = [nums[0], Math.max(nums[0], nums[1])];

  for (let i = 2; i < nums.length; i++) {
    dp[i] = Math.max(nums[i] + dp[i - 2], dp[i - 1]);
  }

  return dp[nums.length - 1];
}

// Problem 3: Coin Change
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i) {
        dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      }
    }
  }

  return dp[amount] === Infinity ? -1 : dp[amount];
}

// Problem 4: 0/1 Knapsack
function knapsack(weights, values, capacity) {
  const dp = new Array(capacity + 1).fill(0);

  for (let i = 0; i < weights.length; i++) {
    for (let w = capacity; w >= weights[i]; w--) {
      dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
    }
  }

  return dp[capacity];
}

// Problem 5: Longest Common Subsequence
function lcs(text1, text2) {
  const m = text1.length;
  const n = text2.length;
  const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (text1[i - 1] === text2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  return dp[m][n];
}`
  }
];
