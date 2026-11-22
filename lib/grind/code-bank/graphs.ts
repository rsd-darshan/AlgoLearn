import type { CodeBankEntry } from "./types";

export const graphsBank: Record<string, CodeBankEntry> = {
  "number-of-islands": {
    brute: `int numIslandsBrute(char[][] grid) {
    int rows = grid.length, cols = grid[0].length, count = 0;
    boolean[][] seen = new boolean[rows][cols];
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (grid[i][j] == '1' && !seen[i][j]) {
                count++;
                flood(grid, i, j, seen);
            }
        }
    }
    return count;
}

void flood(char[][] g, int i, int j, boolean[][] seen) {
    if (i < 0 || i >= g.length || j < 0 || j >= g[0].length || seen[i][j] || g[i][j] != '1') return;
    seen[i][j] = true;
    flood(g, i + 1, j, seen);
    flood(g, i - 1, j, seen);
    flood(g, i, j + 1, seen);
    flood(g, i, j - 1, seen);
}`,
    optimal: `public int numIslands(char[][] grid) {
    int row = grid.length;
    int col = grid[0].length;
    int island=0;
    for(int i=0; i<row; i++){
        for (int j=0; j<col; j++){
            if(grid[i][j] == '1'){
                island++;
                dfs(i, j, grid);
            }
        }
    }
    return island;
}
public void dfs(int row, int col, char[][] grid){
    int newRow = grid.length;
    int newCol = grid[0].length;
    int [][] directions = new int[][]{{0,1}, {1,0},{0,-1},{-1,0}};
    if(row<0 || col<0 || row>= newRow || col>= newCol ||grid[row][col] == '0'){
        return;
    }
    grid[row][col] = '0';
    for(int[] dir: directions){
        dfs(row+dir[0], col+dir[1], grid);
    }
}`,
    bruteTime: "O(n · m)",
    bruteSpace: "O(n · m)",
    optimalTime: "O(n · m)",
    optimalSpace: "O(n · m)",
    pattern: "BFS / DFS",
  },

  "clone-graph": {
    brute: `class Node { int val; List<Node> neighbors = new ArrayList<>(); Node(int v) { val = v; } }

Node cloneGraphBrute(Node node) {
    if (node == null) return null;
    Map<Node, Node> map = new HashMap<>();
    Queue<Node> q = new ArrayDeque<>();
    q.offer(node);
    map.put(node, new Node(node.val));
    while (!q.isEmpty()) {
        Node cur = q.poll();
        for (Node nb : cur.neighbors) {
            if (!map.containsKey(nb)) {
                map.put(nb, new Node(nb.val));
                q.offer(nb);
            }
            map.get(cur).neighbors.add(map.get(nb));
        }
    }
    return map.get(node);
}`,
    optimal: `HashMap<Node, Node> visited = new HashMap<>();
public Node cloneGraph(Node node) {
    if (node == null){
        return node;
    }
    if (visited.containsKey(node)){
        return visited.get(node);
    }
    Node cloneNode = new Node(node.val, new ArrayList());
    visited.put(node, cloneNode);
    for(Node neighbor:node.neighbors){
        cloneNode.neighbors.add(cloneGraph(neighbor));
    }
    return cloneNode;
}`,
    bruteTime: "O(V + E)",
    bruteSpace: "O(V)",
    optimalTime: "O(V + E)",
    optimalSpace: "O(V)",
    pattern: "DFS + HashMap",
  },

  "max-area-of-island": {
    brute: `int maxAreaOfIslandBrute(int[][] grid) {
    int rows = grid.length, cols = grid[0].length, best = 0;
    boolean[][] seen = new boolean[rows][cols];
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (grid[i][j] == 1 && !seen[i][j]) {
                best = Math.max(best, area(grid, i, j, seen));
            }
        }
    }
    return best;
}

int area(int[][] g, int i, int j, boolean[][] seen) {
    if (i < 0 || i >= g.length || j < 0 || j >= g[0].length || seen[i][j] || g[i][j] != 1) return 0;
    seen[i][j] = true;
    return 1 + area(g, i + 1, j, seen) + area(g, i - 1, j, seen)
             + area(g, i, j + 1, seen) + area(g, i, j - 1, seen);
}`,
    optimal: `public int maxAreaOfIsland(int[][] grid) {
    if (grid == null || grid.length == 0) return 0;
    int maxArea = 0;
    for (int i = 0; i < grid.length; i++) {
        for (int j = 0; j < grid[i].length; j++) {
            if (grid[i][j] == 1) {
                int area = dfs(grid, i, j);
                maxArea = Math.max(maxArea, area);
            }
        }
    }
    return maxArea;
}
private int dfs(int[][] grid, int i, int j) {
    if (i < 0 || i >= grid.length || j < 0 || j >= grid[i].length || grid[i][j] == 0) {
        return 0;
    }
    grid[i][j] = 0; 
    int area = 1; 
    area += dfs(grid, i + 1, j);
    area += dfs(grid, i - 1, j);
    area += dfs(grid, i, j + 1);
    area += dfs(grid, i, j - 1);
    return area;
}`,
    bruteTime: "O(n · m)",
    bruteSpace: "O(n · m)",
    optimalTime: "O(n · m)",
    optimalSpace: "O(n · m)",
    pattern: "DFS",
  },

  "pacific-atlantic-water-flow": {
    brute: `List<List<Integer>> pacificAtlanticBrute(int[][] heights) {
    int rows = heights.length, cols = heights[0].length;
    List<List<Integer>> ans = new ArrayList<>();
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (canReach(heights, i, j, true) && canReach(heights, i, j, false)) {
                ans.add(List.of(i, j));
            }
        }
    }
    return ans;
}

boolean canReach(int[][] h, int i, int j, boolean pacific) {
    boolean[][] vis = new boolean[h.length][h[0].length];
    return dfsReach(h, i, j, h[i][j], vis, pacific);
}

boolean dfsReach(int[][] h, int i, int j, int prev, boolean[][] vis, boolean pacific) {
    if (i < 0 || i >= h.length || j < 0 || j >= h[0].length || vis[i][j] || h[i][j] < prev) return false;
    if (pacific && (i == 0 || j == 0)) return true;
    if (!pacific && (i == h.length - 1 || j == h[0].length - 1)) return true;
    vis[i][j] = true;
    int[][] d = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    for (int[] dd : d) {
        if (dfsReach(h, i + dd[0], j + dd[1], h[i][j], vis, pacific)) return true;
    }
    return false;
}`,
    optimal: `public List<List<Integer>> pacificAtlantic(int[][] heights) {
    if (heights.length == 0 || heights[0].length == 0){
        return new ArrayList<>();
    } 
    int row = heights.length;
    int col = heights[0].length;
    boolean[][] pacificReachable = new boolean[row][col];
    boolean[][] atlanticReachable = new boolean[row] [col];
    for(int i=0; i<row; i++){
        dfs(i, 0, pacificReachable,heights);
        dfs(i,col-1, atlanticReachable, heights);
    }
    for(int i=0; i<col; i++){
        dfs(0,i, pacificReachable, heights);
        dfs(row-1, i, atlanticReachable, heights);
    }
    List<List<Integer>> result = new ArrayList<>();
    for(int i=0; i<row; i++){
        for(int j=0; j<col; j++){
            if(pacificReachable[i][j] && atlanticReachable[i][j]){
                result.add(List.of(i,j));
            }
        }
    }
    return result;
}
public void dfs (int row, int col, boolean[][] reachable, int[][] heights){
    int [][] directions = new int[][]{{0,1},{1,0},{-1,0}, {0,-1}};
    reachable[row][col] = true;
    for(int[] dir: directions){
        int newRow = row+dir[0];
        int newCol = col+dir[1];
        if(newRow < 0 || newRow >= heights.length || newCol < 0 || newCol >= heights[0].length){
            continue;
        }
        if (reachable[newRow][newCol]){
            continue;
        }
        if(heights[newRow][newCol] < heights[row][col]){
            continue;
        }
        dfs(newRow, newCol, reachable, heights);
    }
}`,
    bruteTime: "O((n · m)²)",
    bruteSpace: "O(n · m)",
    optimalTime: "O(n · m)",
    optimalSpace: "O(n · m)",
    pattern: "Multi-source DFS",
  },

  "surrounded-regions": {
    brute: `void solveBrute(char[][] board) {
    int rows = board.length, cols = board[0].length;
    for (int i = 1; i < rows - 1; i++) {
        for (int j = 1; j < cols - 1; j++) {
            if (board[i][j] != 'O') continue;
            boolean[][] vis = new boolean[rows][cols];
            List<int[]> region = new ArrayList<>();
            boolean touchesBorder = collect(board, i, j, vis, region);
            if (!touchesBorder) {
                for (int[] c : region) board[c[0]][c[1]] = 'X';
            }
        }
    }
}

boolean collect(char[][] b, int i, int j, boolean[][] vis, List<int[]> region) {
    if (i < 0 || i >= b.length || j < 0 || j >= b[0].length || vis[i][j] || b[i][j] != 'O') {
        return false;
    }
    vis[i][j] = true;
    region.add(new int[]{i, j});
    boolean border = i == 0 || i == b.length - 1 || j == 0 || j == b[0].length - 1;
    border |= collect(b, i + 1, j, vis, region);
    border |= collect(b, i - 1, j, vis, region);
    border |= collect(b, i, j + 1, vis, region);
    border |= collect(b, i, j - 1, vis, region);
    return border;
}`,
    optimal: `public void solve(char[][] board) {
    if (board == null || board.length == 0) return;
    int m = board.length, n = board[0].length;
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            if ((i == 0 || i == m - 1 || j == 0 || j == n - 1) && board[i][j] == 'O') {
                dfs(board, i, j);
            }
        }
    }
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            if (board[i][j] == 'O') {
                board[i][j] = 'X';
            } else if (board[i][j] == 'T') {
                board[i][j] = 'O';
            }
        }
    }
}
private void dfs(char[][] board, int i, int j) {
    if (i < 0 || i >= board.length || j < 0 || j >= board[i].length || board[i][j] != 'O') {
        return;
    }
    board[i][j] = 'T'; 
    dfs(board, i + 1, j);
    dfs(board, i - 1, j);
    dfs(board, i, j + 1);
    dfs(board, i, j - 1);
}`,
    bruteTime: "O((n · m)²)",
    bruteSpace: "O(n · m)",
    optimalTime: "O(n · m)",
    optimalSpace: "O(n · m)",
    pattern: "DFS from border",
  },

  "rotting-oranges": {
    brute: `int orangesRottingBrute(int[][] grid) {
    int rows = grid.length, cols = grid[0].length;
    int fresh = 0, minutes = 0;
    while (true) {
        int rotted = 0;
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                if (grid[i][j] == 1) fresh++;
                if (grid[i][j] != 2) continue;
                int[][] d = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
                for (int[] dd : d) {
                    int ni = i + dd[0], nj = j + dd[1];
                    if (ni < 0 || ni >= rows || nj < 0 || nj >= cols || grid[ni][nj] != 1) continue;
                    grid[ni][nj] = 2;
                    rotted++;
                }
            }
        }
        if (rotted == 0) break;
        minutes++;
        fresh = 0;
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                if (grid[i][j] == 1) fresh++;
            }
        }
    }
    return fresh == 0 ? minutes : -1;
}`,
    optimal: `public int orangesRotting(int[][] grid) {
    if (grid == null || grid.length == 0) return -1;
    int m = grid.length, n = grid[0].length;
    int freshCount = 0;
    Queue<int[]> rottenQueue = new LinkedList<>();
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            if (grid[i][j] == 1) {
                freshCount++;
            } else if (grid[i][j] == 2) {
                rottenQueue.offer(new int[]{i, j});
            }
        }
    }
    if (freshCount == 0) return 0; 
    int minutes = 0;
    int[][] directions = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}}; 
    while (!rottenQueue.isEmpty()) {
        int size = rottenQueue.size();
        for (int i = 0; i < size; i++) {
            int[] rotten = rottenQueue.poll();
            for (int[] dir : directions) {
                int x = rotten[0] + dir[0];
                int y = rotten[1] + dir[1];
                if (x >= 0 && x < m && y >= 0 && y < n && grid[x][y] == 1) {
                    grid[x][y] = 2; 
                    freshCount--;
                    rottenQueue.offer(new int[]{x, y});
                }
            }
        }
        minutes++; 
    }
    return freshCount == 0 ? minutes - 1 : -1; 
}`,
    bruteTime: "O((n · m)²)",
    bruteSpace: "O(1)",
    optimalTime: "O(n · m)",
    optimalSpace: "O(n · m)",
    pattern: "Multi-source BFS",
  },

  "walls-and-gates": {
    brute: `void wallsAndGatesBrute(int[][] rooms) {
    int rows = rooms.length, cols = rooms[0].length;
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (rooms[i][j] != Integer.MAX_VALUE) continue;
            rooms[i][j] = bfsFrom(rooms, i, j);
        }
    }
}

int bfsFrom(int[][] rooms, int si, int sj) {
    int rows = rooms.length, cols = rooms[0].length;
    Queue<int[]> q = new ArrayDeque<>();
    boolean[][] vis = new boolean[rows][cols];
    q.offer(new int[]{si, sj, 0});
    vis[si][sj] = true;
    int[][] d = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    while (!q.isEmpty()) {
        int[] cur = q.poll();
        for (int[] dd : d) {
            int ni = cur[0] + dd[0], nj = cur[1] + dd[1];
            if (ni < 0 || ni >= rows || nj < 0 || nj >= cols || vis[ni][nj]) continue;
            if (rooms[ni][nj] == 0) return cur[2] + 1;
            if (rooms[ni][nj] == -1) continue;
            vis[ni][nj] = true;
            q.offer(new int[]{ni, nj, cur[2] + 1});
        }
    }
    return Integer.MAX_VALUE;
}`,
    optimal: `private static final int INF = 2147483647;
private static final int[] DIRS = {0, 1, 0, -1, 0}; 
public void wallsAndGates(int[][] rooms) {
    if (rooms == null || rooms.length == 0 || rooms[0].length == 0) return;
    int m = rooms.length, n = rooms[0].length;
    Queue<int[]> queue = new LinkedList<>();
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            if (rooms[i][j] == 0) {
                queue.offer(new int[]{i, j});
            }
        }
    }
    while (!queue.isEmpty()) {
        int[] gate = queue.poll();
        int row = gate[0];
        int col = gate[1];
        for (int i = 0; i < 4; i++) { 
            int newRow = row + DIRS[i];
            int newCol = col + DIRS[i + 1];
            if (newRow >= 0 && newRow < m && newCol >= 0 && newCol < n && rooms[newRow][newCol] == INF) {
                rooms[newRow][newCol] = rooms[row][col] + 1; 
                queue.offer(new int[]{newRow, newCol});
            }
        }
    }
}`,
    bruteTime: "O((n · m)²)",
    bruteSpace: "O(n · m)",
    optimalTime: "O(n · m)",
    optimalSpace: "O(n · m)",
    pattern: "Multi-source BFS",
  },

  "course-schedule": {
    brute: `boolean canFinishBrute(int numCourses, int[][] prerequisites) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
    for (int[] p : prerequisites) adj.get(p[1]).add(p[0]);
    boolean[] visiting = new boolean[numCourses];
    boolean[] done = new boolean[numCourses];
    for (int i = 0; i < numCourses; i++) {
        if (!done[i] && hasCycle(i, adj, visiting, done)) return false;
    }
    return true;
}

boolean hasCycle(int u, List<List<Integer>> adj, boolean[] visiting, boolean[] done) {
    if (done[u]) return false;
    if (visiting[u]) return true;
    visiting[u] = true;
    for (int v : adj.get(u)) if (hasCycle(v, adj, visiting, done)) return true;
    visiting[u] = false;
    done[u] = true;
    return false;
}`,
    optimal: `public boolean canFinish(int numCourses, int[][] prerequisites) {
  HashMap<Integer,List<Integer>> courseGraph = new HashMap<>();
  for(int[] pre: prerequisites){
      if(courseGraph.containsKey(pre[1])){
          courseGraph.get(pre[1]).add(pre[0]);
      }
      else{
          List<Integer> nextCourses = new LinkedList<>();
          nextCourses.add(pre[0]);
          courseGraph.put(pre[1],nextCourses);
      }
  }
  HashSet<Integer> visited = new HashSet<>();
  for(int currentCourse = 0; currentCourse<numCourses; currentCourse++ ){
      if(courseSchedule(currentCourse,visited,courseGraph) == false){
          return false;
      }
  }
  return true;
}
public boolean courseSchedule (int course, HashSet<Integer> visited, 
                               HashMap<Integer, List<Integer>> courseGraph){
    if(visited.contains(course)){
        return false;
    }
    if(courseGraph.get(course) == null){
        return true;
    }
    visited.add(course);
    for(int pre: courseGraph.get(course)){
        if(courseSchedule(pre, visited,courseGraph ) == false){
            return false;
        }
    }
    visited.remove(course);
    courseGraph.put(course,null);
    return true;
}`,
    bruteTime: "O(V + E)",
    bruteSpace: "O(V)",
    optimalTime: "O(V + E)",
    optimalSpace: "O(V + E)",
    pattern: "Topological Sort",
  },

  "course-schedule-ii": {
    brute: `int[] findOrderBrute(int numCourses, int[][] prerequisites) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < numCourses; i++) adj.add(new ArrayList<>());
    for (int[] p : prerequisites) adj.get(p[1]).add(p[0]);
    boolean[] visiting = new boolean[numCourses];
    boolean[] done = new boolean[numCourses];
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < numCourses; i++) {
        if (!done[i] && !dfsTopo(i, adj, visiting, done, stack)) return new int[0];
    }
    int[] order = new int[numCourses];
    for (int i = 0; i < numCourses; i++) order[i] = stack.pop();
    return order;
}

boolean dfsTopo(int u, List<List<Integer>> adj, boolean[] visiting, boolean[] done, Deque<Integer> stack) {
    if (done[u]) return true;
    if (visiting[u]) return false;
    visiting[u] = true;
    for (int v : adj.get(u)) if (!dfsTopo(v, adj, visiting, done, stack)) return false;
    visiting[u] = false;
    done[u] = true;
    stack.push(u);
    return true;
}`,
    optimal: `static int WHITE = 1;
static int GRAY = 2;
static int BLACK = 3;
boolean isPossible;
Map<Integer, Integer> color;
Map<Integer, List<Integer>> adjList;
List<Integer> topologicalOrder;
private void init(int numCourses) {
this.isPossible = true;
this.color = new HashMap<Integer, Integer>();
this.adjList = new HashMap<Integer, List<Integer>>();
this.topologicalOrder = new ArrayList<Integer>();
for (int i = 0; i < numCourses; i++) {
  this.color.put(i, WHITE);
}
}
private void dfs(int node) {
if (!this.isPossible) {
  return;
}
this.color.put(node, GRAY);
for (Integer neighbor : this.adjList.getOrDefault(node, new ArrayList<Integer>())) {
  if (this.color.get(neighbor) == WHITE) {
    this.dfs(neighbor);
  } else if (this.color.get(neighbor) == GRAY) {
    this.isPossible = false;
  }
}
this.color.put(node, BLACK);
this.topologicalOrder.add(node);
}
public int[] findOrder(int numCourses, int[][] prerequisites) {
this.init(numCourses);
for (int i = 0; i < prerequisites.length; i++) {
  int dest = prerequisites[i][0];
  int src = prerequisites[i][1];
  List<Integer> lst = adjList.getOrDefault(src, new ArrayList<Integer>());
  lst.add(dest);
  adjList.put(src, lst);
}
for (int i = 0; i < numCourses; i++) {
  if (this.color.get(i) == WHITE) {
    this.dfs(i);
  }
}
int[] order;
if (this.isPossible) {
  order = new int[numCourses];
  for (int i = 0; i < numCourses; i++) {
    order[i] = this.topologicalOrder.get(numCourses - i - 1);
  }
} else {
  order = new int[0];
}
return order;
}`,
    bruteTime: "O(V + E)",
    bruteSpace: "O(V)",
    optimalTime: "O(V + E)",
    optimalSpace: "O(V + E)",
    pattern: "Topological Sort",
  },

  "redundant-connection": {
    brute: `int[] findRedundantConnectionBrute(int[][] edges) {
    int n = edges.length;
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) {
        adj.get(e[0]).add(e[1]);
        adj.get(e[1]).add(e[0]);
        if (hasCycle(adj, n)) return e;
    }
    return new int[0];
}

boolean hasCycle(List<List<Integer>> adj, int n) {
    boolean[] vis = new boolean[n + 1];
    for (int i = 1; i <= n; i++) {
        if (!vis[i] && dfsCycle(i, -1, adj, vis)) return true;
    }
    return false;
}

boolean dfsCycle(int u, int parent, List<List<Integer>> adj, boolean[] vis) {
    vis[u] = true;
    for (int v : adj.get(u)) {
        if (!vis[v]) {
            if (dfsCycle(v, u, adj, vis)) return true;
        } else if (v != parent) return true;
    }
    return false;
}`,
    optimal: `public static int[] findRedundantConnection(int[][] edges) {
    int[] parent = new int[edges.length + 1];
    for (int i = 1; i <= edges.length; i++) {
        parent[i] = i; 
    }
    for (int[] edge : edges) {
        int node1 = edge[0];
        int node2 = edge[1];
        int root1 = find(parent, node1);
        int root2 = find(parent, node2);
        if (root1 == root2) {
            return edge;
        }
        parent[root2] = root1;
    }
    return new int[0];
}
private static int find(int[] parent, int node) {
    while (node != parent[node]) {
        parent[node] = parent[parent[node]]; 
        node = parent[node];
    }
    return node;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(n)",
    optimalTime: "O(n · α(n))",
    optimalSpace: "O(n)",
    pattern: "Union Find",
  },

  "number-of-connected-components-in-an-undirected-graph": {
    brute: `int countComponentsBrute(int n, int[][] edges) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) {
        adj.get(e[0]).add(e[1]);
        adj.get(e[1]).add(e[0]);
    }
    boolean[] vis = new boolean[n];
    int comp = 0;
    for (int i = 0; i < n; i++) {
        if (vis[i]) continue;
        comp++;
        dfs(i, adj, vis);
    }
    return comp;
}

