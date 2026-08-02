import { Module } from '@/types/module';

export const dynamicProgrammingModule: Module = {
  id: 'dynamic-programming',
  title: 'Dynamic Programming (1D & 2D)',
  icon: '🧮',
  subModules: [
    {
      id: 'dp-1d-coin-change',
      title: '1D DP & Coin Change Pattern',
      difficulty: 'Medium',
      tags: ['DP', 'Coin Change', 'Memoization', 'Tabulation'],
      timeComplexity: 'O(Amount × N)',
      spaceComplexity: 'O(Amount)',
      sections: [
        {
          heading: '1D Dynamic Programming Foundations',
          content: [
            '# Dynamic Programming Foundations',
            '',
            'Dynamic Programming optimizes recursive solutions by breaking problems into overlapping subproblems with **Optimal Substructure**.',
            '',
            '### Top-Down (Memoization) vs Bottom-Up (Tabulation)',
            '- **Memoization (Top-Down)**: Recursion with cache memory.',
            '- **Tabulation (Bottom-Up)**: Iterative array population.'
          ].join('\n')
        },
        {
          heading: 'Coin Change Problem (LeetCode 322)',
          content: 'Find minimum coins needed to make up a given amount:',
          codeExample: [
            '// Coin Change - Bottom Up Tabulation O(Amount * N) Time, O(Amount) Space',
            'function coinChange(coins, amount) {',
            '  const dp = new Array(amount + 1).fill(Infinity);',
            '  dp[0] = 0; // Base case: 0 amount requires 0 coins',
            '',
            '  for (let i = 1; i <= amount; i++) {',
            '    for (const coin of coins) {',
            '      if (i - coin >= 0) {',
            '        dp[i] = Math.min(dp[i], dp[i - coin] + 1);',
            '      }',
            '    }',
            '  }',
            '  const result = dp[amount] === Infinity ? -1 : dp[amount];',
            '  console.log("Min coins for amount", amount, "is:", result);',
            '  return result;',
            '}',
            '',
            'coinChange([1, 2, 5], 11); // Returns 3 (5 + 5 + 1)',
            'coinChange([2], 3); // Returns -1'
          ].join('\n')
        }
      ]
    },
    {
      id: 'dp-2d-knapsack-lcs',
      title: '2D DP (0/1 Knapsack & LCS)',
      difficulty: 'Hard',
      tags: ['2D DP', 'Knapsack', 'LCS', 'Edit Distance', 'MAANG'],
      timeComplexity: 'O(N × W)',
      spaceComplexity: 'O(N × W)',
      sections: [
        {
          heading: '0/1 Knapsack Problem',
          content: 'Given weights and values of $N$ items, put items in a knapsack of capacity $W$ to get maximum value.',
          codeExample: [
            'function knapsack01(weights, values, capacity) {',
            '  const n = weights.length;',
            '  const dp = Array.from({ length: n + 1 }, () => new Array(capacity + 1).fill(0));',
            '',
            '  for (let i = 1; i <= n; i++) {',
            '    for (let w = 1; w <= capacity; w++) {',
            '      if (weights[i - 1] <= w) {',
            '        dp[i][w] = Math.max(',
            '          values[i - 1] + dp[i - 1][w - weights[i - 1]],',
            '          dp[i - 1][w]',
            '        );',
            '      } else {',
            '        dp[i][w] = dp[i - 1][w];',
            '      }',
            '    }',
            '  }',
            '  console.log("Max knapsack value for capacity", capacity, "is:", dp[n][capacity]);',
            '  return dp[n][capacity];',
            '}',
            '',
            'knapsack01([1, 2, 3], [10, 15, 40], 6);'
          ].join('\n')
        },
        {
          heading: 'Longest Common Subsequence (LCS)',
          content: 'Find the length of the longest subsequence present in both strings:',
          codeExample: [
            'function longestCommonSubsequence(text1, text2) {',
            '  const m = text1.length;',
            '  const n = text2.length;',
            '  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));',
            '',
            '  for (let i = 1; i <= m; i++) {',
            '    for (let j = 1; j <= n; j++) {',
            '      if (text1[i - 1] === text2[j - 1]) {',
            '        dp[i][j] = 1 + dp[i - 1][j - 1];',
            '      } else {',
            '        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);',
            '      }',
            '    }',
            '  }',
            '  console.log("LCS length of", text1, "and", text2, "is:", dp[m][n]);',
            '  return dp[m][n];',
            '}',
            '',
            'longestCommonSubsequence("abcde", "ace"); // Returns 3 ("ace")',
          ].join('\n')
        }
      ]
    }
  ]
};
