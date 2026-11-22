import type { CodeBankEntry } from "./types";

export const triesHeapBank: Record<string, CodeBankEntry> = {
  "implement-trie-prefix-tree": {
    brute: `class TrieBrute {
    private final List<String> words = new ArrayList<>();

    public void insert(String word) { words.add(word); }

    public boolean search(String word) {
        for (String w : words) if (w.equals(word)) return true;
        return false;
    }

    public boolean startsWith(String prefix) {
        for (String w : words) if (w.startsWith(prefix)) return true;
        return false;
    }
}`,
    optimal: `**************** Java Solution ***********************
class TrieNode {
    private TrieNode[] links;
    private final int R = 26;
    private boolean isEnd;
    public TrieNode() {
        links = new TrieNode[R];
    }
    public boolean containsKey(char ch) {
        return links[ch -'a'] != null;
    }
    public TrieNode get(char ch) {
        return links[ch -'a'];
    }
    public void put(char ch, TrieNode node) {
        links[ch -'a'] = node;
    }
    public void setEnd() {
        isEnd = true;
    }
    public boolean isEnd() {
        return isEnd;
    }
}class Trie {
    private TrieNode root;
    public Trie() {
        root = new TrieNode();
    }
    public void insert(String word) {
        TrieNode node = root;
        for(int i=0; i<word.length(); i++){
            char currentChar = word.charAt(i);
            if(!node.containsKey(currentChar)){
                node.put(currentChar, new TrieNode());
            }
            node = node.get(currentChar);
        }
        node.setEnd();
    }
    public TrieNode searchPrefix(String word){
        TrieNode node = root;
        for(int i =0; i<word.length(); i++){
            char currentChar = word.charAt(i);
            if(node.containsKey(currentChar)){
                node = node.get(currentChar);
            }
            else{
                return null;
            }
        }
        return node;
    }
    public boolean search(String word) {
        TrieNode node = searchPrefix(word);
        return node!=null && node.isEnd();
    }
    public boolean startsWith(String prefix) {
        TrieNode node = searchPrefix(prefix);
        return node!= null;
    }
}`,
    bruteTime: "O(n · m) per op",
    bruteSpace: "O(n · m)",
    optimalTime: "O(m)",
    optimalSpace: "O(1) per op amortized",
    pattern: "Trie",
  },

  "design-add-and-search-words-data-structure": {
    brute: `class WordDictionaryBrute {
    private final List<String> words = new ArrayList<>();

    public void addWord(String word) { words.add(word); }

    public boolean search(String word) {
        for (String w : words) if ( match(w, word, 0, 0)) return true;
        return false;
    }

    boolean match(String w, String pat, int i, int j) {
        if (j == pat.length()) return i == w.length();
        if (pat.charAt(j) == '.') {
            for (int k = i; k <= w.length(); k++)
                if (match(w, pat, k, j + 1)) return true;
            return false;
        }
        if (i == w.length() || w.charAt(i) != pat.charAt(j)) return false;
        return match(w, pat, i + 1, j + 1);
    }
}`,
    optimal: `/`,
    bruteTime: "O(n · m)",
    bruteSpace: "O(n · m)",
    optimalTime: "O(m)",
    optimalSpace: "O(n · m)",
    pattern: "Trie + DFS",
  },

  "word-search-ii": {
    brute: `List<String> findWordsBrute(char[][] board, String[] words) {
    List<String> ans = new ArrayList<>();
    for (String w : words) {
        boolean found = false;
        for (int i = 0; i < board.length && !found; i++)
            for (int j = 0; j < board[0].length && !found; j++)
                if (exist(board, i, j, w, 0)) found = true;
        if (found) ans.add(w);
    }
    return ans;
}

boolean exist(char[][] b, int i, int j, String w, int k) {
    if (k == w.length()) return true;
    if (i < 0 || i >= b.length || j < 0 || j >= b[0].length || b[i][j] != w.charAt(k)) return false;
    char tmp = b[i][j];
    b[i][j] = '#';
    boolean ok = exist(b, i + 1, j, w, k + 1) || exist(b, i - 1, j, w, k + 1)
              || exist(b, i, j + 1, w, k + 1) || exist(b, i, j - 1, w, k + 1);
    b[i][j] = tmp;
    return ok;
}`,
    optimal: `char[][] fullboard = null;
ArrayList<String> answer = new ArrayList<String>();
public List<String> findWords(char[][] board, String[] words) {
    TrieNode root = new TrieNode();
    for(String word: words){
        TrieNode node = root;
        for(Character letter: word.toCharArray()){
            if(node.children.containsKey(letter)){
                node = node.children.get(letter);
            }
            else{
                TrieNode newNode = new TrieNode();
                node.children.put(letter, newNode);
                node = newNode;
            }
        }
        node.word = word;
    }
    this.fullboard = board;
    for(int row =0; row<board.length; row++){
        for(int col=0; col<board[0].length; col++){
           if(root.children.containsKey(board[row][col])){
               backtracking(row,col,root);
           } 
        }
    }
    return answer;
}
public void backtracking(int row, int col, TrieNode parent){
    Character letter = fullboard[row][col];
    TrieNode currNode = parent.children.get(letter);
    if(currNode.word != null){
        answer.add(currNode.word);
        currNode.word=null;
    }
    fullboard[row][col] = '#';
    int[] rowOffset = {-1,0,1,0};
    int[] colOffset = {0,1,0,-1};
    for(int i=0; i<4; i++){
        int newRow = row+rowOffset[i];
        int newCol = col+colOffset[i];
        if(newRow <0 || newCol <0 || newRow >= fullboard.length || newCol >= fullboard[0].length){
            continue;
        }
        if(currNode.children.containsKey(fullboard[newRow][newCol])){
            backtracking(newRow, newCol, currNode);
        }
    }
    fullboard[row][col] = letter;
    if(currNode.children.isEmpty()){
        parent.children.remove(letter);
    }
}`,
    bruteTime: "O(W · n · m · 4^L)",
    bruteSpace: "O(L)",
    optimalTime: "O(n · m · 4^L + total chars)",
    optimalSpace: "O(total chars)",
    pattern: "Trie + Backtracking",
  },

  "kth-largest-element-in-a-stream": {
    brute: `class KthLargestBrute {
    private final List<Integer> vals = new ArrayList<>();
    private final int k;

    KthLargestBrute(int k, int[] nums) {
        this.k = k;
        for (int x : nums) vals.add(x);
        Collections.sort(vals, Comparator.reverseOrder());
    }

    public int add(int val) {
        vals.add(val);
        Collections.sort(vals, Comparator.reverseOrder());
        return vals.get(k - 1);
    }
}`,
    optimal: `**************** Java Solution ***********************
class KthLargest {
    private PriorityQueue<Integer> minHeap;
    private int k;
    public KthLargest(int k, int[] nums) {
        this.k = k;
        this.minHeap = new PriorityQueue<>(k); 
        for (int num : nums) {
            add(num);
        }
    }
    public int add(int val) {
        if (minHeap.size() < k) {
            minHeap.offer(val);
        } else if (val > minHeap.peek()) {
            minHeap.poll(); 
            minHeap.offer(val); 
        }
        return minHeap.peek(); 
    }
}`,
    bruteTime: "O(n log n) per add",
    bruteSpace: "O(n)",
    optimalTime: "O(log k) per add",
    optimalSpace: "O(k)",
    pattern: "Min Heap",
  },

  "last-stone-weight": {
    brute: `int lastStoneWeightBrute(int[] stones) {
    List<Integer> list = new ArrayList<>();
    for (int s : stones) list.add(s);
    while (list.size() > 1) {
        Collections.sort(list, Comparator.reverseOrder());
        int y = list.remove(0), x = list.remove(0);
        if (y != x) list.add(y - x);
    }
    return list.isEmpty() ? 0 : list.get(0);
}`,
    optimal: `public int lastStoneWeight(int[] stones) {
    PriorityQueue<Integer> maxHeap = new PriorityQueue<>((a, b) -> b - a);
    for (int stone : stones) {
        maxHeap.add(stone);
    }
    while (maxHeap.size() > 1) {
        int y = maxHeap.poll(); 
        int x = maxHeap.poll(); 
        if (x != y) {
            maxHeap.add(y - x); 
        }
    }
    return maxHeap.isEmpty() ? 0 : maxHeap.poll();
}`,
    bruteTime: "O(n² log n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n log n)",
    optimalSpace: "O(n)",
    pattern: "Max Heap",
  },

  "k-closest-points-to-origin": {
    brute: `int[][] kClosestBrute(int[][] points, int k) {
    Arrays.sort(points, (a, b) -> dist(a) - dist(b));
    return Arrays.copyOf(points, k);
}

int dist(int[] p) {
    return p[0] * p[0] + p[1] * p[1];
}`,
    optimal: `public int[][] kClosest(int[][] points, int k) {
    PriorityQueue<int[]> maxHeap = new PriorityQueue<>(
            (a, b) -> Integer.compare(b[0] * b[0] + b[1] * b[1], a[0] * a[0] + a[1] * a[1]));
    for (int[] point : points) {
        maxHeap.add(point);
        if (maxHeap.size() > k) {
            maxHeap.poll();
        }
    }
    int[][] result = new int[k][2];
    for (int i = 0; i < k; i++) {
        result[i] = maxHeap.poll();
    }
    return result;
}`,
    bruteTime: "O(n log n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n log k)",
    optimalSpace: "O(k)",
    pattern: "Heap",
  },

  "kth-largest-element-in-an-array": {
    brute: `int findKthLargestBrute(int[] nums, int k) {
    Arrays.sort(nums);
    return nums[nums.length - k];
}`,
    optimal: `public int findKthLargest(int[] nums, int k) {
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    for (int num : nums) {
        minHeap.add(num);
        if (minHeap.size() > k) {
            minHeap.poll(); 
        }
    }
    return minHeap.peek(); 
}`,
    bruteTime: "O(n log n)",
    bruteSpace: "O(1)",
    optimalTime: "O(n) average",
    optimalSpace: "O(1)",
    pattern: "Quickselect",
  },

  "task-scheduler": {
    brute: `int leastIntervalBrute(char[] tasks, int n) {
    int[] freq = new int[26];
    for (char t : tasks) freq[t - 'A']++;
    PriorityQueue<Integer> pq = new PriorityQueue<>(Comparator.reverseOrder());
    for (int f : freq) if (f > 0) pq.offer(f);
    int time = 0;
    while (!pq.isEmpty()) {
        List<Integer> cycle = new ArrayList<>();
        for (int i = 0; i <= n && !pq.isEmpty(); i++) cycle.add(pq.poll());
        for (int f : cycle) if (f > 1) pq.offer(f - 1);
        time += pq.isEmpty() ? cycle.size() : n + 1;
    }
    return time;
}`,
    optimal: `public int leastInterval(char[] tasks, int n) {
    Map<Character, Integer> freqMap = new HashMap<>();
    for (char task : tasks) {
        freqMap.put(task, freqMap.getOrDefault(task, 0) + 1);
    }
    PriorityQueue<Integer> maxHeap = new PriorityQueue<>((a, b) -> b - a);
    maxHeap.addAll(freqMap.values());
    int time = 0;
    while (!maxHeap.isEmpty()) {
        List<Integer> temp = new ArrayList<>();
        for (int i = 0; i < n + 1; i++) {
            if (!maxHeap.isEmpty()) {
                temp.add(maxHeap.poll());
            }
        }
        for (int freq : temp) {
            if (--freq > 0) {
                maxHeap.add(freq);
            }
        }
        time += maxHeap.isEmpty() ? temp.size() : n + 1;
    }
    return time;
}`,
    bruteTime: "O(n · m)",
    bruteSpace: "O(26)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
    pattern: "Greedy / Math",
  },

  "design-twitter": {
    brute: `class TwitterBrute {
    static int time = 0;
    Map<Integer, List<int[]>> tweets = new HashMap<>();
    Map<Integer, Set<Integer>> follows = new HashMap<>();

    public void postTweet(int userId, int tweetId) {
        tweets.computeIfAbsent(userId, k -> new ArrayList<>()).add(new int[]{++time, tweetId});
    }

    public List<Integer> getNewsFeed(int userId) {
        List<int[]> all = new ArrayList<>();
        Set<Integer> ids = new HashSet<>(follows.getOrDefault(userId, Set.of()));
        ids.add(userId);
        for (int id : ids) all.addAll(tweets.getOrDefault(id, List.of()));
        all.sort((a, b) -> b[0] - a[0]);
        List<Integer> ans = new ArrayList<>();
        for (int i = 0; i < Math.min(10, all.size()); i++) ans.add(all.get(i)[1]);
        return ans;
    }

    public void follow(int followerId, int followeeId) {
        follows.computeIfAbsent(followerId, k -> new HashSet<>()).add(followeeId);
    }

    public void unfollow(int followerId, int followeeId) {
        follows.getOrDefault(followerId, new HashSet<>()).remove(followeeId);
    }
}`,
    optimal: `**************** Java Solution ***********************
import java.util.*;
public class Twitter {
    private static int timeStamp = 0;
    private class User {
        int id;
        Set<Integer> followed;
        Tweet tweetHead;
        public User(int id) {
            this.id = id;
            followed = new HashSet<>();
            follow(id); 
            tweetHead = null;
        }
        public void follow(int id) {
            followed.add(id);
        }
        public void unfollow(int id) {
            if (id != this.id) {
                followed.remove(id);
            }
        }
        public void post(int id) {
            Tweet newTweet = new Tweet(id);
            newTweet.next = tweetHead;
            tweetHead = newTweet;
        }
    }
    private class Tweet {
        int id;
        int time;
        Tweet next;
        public Tweet(int id) {
            this.id = id;
            time = timeStamp++;
            next = null;
        }
    }
    private Map<Integer, User> userMap;
    public Twitter() {
        userMap = new HashMap<>();
    }
    public void postTweet(int userId, int tweetId) {
        if (!userMap.containsKey(userId)) {
            User newUser = new User(userId);
            userMap.put(userId, newUser);
        }
        userMap.get(userId).post(tweetId);
    }
    public List<Integer> getNewsFeed(int userId) {
        List<Integer> newsFeed = new LinkedList<>();
        if (!userMap.containsKey(userId)) return newsFeed;
        Set<Integer> followedUsers = userMap.get(userId).followed;
        PriorityQueue<Tweet> tweetHeap = new PriorityQueue<>(followedUsers.size(), (a, b) -> b.time - a.time);
        for (int user : followedUsers) {
            Tweet tweet = userMap.get(user).tweetHead;
            if (tweet != null) {
                tweetHeap.add(tweet);
            }
        }
        int count = 0;
        while (!tweetHeap.isEmpty() && count < 10) {
            Tweet tweet = tweetHeap.poll();
            newsFeed.add(tweet.id);
            count++;
            if (tweet.next != null) {
                tweetHeap.add(tweet.next);
            }
        }
        return newsFeed;
    }
    public void follow(int followerId, int followeeId) {
        if (!userMap.containsKey(followerId)) {
            User newUser = new User(followerId);
            userMap.put(followerId, newUser);
        }
        if (!userMap.containsKey(followeeId)) {
            User newUser = new User(followeeId);
            userMap.put(followeeId, newUser);
        }
        userMap.get(followerId).follow(followeeId);
    }
    public void unfollow(int followerId, int followeeId) {
        if (userMap.containsKey(followerId) && followerId != followeeId) {
            userMap.get(followerId).unfollow(followeeId);
        }
    }
}`,
    bruteTime: "O(F · T log(FT))",
    bruteSpace: "O(n)",
    optimalTime: "O(F · T log(FT))",
    optimalSpace: "O(n)",
    pattern: "Heap + Design",
  },

  "find-median-from-data-stream": {
    brute: `class MedianFinderBrute {
    private final List<Integer> vals = new ArrayList<>();

    public void addNum(int num) {
        vals.add(num);
        Collections.sort(vals);
    }

    public double findMedian() {
        int n = vals.size();
        if (n % 2 == 1) return vals.get(n / 2);
        return (vals.get(n / 2 - 1) + vals.get(n / 2)) / 2.0;
    }
}`,
    optimal: `**************** Java Solution ***********************
import java.util.PriorityQueue;
public class MedianFinder {
    private PriorityQueue<Integer> lo = new PriorityQueue<>((a, b) -> b - a);  
    private PriorityQueue<Integer> hi = new PriorityQueue<>();  
    public void addNum(int num) {
        lo.offer(num);  
        hi.offer(lo.poll());  
        if (lo.size() < hi.size()) {  
            lo.offer(hi.poll());
        }
    }
    public double findMedian() {
        return lo.size() > hi.size() ? lo.peek() : (lo.peek() + hi.peek()) * 0.5;
    }
}`,
    bruteTime: "O(n log n) per add",
    bruteSpace: "O(n)",
    optimalTime: "O(log n) per add",
    optimalSpace: "O(n)",
    pattern: "Two Heaps",
  },
};