void dfs(int u, List<List<Integer>> adj, boolean[] vis) {
    vis[u] = true;
    for (int v : adj.get(u)) if (!vis[v]) dfs(v, adj, vis);
}`,
    optimal: `public int countComponents(int n, int[][] edges) {
    int counter = 0;
    int[] visited = new int[n];
    List<Integer>[] adjList = new ArrayList[n];
    for(int i=0; i<n; i++){
        adjList[i] = new ArrayList<Integer>();
    }
    for(int i=0; i<edges.length; i++){
        adjList[edges[i][0]].add(edges[i][1]);
        adjList[edges[i][1]].add(edges[i][0]);
    }
    for(int i=0; i<n; i++){
        if(visited[i] == 0){
            counter++;
            dfs(adjList,visited, i);
        }
    }
    return counter;
}
public void dfs(List<Integer>[] adjList, int[] visited, int node){
    visited[node] = 1;
    for(int i=0; i<adjList[node].size(); i++){
        if(visited[adjList[node].get(i)] == 0){
            dfs(adjList, visited, adjList[node].get(i));
        }
    }
}`,
    bruteTime: "O(n + E)",
    bruteSpace: "O(n)",
    optimalTime: "O(n · α(n))",
    optimalSpace: "O(n)",
    pattern: "Union Find",
  },

  "graph-valid-tree": {
    brute: `boolean validTreeBrute(int n, int[][] edges) {
    if (edges.length != n - 1) return false;
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) {
        adj.get(e[0]).add(e[1]);
        adj.get(e[1]).add(e[0]);
    }
    boolean[] vis = new boolean[n];
    if (!dfs(0, -1, adj, vis)) return false;
    for (boolean v : vis) if (!v) return false;
    return true;
}

