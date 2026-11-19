export interface LessonMeta {
  slug: string;
  title: string;
  description: string;
  file: string;
}

export interface SectionMeta {
  id: string;
  title: string;
  lessons: LessonMeta[];
}

export interface ChapterMeta {
  id: string;
  title: string;
  description: string;
  sections: SectionMeta[];
}

function lesson(
  slug: string,
  title: string,
  description: string,
  file: string
): LessonMeta {
  return { slug, title, description, file };
}

export const curriculum: ChapterMeta[] = [
  {
    id: "01-foundations",
    title: "Foundations",
    description:
      "Java refresher, collections tour, asymptotic analysis, and recursion mechanics.",
    sections: [
      {
        id: "basics",
        title: "Java & Analysis",
        lessons: [
          lesson(
            "java-refresher",
            "Java Refresher",
            "Types, classes, arrays, and the Collections API you need for DSA.",
            "01-foundations/01-java-refresher.mdx"
          ),
          lesson(
            "big-o",
            "Big-O Notation",
            "Upper bounds, growth rates, and how to reason about algorithm cost.",
            "01-foundations/02-big-o.mdx"
          ),
          lesson(
            "recursion",
            "Recursion",
            "Base cases, call stacks, and tracing recursive programs.",
            "01-foundations/03-recursion.mdx"
          ),
          lesson(
            "solutions",
            "Solutions",
            "Optimal Java solutions for every problem wired in this chapter.",
            "01-foundations/99-solutions.mdx"
          ),
        ],
      },
    ],
  },
  {
    id: "02-arrays-strings",
    title: "Arrays & Strings",
    description: "Core patterns: two pointers, sliding window, and prefix sums.",
    sections: [
      {
        id: "patterns",
        title: "Array Patterns",
        lessons: [
          lesson(
            "arrays-basics",
            "Arrays in Java",
            "1D and 2D arrays, copying, and common pitfalls.",
            "02-arrays-strings/01-arrays-basics.mdx"
          ),
          lesson(
            "two-pointers",
            "Two Pointers",
            "Opposite ends and fast/slow pointer techniques.",
            "02-arrays-strings/02-two-pointers.mdx"
          ),
          lesson(
            "sliding-window",
            "Sliding Window",
            "Fixed and variable windows on arrays and strings.",
            "02-arrays-strings/03-sliding-window.mdx"
          ),
          lesson(
            "prefix-sums",
            "Prefix Sums",
            "Range queries and subarray sums in O(1).",
            "02-arrays-strings/04-prefix-sums.mdx"
          ),
          lesson(
            "solutions",
            "Solutions",
            "Optimal Java solutions for every problem wired in this chapter.",
            "02-arrays-strings/99-solutions.mdx"
          ),
        ],
      },
    ],
  },
  {
    id: "03-linked-lists",
    title: "Linked Lists",
    description: "Singly, doubly, and circular lists with classic interview patterns.",
    sections: [
      {
        id: "lists",
        title: "List Operations",
        lessons: [
          lesson(
            "singly-linked",
            "Singly Linked List",
            "Node structure, traversal, insert, and delete.",
            "03-linked-lists/01-singly-linked.mdx"
          ),
          lesson(
            "reverse-list",
            "Reversing a List",
            "Iterative and recursive reversal with dry runs.",
            "03-linked-lists/02-reverse-list.mdx"
          ),
          lesson(
            "cycle-detection",
            "Cycle Detection",
            "Floyd's tortoise and hare algorithm.",
            "03-linked-lists/03-cycle-detection.mdx"
          ),
          lesson(
            "solutions",
            "Solutions",
            "Optimal Java solutions for every problem wired in this chapter.",
            "03-linked-lists/99-solutions.mdx"
          ),
        ],
      },
    ],
  },
  {
    id: "04-stacks-queues",
    title: "Stacks & Queues",
    description: "ADT implementations and monotonic stack/queue patterns.",
    sections: [
      {
        id: "adt",
        title: "Stack & Queue ADT",
        lessons: [
          lesson(
            "stack-adt",
            "Stack ADT",
            "LIFO operations with ArrayDeque.",
            "04-stacks-queues/01-stack-adt.mdx"
          ),
          lesson(
            "queue-adt",
            "Queue ADT",
            "FIFO, circular buffers, and BFS preview.",
            "04-stacks-queues/02-queue-adt.mdx"
          ),
          lesson(
            "monotonic-stack",
            "Monotonic Stack",
            "Next greater element and histogram problems.",
            "04-stacks-queues/03-monotonic-stack.mdx"
          ),
          lesson(
            "solutions",
            "Solutions",
            "Optimal Java solutions for every problem wired in this chapter.",
            "04-stacks-queues/99-solutions.mdx"
          ),
        ],
      },
    ],
  },
  {
    id: "05-hashing",
    title: "Hashing",
    description: "Hash maps, sets, collisions, and frequency patterns.",
    sections: [
      {
        id: "maps",
        title: "Hash Maps & Sets",
        lessons: [
          lesson(
            "hashmap-internals",
            "HashMap Internals",
            "Buckets, load factor, and amortized O(1).",
            "05-hashing/01-hashmap-internals.mdx"
          ),
          lesson(
            "two-sum-pattern",
            "Two Sum Pattern",
            "Complement lookup and anagram grouping.",
            "05-hashing/02-two-sum-pattern.mdx"
          ),
          lesson(
            "hashset-fundamentals",
            "HashSet Fundamentals",
            "Sets for existence checks, deduplication, and O(1) contains.",
            "05-hashing/03-hashset-fundamentals.mdx"
          ),
          lesson(
            "frequency-arrays",
            "Frequency Arrays",
            "Count occurrences in O(n) time and O(1) space when range is bounded.",
            "05-hashing/04-frequency-arrays.mdx"
          ),
          lesson(
            "set-vs-map",
            "Set vs Map",
            "Choose a Set for membership, a Map for key-value associations.",
            "05-hashing/05-set-vs-map.mdx"
          ),
          lesson(
            "solutions",
            "Solutions",
            "Optimal Java solutions for every problem wired in this chapter.",
            "05-hashing/99-solutions.mdx"
          ),
        ],
      },
    ],
  },
  {
    id: "06-trees",
    title: "Trees",
    description: "Binary trees, BST, traversals, and tries.",
    sections: [
      {
        id: "binary",
        title: "Binary Trees",
        lessons: [
          lesson(
            "tree-basics",
            "Tree Basics",
            "Terminology, TreeNode class, and height.",
            "06-trees/01-tree-basics.mdx"
          ),
          lesson(
            "traversals",
            "Tree Traversals",
            "Preorder, inorder, postorder — recursive and iterative.",
            "06-trees/02-traversals.mdx"
          ),
          lesson(
            "bst",
            "Binary Search Trees",
            "Search, insert, delete in a BST.",
            "06-trees/03-bst.mdx"
          ),
          lesson(
            "solutions",
            "Solutions",
            "Optimal Java solutions for every problem wired in this chapter.",
            "06-trees/99-solutions.mdx"
          ),
        ],
      },
    ],
  },
  {
    id: "07-heaps",
    title: "Heaps & Priority Queues",
    description: "Heap invariants, PriorityQueue, and top-K patterns.",
    sections: [
      {
        id: "heap",
        title: "Heaps",
        lessons: [
          lesson(
            "heap-basics",
            "Heap Basics",
            "Min-heap, max-heap, and heapify.",
            "07-heaps/01-heap-basics.mdx"
          ),
          lesson(
            "priority-queue",
            "PriorityQueue in Java",
            "API, comparators, and top-K problems.",
            "07-heaps/02-priority-queue.mdx"
          ),
          lesson(
            "solutions",
            "Solutions",
            "Optimal Java solutions for every problem wired in this chapter.",
            "07-heaps/99-solutions.mdx"
          ),
        ],
      },
    ],
  },
  {
    id: "08-graphs",
    title: "Graphs",
    description: "Representations, BFS, DFS, shortest paths, and MST.",
    sections: [
      {
        id: "graph-algos",
        title: "Graph Algorithms",
        lessons: [
          lesson(
            "graph-representations",
            "Graph Representations",
            "Adjacency list vs matrix.",
            "08-graphs/01-graph-representations.mdx"
          ),
          lesson(
            "bfs-dfs",
            "BFS & DFS",
            "Traversal, connected components, and islands.",
            "08-graphs/02-bfs-dfs.mdx"
          ),
          lesson(
            "dijkstra",
            "Dijkstra's Algorithm",
            "Single-source shortest paths with a priority queue.",
            "08-graphs/03-dijkstra.mdx"
          ),
          lesson(
            "union-find",
            "Union-Find",
            "Disjoint set union with path compression.",
            "08-graphs/04-union-find.mdx"
          ),
          lesson(
            "solutions",
            "Solutions",
            "Optimal Java solutions for every problem wired in this chapter.",
            "08-graphs/99-solutions.mdx"
          ),
        ],
      },
    ],
  },
  {
    id: "09-sorting-searching",
    title: "Sorting & Searching",
    description: "Classic sorts and binary search variants.",
    sections: [
      {
        id: "sort",
        title: "Sorting",
        lessons: [
          lesson(
            "comparison-sorts",
            "Comparison Sorts",
            "Merge sort, quicksort, and heap sort.",
            "09-sorting-searching/01-comparison-sorts.mdx"
          ),
          lesson(
            "binary-search",
            "Binary Search",
            "Templates, boundaries, and search on answer.",
            "09-sorting-searching/02-binary-search.mdx"
          ),
          lesson(
            "solutions",
            "Solutions",
            "Optimal Java solutions for every problem wired in this chapter.",
            "09-sorting-searching/99-solutions.mdx"
          ),
        ],
      },
    ],
  },
  {
    id: "10-dynamic-programming",
    title: "Dynamic Programming",
    description: "Memoization, tabulation, and classic DP families.",
    sections: [
      {
        id: "dp",
        title: "DP Patterns",
        lessons: [
          lesson(
            "dp-intro",
            "Introduction to DP",
            "Overlapping subproblems and optimal substructure.",
            "10-dynamic-programming/01-dp-intro.mdx"
          ),
          lesson(
            "knapsack",
            "Knapsack",
            "0/1 and unbounded knapsack in Java.",
            "10-dynamic-programming/02-knapsack.mdx"
          ),
          lesson(
            "lis-lcs",
            "LIS & LCS",
            "Longest increasing subsequence and LCS.",
            "10-dynamic-programming/03-lis-lcs.mdx"
          ),
          lesson(
            "solutions",
            "Solutions",
            "Optimal Java solutions for every problem wired in this chapter.",
            "10-dynamic-programming/99-solutions.mdx"
          ),
        ],
      },
    ],
  },
  {
    id: "11-greedy",
    title: "Greedy",
    description: "Exchange arguments and interval scheduling.",
    sections: [
      {
        id: "greedy-algos",
        title: "Greedy Algorithms",
        lessons: [
          lesson(
            "greedy-intro",
            "Greedy Strategy",
            "When greedy works and proof sketches.",
            "11-greedy/01-greedy-intro.mdx"
          ),
          lesson(
            "intervals",
            "Interval Scheduling",
            "Activity selection and merging intervals.",
            "11-greedy/02-intervals.mdx"
          ),
          lesson(
            "solutions",
            "Solutions",
            "Optimal Java solutions for every problem wired in this chapter.",
            "11-greedy/99-solutions.mdx"
          ),
        ],
      },
    ],
  },
  {
    id: "12-backtracking",
    title: "Backtracking",
    description: "Search trees, pruning, and classic puzzles.",
    sections: [
      {
        id: "bt",
        title: "Backtracking",
        lessons: [
          lesson(
            "subsets",
            "Subsets & Combinations",
            "Choose / unchoose pattern.",
            "12-backtracking/01-subsets.mdx"
          ),
          lesson(
            "permutations",
            "Permutations",
            "Swap-based and used-array approaches.",
            "12-backtracking/02-permutations.mdx"
          ),
          lesson(
            "n-queens",
            "N-Queens",
            "Constraint propagation on a board.",
            "12-backtracking/03-n-queens.mdx"
          ),
          lesson(
            "solutions",
            "Solutions",
            "Optimal Java solutions for every problem wired in this chapter.",
            "12-backtracking/99-solutions.mdx"
          ),
        ],
      },
    ],
  },
  {
    id: "13-bit-manipulation",
    title: "Bit Manipulation",
    description: "Masks, XOR tricks, and bitwise DP hooks.",
    sections: [
      {
        id: "bits",
        title: "Bits",
        lessons: [
          lesson(
            "bit-basics",
            "Bit Basics",
            "AND, OR, XOR, shifts in Java.",
            "13-bit-manipulation/01-bit-basics.mdx"
          ),
          lesson(
            "bit-tricks",
            "Common Bit Tricks",
            "Single number, power of two, counting bits.",
            "13-bit-manipulation/02-bit-tricks.mdx"
          ),
          lesson(
            "solutions",
            "Solutions",
            "Optimal Java solutions for every problem wired in this chapter.",
            "13-bit-manipulation/99-solutions.mdx"
          ),
        ],
      },
    ],
  },
  {
    id: "14-advanced",
    title: "Advanced Topics",
    description: "Segment trees, string matching, and more.",
    sections: [
      {
        id: "adv",
        title: "Advanced",
        lessons: [
          lesson(
            "segment-tree",
            "Segment Tree",
            "Range queries and point updates.",
            "14-advanced/01-segment-tree.mdx"
          ),
          lesson(
            "kmp",
            "KMP String Matching",
            "Prefix function and linear search.",
            "14-advanced/02-kmp.mdx"
          ),
          lesson(
            "solutions",
            "Solutions",
            "Optimal Java solutions for every problem wired in this chapter.",
            "14-advanced/99-solutions.mdx"
          ),
        ],
      },
    ],
  },
];

