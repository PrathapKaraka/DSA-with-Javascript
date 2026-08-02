import { Module } from '@/types/module';

export const stacksQueuesModule: Module = {
  id: 'stacks-queues',
  title: 'Stacks, Queues & System Data Structures',
  icon: '📦',
  subModules: [
    {
      id: 'sq-lru-cache',
      title: 'LRU Cache Design (Double LinkedList + Map)',
      difficulty: 'Hard',
      tags: ['LRU Cache', 'System Design', 'Double LinkedList', 'O(1)'],
      timeComplexity: 'O(1) Get & Put',
      spaceComplexity: 'O(Capacity)',
      sections: [
        {
          heading: 'LRU Cache Mechanics (LeetCode 146)',
          content: [
            '# LRU (Least Recently Used) Cache Architecture',
            '',
            'An LRU Cache supports **O(1)** `get(key)` and **O(1)** `put(key, value)`.',
            '',
            '### Design Strategy',
            '1. **Hash Map (`Map`)**: Fast $O(1)$ key lookup pointing directly to DLL nodes.',
            '2. **Doubly Linked List (DLL)**: Fast $O(1)$ insertion at head (most recently used) and eviction at tail (least recently used).'
          ].join('\n')
        },
        {
          heading: 'Full LRU Cache Implementation in JavaScript',
          content: 'Here is an $O(1)$ LRU Cache using Doubly Linked List nodes:',
          codeExample: [
            'class DLLNode {',
            '  constructor(key, val) {',
            '    this.key = key;',
            '    this.val = val;',
            '    this.prev = null;',
            '    this.next = null;',
            '  }',
            '}',
            '',
            'class LRUCache {',
            '  constructor(capacity) {',
            '    this.capacity = capacity;',
            '    this.map = new Map();',
            '    this.head = new DLLNode(0, 0);',
            '    this.tail = new DLLNode(0, 0);',
            '    this.head.next = this.tail;',
            '    this.tail.prev = this.head;',
            '  }',
            '',
            '  _remove(node) {',
            '    node.prev.next = node.next;',
            '    node.next.prev = node.prev;',
            '  }',
            '',
            '  _addHead(node) {',
            '    node.next = this.head.next;',
            '    node.next.prev = node;',
            '    this.head.next = node;',
            '    node.prev = this.head;',
            '  }',
            '',
            '  get(key) {',
            '    if (!this.map.has(key)) return -1;',
            '    const node = this.map.get(key);',
            '    this._remove(node);',
            '    this._addHead(node);',
            '    console.log("LRU Get key:", key, "-> val:", node.val);',
            '    return node.val;',
            '  }',
            '',
            '  put(key, value) {',
            '    if (this.map.has(key)) {',
            '      this._remove(this.map.get(key));',
            '    }',
            '    const newNode = new DLLNode(key, value);',
            '    this.map.set(key, newNode);',
            '    this._addHead(newNode);',
            '',
            '    if (this.map.size > this.capacity) {',
            '      const lru = this.tail.prev;',
            '      console.log("LRU Capacity Exceeded! Evicting key:", lru.key);',
            '      this._remove(lru);',
            '      this.map.delete(lru.key);',
            '    }',
            '  }',
            '}',
            '',
            'const cache = new LRUCache(2);',
            'cache.put(1, 1);',
            'cache.put(2, 2);',
            'cache.get(1);    // returns 1',
            'cache.put(3, 3); // evicts key 2',
            'cache.get(2);    // returns -1 (not found)'
          ].join('\n')
        }
      ]
    },
    {
      id: 'sq-monotonic-stack',
      title: 'Monotonic Stack (Trapping Rain Water)',
      difficulty: 'Hard',
      tags: ['Monotonic Stack', 'Trapping Rain Water', 'O(N)'],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      sections: [
        {
          heading: 'Monotonic Stack Mechanics',
          content: 'A Monotonic Stack maintains elements in strictly increasing or decreasing order. Essential for Next Greater Element and Trapping Rain Water.',
          codeExample: [
            '// Trapping Rain Water using Monotonic Stack O(N) Time, O(N) Space',
            'function trap(height) {',
            '  let totalWater = 0;',
            '  const stack = [];',
            '',
            '  for (let i = 0; i < height.length; i++) {',
            '    while (stack.length > 0 && height[i] > height[stack[stack.length - 1]]) {',
            '      const top = stack.pop();',
            '      if (stack.length === 0) break;',
            '      const distance = i - stack[stack.length - 1] - 1;',
            '      const boundedHeight = Math.min(height[i], height[stack[stack.length - 1]]) - height[top];',
            '      totalWater += distance * boundedHeight;',
            '    }',
            '    stack.push(i);',
            '  }',
            '  console.log("Total trapped rain water:", totalWater);',
            '  return totalWater;',
            '}',
            '',
            'trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]); // Returns 6'
          ].join('\n')
        }
      ]
    }
  ]
};
