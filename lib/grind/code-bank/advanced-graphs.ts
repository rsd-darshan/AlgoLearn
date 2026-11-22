import type { CodeBankEntry } from "./types";

export const advancedGraphsBank: Record<string, CodeBankEntry> = {
  "reconstruct-itinerary": {
    brute: `List<String> findItineraryBrute(List<List<String>> tickets) {
    Map<String, List<String>> adj = new HashMap<>();
    for (List<String> t : tickets) {
        adj.computeIfAbsent(t.get(0), k -> new ArrayList<>()).add(t.get(1));
    }
    for (List<String> list : adj.values()) Collections.sort(list);
    List<String> path = new ArrayList<>();
    if (build("JFK", adj, tickets.size() + 1, path)) return path;
    return List.of();
}

boolean build(String cur, Map<String, List<String>> adj, int need, List<String> path) {
    path.add(cur);
    if (path.size() == need) return true;
    List<String> nexts = adj.getOrDefault(cur, List.of());
    for (int i = 0; i < nexts.size(); i++) {
        String nxt = nexts.remove(i);
        if (build(nxt, adj, need, path)) return true;
        nexts.add(i, nxt);
    }
    path.remove(path.size() - 1);
    return false;
}`,
    optimal: `public static List<String> findItinerary(List<List<String>> tickets) {
    Map<String, List<String>> graph = new HashMap<>();
    for (List<String> ticket : tickets) {
        String from = ticket.get(0);
        String to = ticket.get(1);
        graph.computeIfAbsent(from, k -> new ArrayList<>()).add(to);
    }
    for (List<String> destinations : graph.values()) {
        Collections.sort(destinations);
    }
    LinkedList<String> itinerary = new LinkedList<>();
    dfs("JFK", graph, itinerary);
    return itinerary;
}
private static void dfs(String airport, Map<String, List<String>> graph, LinkedList<String> itinerary) {
    List<String> destinations = graph.get(airport);
    while (destinations != null && !destinations.isEmpty()) {
        String next = destinations.remove(0);
        dfs(next, graph, itinerary);
    }
    itinerary.addFirst(airport);
}`,
    bruteTime: "O(E!)",
    bruteSpace: "O(E)",
    optimalTime: "O(E log E)",
    optimalSpace: "O(E)",
    pattern: "Eulerian Path",
  },

  "min-cost-to-connect-all-points": {
    brute: `int minCostConnectPointsBrute(int[][] points) {
    int n = points.length;
    boolean[] used = new boolean[n];
    used[0] = true;
    int edges = 1, cost = 0;
    while (edges < n) {
        int bestW = Integer.MAX_VALUE, bestV = -1;
        for (int u = 0; u < n; u++) {
            if (!used[u]) continue;
            for (int v = 0; v < n; v++) {
                if (used[v]) continue;
                int w = dist(points[u], points[v]);
                if (w < bestW) {
                    bestW = w;
                    bestV = v;
                }
            }
        }
        used[bestV] = true;
        cost += bestW;
        edges++;
    }
    return cost;
}

int dist(int[] a, int[] b) {
    return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
}`,
    optimal: `public int minCostConnectPoints(int[][] points) {
    int n = points.length;
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);
    boolean[] inMST = new boolean[n];
    pq.offer(new int[]{0, 0});
    int minCost = 0;
    int connected = 0;
    while (connected < n) {
        int[] curr = pq.poll();
        if (inMST[curr[0]]) continue;
        inMST[curr[0]] = true;
        minCost += curr[1];
        connected++;
        for (int i = 0; i < n; i++) {
            if (!inMST[i]) {
                int dist = Math.abs(points[curr[0]][0] - points[i][0])
                         + Math.abs(points[curr[0]][1] - points[i][1]);
                pq.offer(new int[]{i, dist});
            }
        }
    }
    return minCost;
}`,
    bruteTime: "O(n³)",
    bruteSpace: "O(n)",
    optimalTime: "O(n² log n)",
    optimalSpace: "O(n²)",
    pattern: "Prim MST",
  },

  "network-delay-time": {
    brute: `int networkDelayTimeBrute(int[][] times, int n, int k) {
    Map<Integer, List<int[]>> adj = new HashMap<>();
    for (int[] t : times) {
        adj.computeIfAbsent(t[0], x -> new ArrayList<>()).add(new int[]{t[1], t[2]});
    }
    int[] dist = new int[n + 1];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[k] = 0;
    boolean changed = true;
    while (changed) {
        changed = false;
        for (int u = 1; u <= n; u++) {
            if (dist[u] == Integer.MAX_VALUE) continue;
            for (int[] e : adj.getOrDefault(u, List.of())) {
                int v = e[0], w = e[1];
                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    changed = true;
                }
            }
        }
    }
    int ans = 0;
    for (int i = 1; i <= n; i++) {
        if (dist[i] == Integer.MAX_VALUE) return -1;
        ans = Math.max(ans, dist[i]);
    }
    return ans;
}`,
    optimal: `public int networkDelayTime(int[][] times, int n, int k) {
    Map<Integer, List<int[]>> graph = new HashMap<>();
    for (int[] edge : times) {
        graph.computeIfAbsent(edge[0], x -> new ArrayList<>()).add(new int[]{edge[1], edge[2]});
    }
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[1]));
    pq.offer(new int[]{k, 0}); 
    int[] distances = new int[n + 1];
    Arrays.fill(distances, Integer.MAX_VALUE);
    distances[k] = 0; 
    while (!pq.isEmpty()) {
        int[] current = pq.poll();
        int currentNode = current[0];
        int currentDist = current[1];
        if (currentDist > distances[currentNode]) {
            continue;
        }
        if (graph.containsKey(currentNode)) {
            for (int[] neighbor : graph.get(currentNode)) {
                int nextNode = neighbor[0];
                int nextDist = currentDist + neighbor[1];
                if (nextDist < distances[nextNode]) {
                    distances[nextNode] = nextDist;
                    pq.offer(new int[]{nextNode, nextDist});
                }
            }
        }
    }
    int maxDist = Arrays.stream(distances).skip(1).max().getAsInt();
    return maxDist == Integer.MAX_VALUE ? -1 : maxDist;
}`,
    bruteTime: "O(V · E)",
    bruteSpace: "O(V + E)",
    optimalTime: "O((V + E) log V)",
    optimalSpace: "O(V + E)",
    pattern: "Dijkstra",
  },

  "swim-in-rising-water": {
    brute: `int swimInWaterBrute(int[][] grid) {
    int n = grid.length;
    int lo = grid[0][0], hi = 200 * 200;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (can(grid, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

boolean can(int[][] g, int t) {
    int n = g.length;
    boolean[][] vis = new boolean[n][n];
    return dfs(g, 0, 0, t, vis);
}

boolean dfs(int[][] g, int i, int j, int t, boolean[][] vis) {
    if (i < 0 || i >= g.length || j < 0 || j >= g[0].length || vis[i][j] || g[i][j] > t) {
        return false;
    }
    if (i == g.length - 1 && j == g[0].length - 1) return true;
    vis[i][j] = true;
    int[][] d = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    for (int[] dd : d) if (dfs(g, i + dd[0], j + dd[1], t, vis)) return true;
    return false;
}`,
    optimal: `public int networkDelayTime(int[][] times, int n, int k) {
    Map<Integer, List<int[]>> graph = new HashMap<>();
    for (int[] edge : times) {
        graph.computeIfAbsent(edge[0], x -> new ArrayList<>()).add(new int[]{edge[1], edge[2]});
    }
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[1]));
    pq.offer(new int[]{k, 0}); 
    int[] distances = new int[n + 1];
    Arrays.fill(distances, Integer.MAX_VALUE);
    distances[k] = 0; 
    while (!pq.isEmpty()) {
        int[] current = pq.poll();
        int currentNode = current[0];
        int currentDist = current[1];
        if (currentDist > distances[currentNode]) {
            continue;
        }
        if (graph.containsKey(currentNode)) {
            for (int[] neighbor : graph.get(currentNode)) {
                int nextNode = neighbor[0];
                int nextDist = currentDist + neighbor[1];
                if (nextDist < distances[nextNode]) {
                    distances[nextNode] = nextDist;
                    pq.offer(new int[]{nextNode, nextDist});
                }
            }
        }
    }
    int maxDist = Arrays.stream(distances).skip(1).max().getAsInt();
    return maxDist == Integer.MAX_VALUE ? -1 : maxDist;
}`,
    bruteTime: "O(n² log H · n²)",
    bruteSpace: "O(n²)",
    optimalTime: "O(n² log n)",
    optimalSpace: "O(n²)",
    pattern: "Dijkstra",
  },

  "alien-dictionary": {
    brute: `String alienOrderBrute(String[] words) {
    Set<Character> chars = new HashSet<>();
        for (String w : words) for (char c : w.toCharArray()) chars.add(c);
    List<Character> order = new ArrayList<>(chars);
    return permute(words, order, 0) ? order.stream().map(String::valueOf).collect(Collectors.joining()) : "";
}

boolean permute(String[] words, List<Character> order, int idx) {
    if (idx == order.size()) {
        for (int i = 0; i < words.length - 1; i++) {
            if (compare(words[i], words[i + 1], order) >= 0) return false;
        }
        return true;
    }
    for (int i = idx; i < order.size(); i++) {
        Collections.swap(order, idx, i);
        if (permute(words, order, idx + 1)) return true;
        Collections.swap(order, idx, i);
    }
    return false;
}

int compare(String a, String b, List<Character> order) {
    Map<Character, Integer> rank = new HashMap<>();
    for (int i = 0; i < order.size(); i++) rank.put(order.get(i), i);
    int n = Math.min(a.length(), b.length());
    for (int i = 0; i < n; i++) {
        int d = rank.get(a.charAt(i)) - rank.get(b.charAt(i));
        if (d != 0) return d;
    }
    return a.length() - b.length();
}`,
    optimal: `public Map<Character, List<Character>> reversedList = new HashMap<>();
public Map<Character, Boolean> seen = new HashMap<>();
public StringBuilder result = new StringBuilder();
public String alienOrder(String[] words) {
    for(String word:words){
        for(char c:word.toCharArray()){
            reversedList.putIfAbsent(c,new ArrayList<>());
        }
    }
    for(int i=0; i<words.length-1; i++){
        String word1= words[i];
        String word2 = words[i+1];
        if(word1.length() > word2.length() && word1.startsWith(word2)){
            return "";
        }
        for(int j=0; j<Math.min(word1.length(), word2.length()); j++){
            if(word1.charAt(j) != word2.charAt(j)){
                reversedList.get(word2.charAt(j)).add(word1.charAt(j));
                break;
            }
        }
    }
    for(Character c: reversedList.keySet()){
        boolean res= dfs(c);
        if(!res) return "";
    }
    if(result.length() < reversedList.size()){
        return "";
    }
    return result.toString();
}
public boolean dfs(Character c){
    if(seen.containsKey(c)){
        return seen.get(c);
    }
    seen.put(c, false);
    for(Character next: reversedList.get(c)){
        boolean res = dfs(next);
        if(!res) return false;
    }
    seen.put(c,true);
    result.append(c);
    return true;
}`,
    bruteTime: "O(k! · n)",
    bruteSpace: "O(k)",
    optimalTime: "O(C + total chars)",
    optimalSpace: "O(C)",
    pattern: "Topological Sort",
  },

  "cheapest-flights-within-k-stops": {
    brute: `int findCheapestPriceBrute(int n, int[][] flights, int src, int dst, int k) {
    int[] best = {Integer.MAX_VALUE};
    dfs(src, dst, k + 1, 0, flights, new boolean[n], best);
    return best[0] == Integer.MAX_VALUE ? -1 : best[0];
}

void dfs(int u, int dst, int stopsLeft, int cost, int[][] flights, boolean[] vis, int[] best) {
    if (u == dst) {
        best[0] = Math.min(best[0], cost);
        return;
    }
    if (stopsLeft == 0) return;
    vis[u] = true;
    for (int[] f : flights) {
        if (f[0] != u || vis[f[1]]) continue;
        dfs(f[1], dst, stopsLeft - 1, cost + f[2], flights, vis, best);
    }
    vis[u] = false;
}`,
    optimal: `public int findCheapestPrice(int n, int[][] flights, int src, int dst, int k) {
    int[] costs = new int[n];
    java.util.Arrays.fill(costs, Integer.MAX_VALUE);
    costs[src] = 0;
    for (int i = 0; i <= k; i++) {
        int[] temp = costs.clone(); 
        for (int[] flight : flights) {
            int u = flight[0], v = flight[1], cost = flight[2];
            if (costs[u] == Integer.MAX_VALUE) continue; 
            if (temp[v] > costs[u] + cost) {
                temp[v] = costs[u] + cost;
            }
        }
        costs = temp;
    }
    return costs[dst] == Integer.MAX_VALUE ? -1 : costs[dst];
}`,
    bruteTime: "O(V^K)",
    bruteSpace: "O(V)",
    optimalTime: "O(K · E)",
    optimalSpace: "O(V)",
    pattern: "Bellman-Ford",
  },
};
