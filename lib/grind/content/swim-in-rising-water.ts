import type { GrindProblemContent } from "../types";

export const swimInRisingWaterGrind: GrindProblemContent = {
  slug: "swim-in-rising-water",
  pattern: "Dijkstra / BS",
  dataStructures: ["Min-Heap", "Grid", "Dijkstra-style Search"],
  depth: "full",
  realWorldAnalogy: "Swimming across a grid of underwater platforms with different elevations, where water rises over time - you can only move to a platform once the water level has risen enough to submerge/reach its elevation. Find the EARLIEST time you can swim from the top-left to the bottom-right, always greedily choosing the path through the LOWEST available obstacle first (just like Dijkstra's picks the closest unvisited node).",
  analogy: "Given an n×n grid of elevations, find the minimum time such that you can swim from (0,0) to (n-1,n-1), where at time t you can only be on cells with elevation <= t.",
  intuition: "This is Dijkstra's algorithm in disguise! Instead of edge weights, the 'cost' to enter a cell is its elevation. Use a min-heap to always expand the path through the LOWEST unvisited elevation next - the answer is the MAXIMUM elevation encountered along the optimal (lowest-max) path to the destination.",
  whyTricky: ["Non-obvious mapping to Dijkstra's: the 'distance' here isn't cumulative sum, but the RUNNING MAXIMUM elevation seen so far along the path.", "Must track and update this running max correctly, not a running sum like typical Dijkstra's."],
  hiddenClues: ["Min-heap of (maxElevationSoFar, row, col).", "When popping a cell, running max = max(current running max, cell's own elevation).", "Reaching (n-1,n-1) gives the final answer as that running max."],
  constraints: ["1 ≤ n ≤ 50", "0 ≤ grid[i][j] < n²"],
  examples: [
    {
      input: "grid = [[0,2],[1,3]]",
      output: "3",
      explanation: "At t=3, water covers all cells (0,1,2,3), allowing a path through.",
    },
  ],
  edgeCases: ["Single cell grid → 0 (already there, elevation of start)", "Start or end has very high elevation → that elevation is a lower bound on the answer"],
  interviewerFocus: ["Why is this Dijkstra's algorithm, despite no explicit 'edges' or 'weights'?", "What does the min-heap track instead of cumulative distance?"],
  whyBruteFirst: "Brute: binary search on time t, check reachability via BFS/DFS for each candidate t = O(n² log(n²)). Optimal: Dijkstra's-style single pass with min-heap = O(n² log n).",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Binary Search + BFS/DFS Reachability Check",
      intuition: "Binary search on the answer time t. For each candidate t, check via BFS/DFS if (0,0) can reach (n-1,n-1) using only cells with elevation <= t.",
      whyBeginners: "Guess a time t. Check: 'if the water has risen to level t, can I actually get from start to finish using only submerged-enough cells?' Use binary search to narrow down the smallest such t.",
      theory: "O(n² log(n²)): binary search range up to n², each check is O(n²) BFS/DFS.",
      logicSteps: ["Binary search t from 0 to n²-1", "For each t, BFS/DFS checking only cells with elevation<=t", "Find minimum t where destination is reachable"],
      code: `int swimInWater(int[][] grid) {
    int n = grid.length;
    int lo = grid[0][0], hi = n * n - 1;

    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (canReach(grid, mid)) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }

    return lo;
}

private boolean canReach(int[][] grid, int t) {
    int n = grid.length;
    if (grid[0][0] > t) return false;

    boolean[][] visited = new boolean[n][n];
    return dfs(grid, 0, 0, t, visited);
}

private boolean dfs(int[][] grid, int r, int c, int t, boolean[][] visited) {
    int n = grid.length;
    if (r < 0 || r >= n || c < 0 || c >= n || visited[r][c] || grid[r][c] > t) return false;
    if (r == n - 1 && c == n - 1) return true;

    visited[r][c] = true;
    return dfs(grid, r+1, c, t, visited) || dfs(grid, r-1, c, t, visited) ||
           dfs(grid, r, c+1, t, visited) || dfs(grid, r, c-1, t, visited);
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(n² log(n²))",
      timeWhy: "Binary search over O(n²) range, each check O(n²) DFS.",
      spaceComplexity: "O(n²)",
      spaceWhy: "Visited grid for DFS.",
      weaknesses: ["Redundant re-exploration of the grid for each binary search guess."],
      mistakes: [],
      quiz: {
        question: "Can we avoid the repeated reachability checks?",
        options: ["No", "Yes, using a single Dijkstra's-style pass tracking running max elevation", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Dijkstra's-Style Min-Heap (Running Max Elevation)",
      intuition: "Use a min-heap where 'distance' is the RUNNING MAXIMUM elevation encountered so far on the path. Always expand the cell with the smallest such running max next - exactly like Dijkstra's, but tracking max instead of sum.",
      whyBeginners: "Think of it as always choosing to step onto whichever reachable platform requires the SMALLEST water level so far. Track the highest platform you've had to cross at any point - that's your current 'cost'. Keep taking the cheapest next step until you reach the end.",
      theory: "O(n² log n): each of n² cells processed once, heap operations O(log n²)=O(log n).",
      logicSteps: [
        "Min-heap starts with (grid[0][0], 0, 0)",
        "Pop (maxSoFar, r, c). If (r,c) is destination, return maxSoFar",
        "For each unvisited neighbor: newMax = max(maxSoFar, neighbor's elevation), push (newMax, neighborR, neighborC)",
        "Mark visited to avoid reprocessing",
      ],
      code: `int swimInWater(int[][] grid) {
    int n = grid.length;
    PriorityQueue<int[]> minHeap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    minHeap.offer(new int[]{grid[0][0], 0, 0});

    boolean[][] visited = new boolean[n][n];
    visited[0][0] = true;
    int[][] dirs = {{0,1},{0,-1},{1,0},{-1,0}};

    while (!minHeap.isEmpty()) {
        int[] curr = minHeap.poll();
        int maxSoFar = curr[0], r = curr[1], c = curr[2];

        if (r == n - 1 && c == n - 1) return maxSoFar;

        for (int[] dir : dirs) {
            int nr = r + dir[0], nc = c + dir[1];
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && !visited[nr][nc]) {
                visited[nr][nc] = true;
                int newMax = Math.max(maxSoFar, grid[nr][nc]);
                minHeap.offer(new int[]{newMax, nr, nc});
            }
        }
    }

    return -1;  // Shouldn't reach here for valid grids
}`,
      codeAnnotations: [
        {
          line: "int newMax = Math.max(maxSoFar, grid[nr][nc])",
          why: "Track the RUNNING MAXIMUM elevation along the path so far - this is the 'distance' metric for this Dijkstra's variant.",
        },
        {
          line: "if (r == n - 1 && c == n - 1) return maxSoFar",
          why: "First time we pop the destination from the min-heap, its running max IS the answer (guaranteed minimal, like standard Dijkstra's).",
        },
      ],
      dryRun: [
        {
          label: "grid = [[0,2],[1,3]]",
          lines: [
            "heap=[(0,0,0)]",
            "",
            "Pop(0,0,0): not destination. Neighbors (0,1)=2,(1,0)=1",
            "  Push (max(0,2)=2, 0,1), (max(0,1)=1, 1,0)",
            "  heap=[(1,1,0),(2,0,1)]",
            "",
            "Pop(1,1,0): not destination. Neighbor (1,1)=3",
            "  Push (max(1,3)=3, 1,1)",
            "  heap=[(2,0,1),(3,1,1)]",
            "",
            "Pop(2,0,1): not destination (0,1 is not n-1,n-1). Neighbor (1,1) already visited",
            "",
            "Pop(3,1,1): IS destination (1,1)! Return 3 ✓",
          ],
        },
      ],
      timeComplexity: "O(n² log n)",
      timeWhy: "Each of n² cells processed once; heap operations O(log(n²))=O(log n).",
      spaceComplexity: "O(n²)",
      spaceWhy: "Visited grid and heap storage.",
      weaknesses: ["Requires recognizing the non-obvious mapping to Dijkstra's with 'max' instead of 'sum' as the metric."],
      mistakes: [
        {
          bug: "Used sum instead of max when computing the new distance",
          why: "This problem tracks the WORST (highest) elevation crossed, not cumulative cost - must use max, not addition.",
        },
        {
          bug: "Didn't mark cells visited before adding to heap",
          why: "Could add the same cell multiple times to the heap, wasting processing (though not incorrect, just inefficient without this check).",
        },
      ],
      quiz: {
        question: "Why track MAX elevation instead of SUM like typical Dijkstra's?",
        options: ["Arbitrary choice", "The problem asks for minimum time to swim, which depends on the highest obstacle crossed, not total elevation traveled", "Should use sum instead", "Doesn't matter"],
        answer: 1,
      },
      pausePrompt: "Trace a 3x3 grid where the direct path has one very high cell - does the algorithm route around it if beneficial?",
    },
  ],
  visualSummary: "Brute: binary search + BFS/DFS O(n² log(n²)). Optimal: Dijkstra's-style min-heap tracking running max O(n² log n).",
  fixTheCode: {
    brokenCode: `int swimInWater(int[][] grid) {
    int n = grid.length;
    PriorityQueue<int[]> minHeap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    minHeap.offer(new int[]{grid[0][0], 0, 0});
    boolean[][] visited = new boolean[n][n];
    visited[0][0] = true;
    int[][] dirs = {{0,1},{0,-1},{1,0},{-1,0}};

    while (!minHeap.isEmpty()) {
        int[] curr = minHeap.poll();
        int maxSoFar = curr[0], r = curr[1], c = curr[2];
        if (r == n - 1 && c == n - 1) return maxSoFar;

        for (int[] dir : dirs) {
            int nr = r + dir[0], nc = c + dir[1];
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && !visited[nr][nc]) {
                visited[nr][nc] = true;
                int newMax = maxSoFar + grid[nr][nc];  // BUG: should be max, not sum!
                minHeap.offer(new int[]{newMax, nr, nc});
            }
        }
    }
    return -1;
}`,
    bugs: [
      "Uses addition (maxSoFar + grid[nr][nc]) instead of Math.max.",
      "This computes cumulative SUM of elevations, not the running MAXIMUM, giving a completely wrong metric for this problem.",
    ],
    fixedCode: `int swimInWater(int[][] grid) {
    int n = grid.length;
    PriorityQueue<int[]> minHeap = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    minHeap.offer(new int[]{grid[0][0], 0, 0});
    boolean[][] visited = new boolean[n][n];
    visited[0][0] = true;
    int[][] dirs = {{0,1},{0,-1},{1,0},{-1,0}};

    while (!minHeap.isEmpty()) {
        int[] curr = minHeap.poll();
        int maxSoFar = curr[0], r = curr[1], c = curr[2];
        if (r == n - 1 && c == n - 1) return maxSoFar;

        for (int[] dir : dirs) {
            int nr = r + dir[0], nc = c + dir[1];
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && !visited[nr][nc]) {
                visited[nr][nc] = true;
                int newMax = Math.max(maxSoFar, grid[nr][nc]);  // FIX: max, not sum
                minHeap.offer(new int[]{newMax, nr, nc});
            }
        }
    }
    return -1;
}`,
    debugSteps: [
      "Broken: computes wrong metric (sum instead of max), producing incorrect answers",
      "Fixed: correctly tracks the running maximum elevation, matching the actual problem requirement",
    ],
  },
  timedMinutes: 30,
  timedPrompt: "Code the Dijkstra's-style solution tracking running max in 30 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What does the min-heap's 'distance' value represent here?",
      options: ["Sum of all elevations on path", "Running MAXIMUM elevation encountered so far", "Number of steps taken", "Direct distance to destination"],
      answer: 1,
    },
  ],
  takeaways: [
    "This is Dijkstra's algorithm with 'running max' instead of 'cumulative sum' as the distance metric.",
    "Min-heap always expands the path with smallest running max next.",
    "First time destination is popped, its running max IS the answer.",
  ],
  relatedPatterns: [
    "Network Delay Time (standard Dijkstra's with sum metric)",
    "Pacific Atlantic Water Flow (different grid traversal technique)",
  ],
};
