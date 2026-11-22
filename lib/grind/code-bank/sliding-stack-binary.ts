import type { CodeBankEntry } from "./types";

export const slidingStackBinaryBank: Record<string, CodeBankEntry> = {
  // ─── Sliding Window (6) ───────────────────────────────────────────────────

  "best-time-to-buy-and-sell-stock": {
    pattern: "Sliding Window / One Pass",
    analogy:
      "Walk through daily prices with a notepad of the cheapest day so far — profit is today's price minus that minimum.",
    intuition:
      "You may buy once and sell once later. Track the lowest price seen and the best profit achievable if you sold today.",
    whyTricky: [
      "Must buy before sell — a single forward pass enforces that.",
      "Nested buy/sell loops are tempting but unnecessary.",
    ],
    hiddenClues: [
      "Only need running minimum price, not every pair.",
      "Profit updates when price exceeds min so far.",
    ],
    brute: `int maxProfitBrute(int[] prices) {
    int best = 0;
    for (int buy = 0; buy < prices.length; buy++) {
        for (int sell = buy + 1; sell < prices.length; sell++) {
            best = Math.max(best, prices[sell] - prices[buy]);
        }
    }
    return best;
}`,
    optimal: `public int maxProfit(int[] prices) {
    int buy = 0;
    int sell = 1;
    int profit = 0;
    for (int i=1; i<prices.length; i++){
        profit = Math.max(profit, prices[sell]-prices[buy]);
        if (prices[sell] < prices[buy]){
            buy = sell;
        }
        sell++;
    }
    return profit;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
    bruteDry: [
      { label: "prices=[7,1,5,3,6,4]", lines: ["Try all buy<sell pairs", "Best 6-1=5"] },
    ],
    optimalDry: [
      { label: "Scan", lines: ["min→1 at day 1", "best→5 at day 4"] },
    ],
    relatedPatterns: ["Sliding Window", "Greedy"],
  },

  "longest-substring-without-repeating-characters": {
    pattern: "Sliding Window",
    analogy:
      "A window slides along the string; if a character repeats, jump the left edge past its last occurrence.",
    intuition:
      "Expand right; when you see a duplicate inside the window, shrink left past the earlier copy. Track char → last index.",
    whyTricky: [
      "HashSet-only windows shrink one step at a time — map jump is faster mentally.",
      "Empty string and all-unique cases need quick checks.",
    ],
    hiddenClues: [
      "Window invariant: all chars inside are unique.",
      "last[c] >= l means c is inside the window.",
    ],
    brute: `int lengthOfLongestSubstringBrute(String s) {
    int best = 0;
    for (int i = 0; i < s.length(); i++) {
        Set<Character> seen = new HashSet<>();
        for (int j = i; j < s.length(); j++) {
            char c = s.charAt(j);
            if (seen.contains(c)) break;
            seen.add(c);
            best = Math.max(best, j - i + 1);
        }
    }
    return best;
}`,
    better: `int lengthOfLongestSubstringBetter(String s) {
    int l = 0, best = 0;
    Set<Character> window = new HashSet<>();
    for (int r = 0; r < s.length(); r++) {
        while (window.contains(s.charAt(r))) window.remove(s.charAt(l++));
        window.add(s.charAt(r));
        best = Math.max(best, r - l + 1);
    }
    return best;
}`,
    optimal: `public int lengthOfLongestSubstring(String s) {
    if(s == null || s.length()==0){
        return 0;
    }
    if(s.length() == 1){
        return 1;
    }
    int left = 0;
    int right = 0;
    int ans = 0;
    HashSet<Character> set = new HashSet<>();
    while(right < s.length()){
        char c = s.charAt(right);
        while(set.contains(c)){
            set.remove(s.charAt(left));
            left++;
        }
        set.add(c);
        ans = Math.max(ans, right-left + 1);
        right++;
    }
    return ans;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(min(n, alphabet))",
    betterTime: "O(n)",
    betterSpace: "O(min(n, alphabet))",
    optimalTime: "O(n)",
    optimalSpace: "O(min(n, alphabet))",
    relatedPatterns: ["Sliding Window", "Hash Map"],
  },

  "longest-repeating-character-replacement": {
    pattern: "Sliding Window",
    analogy:
      "Stretch a window while at most k swaps can make it all one letter — window size minus the dominant count must stay ≤ k.",
    intuition:
      "Track frequency of letters in the window and the max frequency. If windowLen - maxFreq > k, shrink from the left.",
    whyTricky: [
      "maxFreq can be tracked lazily — it never decreases in the optimal solution.",
      "You do not need to know which character is dominant at shrink time.",
    ],
    hiddenClues: [
      "Valid window: (r - l + 1) - maxCount <= k.",
      "Expanding right always helps unless invalid.",
    ],
    brute: `int characterReplacementBrute(String s, int k) {
    int best = 0;
    for (int l = 0; l < s.length(); l++) {
        int[] cnt = new int[26];
        int max = 0;
        for (int r = l; r < s.length(); r++) {
            max = Math.max(max, ++cnt[s.charAt(r) - 'A']);
            if (r - l + 1 - max > k) break;
            best = Math.max(best, r - l + 1);
        }
    }
    return best;
}`,
    better: `int characterReplacementBetter(String s, int k) {
    int[] cnt = new int[26];
    int l = 0, max = 0, best = 0;
    for (int r = 0; r < s.length(); r++) {
        max = Math.max(max, ++cnt[s.charAt(r) - 'A']);
        while (r - l + 1 - max > k) cnt[s.charAt(l++) - 'A']--;
        best = Math.max(best, r - l + 1);
    }
    return best;
}`,
    optimal: `public int characterReplacement(String s, int k) {
    int[] occurance = new int[26];
    int left = 0;
    int ans = 0;
    int maxOccurance = 0;
    for(int right = 0; right < s.length(); right++){
        maxOccurance = Math.max(maxOccurance, ++occurance[s.charAt(right) - 'A']);
        if(right - left + 1 - maxOccurance > k){
            occurance[s.charAt(left) - 'A']--;
            left++;
        }
        ans = Math.max(ans, right-left + 1);
    }
    return ans;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    betterTime: "O(n)",
    betterSpace: "O(1)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
    relatedPatterns: ["Sliding Window"],
  },

  "permutation-in-string": {
    pattern: "Fixed Sliding Window",
    analogy:
      "Slide a frame of length |s1| over s2 and compare letter counts like matching two spice jars.",
    intuition:
      "s2 contains a permutation of s1 iff some window of length s1.length has identical character frequencies.",
    whyTricky: [
      "Arrays.equals on 26 counts is simpler than tracking a 'matches' counter for beginners.",
      "Window size is fixed — only slide one char in and out.",
    ],
    hiddenClues: [
      "Length mismatch → immediate false.",
      "Frequency vectors of size 26.",
    ],
    brute: `boolean checkInclusionBrute(String s1, String s2) {
    if (s1.length() > s2.length()) return false;
    for (int start = 0; start <= s2.length() - s1.length(); start++) {
        int[] need = new int[26], have = new int[26];
        for (int i = 0; i < s1.length(); i++) {
            need[s1.charAt(i) - 'a']++;
            have[s2.charAt(start + i) - 'a']++;
        }
        if (Arrays.equals(need, have)) return true;
    }
    return false;
}`,
    better: `boolean checkInclusionBetter(String s1, String s2) {
    if (s1.length() > s2.length()) return false;
    int[] need = new int[26], have = new int[26];
    for (int i = 0; i < s1.length(); i++) {
        need[s1.charAt(i) - 'a']++;
        have[s2.charAt(i) - 'a']++;
    }
    if (Arrays.equals(need, have)) return true;
    for (int r = s1.length(); r < s2.length(); r++) {
        have[s2.charAt(r) - 'a']++;
        have[s2.charAt(r - s1.length()) - 'a']--;
        if (Arrays.equals(need, have)) return true;
    }
    return false;
}`,
    optimal: `public boolean checkInclusion(String s1, String s2) {
    if (s1.length() > s2.length()) {
        return false;
    }
    int[] s1Map = new int[26];
    int[] s2Map = new int[26];
    for (int i = 0; i < s1.length(); i++) {
        s1Map[s1.charAt(i) - 'a']++;
        s2Map[s2.charAt(i) - 'a']++;
    }
    for (int i = 0; i < s2.length() - s1.length(); i++) {
        if (matches(s1Map, s2Map)) {
            return true;
        }
        s2Map[s2.charAt(i + s1.length()) - 'a']++; 
        s2Map[s2.charAt(i) - 'a']--; 
    }
    return matches(s1Map, s2Map);
}
private boolean matches(int[] s1Map, int[] s2Map) {
    for (int i = 0; i < 26; i++) {
        if (s1Map[i] != s2Map[i]) {
            return false;
        }
    }
    return true;
}`,
    bruteTime: "O(n · m)",
    bruteSpace: "O(1)",
    betterTime: "O(n)",
    betterSpace: "O(1)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
    relatedPatterns: ["Sliding Window", "Frequency Count"],
  },

  "minimum-window-substring": {
    pattern: "Sliding Window",
    analogy:
      "Expand a window until it covers all required letters, then shrink from the left while it still covers them — keep the smallest valid window.",
    intuition:
      "Track how many characters from t are still needed. Expand right to satisfy; shrink left to minimize while satisfied.",
    whyTricky: [
      "required counts when need[c]-- > 0 vs when it goes negative.",
      "Updating best length only when required == 0.",
    ],
    hiddenClues: [
      "need[] doubles as have[] with excess allowed.",
      "Shrink loop runs while window is complete.",
    ],
    brute: `String minWindowBrute(String s, String t) {
    if (t.isEmpty()) return "";
    int bestL = 0, bestLen = Integer.MAX_VALUE;
    for (int l = 0; l < s.length(); l++) {
        for (int r = l; r < s.length(); r++) {
            if (covers(s, t, l, r)) {
                int len = r - l + 1;
                if (len < bestLen) { bestLen = len; bestL = l; }
            }
        }
    }
    return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestL, bestL + bestLen);
}
boolean covers(String s, String t, int l, int r) {
    int[] need = new int[128];
    for (char c : t.toCharArray()) need[c]++;
    for (int i = l; i <= r; i++) {
        if (need[s.charAt(i)] > 0) need[s.charAt(i)]--;
    }
    for (char c : t.toCharArray()) if (need[c] > 0) return false;
    return true;
}`,
    better: `String minWindowBetter(String s, String t) {
    int[] need = new int[128];
    for (char c : t.toCharArray()) need[c]++;
    int required = t.length(), l = 0, bestL = 0, bestLen = Integer.MAX_VALUE;
    for (int r = 0; r < s.length(); r++) {
        if (need[s.charAt(r)]-- > 0) required--;
        while (required == 0) {
            if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
            if (++need[s.charAt(l++)] > 0) required++;
        }
    }
    return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestL, bestL + bestLen);
}`,
    optimal: `public String minWindow(String s, String t) {
    if(s.length() == 0 || t.length() == 0 || s.length() < t.length()){
        return "";
    }
    Map<Character, Integer> mapT = new HashMap<>();
    for(int i=0; i< t.length(); i++){
        mapT.put(t.charAt(i), mapT.getOrDefault(t.charAt(i),0) + 1);
    }
    int required = mapT.size();
    int l = 0, r =0;
    int create = 0;
    int [] ans = {-1, 0, 0};
    Map<Character, Integer> subStringMap = new HashMap<>();
    while(r<s.length()){
        char c = s.charAt(r);
        int count = subStringMap.getOrDefault(c,0);
        subStringMap.put(c, count + 1);
        if(mapT.containsKey(c) && subStringMap.get(c).intValue() == mapT.get(c).intValue()){
            create++;
        }
        while(l <= r && required == create){
            c = s.charAt(l);
            if(ans[0] == -1 || ans[0] >= r-l+1){
                ans[0] = r -l +1;
                ans[1] = l;
                ans[2] = r;
            } 
            subStringMap.put(c,subStringMap.get(c) - 1);
            if(mapT.containsKey(c) && subStringMap.get(c).intValue() < mapT.get(c).intValue()){
                create--;
            }
            l++;
        }
        r++;
    }
    if(ans[0] == -1){
        return "";
    }
    else{
        return s.substring(ans[1], ans[2]+1);   
    }
}`,
    bruteTime: "O(n² · m)",
    bruteSpace: "O(1)",
    betterTime: "O(n + m)",
    betterSpace: "O(1)",
    optimalTime: "O(n + m)",
    optimalSpace: "O(1)",
    relatedPatterns: ["Sliding Window", "Hash Map"],
  },

  "sliding-window-maximum": {
    pattern: "Monotonic Deque",
    analogy:
      "A queue of candidate indices keeps heights in decreasing order — the front is always the max for the current window.",
    intuition:
      "For each index, drop smaller values from the back of the deque; they can never be the max while the current bar lives.",
    whyTricky: [
      "Deque stores indices, not values — needed to evict expired window front.",
      "Sentinel at i == n is optional; evict when index leaves window.",
    ],
    hiddenClues: [
      "Decreasing deque → front is maximum.",
      "Poll front when index <= i - k.",
    ],
    brute: `int[] maxSlidingWindowBrute(int[] nums, int k) {
    int n = nums.length;
    int[] ans = new int[n - k + 1];
    for (int i = 0; i <= n - k; i++) {
        int max = Integer.MIN_VALUE;
        for (int j = i; j < i + k; j++) max = Math.max(max, nums[j]);
        ans[i] = max;
    }
    return ans;
}`,
    better: `int[] maxSlidingWindowBetter(int[] nums, int k) {
    int n = nums.length;
    int[] ans = new int[n - k + 1];
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> b[1] - a[1]);
    for (int i = 0; i < n; i++) {
        pq.offer(new int[]{i, nums[i]});
        while (pq.peek()[0] <= i - k) pq.poll();
        if (i >= k - 1) ans[i - k + 1] = pq.peek()[1];
    }
    return ans;
}`,
    optimal: `public int[] maxSlidingWindow(int[] nums, int k) {
    if (nums == null || nums.length == 0 || k <= 0) {
        return new int[0];
    }
    int n = nums.length;
    int[] result = new int[n - k + 1];
    Deque<Integer> deque = new LinkedList<>();
    for (int i = 0; i < n; i++) {
        while (!deque.isEmpty() && deque.peek() < i - k + 1) {
            deque.poll();
        }
        while (!deque.isEmpty() && nums[deque.peekLast()] < nums[i]) {
            deque.pollLast();
        }
        deque.offer(i);
        if (i >= k - 1) {
            result[i - k + 1] = nums[deque.peek()];
        }
    }
    return result;
}`,
    bruteTime: "O(n · k)",
    bruteSpace: "O(1)",
    betterTime: "O(n log k)",
    betterSpace: "O(k)",
    optimalTime: "O(n)",
    optimalSpace: "O(k)",
    relatedPatterns: ["Monotonic Deque", "Sliding Window"],
  },

  // ─── Stack (7) ────────────────────────────────────────────────────────────

  "valid-parentheses": {
    pattern: "Stack",
    analogy:
      "Open brackets go on a pile; each closer must match the plate on top before you remove it.",
    intuition:
      "Scan left to right. Push openers; on a closer, pop and verify the pair. Stack must be empty at the end.",
    whyTricky: [
      "Closing bracket on empty stack → false immediately.",
      "Map or if-chain for matching pairs.",
    ],
    brute: `boolean isValidBrute(String s) {
    while (true) {
        String next = s;
        next = next.replace("()", "");
        next = next.replace("[]", "");
        next = next.replace("{}", "");
        if (next.equals(s)) break;
        s = next;
    }
    return s.isEmpty();
}`,
    optimal: `public boolean isValid(String s) {
    HashMap<Character, Character> mappedBrackets = new HashMap<>();
    mappedBrackets.put(')','(');
    mappedBrackets.put('}','{');
    mappedBrackets.put(']','[');
    Stack<Character>  stack = new Stack<>();
    for(int i=0; i<s.length(); i++){
        char c = s.charAt(i);
        if(!mappedBrackets.containsKey(c)){
            stack.push(c);
        }
        else{
            if(stack.isEmpty()){
                return false;
            }
            char topElement = stack.pop();
            if(topElement != mappedBrackets.get(c)){
                return false;
            }
        }
    }
    return stack.isEmpty();
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
    relatedPatterns: ["Stack"],
  },

  "min-stack": {
    pattern: "Stack Design",
    analogy:
      "Each plate on the stack is labeled with the minimum height seen from the bottom up to that plate.",
    intuition:
      "Store pairs (value, minSoFar) on one stack so every pop reveals the min for the remaining stack.",
    whyTricky: [
      "Separate min stack must stay in sync on pop.",
      "Pair encoding avoids two stacks drifting apart.",
    ],
    brute: `class MinStackBrute {
    List<Integer> st = new ArrayList<>();
    public void push(int x) { st.add(x); }
    public void pop() { st.remove(st.size() - 1); }
    public int top() { return st.get(st.size() - 1); }
    public int getMin() {
        int min = Integer.MAX_VALUE;
        for (int v : st) min = Math.min(min, v);
        return min;
    }
}`,
    better: `class MinStackBetter {
    Deque<Integer> st = new ArrayDeque<>();
    Deque<Integer> mins = new ArrayDeque<>();
    public void push(int x) {
        st.push(x);
        mins.push(mins.isEmpty() ? x : Math.min(x, mins.peek()));
    }
    public void pop() { st.pop(); mins.pop(); }
    public int top() { return st.peek(); }
    public int getMin() { return mins.peek(); }
}`,
    optimal: `**************** Java Solution ***********************
class MinStack {
    private Node head;
    public MinStack() {
    }
    public void push(int val) {
        if (head == null) {
            head = new Node(val, val, null);
        } else {
            head = new Node(val, Math.min(val, head.min), head);
        }
    }
    public void pop() {
        head = head.next;
    }
    public int top() {
        return head.val;
    }
    public int getMin() {
        return head.min;
    }
    private class Node {
        int val;
        int min;
        Node next;
        Node(int val, int min, Node next) {
            this.val = val;
            this.min = min;
            this.next = next;
        }
    }
}`,
    bruteTime: "O(n) per getMin",
    bruteSpace: "O(n)",
    betterTime: "O(1) per op",
    betterSpace: "O(n)",
    optimalTime: "O(1) per op",
    optimalSpace: "O(n)",
    relatedPatterns: ["Stack"],
  },

  "evaluate-reverse-polish-notation": {
    pattern: "Stack",
    analogy:
      "RPN is a calculator that remembers operands on a stack and applies each operator to the top two numbers.",
    intuition:
      "Numbers push onto the stack. Operators pop two operands, compute, push result. Final stack top is the answer.",
    whyTricky: [
      "Division truncates toward zero in Java.",
      "Order matters: second popped is right operand for subtraction/division.",
    ],
    brute: `int evalRPNBrute(String[] tokens) {
    int[] idx = {tokens.length - 1};
    return evalRPNRec(tokens, idx);
}
int evalRPNRec(String[] t, int[] idx) {
    String tok = t[idx[0]--];
    if (!"+-*/".contains(tok)) return Integer.parseInt(tok);
    int b = evalRPNRec(t, idx);
    int a = evalRPNRec(t, idx);
    return switch (tok) {
        case "+" -> a + b;
        case "-" -> a - b;
        case "*" -> a * b;
        default -> a / b;
    };
}`,
    optimal: `public int evalRPN(String[] tokens) {
    Stack<Integer> stack = new Stack<>();
    for (String token : tokens) {
        if (isOperator(token)) {
            int b = stack.pop(); 
            int a = stack.pop(); 
            int result = applyOperator(token, a, b);
            stack.push(result);
        } else {
            stack.push(Integer.parseInt(token));
        }
    }
    return stack.pop();
}
private boolean isOperator(String token) {
    return token.equals("+") || token.equals("-") || token.equals("*") || token.equals("/");
}
private int applyOperator(String operator, int a, int b) {
    switch (operator) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return a / b;
        default: throw new IllegalArgumentException("Invalid operator");
    }
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
    relatedPatterns: ["Stack"],
  },

  "generate-parentheses": {
    pattern: "Backtracking",
    analogy:
      "Build a string left to right: add '(' while you have budget; add ')' only when it won't break balance.",
    intuition:
      "Track open and close counts. Place '(' if open < n. Place ')' if close < open. Backtrack on undo.",
    whyTricky: [
      "close must stay ≤ open at every step.",
      "StringBuilder append/deleteCharAt for undo.",
    ],
    brute: `List<String> generateParenthesisBrute(int n) {
    List<String> all = new ArrayList<>();
    gen(all, new StringBuilder(), n);
    return all.stream().filter(s -> isValidParen(s)).toList();
}
void gen(List<String> all, StringBuilder cur, int n) {
    if (cur.length() == 2 * n) { all.add(cur.toString()); return; }
    cur.append('('); gen(all, cur, n); cur.deleteCharAt(cur.length() - 1);
    cur.append(')'); gen(all, cur, n); cur.deleteCharAt(cur.length() - 1);
}
boolean isValidParen(String s) {
    int bal = 0;
    for (char c : s.toCharArray()) {
        if (c == '(') bal++; else bal--;
        if (bal < 0) return false;
    }
    return bal == 0;
}`,
    better: `List<String> generateParenthesisBetter(int n) {
    List<String> ans = new ArrayList<>();
    bt(new char[2 * n], 0, 0, 0, n, ans);
    return ans;
}
void bt(char[] cur, int idx, int open, int close, int n, List<String> ans) {
    if (idx == 2 * n) { ans.add(new String(cur)); return; }
    if (open < n) { cur[idx] = '('; bt(cur, idx + 1, open + 1, close, n, ans); }
    if (close < open) { cur[idx] = ')'; bt(cur, idx + 1, open, close + 1, n, ans); }
}`,
    optimal: `public List<String> generateParenthesis(int n) {
   List<String> ans = new ArrayList();
   backtrack(ans, new StringBuilder(), 0,0,n);
   return ans;
}
public void backtrack(List<String> ans, StringBuilder cur, int open, int close, int max){
    if(cur.length()==max*2){
        ans.add(cur.toString());
        return;
    }
    if(open<max){
        cur.append("(");
        backtrack(ans, cur, open+1, close, max);
        cur.deleteCharAt(cur.length()-1);
    }
    if(close<open){
        cur.append(")");
        backtrack(ans, cur, open, close+1, max);
        cur.deleteCharAt(cur.length()-1);
    }
}`,
    bruteTime: "O(2^(2n) · n)",
    bruteSpace: "O(n)",
    betterTime: "O(4^n / √n)",
    betterSpace: "O(n)",
    optimalTime: "O(4^n / √n)",
    optimalSpace: "O(n)",
    relatedPatterns: ["Backtracking", "Stack"],
  },

  "daily-temperatures": {
    pattern: "Monotonic Stack",
    analogy:
      "A stack of chilly days; when today is warmer, pop days and record how long they waited.",
    intuition:
      "Maintain decreasing stack of indices. When current temp beats stack top, pop and set answer[pop] = i - pop.",
    whyTricky: [
      "Answer in days, not indices — difference i - j.",
      "Indices left on stack have answer 0 (default).",
    ],
    brute: `int[] dailyTemperaturesBrute(int[] t) {
    int n = t.length;
    int[] ans = new int[n];
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (t[j] > t[i]) { ans[i] = j - i; break; }
        }
    }
    return ans;
}`,
    optimal: `public int[] dailyTemperatures(int[] temperatures) {
    int n = temperatures.length;
    int[] answer = new int[n];
    Stack<Integer> stack = new Stack<>();
    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && temperatures[i] > temperatures[stack.peek()]) {
            int index = stack.pop();
            answer[index] = i - index;
        }
        stack.push(i);
    }
    return answer;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
    relatedPatterns: ["Monotonic Stack"],
  },

  "car-fleet": {
    pattern: "Stack + Sort",
    analogy:
      "Cars farthest from the target leave first; slower cars behind form fleets that merge when they catch up in time.",
    intuition:
      "Sort by position descending. Track the slowest arrival time in the current fleet; a slower car starts a new fleet.",
    whyTricky: [
      "Time = (target - position) / speed as double.",
      "Strictly greater time → new fleet (equal times merge).",
    ],
    brute: `int carFleetBrute(int target, int[] position, int[] speed) {
    int n = position.length;
    boolean[] used = new boolean[n];
    int fleets = 0;
    while (true) {
        int next = -1;
        double bestTime = Double.MAX_VALUE;
        for (int i = 0; i < n; i++) {
            if (used[i]) continue;
            double t = (target - position[i]) / (double) speed[i];
            if (t < bestTime) { bestTime = t; next = i; }
        }
        if (next == -1) break;
        fleets++;
        for (int i = 0; i < n; i++) {
            if (!used[i]) {
                double t = (target - position[i]) / (double) speed[i];
                if (t <= bestTime) used[i] = true;
            }
        }
    }
    return fleets;
}`,
    better: `int carFleetBetter(int target, int[] position, int[] speed) {
    int n = position.length;
    double[][] cars = new double[n][2];
    for (int i = 0; i < n; i++) cars[i] = new double[]{position[i], speed[i]};
    Arrays.sort(cars, (a, b) -> Double.compare(a[0], b[0]));
    int fleets = 0;
    double lastTime = 0;
    for (int i = n - 1; i >= 0; i--) {
        double t = (target - cars[i][0]) / cars[i][1];
        if (t > lastTime) { fleets++; lastTime = t; }
    }
    return fleets;
}`,
    optimal: `public int carFleet(int target, int[] position, int[] speed) {
    int n = position.length;
    double[][] cars = new double[n][2];
    for (int i = 0; i < n; i++) {
        cars[i][0] = position[i];
        cars[i][1] = (double)(target - position[i]) / speed[i];
    }
    Arrays.sort(cars, (a, b) -> Double.compare(b[0], a[0]));
    int count = 0;
    double prevTime = 0;
    for (double[] car : cars) {
        if (car[1] > prevTime) {
            count++;
            prevTime = car[1];
        }
    }
    return count;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(n)",
    betterTime: "O(n log n)",
    betterSpace: "O(n)",
    optimalTime: "O(n log n)",
    optimalSpace: "O(n)",
    relatedPatterns: ["Stack", "Sorting"],
  },

  "largest-rectangle-in-histogram": {
    pattern: "Monotonic Stack",
    analogy:
      "Each bar extends left and right until a shorter bar blocks it — the stack finds those boundaries in one pass.",
    intuition:
      "Increasing stack of indices. When height drops, pop and compute area with popped bar as the shortest in that span.",
    whyTricky: [
      "Append sentinel height 0 at i == n to flush stack.",
      "Width uses distance to previous smaller on stack and current index.",
    ],
    brute: `int largestRectangleAreaBrute(int[] h) {
    int n = h.length, best = 0;
    for (int i = 0; i < n; i++) {
        int left = i, right = i;
        while (left > 0 && h[left - 1] >= h[i]) left--;
        while (right < n - 1 && h[right + 1] >= h[i]) right++;
        best = Math.max(best, h[i] * (right - left + 1));
    }
    return best;
}`,
    better: `int largestRectangleAreaBetter(int[] h) {
    int n = h.length, best = 0;
    int[] left = new int[n], right = new int[n];
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < n; i++) {
        while (!st.isEmpty() && h[st.peek()] >= h[i]) st.pop();
        left[i] = st.isEmpty() ? 0 : st.peek() + 1;
        st.push(i);
    }
    st.clear();
    for (int i = n - 1; i >= 0; i--) {
        while (!st.isEmpty() && h[st.peek()] >= h[i]) st.pop();
        right[i] = st.isEmpty() ? n - 1 : st.peek() - 1;
        st.push(i);
    }
    for (int i = 0; i < n; i++) best = Math.max(best, h[i] * (right[i] - left[i] + 1));
    return best;
}`,
    optimal: `public int largestRectangleArea(int[] heights) {
    int maxArea = 0;
    Stack<Integer> stack = new Stack<>();
    int n = heights.length;
    for (int i = 0; i <= n; i++) {
        int currentHeight = (i == n) ? 0 : heights[i];
        while (!stack.isEmpty() && currentHeight < heights[stack.peek()]) {
            int height = heights[stack.pop()];
            int width = stack.isEmpty() ? i : i - stack.peek() - 1;
            maxArea = Math.max(maxArea, height * width);
        }
        stack.push(i);
    }
    return maxArea;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    betterTime: "O(n)",
    betterSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
    relatedPatterns: ["Monotonic Stack"],
  },

  // ─── Binary Search (7) ────────────────────────────────────────────────────

  "binary-search": {
    pattern: "Binary Search",
    analogy:
      "Guess the middle of a sorted phone book — too low moves left bound up, too high moves right bound down.",
    intuition:
      "Maintain lo and hi. Compare nums[mid] to target; shrink the half that cannot contain the answer.",
    whyTricky: [
      "Use mid = lo + (hi - lo) / 2 or >>> 1 to avoid overflow.",
      "Loop condition lo <= hi for exact search.",
    ],
    brute: `int searchBrute(int[] nums, int target) {
    for (int i = 0; i < nums.length; i++) {
        if (nums[i] == target) return i;
    }
    return -1;
}`,
    optimal: `public int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) {
            return mid;
        } else if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return -1; 
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(1)",
    optimalTime: "O(log n)",
    optimalSpace: "O(1)",
    relatedPatterns: ["Binary Search"],
  },

  "search-a-2d-matrix": {
    pattern: "Binary Search",
    analogy:
      "Flatten the matrix mentally into one long sorted list — mid maps to row mid/cols and column mid%cols.",
    intuition:
      "Each row starts greater than the previous row's end. Binary search on index 0..rows*cols-1.",
    whyTricky: [
      "Empty matrix edge case.",
      "Index mapping: m[mid/cols][mid%cols].",
    ],
    brute: `boolean searchMatrixBrute(int[][] m, int target) {
    for (int[] row : m) {
        for (int v : row) if (v == target) return true;
    }
    return false;
}`,
    better: `boolean searchMatrixBetter(int[][] m, int target) {
    for (int[] row : m) {
        int lo = 0, hi = row.length - 1;
        while (lo <= hi) {
            int mid = (lo + hi) >>> 1;
            if (row[mid] == target) return true;
            if (row[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return false;
}`,
    optimal: `public boolean searchMatrix(int[][] matrix, int target) {
    int m = matrix.length;
    int n = matrix[0].length;
    int left = 0;
    int right = m * n - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        int midValue = matrix[mid / n][mid % n];
        if (midValue == target) {
            return true;
        } else if (midValue < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return false;
}`,
    bruteTime: "O(n · m)",
    bruteSpace: "O(1)",
    betterTime: "O(n log m)",
    betterSpace: "O(1)",
    optimalTime: "O(log(n · m))",
    optimalSpace: "O(1)",
    relatedPatterns: ["Binary Search"],
  },

  "koko-eating-bananas": {
    pattern: "Binary Search on Answer",
    analogy:
      "Try eating speed k from slow to fast — binary search the smallest k that finishes all piles within h hours.",
    intuition:
      "Monotone feasibility: if speed k works, any k' > k works. Binary search lo..hi on k; check hours with ceiling division.",
    whyTricky: [
      "Hours sum uses (pile + k - 1) / k.",
      "hi can be max pile; lo is 1.",
    ],
    brute: `int minEatingSpeedBrute(int[] piles, int h) {
    int max = 0;
    for (int p : piles) max = Math.max(max, p);
    for (int k = 1; k <= max; k++) {
        long hours = 0;
        for (int p : piles) hours += (p + k - 1) / k;
        if (hours <= h) return k;
    }
    return max;
}`,
    optimal: `public static int minEatingSpeed(int[] piles, int h) {
    int left = 1, right = 1;
    for (int pile : piles) {
        right = Math.max(right, pile);
    }
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (canFinish(piles, mid, h)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
}
private static boolean canFinish(int[] piles, int speed, int h) {
    int hours = 0;
    for (int pile : piles) {
        hours += Math.ceil((double) pile / speed);
    }
    return hours <= h;
}`,
    bruteTime: "O(max · n)",
    bruteSpace: "O(1)",
    optimalTime: "O(n log M)",
    optimalSpace: "O(1)",
    relatedPatterns: ["Binary Search on Answer"],
  },

  "find-minimum-in-rotated-sorted-array": {
    pattern: "Rotated Binary Search",
    analogy:
      "A sorted circle broken at one point — compare mid to the right end to know which half still has the pivot.",
    intuition:
      "If nums[mid] > nums[hi], minimum is right of mid. Else minimum is at mid or left. Shrink until lo == hi.",
    whyTricky: [
      "lo < hi loop, not lo <= hi.",
      "No duplicates in classic version.",
    ],
    brute: `int findMinBrute(int[] nums) {
    int min = nums[0];
    for (int x : nums) min = Math.min(min, x);
    return min;
}`,
    optimal: `public int findMin(int[] nums) {
    int left = 0;
    int right = nums.length -1;
    int ans = nums[0];
    if(nums.length == 1){
        return nums[0];
    }
    while(left<=right){
        if(nums[left] < nums[right]){
            ans = Math.min(ans, nums[left]);
        }
        int mid = (left+right)/2;
        ans = Math.min(ans, nums[mid]);
        if(nums[left] <= nums[mid]){
            left = mid+1;
        }
        else{
            right = mid-1;
        }
    }
    return ans;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(1)",
    optimalTime: "O(log n)",
    optimalSpace: "O(1)",
    relatedPatterns: ["Binary Search", "Rotated Array"],
  },

  "search-in-rotated-sorted-array": {
    pattern: "Rotated Binary Search",
    analogy:
      "One half of the array is always normally sorted — figure out which half holds the target.",
    intuition:
      "At mid, if left half is sorted, check if target lies in [lo, mid); else search right. Mirror when right half is sorted.",
    whyTricky: [
      "nums[lo] <= nums[mid] identifies sorted left half (careful with equals).",
      "Target range checks use inclusive/exclusive bounds correctly.",
    ],
    brute: `int searchBrute(int[] nums, int target) {
    for (int i = 0; i < nums.length; i++) if (nums[i] == target) return i;
    return -1;
}`,
    better: `int searchBetter(int[] nums, int target) {
    int pivot = 0;
    for (int i = 1; i < nums.length; i++) {
        if (nums[i] < nums[i - 1]) { pivot = i; break; }
    }
    if (target >= nums[pivot] && target <= nums[nums.length - 1]) {
        return bin(nums, target, pivot, nums.length - 1);
    }
    return bin(nums, target, 0, pivot - 1);
}
int bin(int[] a, int t, int lo, int hi) {
    while (lo <= hi) {
        int mid = (lo + hi) >>> 1;
        if (a[mid] == t) return mid;
        if (a[mid] < t) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}`,
    optimal: `public int search(int[] nums, int target) {
    int left = 0;
    int right = nums.length - 1;
    while(left <= right){
        int mid = (left+right)/2;
        if(nums[mid] == target){
            return mid;
        }
        if(nums[left] <= nums[mid]){
            if(target < nums[left] || target > nums[mid]){
                left = mid+1;
            }
            else{
                right = mid-1;
            }
        }
        else{
            if(target > nums[right] || target < nums[mid]){
                right = mid-1;
            }
            else{
                left = mid+1;
            }
        }
    }
    return -1;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(1)",
    betterTime: "O(log n)",
    betterSpace: "O(1)",
    optimalTime: "O(log n)",
    optimalSpace: "O(1)",
    relatedPatterns: ["Binary Search", "Rotated Array"],
  },

  "time-based-key-value-store": {
    pattern: "Binary Search",
    analogy:
      "Each key keeps a timeline of (timestamp, value) — binary search the latest stamp at or before your query time.",
    intuition:
      "set appends timestamped values in order. get binary searches for largest timestamp <= query on that key's list.",
    whyTricky: [
      "Timestamps strictly increase per key on set.",
      "Binary search for rightmost <= timestamp (ans = mid when arr[mid] <= t).",
    ],
    brute: `class TimeMapBrute {
    Map<String, TreeMap<Integer, String>> map = new HashMap<>();
    public void set(String key, String value, int timestamp) {
        map.computeIfAbsent(key, k -> new TreeMap<>()).put(timestamp, value);
    }
    public String get(String key, int timestamp) {
        TreeMap<Integer, String> tm = map.get(key);
        if (tm == null) return "";
        return tm.floorEntry(timestamp) == null ? "" : tm.floorEntry(timestamp).getValue();
    }
}`,
    better: `class TimeMapBetter {
    Map<String, List<int[]>> times = new HashMap<>();
    Map<String, List<String>> vals = new HashMap<>();
    public void set(String key, String value, int timestamp) {
        times.computeIfAbsent(key, k -> new ArrayList<>()).add(new int[]{timestamp});
        vals.computeIfAbsent(key, k -> new ArrayList<>()).add(value);
    }
    public String get(String key, int timestamp) {
        List<int[]> arr = times.get(key);
        if (arr == null) return "";
        int lo = 0, hi = arr.size() - 1, ans = -1;
        while (lo <= hi) {
            int mid = (lo + hi) >>> 1;
            if (arr.get(mid)[0] <= timestamp) { ans = mid; lo = mid + 1; }
            else hi = mid - 1;
        }
        return ans == -1 ? "" : vals.get(key).get(ans);
    }
}`,
    optimal: `**************** Java Solution ***********************
class TimeMap {
private Map<String, TreeMap<Integer, String>> map;
    public TimeMap() {
        map = new HashMap<>();
    }
    public void set(String key, String value, int timestamp) {
        map.computeIfAbsent(key, k -> new TreeMap<>()).put(timestamp, value);
    }
    public String get(String key, int timestamp) {
        TreeMap<Integer, String> treeMap = map.get(key);
        if (treeMap == null) {
            return "";
        }
        Map.Entry<Integer, String> entry = treeMap.floorEntry(timestamp);
        return entry == null ? "" : entry.getValue();
    }
}`,
    bruteTime: "O(log n) per get",
    bruteSpace: "O(n)",
    betterTime: "O(log n) per get",
    betterSpace: "O(n)",
    optimalTime: "O(log n) per get",
    optimalSpace: "O(n)",
    relatedPatterns: ["Binary Search", "Design"],
  },

  "median-of-two-sorted-arrays": {
    pattern: "Binary Search on Partition",
    analogy:
      "Cut both arrays so left halves hold the smaller half of all numbers — adjust the cut until left max ≤ right min.",
    intuition:
      "Binary search partition i in shorter array; j = halfLen - i. Check aLeft <= bRight and bLeft <= aRight for valid merge split.",
    whyTricky: [
      "Always binary search on the shorter array.",
      "Sentinel MIN/MAX when partition touches ends.",
    ],
    brute: `double findMedianSortedArraysBrute(int[] a, int[] b) {
    int[] merged = new int[a.length + b.length];
    int i = 0, j = 0, k = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) merged[k++] = a[i++];
        else merged[k++] = b[j++];
    }
    while (i < a.length) merged[k++] = a[i++];
    while (j < b.length) merged[k++] = b[j++];
    int n = merged.length;
    if ((n & 1) == 1) return merged[n / 2];
    return (merged[n / 2 - 1] + merged[n / 2]) / 2.0;
}`,
    better: `double findMedianSortedArraysBetter(int[] a, int[] b) {
    if (a.length > b.length) return findMedianSortedArraysBetter(b, a);
    int total = a.length + b.length;
    int half = total / 2;
    int lo = 0, hi = a.length;
    while (lo <= hi) {
        int i = (lo + hi) >>> 1;
        int j = half - i;
        int aL = i == 0 ? Integer.MIN_VALUE : a[i - 1];
        int aR = i == a.length ? Integer.MAX_VALUE : a[i];
        int bL = j == 0 ? Integer.MIN_VALUE : b[j - 1];
        int bR = j == b.length ? Integer.MAX_VALUE : b[j];
        if (aL <= bR && bL <= aR) {
            if ((total & 1) == 1) return Math.max(aL, bL);
            return (Math.max(aL, bL) + Math.min(aR, bR)) / 2.0;
        }
        if (aL > bR) hi = i - 1;
        else lo = i + 1;
    }
    return 0;
}`,
    optimal: `public double findMedianSortedArrays(int[] nums1, int[] nums2) {
    if(nums1.length > nums2.length){
        return findMedianSortedArrays(nums2, nums1);
    }
    int x = nums1.length; 
    int y = nums2.length;
    int start = 0;
    int end = x;
    while(start<= end){
        int partX = (start+end)/2;
        int partY = (x+y+1)/2-partX;
        int xLeft = partX == 0 ? Integer.MIN_VALUE : nums1[partX-1];
        int xRight = partX == x ? Integer.MAX_VALUE : nums1[partX];
        int yLeft = partY == 0 ? Integer.MIN_VALUE : nums2[partY-1];
        int yRight = partY == y ? Integer.MAX_VALUE : nums2[partY];
        if(xLeft<= yRight && yLeft <= xRight){
            if((x+y)%2 == 0){
                return ((double) Math.max(xLeft,yLeft) + Math.min(xRight,yRight))/2;
            }
            else{
                return Math.max(xLeft, yLeft);
            }
        }
        else if(xLeft>yRight){
            end = partX-1;
        }
        else{
            start = partX+1;
        }
    }
    return 0;
}`,
    bruteTime: "O(m + n)",
    bruteSpace: "O(m + n)",
    betterTime: "O(log(min(m, n)))",
    betterSpace: "O(1)",
    optimalTime: "O(log(min(m, n)))",
    optimalSpace: "O(1)",
    relatedPatterns: ["Binary Search", "Divide and Conquer"],
  },
};