boolean dfs(int u, int parent, List<List<Integer>> adj, boolean[] vis) {
    vis[u] = true;
    for (int v : adj.get(u)) {
        if (vis[v]) {
            if (v != parent) return false;
        } else if (!dfs(v, u, adj, vis)) return false;
    }
    return true;
}`,
    optimal: `public boolean validTree(int n, int[][] edges) {
    if (edges.length != n-1){
        return false;
    }
    List<List<Integer>> adjancencyList = new ArrayList();
    for(int i=0; i<n; i++){
        adjancencyList.add(new ArrayList<>());
    }
    for(int[] edge:edges){
        adjancencyList.get(edge[0]).add(edge[1]);
        adjancencyList.get(edge[1]).add(edge[0]);
    }
    Stack<Integer> stack = new Stack<>();
    HashSet<Integer> visited = new HashSet<>();
    stack.push(0);
    visited.add(0);
    while(!stack.isEmpty()){
        int node=stack.pop();
        for(int neighbour:adjancencyList.get(node)){
            if(visited.contains(neighbour)){
                continue;
            }
            visited.add(neighbour);
            stack.push(neighbour);
        }
    }
    if(visited.size() == n){
        return true;
    }
    return false;
 }`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n · α(n))",
    optimalSpace: "O(n)",
    pattern: "Union Find",
  },

  "word-ladder": {
    brute: `int ladderLengthBrute(String beginWord, String endWord, List<String> wordList) {
    Set<String> dict = new HashSet<>(wordList);
    if (!dict.contains(endWord)) return 0;
    Queue<String> q = new ArrayDeque<>();
    Set<String> seen = new HashSet<>();
    q.offer(beginWord);
    seen.add(beginWord);
    int steps = 1;
    while (!q.isEmpty()) {
        int size = q.size();
        for (int s = 0; s < size; s++) {
            String word = q.poll();
            char[] arr = word.toCharArray();
            for (int i = 0; i < arr.length; i++) {
                char orig = arr[i];
                for (char c = 'a'; c <= 'z'; c++) {
                    arr[i] = c;
                    String next = new String(arr);
                    if (next.equals(endWord)) return steps + 1;
                    if (dict.contains(next) && seen.add(next)) q.offer(next);
                }
                arr[i] = orig;
            }
        }
        steps++;
    }
    return 0;
}`,
    optimal: `public int ladderLength(String beginWord, String endWord, List<String> wordList) {
    int L = beginWord.length();
    Map<String, List<String>> allComboDict = new HashMap<>();
    wordList.forEach( word -> {
        for (int i = 0; i < L; i++) {
            String newWord = word.substring(0, i) + '*' + word.substring(i + 1, L);
            List<String> transformations = allComboDict.getOrDefault(newWord, new ArrayList<>());
            transformations.add(word);
            allComboDict.put(newWord, transformations);
        }
    });
    Queue<Pair<String, Integer>> Q = new LinkedList<>();
    Q.add(new Pair(beginWord, 1));
    Map<String, Boolean> visited = new HashMap<>();
    visited.put(beginWord, true);
    while (!Q.isEmpty()) {
        Pair<String, Integer> node = Q.remove();
        String word = node.getKey();
        int level = node.getValue();
        for (int i = 0; i < L; i++) {
            String newWord = word.substring(0, i) + '*' + word.substring(i + 1, L);
            for (String adjacentWord : allComboDict.getOrDefault(newWord, new ArrayList<>())) {
                if (adjacentWord.equals(endWord)) {
                    return level + 1;
                }
                if (!visited.containsKey(adjacentWord)) {
                    visited.put(adjacentWord, true);
                    Q.add(new Pair(adjacentWord, level + 1));
                }
            }
        }
    }
    return 0;
}`,
    bruteTime: "O(n · L² · 26)",
    bruteSpace: "O(n · L)",
    optimalTime: "O(n · L²)",
    optimalSpace: "O(n · L)",
    pattern: "BFS",
  },
};
