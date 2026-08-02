import { ContentSection } from '@/types/module';

export const dsaMANGQuestionsSections: ContentSection[] = [
  {
    content: `
# MAANG DSA Interview Questions

Tricky questions and edge cases from actual MAANG interviews.
`
  },
  {
    heading: 'Array & String Tricky Questions',
    content: `Difficult array and string problems.`,
    codeExample: `// Q1: Median of Two Sorted Arrays
function findMedianSortedArrays(nums1, nums2) {
  if (nums1.length > nums2.length) {
    return findMedianSortedArrays(nums2, nums1);
  }

  const m = nums1.length;
  const n = nums2.length;
  let low = 0;
  let high = m;

  while (low <= high) {
    const cut1 = Math.floor((low + high) / 2);
    const cut2 = Math.floor((m + n + 1) / 2) - cut1;

    const left1 = cut1 === 0 ? -Infinity : nums1[cut1 - 1];
    const left2 = cut2 === 0 ? -Infinity : nums2[cut2 - 1];
    const right1 = cut1 === m ? Infinity : nums1[cut1];
    const right2 = cut2 === n ? Infinity : nums2[cut2];

    if (left1 <= right2 && left2 <= right1) {
      if ((m + n) % 2 === 0) {
        return (Math.max(left1, left2) + Math.min(right1, right2)) / 2;
      } else {
        return Math.max(left1, left2);
      }
    } else if (left1 > right2) {
      high = cut1 - 1;
    } else {
      low = cut1 + 1;
    }
  }

  return -1;
}

// Q2: Trapping Rain Water
function trap(height) {
  if (height.length === 0) return 0;

  const left = new Array(height.length).fill(0);
  const right = new Array(height.length).fill(0);

  left[0] = height[0];
  for (let i = 1; i < height.length; i++) {
    left[i] = Math.max(left[i - 1], height[i]);
  }

  right[height.length - 1] = height[height.length - 1];
  for (let i = height.length - 2; i >= 0; i--) {
    right[i] = Math.max(right[i + 1], height[i]);
  }

  let water = 0;
  for (let i = 0; i < height.length; i++) {
    water += Math.min(left[i], right[i]) - height[i];
  }

  return water;
}

// Q3: Longest Substring with K Distinct Characters
function lengthOfLongestSubstringKDistinct(s, k) {
  const charCount = {};
  let left = 0;
  let maxLength = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    charCount[char] = (charCount[char] || 0) + 1;

    while (Object.keys(charCount).length > k) {
      const leftChar = s[left];
      charCount[leftChar]--;
      if (charCount[leftChar] === 0) {
        delete charCount[leftChar];
      }
      left++;
    }

    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

// Q4: Group Anagrams
function groupAnagrams(strs) {
  const map = {};

  for (const str of strs) {
    const sorted = str.split('').sort().join('');
    if (!map[sorted]) {
      map[sorted] = [];
    }
    map[sorted].push(str);
  }

  return Object.values(map);
}

// Q5: Regular Expression Matching
function isMatch(s, p) {
  const dp = Array(s.length + 1)
    .fill(0)
    .map(() => Array(p.length + 1).fill(false));

  dp[0][0] = true;

  for (let j = 1; j <= p.length; j++) {
    if (p[j - 1] === '*') {
      dp[0][j] = dp[0][j - 2];
    }
  }

  for (let i = 1; i <= s.length; i++) {
    for (let j = 1; j <= p.length; j++) {
      if (p[j - 1] === '*') {
        dp[i][j] = dp[i][j - 2] || (dp[i - 1][j] && (s[i - 1] === p[j - 2] || p[j - 2] === '.'));
      } else {
        dp[i][j] = dp[i - 1][j - 1] && (s[i - 1] === p[j - 1] || p[j - 1] === '.');
      }
    }
  }

  return dp[s.length][p.length];
}`
  },
  {
    heading: 'Tree & Graph Tricky Questions',
    content: `Complex tree and graph problems.`,
    codeExample: `// Q1: Serialize and Deserialize Binary Tree
class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function serialize(root) {
  const result = [];
  const queue = [root];

  while (queue.length > 0) {
    const node = queue.shift();
    if (node === null) {
      result.push('#');
    } else {
      result.push(node.val);
      queue.push(node.left);
      queue.push(node.right);
    }
  }

  return result.join(',');
}

function deserialize(data) {
  const values = data.split(',');
  if (values[0] === '#') return null;

  const root = new TreeNode(parseInt(values[0]));
  const queue = [root];
  let i = 1;

  while (queue.length > 0 && i < values.length) {
    const node = queue.shift();

    if (values[i] !== '#') {
      node.left = new TreeNode(parseInt(values[i]));
      queue.push(node.left);
    }
    i++;

    if (i < values.length && values[i] !== '#') {
      node.right = new TreeNode(parseInt(values[i]));
      queue.push(node.right);
    }
    i++;
  }

  return root;
}

// Q2: Lowest Common Ancestor
function lowestCommonAncestor(root, p, q) {
  if (root === null || root === p || root === q) {
    return root;
  }

  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);

  if (left && right) {
    return root;
  }

  return left ? left : right;
}

// Q3: Word Ladder
function ladderLength(beginWord, endWord, wordList) {
  const wordSet = new Set(wordList);
  if (!wordSet.has(endWord)) return 0;

  const queue = [beginWord];
  const visited = new Set([beginWord]);
  let steps = 1;

  while (queue.length > 0) {
    const levelSize = queue.length;

    for (let i = 0; i < levelSize; i++) {
      const word = queue.shift();

      if (word === endWord) return steps;

      for (const neighbor of getNeighbors(word, wordSet)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    steps++;
  }

  return 0;
}

function getNeighbors(word, wordSet) {
  const neighbors = [];
  const chars = word.split('');

  for (let i = 0; i < chars.length; i++) {
    const original = chars[i];

    for (let c = 'a'.charCodeAt(0); c <= 'z'.charCodeAt(0); c++) {
      chars[i] = String.fromCharCode(c);
      const newWord = chars.join('');

      if (wordSet.has(newWord)) {
        neighbors.push(newWord);
      }
    }

    chars[i] = original;
  }

  return neighbors;
}

// Q4: Alien Dictionary (Topological Sort)
function alienOrder(words) {
  const graph = {};
  const inDegree = {};

  for (const word of words) {
    for (const char of word) {
      if (!graph[char]) graph[char] = [];
      if (!inDegree[char]) inDegree[char] = 0;
    }
  }

  for (let i = 0; i < words.length - 1; i++) {
    const word1 = words[i];
    const word2 = words[i + 1];
    const minLen = Math.min(word1.length, word2.length);

    for (let j = 0; j < minLen; j++) {
      const char1 = word1[j];
      const char2 = word2[j];

      if (char1 !== char2) {
        if (!graph[char1].includes(char2)) {
          graph[char1].push(char2);
          inDegree[char2]++;
        }
        break;
      }
    }
  }

  const queue = Object.keys(inDegree).filter(char => inDegree[char] === 0);
  const result = [];

  while (queue.length > 0) {
    const char = queue.shift();
    result.push(char);

    for (const neighbor of graph[char]) {
      inDegree[neighbor]--;
      if (inDegree[neighbor] === 0) {
        queue.push(neighbor);
      }
    }
  }

  return result.length === Object.keys(graph).length ? result.join('') : '';
}`
  },
  {
    heading: 'Bit Manipulation & Math',
    content: `Tricky bit and math problems.`,
    codeExample: `// Q1: Missing Number
function missingNumber(nums) {
  let xor = 0;
  for (let i = 0; i < nums.length; i++) {
    xor ^= i;
    xor ^= nums[i];
  }
  xor ^= nums.length;
  return xor;
}

// Q2: Single Number III
function singleNumber(nums) {
  let xor = 0;
  for (const num of nums) {
    xor ^= num;
  }

  // Get rightmost set bit
  const diff = xor & -xor;
  let num1 = 0;
  let num2 = 0;

  for (const num of nums) {
    if ((num & diff) === 0) {
      num1 ^= num;
    } else {
      num2 ^= num;
    }
  }

  return [num1, num2];
}

// Q3: Power of Two
function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0;
}

// Q4: Hamming Distance
function hammingDistance(x, y) {
  let xor = x ^ y;
  let count = 0;

  while (xor > 0) {
    count += xor & 1;
    xor >>= 1;
  }

  return count;
}

// Q5: Number of 1 Bits
function hammingWeight(n) {
  let count = 0;
  while (n > 0) {
    count += n & 1;
    n = n >>> 1; // Use unsigned right shift
  }
  return count;
}`
  }
];
