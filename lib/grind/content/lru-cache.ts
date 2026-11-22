import type { GrindProblemContent } from "../types";

export const lruCacheGrind: GrindProblemContent = {
  slug: "lru-cache",
  pattern: "Design",
  dataStructures: ["Doubly Linked List", "HashMap"],
  depth: "full",
  realWorldAnalogy: "A limited-size bookshelf. When full and adding new book, remove least recently read book. Track recency using doubly linked list (fast reordering) + HashMap (fast lookup).",
  analogy: "Design LRU cache: get(key) and put(key, value) both O(1). Evict least recently used when full.",
  intuition: "HashMap for O(1) lookup. Doubly linked list for O(1) reordering (move to front on access, remove from back when full).",
  whyTricky: ["Need O(1) for both get and put.", "Must track recency order efficiently.", "Doubly linked list enables O(1) removal from middle."],
  hiddenClues: ["HashMap<key, Node>.", "Doubly linked list maintains order: most recent at front, least recent at back.", "On access: move node to front.", "On full: remove from back."],
  constraints: ["1 ≤ capacity ≤ 3000"],
  examples: [
    {
      input: "LRUCache(2), put(1,1), put(2,2), get(1), put(3,3) evicts 2",
      output: "Cache evicts least recently used",
      explanation: "After get(1), 1 is most recent. put(3,3) evicts 2 (least recent).",
    },
  ],
  edgeCases: ["Capacity 1", "Update existing key"],
  interviewerFocus: ["Why doubly linked list?", "How maintain O(1) for both operations?"],
  whyBruteFirst: "Brute: LinkedHashMap or array with O(n) reordering. Optimal: HashMap + doubly linked list O(1).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — ArrayList/LinkedHashMap",
      intuition: "Use simple list, reorder on access (slow).",
      whyBeginners: "Simple data structure, but reordering is O(n).",
      theory: "O(n) for reordering.",
      logicSteps: ["Use list to track order", "O(n) to move element to front"],
      code: `class LRUCache {
    // Using simple approach with O(n) operations
    LinkedHashMap<Integer, Integer> map;
    int capacity;

    LRUCache(int capacity) {
        this.capacity = capacity;
        map = new LinkedHashMap<>();
    }

    int get(int key) {
        if (!map.containsKey(key)) return -1;
        int val = map.remove(key);
        map.put(key, val);  // Re-insert to mark as recent
        return val;
    }

    void put(int key, int value) {
        if (map.containsKey(key)) map.remove(key);
        else if (map.size() >= capacity) {
            int oldestKey = map.keySet().iterator().next();
            map.remove(oldestKey);
        }
        map.put(key, value);
    }
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(1) amortized with LinkedHashMap",
      timeWhy: "LinkedHashMap provides some optimization but conceptually O(n) with plain structures.",
      spaceComplexity: "O(capacity)",
      spaceWhy: "Store up to capacity entries.",
      weaknesses: ["Relies on built-in LinkedHashMap; doesn't show manual implementation."],
      mistakes: [],
      quiz: {
        question: "Why not use simple array?",
        options: ["Works fine", "O(n) reordering breaks O(1) requirement", "Memory", "Convention"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — HashMap + Doubly Linked List",
      intuition: "HashMap for O(1) lookup. Doubly linked list for O(1) reordering and removal.",
      whyBeginners: "Doubly linked list lets you remove/insert from anywhere in O(1) if you have the node reference.",
      theory: "O(1) for both get and put.",
      logicSteps: [
        "HashMap<key, Node> for O(1) lookup",
        "Doubly linked list: head=most recent, tail=least recent",
        "get: move node to front",
        "put: if exists, update+move to front. Else, add to front, evict from back if full",
      ],
      code: `class LRUCache {
    class Node {
        int key, val;
        Node prev, next;
        Node(int k, int v) { key = k; val = v; }
    }

    Map<Integer, Node> map;
    Node head, tail;  // Dummy head/tail
    int capacity;

    LRUCache(int capacity) {
        this.capacity = capacity;
        map = new HashMap<>();
        head = new Node(0, 0);
        tail = new Node(0, 0);
        head.next = tail;
        tail.prev = head;
    }

    int get(int key) {
        if (!map.containsKey(key)) return -1;
        Node node = map.get(key);
        remove(node);
        insertFront(node);
        return node.val;
    }

    void put(int key, int value) {
        if (map.containsKey(key)) {
            remove(map.get(key));
        }
        if (map.size() == capacity) {
            Node lru = tail.prev;
            remove(lru);
            map.remove(lru.key);
        }
        Node newNode = new Node(key, value);
        insertFront(newNode);
        map.put(key, newNode);
    }

    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    private void insertFront(Node node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }
}`,
      codeAnnotations: [
        {
          line: "head = new Node(0, 0); tail = new Node(0, 0)",
          why: "Dummy nodes simplify edge cases.",
        },
        {
          line: "remove(node); insertFront(node)",
          why: "Move accessed node to front (most recent).",
        },
        {
          line: "Node lru = tail.prev",
          why: "Least recently used is right before tail.",
        },
      ],
      dryRun: [
        {
          label: "capacity=2, put(1,1), put(2,2), get(1), put(3,3)",
          lines: [
            "put(1,1): list=[1], map={1:node1}",
            "put(2,2): list=[2,1], map={1:node1,2:node2}",
            "get(1): move 1 to front, list=[1,2]",
            "put(3,3): capacity full, evict LRU=2, list=[3,1]",
          ],
        },
      ],
      timeComplexity: "O(1)",
      timeWhy: "HashMap lookup O(1). Doubly linked list insert/remove O(1) with direct references.",
      spaceComplexity: "O(capacity)",
      spaceWhy: "Store up to capacity nodes.",
      weaknesses: ["More complex implementation with dummy nodes."],
      mistakes: [
        {
          bug: "Forgot dummy head/tail nodes",
          why: "Simplifies insert/remove at boundaries.",
        },
        {
          bug: "Didn't update map when evicting",
          why: "Map and list must stay in sync.",
        },
      ],
      quiz: {
        question: "Why dummy head/tail?",
        options: ["Style", "Simplifies edge cases (empty list, single node)", "Required by Java", "Performance"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: LinkedHashMap (built-in). Optimal: manual HashMap + doubly linked list, both O(1).",
  fixTheCode: {
    brokenCode: `void put(int key, int value) {
    if (map.containsKey(key)) {
        remove(map.get(key));
    }
    // BUG: Check size AFTER adding, not before!
    Node newNode = new Node(key, value);
    insertFront(newNode);
    map.put(key, newNode);

    if (map.size() > capacity) {
        Node lru = tail.prev;
        remove(lru);
        map.remove(lru.key);
    }
}`,
    bugs: ["Adds node before checking capacity, could temporarily exceed capacity incorrectly."],
    fixedCode: `void put(int key, int value) {
    if (map.containsKey(key)) {
        remove(map.get(key));
    }
    if (map.size() == capacity) {  // FIX: Check before adding
        Node lru = tail.prev;
        remove(lru);
        map.remove(lru.key);
    }
    Node newNode = new Node(key, value);
    insertFront(newNode);
    map.put(key, newNode);
}`,
    debugSteps: ["Broken: could exceed capacity temporarily", "Fixed: checks capacity before adding new node"],
  },
  timedMinutes: 35,
  timedPrompt: "Code LRU cache in 35 minutes. Get the doubly linked list operations right.",
  masteryQuiz: [
    {
      category: "design",
      question: "Why doubly linked list over singly?",
      options: ["Style", "O(1) removal needs prev pointer", "Required", "Faster"],
      answer: 1,
    },
  ],
  takeaways: [
    "HashMap + Doubly Linked List for O(1) both operations.",
    "Dummy head/tail simplify edge cases.",
    "Move to front on access, evict from back when full.",
  ],
  relatedPatterns: [
    "Design Twitter (similar design pattern)",
  ],
};