export interface FlatLesson extends LessonMeta {
  chapterId: string;
  chapterTitle: string;
  sectionId: string;
  path: string;
}

const flatCurriculum: FlatLesson[] = curriculum.flatMap((chapter) =>
  chapter.sections.flatMap((section) =>
    section.lessons.map((l) => ({
      ...l,
      chapterId: chapter.id,
      chapterTitle: chapter.title,
      sectionId: section.id,
      path: `/learn/${chapter.id}/${l.slug}`,
    }))
  )
);

export function flattenCurriculum(): FlatLesson[] {
  return flatCurriculum;
}

export function getLessonByPath(
  chapterId: string,
  lessonSlug: string
): FlatLesson | undefined {
  return flattenCurriculum().find(
    (l) => l.chapterId === chapterId && l.slug === lessonSlug
  );
}

export function getAdjacentLessons(chapterId: string, lessonSlug: string) {
  const flat = flattenCurriculum();
  const idx = flat.findIndex(
    (l) => l.chapterId === chapterId && l.slug === lessonSlug
  );
  if (idx < 0) return { prev: undefined, next: undefined };
  return {
    prev: idx > 0 ? flat[idx - 1] : undefined,
    next: idx < flat.length - 1 ? flat[idx + 1] : undefined,
  };
}

export function getChapterLessons(chapterId: string): FlatLesson[] {
  return flattenCurriculum().filter((l) => l.chapterId === chapterId);
}
