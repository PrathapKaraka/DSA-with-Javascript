export const linkedListSections = [
  {
    content: `
# Linked Lists

A linked list is a linear data structure where elements are stored in nodes, and each node points to the next node in the sequence.

## Types of Linked Lists

1. **Singly Linked List**: Each node points to next
2. **Doubly Linked List**: Each node points to next and previous
3. **Circular Linked List**: Last node points to first

## Time Complexities

| Operation | Time Complexity |
|-----------|----------------|
| Access    | O(n)           |
| Search    | O(n)           |
| Insert    | O(1)*          |
| Delete    | O(1)*          |

*When you have a reference to the node
`
  },
  {
    heading: 'Singly Linked List Implementation',
    content: `Basic implementation of a singly linked list.`,
    codeExample: `class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }
  
  append(val) {
    const newNode = new Node(val);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.next) {
      current = current.next;
    }
    current.next = newNode;
  }

  toArray() {
    const res = [];
    let current = this.head;
    while (current) {
      res.push(current.val);
      current = current.next;
    }
    return res;
  }
}

// Test LinkedList
const list = new LinkedList();
list.append(10);
list.append(20);
list.append(30);
console.log("LinkedList Elements:", list.toArray());`
  },
  {
    heading: 'Fast and Slow Pointers',
    content: `Detect cycles and find middle elements.`,
    codeExample: `function hasCycle(head) {
  let slow = head, fast = head;
  
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  
  return false;
}

// Test Cycle Detection
const n1 = { val: 1, next: null };
const n2 = { val: 2, next: null };
const n3 = { val: 3, next: null };
n1.next = n2; n2.next = n3; n3.next = n2; // Creates cycle 1 -> 2 -> 3 -> 2
console.log("Has Cycle:", hasCycle(n1));`
  },
  {
    heading: 'Reverse a Linked List',
    content: `Classic linked list problem.`,
    codeExample: `function reverseList(head) {
  let prev = null, current = head;
  
  while (current) {
    const next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }
  
  return prev;
}

// Helper to convert array to list
function createList(arr) {
  let dummy = { val: 0, next: null }, curr = dummy;
  for (const v of arr) { curr.next = { val: v, next: null }; curr = curr.next; }
  return dummy.next;
}

function printList(head) {
  const res = [];
  while (head) { res.push(head.val); head = head.next; }
  return res;
}

const head = createList([1, 2, 3, 4, 5]);
const reversed = reverseList(head);
console.log("Reversed List:", printList(reversed));`
  }
];
