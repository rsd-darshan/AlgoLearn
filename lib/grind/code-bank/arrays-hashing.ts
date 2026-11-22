import type { CodeBankEntry } from "./types";

export const arraysHashingBank: Record<string, CodeBankEntry> = {
  "contains-duplicate": {
    pattern: "Hash Set",
    analogy:
      "Imagine a classroom roll call. As each student enters, you write their roll number in a notebook. If a number is already there, you have a duplicate.",
    intuition:
      "Return true if any value appears at least twice. You only need yes/no — not which duplicate or how many.",
    optimal: `boolean containsDuplicate(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int x : nums) {
        if (!seen.add(x)) {
            return true;
        }
    }
    return false;
}`,
    brute: `boolean containsDuplicateBrute(int[] nums) {
    for (int i = 0; i < nums.length; i++) {
        for (int j = i + 1; j < nums.length; j++) {
            if (nums[i] == nums[j]) {
                return true;
            }
        }
    }
    return false;
}`,
    better: `boolean containsDuplicateSort(int[] nums) {
    Arrays.sort(nums);
    for (int i = 1; i < nums.length; i++) {
        if (nums[i] == nums[i - 1]) {
            return true;
        }
    }
    return false;
}`,
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    betterTime: "O(n log n)",
    betterSpace: "O(1)",
    optimalDry: [
      { label: "Input: [1, 2, 3, 1]", lines: ["seen = {}"] },
      { label: "x = 1", lines: ["add 1 → true", "seen = {1}"] },
      { label: "x = 2", lines: ["add 2 → true", "seen = {1, 2}"] },
      { label: "x = 3", lines: ["add 3 → true", "seen = {1, 2, 3}"] },
      { label: "x = 1", lines: ["add 1 → false → return true"] },
    ],
    fixTheCode: {
      brokenCode: `boolean containsDuplicate(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int i = 0; i <= nums.length; i++) {
        if (seen.contains(nums[i])) return true;
        seen.add(nums[i]);
    }
    return false;
}`,
      bugs: [
        "Loop uses i <= nums.length — accesses nums[n] out of bounds.",
        "contains then add works but add return check is simpler.",
      ],
      fixedCode: `boolean containsDuplicate(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int x : nums) {
        if (!seen.add(x)) return true;
    }
    return false;
}`,
      debugSteps: [
        "Run with input length 1 — crash shows boundary bug.",
        "Change to i < nums.length or for-each loop.",
        "Re-test with [1,1] and [1,2,3].",
      ],
    },
    masteryQuiz: [
      {
        category: "concept",
        question: "Why does HashSet help?",
        options: ["Sorting", "O(1) average lookup of seen values", "Recursion", "Two pointers"],
        answer: 1,
      },
      {
        category: "complexity",
        question: "Optimal time complexity?",
        options: ["O(1)", "O(n)", "O(n log n)", "O(n²)"],
        answer: 1,
      },
      {
        category: "debug",
        question: "First check when you get index out of bounds?",
        options: ["Hash function", "Loop boundary", "Return type", "Class name"],
        answer: 1,
      },
      {
        category: "optimization",
        question: "What weakness does the sorting approach have?",
        options: ["Uses too much memory", "Mutates order / O(n log n)", "Cannot work", "Needs recursion"],
        answer: 1,
      },
    ],
    takeaways: [
      "Duplicate detection → think set or sort.",
      "HashSet.add return value is a clean duplicate check.",
      "Always mention brute force before optimal in interviews.",
    ],
  },

  "valid-anagram": {
    pattern: "Frequency Count",
    analogy:
      "Two Scrabble racks are anagrams if they have the same tiles — same letters, same counts. Order on the rack does not matter.",
    intuition:
      "Given strings s and t, return true if t is an anagram of s. Only lowercase a-z — a fixed 26-bucket count array works.",
    optimal: `boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] cnt = new int[26];
    for (int i = 0; i < s.length(); i++) {
        cnt[s.charAt(i) - 'a']++;
        cnt[t.charAt(i) - 'a']--;
    }
    for (int c : cnt) {
        if (c != 0) return false;
    }
    return true;
}`,
    brute: `boolean isAnagramSort(String s, String t) {
    if (s.length() != t.length()) return false;
    char[] a = s.toCharArray();
    char[] b = t.toCharArray();
    Arrays.sort(a);
    Arrays.sort(b);
    return Arrays.equals(a, b);
}`,
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
    bruteTime: "O(n log n)",
    bruteSpace: "O(n)",
    optimalDry: [
      { label: "s = \"anagram\", t = \"nagaram\"", lines: ["lengths equal → proceed", "cnt = int[26] all 0"] },
      { label: "i = 0, chars a / n", lines: ["cnt['a'] = 1", "cnt['n'] = -1"] },
      { label: "i = 1, chars n / a", lines: ["cnt['n'] = 0", "cnt['a'] = 0"] },
      { label: "After full pass", lines: ["All 26 buckets return to 0 → return true"] },
    ],
    fixTheCode: {
      brokenCode: `boolean isAnagram(String s, String t) {
    int[] cnt = new int[26];
    for (int i = 0; i < s.length(); i++) {
        cnt[s.charAt(i) - 'a']++;
    }
    for (int i = 0; i < t.length(); i++) {
        cnt[t.charAt(i) - 'a']++;
    }
    for (int c : cnt) if (c != 0) return false;
    return true;
}`,
      bugs: ["Both loops increment — t should decrement counts.", "Missing length check before counting."],
      fixedCode: `boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] cnt = new int[26];
    for (int i = 0; i < s.length(); i++) {
        cnt[s.charAt(i) - 'a']++;
        cnt[t.charAt(i) - 'a']--;
    }
    for (int c : cnt) if (c != 0) return false;
    return true;
}`,
      debugSteps: [
        "Test s=ab t=a → should return false on length.",
        "Test s=ab t=ba → trace cnt after each index.",
        "Fix t loop to use -- instead of ++.",
      ],
    },
    masteryQuiz: [
      {
        category: "concept",
        question: "Anagrams have equal what?",
        options: ["Length only", "Letter frequencies", "First character", "Hash codes always"],
        answer: 1,
      },
      {
        category: "complexity",
        question: "Why is the count-array space O(1)?",
        options: ["No extra memory", "26 fixed buckets", "Recursion depth", "Sort in place"],
        answer: 1,
      },
      {
        category: "dry-run",
        question: "After processing s=\"ab\" t=\"ba\", all cnt values are?",
        options: ["All 1", "All 0", "Mixed", "Undefined"],
        answer: 1,
      },
      {
        category: "debug",
        question: "First early exit before counting?",
        options: ["Empty string", "Length mismatch", "Sort both", "Hash both"],
        answer: 1,
      },
    ],
    takeaways: [
      "Frequency count is the O(n) anagram pattern.",
      "char - 'a' maps lowercase letters to bucket indices.",
      "Always check length before doing any work.",
    ],
  },

  "two-sum": {
    pattern: "Hash Map",
    analogy:
      "You need two receipts that add to exactly $100. For each receipt, ask what partner amount you still need instead of checking every pair.",
    intuition:
      "Return indices i and j where nums[i] + nums[j] == target. Exactly one solution exists — use a map from value to index.",
    optimal: `int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (seen.containsKey(need)) {
            return new int[]{seen.get(need), i};
        }
        seen.put(nums[i], i);
    }
    return new int[]{-1, -1};
}`,
    brute: `int[] twoSumBrute(int[] nums, int target) {
    for (int i = 0; i < nums.length; i++) {
        for (int j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] == target) {
                return new int[]{i, j};
            }
        }
    }
    return new int[]{-1, -1};
}`,
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    optimalDry: [
      { label: "nums = [2,7,11,15], target = 9", lines: ["seen = {}"] },
      { label: "i = 0, x = 2, need = 7", lines: ["7 not in map", "put 2 → 0", "seen = {2:0}"] },
      { label: "i = 1, x = 7, need = 2", lines: ["2 is in map at index 0", "return [0, 1]"] },
      { label: "Why check before put?", lines: ["For [3,3] target 6, put-first would pair index 1 with itself"] },
    ],
    fixTheCode: {
      brokenCode: `int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        seen.put(nums[i], i);
        int need = target - nums[i];
        if (seen.containsKey(need)) return new int[]{seen.get(need), i};
    }
    return new int[]{-1, -1};
}`,
      bugs: ["Inserts before check — same index can match itself on duplicate values."],
      fixedCode: `int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (seen.containsKey(need)) return new int[]{seen.get(need), i};
        seen.put(nums[i], i);
    }
    return new int[]{-1, -1};
}`,
      debugSteps: ["Test [3,3] target 6.", "Trace order of put vs containsKey.", "Check complement before inserting current value."],
    },
    masteryQuiz: [
      {
        category: "concept",
        question: "Complement of 7 when target is 10?",
        options: ["17", "3", "10", "7"],
        answer: 1,
      },
      {
        category: "dry-run",
        question: "Map after i=0 on [2,7,11,15] target 9?",
        options: ["empty", "2→0", "7→1", "9→0"],
        answer: 1,
      },
      {
        category: "complexity",
        question: "Optimal time?",
        options: ["O(n²)", "O(n)", "O(log n)", "O(n log n)"],
        answer: 1,
      },
      {
        category: "debug",
        question: "Why put after containsKey?",
        options: ["Style", "Avoid pairing index with itself", "Faster sort", "Recursion"],
        answer: 1,
      },
    ],
    takeaways: [
      "Complement lookup is the core HashMap pattern.",
      "Check map before inserting the current value.",
      "Brute O(n²) → map O(n) is the standard interview arc.",
    ],
  },

  "group-anagrams": {
    pattern: "Hash Map",
    analogy:
      "Sort each word's letters into a canonical label — words with the same label belong in the same bucket, like grouping Scrabble racks by tile multiset.",
    intuition:
      "Group strings that are anagrams of each other. Use a frequency signature (or sorted form) as the map key.",
    optimal: `public List<List<String>> groupAnagrams(String[] strs) {
    if(strs.length == 0){
        return new ArrayList();
    }
    Map<String, List> ansMap = new HashMap<>();
    int[] count = new int[26];
    for(String s:strs){
        Arrays.fill(count, 0);
        for(char c:s.toCharArray()){
            count[c-'a']++;
        }
        StringBuilder sb = new StringBuilder("");
        for(int i=0; i<26; i++){
            sb.append("#");
            sb.append(count[i]);
        }
        String key = sb.toString();
        if(!ansMap.containsKey(key)){
            ansMap.put(key,new ArrayList());
        }
        ansMap.get(key).add(s);
    }
    return new ArrayList(ansMap.values());
}`,
    brute: `List<List<String>> groupAnagramsBrute(String[] strs) {
    List<List<String>> res = new ArrayList<>();
    boolean[] used = new boolean[strs.length];
    for (int i = 0; i < strs.length; i++) {
        if (used[i]) continue;
        List<String> group = new ArrayList<>();
        group.add(strs[i]);
        used[i] = true;
        for (int j = i + 1; j < strs.length; j++) {
            if (!used[j] && isAnagram(strs[i], strs[j])) {
                group.add(strs[j]);
                used[j] = true;
            }
        }
        res.add(group);
    }
    return res;
}

boolean isAnagram(String a, String b) {
    if (a.length() != b.length()) return false;
    int[] cnt = new int[26];
    for (int i = 0; i < a.length(); i++) {
        cnt[a.charAt(i) - 'a']++;
        cnt[b.charAt(i) - 'a']--;
    }
    for (int c : cnt) if (c != 0) return false;
    return true;
}`,
    better: `List<List<String>> groupAnagramsSortKey(String[] strs) {
    Map<String, List<String>> map = new HashMap<>();
    for (String s : strs) {
        char[] chars = s.toCharArray();
        Arrays.sort(chars);
        String key = new String(chars);
        map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(map.values());
}`,
    optimalTime: "O(n · k)",
    optimalSpace: "O(n · k)",
    bruteTime: "O(n² · k)",
    bruteSpace: "O(n · k)",
    betterTime: "O(n · k log k)",
    betterSpace: "O(n · k)",
    optimalDry: [
      { label: "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]", lines: ["map = {}"] },
      { label: "s = \"eat\"", lines: ["count = [1,0,0,0,1,0,...]", "key = \"[1, 0, 0, 0, 1, ...]\"", "map[key] = [\"eat\"]"] },
      { label: "s = \"tea\"", lines: ["same count key", "map[key] = [\"eat\", \"tea\"]"] },
      { label: "s = \"bat\"", lines: ["different count → new bucket", "map has 3 groups at end"] },
    ],
    fixTheCode: {
      brokenCode: `List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> map = new HashMap<>();
    for (String s : strs) {
        char[] chars = s.toCharArray();
        Arrays.sort(chars);
        String key = s;
        map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(map.values());
}`,
      bugs: ["Uses unsorted s as key — anagrams like \"eat\" and \"tea\" land in different buckets."],
      fixedCode: `List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> map = new HashMap<>();
    for (String s : strs) {
        char[] chars = s.toCharArray();
        Arrays.sort(chars);
        String key = new String(chars);
        map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(map.values());
}`,
      debugSteps: [
        "Test [\"eat\",\"tea\"] — broken code creates two groups.",
        "Confirm key uses sorted chars or frequency signature.",
        "Re-run full example and count groups.",
      ],
    },
    masteryQuiz: [
      {
        category: "concept",
        question: "What makes a valid group key for anagrams?",
        options: ["Original string order", "Same letter frequency", "Same first char", "Same length only"],
        answer: 1,
      },
      {
        category: "complexity",
        question: "Optimal time with n strings of max length k?",
        options: ["O(n²)", "O(n · k)", "O(n log n)", "O(k²)"],
        answer: 1,
      },
      {
        category: "optimization",
        question: "Count key vs sort key — count key avoids?",
        options: ["HashMap", "O(k log k) sort per string", "Extra space", "Grouping"],
        answer: 1,
      },
      {
        category: "dry-run",
        question: "\"eat\" and \"tea\" share the same?",
        options: ["Sorted key", "First letter", "Length only", "Hash code always"],
        answer: 0,
      },
    ],
    takeaways: [
      "Anagram groups share a canonical key — frequency count or sorted string.",
      "computeIfAbsent keeps bucket creation clean.",
      "Brute pairwise compare is O(n²) — map grouping is O(n · k).",
    ],
  },

  "top-k-frequent-elements": {
    pattern: "Bucket / Heap",
    analogy:
      "Count how many times each player scored, then place names into bins labeled by score count. The highest-numbered bins hold the top performers.",
    intuition:
      "Return the k most frequent integers in nums. Count frequencies first, then select k highest counts.",
    optimal: `public int[] topKFrequent(int[] nums, int k) {
    if(k == nums.length){
        return nums;
    }
    Map<Integer, Integer> count = new HashMap<>();
    for(int n:nums){
        count.put(n, count.getOrDefault(n,0) +1);
    }
    Queue<Integer> heap = new PriorityQueue<>(
        (a,b) -> count.get(a)-count.get(b));
    for(int n:count.keySet()){
        heap.add(n);
        if(heap.size() > k){
            heap.poll();
        }
    }
    int[] ans = new int[k];
    for(int i=0; i<k; i++){
        ans[i] = heap.poll();
    }
    return ans;
}`,
    brute: `int[] topKFrequentBrute(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int n : nums) {
        freq.put(n, freq.getOrDefault(n, 0) + 1);
    }
    List<Integer> keys = new ArrayList<>(freq.keySet());
    keys.sort((a, b) -> freq.get(b) - freq.get(a));
    int[] res = new int[k];
    for (int i = 0; i < k; i++) res[i] = keys.get(i);
    return res;
}`,
    better: `int[] topKFrequentHeap(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int n : nums) {
        freq.put(n, freq.getOrDefault(n, 0) + 1);
    }
    PriorityQueue<Integer> minHeap = new PriorityQueue<>(
        (a, b) -> freq.get(a) - freq.get(b)
    );
    for (int n : freq.keySet()) {
        minHeap.offer(n);
        if (minHeap.size() > k) minHeap.poll();
    }
    int[] res = new int[k];
    for (int i = k - 1; i >= 0; i--) res[i] = minHeap.poll();
    return res;
}`,
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
    bruteTime: "O(n log n)",
    bruteSpace: "O(n)",
    betterTime: "O(n log k)",
    betterSpace: "O(n)",
    optimalDry: [
      { label: "nums = [1,1,1,2,2,3], k = 2", lines: ["freq = {1:3, 2:2, 3:1}"] },
      { label: "Build buckets", lines: ["bucket[1] = [3]", "bucket[2] = [2]", "bucket[3] = [1]"] },
      { label: "Scan buckets high → low", lines: ["b=3 → take 1", "res = [1]"] },
      { label: "b = 2", lines: ["take 2", "res = [1,2] → return"] },
    ],
    fixTheCode: {
      brokenCode: `int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int n : nums) freq.put(n, freq.getOrDefault(n, 0) + 1);
    List<Integer>[] buckets = new List[k + 1];
    for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
        int count = e.getValue();
        if (buckets[count] == null) buckets[count] = new ArrayList<>();
        buckets[count].add(e.getKey());
    }
    int[] res = new int[k];
    int idx = 0;
    for (int b = buckets.length - 1; b >= 0; b--) {
        for (int n : buckets[b]) res[idx++] = n;
    }
    return res;
}`,
      bugs: [
        "Bucket array size k+1 — frequency can be up to n, causing index out of bounds.",
        "Inner loop may null-pointer if bucket is empty.",
      ],
      fixedCode: `int[] topKFrequent(int[] nums, int k) {
    Map<Integer, Integer> freq = new HashMap<>();
    for (int n : nums) freq.put(n, freq.getOrDefault(n, 0) + 1);
    List<Integer>[] buckets = new List[nums.length + 1];
    for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
        int count = e.getValue();
        if (buckets[count] == null) buckets[count] = new ArrayList<>();
        buckets[count].add(e.getKey());
    }
    int[] res = new int[k];
    int idx = 0;
    for (int b = buckets.length - 1; b >= 0 && idx < k; b--) {
        if (buckets[b] == null) continue;
        for (int n : buckets[b]) {
            res[idx++] = n;
            if (idx == k) return res;
        }
    }
    return res;
}`,
      debugSteps: [
        "Use input where one value appears n times.",
        "Size buckets as nums.length + 1.",
        "Guard null buckets and stop after collecting k elements.",
      ],
    },
    masteryQuiz: [
      {
        category: "concept",
        question: "Bucket index represents?",
        options: ["Value itself", "Frequency count", "Original index", "Hash code"],
        answer: 1,
      },
      {
        category: "complexity",
        question: "Why is bucket sort O(n) here?",
        options: ["No loops", "Max frequency ≤ n", "Heap is O(n)", "Map is O(1)"],
        answer: 1,
      },
      {
        category: "optimization",
        question: "Min-heap of size k runs in?",
        options: ["O(n log n)", "O(n log k)", "O(k²)", "O(1)"],
        answer: 1,
      },
      {
        category: "dry-run",
        question: "For [1,1,2], which value goes in bucket[2]?",
        options: ["2", "1", "Both", "Neither"],
        answer: 1,
      },
    ],
    takeaways: [
      "Frequency map + bucket array gives O(n) when max freq ≤ n.",
      "Min-heap of size k is the O(n log k) alternative.",
      "Scan buckets from highest count downward to collect top k.",
    ],
  },

  "product-of-array-except-self": {
    pattern: "Prefix Product",
    analogy:
      "Each shelf shows the product of every other item's price tag — multiply everything to the left and right without ever dividing by the item on that shelf.",
    intuition:
      "Return an array where output[i] is the product of all nums except nums[i]. No division allowed; use prefix and suffix products.",
    optimal: `public int[] productExceptSelf(int[] nums) {
    int [] result = new int[nums.length];
    Arrays.fill(result, 1);
    int preFix = 1; 
    for(int i=0; i<nums.length; i++){
        result[i] = preFix;
        preFix = preFix * nums[i];
    }
    int postFix = 1;
    for(int i=nums.length - 1; i>=0; i--){
        result[i] = postFix * result[i];
        postFix = postFix * nums[i];
    }
    return result;
}`,
    brute: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] result = new int[n];
        for (int i = 0; i < n; i++) {
            int prod = 1;
            for (int j = 0; j < n; j++) {
                if (j != i) prod *= nums[j];
            }
            result[i] = prod;
        }
        return result;
    }
}`,
    better: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] prefix = new int[n];
        int[] suffix = new int[n];
        int[] result = new int[n];
        prefix[0] = 1;
        for (int i = 1; i < n; i++) prefix[i] = prefix[i - 1] * nums[i - 1];
        suffix[n - 1] = 1;
        for (int i = n - 2; i >= 0; i--) suffix[i] = suffix[i + 1] * nums[i + 1];
        for (int i = 0; i < n; i++) result[i] = prefix[i] * suffix[i];
        return result;
    }
}`,
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    betterTime: "O(n)",
    betterSpace: "O(n)",
    optimalDry: [
      { label: "nums = [1, 2, 3, 4]", lines: ["Left pass builds prefix products in res"] },
      { label: "After left pass", lines: ["res = [1, 1, 2, 6]"] },
      { label: "i = 3, suffix = 1", lines: ["res[3] = 6 * 1 = 6", "suffix = 4"] },
      { label: "i = 0, suffix = 24", lines: ["res[0] = 1 * 24 = 24", "final = [24, 12, 8, 6]"] },
    ],
    fixTheCode: {
      brokenCode: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        int[] result = new int[n];
        for (int i = 0; i < n; i++) {
            int prod = 1;
            for (int j = 0; j < n; j++) {
                prod *= nums[j];
            }
            result[i] = prod / nums[i];
        }
        return result;
    }
}`,
      bugs: ["Uses division — forbidden when zeros exist.", "Inner loop multiplies all elements including i."],
      fixedCode: `class Solution {
    public int[] productExceptSelf(int[] nums) {
        int[] result = new int[nums.length];
        int prefix = 1;
        for (int i = 0; i < nums.length; i++) {
            result[i] = prefix;
            prefix = prefix * nums[i];
        }
        int postfix = 1;
        for (int i = nums.length - 1; i >= 0; i--) {
            result[i] = postfix * result[i];
            postfix = postfix * nums[i];
        }
        return result;
    }
}`,
      debugSteps: [
        "Test [0, 1] — division version breaks on zero.",
        "Build left products in res first.",
        "Multiply by running suffix on right-to-left pass.",
      ],
    },
    masteryQuiz: [
      {
        category: "concept",
        question: "Output[i] equals?",
        options: ["nums[i] squared", "Product of all except nums[i]", "Sum except i", "Max except i"],
        answer: 1,
      },
      {
        category: "complexity",
        question: "Optimal extra space (excluding output)?",
        options: ["O(n²)", "O(n)", "O(1)", "O(log n)"],
        answer: 2,
      },
      {
        category: "debug",
        question: "Why avoid division?",
        options: ["Slow", "Fails with zeros / constraint", "Not Java", "Overflow only"],
        answer: 1,
      },
      {
        category: "dry-run",
        question: "After left pass on [2,3,4], res is?",
        options: ["[1,2,6,24]", "[2,3,4,1]", "[1,2,6,24] prefix only", "[6,6,6,6]"],
        answer: 0,
      },
    ],
    takeaways: [
      "Prefix × suffix products replace division.",
      "One output array can store left products, then absorb right products.",
      "Two-pass O(n) time, O(1) extra space is the interview target.",
    ],
  },

  "valid-sudoku": {
    pattern: "Hash Set",
    analogy:
      "Sudoku is a 9×9 grid puzzle divided into nine 3×3 boxes. The rule is simple: every row, every column, and every 3×3 box must contain each digit 1–9 exactly once — no repeats anywhere. Think of 9 dinner tables arranged 3×3; each table, each row of tables, and each column of tables must seat exactly one guest numbered 1–9. This problem does NOT ask you to solve the puzzle. It asks: do the numbers already on the board break any rule? Empty cells (shown as '.') are perfectly fine — only filled cells can create violations.",
    intuition:
      "Given a 9×9 char[][] board partially filled with '1'–'9' and '.', return true if the board is currently valid. A board is valid when: (1) no digit appears twice in the same row, (2) no digit appears twice in the same column, and (3) no digit appears twice in the same 3×3 box. You are not asked whether the puzzle has a solution — only whether the current state violates none of the three constraints. Every filled cell belongs to exactly one row, one column, and one box — so each filled cell triggers three checks.",
    whyTricky: [
      "Most beginners check rows and columns but forget the nine 3×3 box constraint entirely — the problem says 'valid' only when all three hold.",
      "The box index formula (r/3)*3 + (c/3) is non-obvious. Integer division is the key: rows 0–2 all give r/3=0, rows 3–5 give r/3=1, rows 6–8 give r/3=2. Writing r+c, r*c, or r*3+c by mistake will quietly pass most test cases but fail on diagonally-placed duplicates.",
      "You are validating, not solving. Empty cells '.' are always legal and must be skipped — never include them in any check.",
      "The board is a fixed 9×9 grid (always 81 cells). Both time and space are technically O(1) even though the code has nested loops — confusing until you realize 'n' never grows.",
    ],
    hiddenClues: [
      "27 independent groups: 9 rows + 9 columns + 9 boxes. Every filled cell belongs to exactly 3 groups — one of each type.",
      "HashSet.add() returns false when the element already exists. One call does both the duplicate check AND the insert — no need for containsKey first.",
      "Box ID for any cell (r, c): integer-divide both coordinates by 3, then combine — gives a flat index 0–8 covering all nine boxes.",
    ],
    optimal: `public boolean isValidSudoku(char[][] board) {
    int N = 9;

    HashSet<Character>[] rows = new HashSet[N];
    HashSet<Character>[] cols = new HashSet[N];
    HashSet<Character>[] boxes = new HashSet[N];
    for (int r = 0; r < N; r++) {
        rows[r] = new HashSet<Character>();
        cols[r] = new HashSet<Character>();
        boxes[r] = new HashSet<Character>();
    }

    for (int r = 0; r < N; r++) {
        for (int c = 0; c < N; c++) {
            char val = board[r][c];

            if (val == '.') {
                continue;
            }

            // Check the row
            if (rows[r].contains(val)) {
                return false;
            }
            rows[r].add(val);

            // Check the column
            if (cols[c].contains(val)) {
                return false;
            }
            cols[c].add(val);

            // Check the box
            int idx = (r / 3) * 3 + c / 3;
            if (boxes[idx].contains(val)) {
                return false;
            }
            boxes[idx].add(val);
        }
    }
    return true;
}`,
    brute: `public boolean isValidSudoku(char[][] board) {
    for (int r = 0; r < 9; r++) {
        for (int c = 0; c < 9; c++) {
            char ch = board[r][c];
            if (ch == '.') continue;
            board[r][c] = '.';
            if (!isValidPlacement(board, r, c, ch)) return false;
            board[r][c] = ch;
        }
    }
    return true;
}

private boolean isValidPlacement(char[][] board, int row, int col, char ch) {
    for (int c = 0; c < 9; c++) if (board[row][c] == ch) return false;
    for (int r = 0; r < 9; r++) if (board[r][col] == ch) return false;
    int br = (row / 3) * 3, bc = (col / 3) * 3;
    for (int r = br; r < br + 3; r++) {
        for (int c = bc; c < bc + 3; c++) {
            if (board[r][c] == ch) return false;
        }
    }
    return true;
}`,
    better: `public boolean isValidSudoku(char[][] board) {
    int N = 9;

    Set<Character>[] rows = new Set[N];
    Set<Character>[] cols = new Set[N];
    Set<Character>[] boxes = new Set[N];
    for (int i = 0; i < N; i++) {
        rows[i] = new HashSet<>();
        cols[i] = new HashSet<>();
        boxes[i] = new HashSet<>();
    }

    for (int r = 0; r < N; r++) {
        for (int c = 0; c < N; c++) {
            char val = board[r][c];
            if (val == '.') continue;

            int box = (r / 3) * 3 + (c / 3);

            if (rows[r].contains(val) || cols[c].contains(val) || boxes[box].contains(val)) {
                return false;
            }

            rows[r].add(val);
            cols[c].add(val);
            boxes[box].add(val);
        }
    }
    return true;
}`,
    optimalTime: "O(1)",
    optimalSpace: "O(1)",
    bruteTime: "O(1)",
    bruteSpace: "O(1)",
    betterTime: "O(1)",
    betterSpace: "O(1)",
    bruteExtra: {
      intuition:
        "For each filled cell, temporarily erase it and scan its entire row, column, and 3×3 box for the same digit. If any scan finds a match, the board is invalid. This is exactly how you'd check a Sudoku by hand.",
      whyBeginners:
        "It mirrors manual checking: look at a digit, ask 'does this appear anywhere else in my row, column, or box?' No data structures needed — just careful scanning.",
      theory:
        "Three independent linear scans per cell. The board is erased at (r,c) before scanning so the cell doesn't match itself. Box scan starts from the top-left corner of the 3×3 region.",
      logicSteps: [
        "For each cell (r, c): if the cell is '.', skip it entirely",
        "Save the digit ch = board[r][c], then set board[r][c] = '.' (erase temporarily)",
        "Scan all 9 cells in row r — if any equals ch, return false",
        "Scan all 9 cells in column c — if any equals ch, return false",
        "Compute box origin: boxRow = (row/3)*3, boxCol = (col/3)*3",
        "Scan all 9 cells in that 3×3 region — if any equals ch, return false",
        "Restore board[r][c] = ch and move to the next cell",
      ],
      codeAnnotations: [
        { line: "board[r][c] = '.'", why: "Erase before scanning so the digit at (r,c) doesn't match itself in the loops below — without this, every filled cell would appear to be a duplicate." },
        { line: "isValidPlacement(board, r, c, ch)", why: "Three sub-scans: one across row r, one down col c, one within the 3×3 box containing (r,c)." },
        { line: "int br = (row/3)*3, bc = (col/3)*3", why: "Integer division finds which box the cell is in (0,1,2), then multiply by 3 to get the top-left pixel coordinate. Row 7 → 7/3=2 → 2×3=6, so the box starts at row 6." },
        { line: "board[r][c] = ch", why: "Restore the cell after the check — never permanently mutate the board inside a validation function." },
      ],
      weaknesses: [
        "Every filled cell triggers 3 linear scans (row + col + box). For a fixed 9×9 board this is still O(1), but the code is verbose and error-prone.",
        "The temporary erase + restore pattern is easy to forget, causing every cell to be flagged as a duplicate of itself.",
      ],
      mistakes: [
        { bug: "Forgetting to erase board[r][c] before calling isValidPlacement", why: "The helper scans the board including (r,c) itself — the digit at (r,c) always matches ch, making every valid cell look invalid." },
        { bug: "Forgetting to restore board[r][c] after the check", why: "Subsequent cells in the same row/col/box now see '.' instead of the original digit — the board is permanently corrupted." },
        { bug: "Box corner: using row/3 and col/3 without multiplying by 3", why: "row/3 gives 0, 1, or 2 — the box group, not the pixel row. You need (row/3)*3 to get the actual starting row index 0, 3, or 6." },
      ],
      quiz: {
        question: "Why is board[r][c] set to '.' before calling isValidPlacement?",
        options: [
          "It speeds up the loop",
          "Otherwise the cell matches itself — every digit looks duplicated",
          "Java requires it for char arrays",
          "The helper only accepts '.' as valid input",
        ],
        answer: 1,
        hint: "What would isValidPlacement find at position (r,c) if we didn't erase it first?",
      },
    },
    bruteDry: [
      { label: "Cell (0,0)='5' — check row 0", lines: ["Erase: board[0][0]='.'", "Scan row 0: ['.','3','.','.','7','.','.','.','.']. No '5' found.", "Row check passes."] },
      { label: "Cell (0,0)='5' — check col 0 and box 0", lines: ["Scan col 0: ['.','6','.','8','4','7','.','.','.']. No '5' found.", "Box origin: (0/3)*3=0, (0/3)*3=0 → top-left (0,0). Scan 3×3: ['.',3,'.','6','.','.','.',9,8]. No '5'.", "All pass! Restore board[0][0]='5'."] },
      { label: "Invalid: two '5's in same row", lines: ["Suppose row 0 = ['5','3','.','.',  '5','.','.','.','.'  ].", "Processing cell (0,4)='5': erase → board[0][4]='.'.", "Scan row 0: ['5','3','.','.','.','.','.','.','.'] → finds '5' at (0,0)!", "Return false immediately."] },
    ],
    betterExtra: {
      intuition:
        "Create 27 HashSets before scanning — one for each of the 9 rows, 9 columns, and 9 boxes. During a single pass, try adding each digit to all three of its groups. HashSet.add() returns false if the element already existed — that's your duplicate signal.",
      whyBeginners:
        "The brute force re-scans the entire row/column/box for every cell. Sets flip this: store digits as you go, and O(1) membership check replaces O(9) scanning. After seeing brute force feel slow to write, reach for a set.",
      theory:
        "rows[r], cols[c], boxes[b] each hold digits seen so far in that group. Box index b = (r/3)*3 + (c/3) collapses 2D box coordinates into a flat 0–8 integer. The three add() calls together enforce all constraints.",
      logicSteps: [
        "Initialize 27 sets: Set<Character>[] rows, cols, boxes — 9 each",
        "For each cell (r, c): if '.' skip it",
        "Compute box index: box = (r/3)*3 + (c/3)",
        "rows[r].add(ch) — returns false if ch already seen in row r",
        "cols[c].add(ch) — returns false if ch already seen in col c",
        "boxes[box].add(ch) — returns false if ch already seen in that box",
        "If any add() returns false, immediately return false",
      ],
      codeAnnotations: [
        { line: "int box = (r/3)*3 + (c/3)", why: "The board has a 3×3 grid of boxes. Integer division maps rows 0–2→0, 3–5→1, 6–8→2. Multiply by 3 and add the column group to get a flat 0–8 index. Cell (5,7): 5/3=1, 7/3=2 → box 5." },
        { line: "!rows[r].add(ch) || !cols[c].add(ch) || !boxes[box].add(ch)", why: "add() both inserts AND checks in one call. The short-circuit || means: if any one group already contains ch, skip the remaining adds and return false." },
      ],
      weaknesses: [
        "27 Set objects to allocate and initialize — more setup code than the optimal approach.",
        "Uses slightly more memory than the single-set approach (though still O(1) for fixed board).",
      ],
      mistakes: [
        { bug: "box = r*3 + c or r+c instead of (r/3)*3 + (c/3)", why: "Cells (3,0) and (4,1) are in the same 3×3 box (box 3) but r*3+c gives 9 and 13 — completely wrong, different. Integer division is the key." },
        { bug: "Forgetting to initialize each set: rows[i] = new HashSet<>()", why: "Java initializes arrays of objects to null — calling rows[r].add() without initialization causes NullPointerException." },
      ],
      quiz: {
        question: "What is the box index for cell (5, 7)?",
        options: ["box 5", "box 7", "box 8", "box 12"],
        answer: 0,
        hint: "r/3 = 5/3 = 1, c/3 = 7/3 = 2. Box = 1*3 + 2 = ?",
      },
    },
    betterDry: [
      { label: "Box index mapping reference", lines: ["(r/3)*3+(c/3) → box#", "Rows 0-2 + Cols 0-2 → box 0 (top-left)", "Rows 0-2 + Cols 3-5 → box 1 (top-center)", "Rows 0-2 + Cols 6-8 → box 2 (top-right)", "Rows 3-5 + Cols 0-2 → box 3 (mid-left)", "Rows 6-8 + Cols 6-8 → box 8 (bottom-right)"] },
      { label: "Cell (0,0)='5'", lines: ["box=(0/3)*3+(0/3)=0", "rows[0].add('5') → true (first time)", "cols[0].add('5') → true", "boxes[0].add('5') → true", "All pass, continue."] },
      { label: "Cell (3,0)='8' — different row, same col 0", lines: ["box=(3/3)*3+(0/3)=3", "rows[3].add('8') → true", "cols[0].add('8') → true (col 0 only had '5' so far)", "boxes[3].add('8') → true", "All pass."] },
      { label: "Invalid: two '5's in col 0", lines: ["Say cell (6,0)='5'", "rows[6].add('5') → true", "cols[0].add('5') → false! Col 0 already has '5' from cell (0,0)", "Return false immediately."] },
    ],
    optimalExtra: {
      intuition:
        "Instead of 27 separate sets, encode each constraint as a unique string key and add it to ONE set. The key 'row2|5' means digit 5 has been seen in row 2. If seen.add() returns false on any key, a duplicate exists. Three string keys per cell — one for its row, one for its column, one for its box.",
      whyBeginners:
        "The aha moment: all 27 constraints are structurally identical — 'check if a digit is new to its group.' Encoding (groupType + groupIndex + digit) as a string key lets one HashSet handle all constraints. Fewer objects, same logic.",
      theory:
        "String encoding maps (constraintType, groupIndex, digit) → unique key. seen.add() does atomic check-and-insert in O(1). The prefix ('row'/'col'/'box') prevents collisions: 'row05' (digit 5 in row 0) is distinct from 'col05' (digit 5 in col 0).",
      logicSteps: [
        "Initialize one Set<String> seen = new HashSet<>()",
        "For each cell (r, c): if '.', skip",
        "Build rowKey = 'row' + r + ch  (e.g., 'row25' = digit 5 in row 2)",
        "Build colKey = 'col' + c + ch  (e.g., 'col75' = digit 5 in col 7)",
        "Build boxKey = 'box' + (r/3) + (c/3) + ch  (e.g., 'box125' = digit 5 in box row 1, box col 2)",
        "seen.add(rowKey): false means digit already in that row → return false",
        "seen.add(colKey): false means digit already in that column → return false",
        "seen.add(boxKey): false means digit already in that 3×3 box → return false",
      ],
      codeAnnotations: [
        { line: '"row" + r + ch', why: "Three-part key: 'row' fixes the constraint type, r identifies which row, ch is the digit. 'row05' and 'col05' are different strings — no collision between row and column constraints for the same digit." },
        { line: '"box" + (r / 3) + (c / 3) + ch', why: "r/3 gives box-row (0,1,2); c/3 gives box-col (0,1,2). Concatenating them makes 'box01' for the top-right box group. Adding ch gives the full key 'box015' — digit 5 in box (0,1)." },
        { line: "!seen.add(rowKey) || !seen.add(colKey) || !seen.add(boxKey)", why: "Short-circuit OR: the first false immediately returns without checking the remaining keys. add() inserts into the set and returns true on success, false if already present." },
      ],
      weaknesses: [
        "String concatenation creates new String objects per cell — still O(1) on a fixed board but slightly higher constant than using integer arrays.",
        "The string key format must be carefully designed to avoid collisions (e.g., 'box19' could ambiguously mean box(1,9) or box(19) — the r/3 and c/3 approach avoids this since both are 0–2).",
      ],
      mistakes: [
        { bug: "'box' + r + c + ch instead of 'box' + (r/3) + (c/3) + ch", why: "Cell (0,0) and cell (1,1) are both in box 0, but 'box005' ≠ 'box115'. They get different keys and the duplicate is missed. Integer-divided coordinates (0–2 each) must be used." },
        { bug: "Using && instead of || in the condition", why: "With &&, all three keys must fail for the function to return false. A row violation alone would be missed if the column and box keys happen to be new." },
      ],
      quiz: {
        question: "For cell (3, 6) with digit '9', what is the correct boxKey?",
        options: ["'box369'", "'box129'", "'box399'", "'box039'"],
        answer: 1,
        hint: "r/3 = 3/3 = 1, c/3 = 6/3 = 2. Key = 'box' + 1 + 2 + '9'",
      },
      pausePrompt:
        "Before reading the code: why do the string prefixes 'row', 'col', 'box' matter? What goes wrong if you drop them and just use r + ch, c + ch, and (r/3)+(c/3)+ch?",
    },
    optimalDry: [
      { label: "Cell (0,0)='5'", lines: ["rowKey='row05', colKey='col05', boxKey='box005'", "All three keys new → add all, seen now has 3 entries", "Continue to next cell."] },
      { label: "Cell (0,1)='3'", lines: ["rowKey='row03', colKey='col13', boxKey='box003'", "(r/3=0, c/3=0) → same box 00 as (0,0)", "All three new → add all, continue."] },
      { label: "Cell (0,4)='7'", lines: ["rowKey='row07', colKey='col47', boxKey='box017'", "(r/3=0, c/3=1) → box 01 (top-center)", "All three new → add all, continue."] },
      { label: "Invalid — digit '5' appears twice in row 0", lines: ["Say cell (0,7)='5' on a bad board.", "rowKey='row05' → seen.add returns false! Row 0 already has '5'.", "Short-circuit: immediately return false."] },
      { label: "Invalid — digit '5' appears twice in same box", lines: ["Say cell (1,1)='5' when (0,0)='5' already processed.", "rowKey='row15' → new (different row) → add OK", "colKey='col15' → new (different col) → add OK", "boxKey='box005' → false! Box (0,0) already has '5'.", "Return false."] },
    ],
    fixTheCode: {
      brokenCode: `public boolean isValidSudoku(char[][] board) {
    int N = 9;
    HashSet<Character>[] rows = new HashSet[N];
    HashSet<Character>[] cols = new HashSet[N];
    HashSet<Character>[] boxes = new HashSet[N];
    for (int r = 0; r < N; r++) {
        rows[r] = new HashSet<Character>();
        cols[r] = new HashSet<Character>();
        boxes[r] = new HashSet<Character>();
    }
    for (int r = 0; r < N; r++) {
        for (int c = 0; c < N; c++) {
            char val = board[r][c];
            if (val == '.') continue;
            if (rows[r].contains(val)) return false;
            rows[r].add(val);
            if (cols[c].contains(val)) return false;
            cols[c].add(val);
            int idx = r / 3 + c / 3;  // BUG: wrong box index formula
            if (boxes[idx].contains(val)) return false;
            boxes[idx].add(val);
        }
    }
    return true;
}`,
      bugs: [
        "Box index formula is wrong: `r / 3 + c / 3` instead of `(r / 3) * 3 + c / 3`. The multiplication by 3 groups rows into tiers (0–2 → 0, 3–5 → 1, 6–8 → 2) — without it, cells from different boxes get the same index.",
      ],
      fixedCode: `public boolean isValidSudoku(char[][] board) {
    int N = 9;
    HashSet<Character>[] rows = new HashSet[N];
    HashSet<Character>[] cols = new HashSet[N];
    HashSet<Character>[] boxes = new HashSet[N];
    for (int r = 0; r < N; r++) {
        rows[r] = new HashSet<Character>();
        cols[r] = new HashSet<Character>();
        boxes[r] = new HashSet<Character>();
    }
    for (int r = 0; r < N; r++) {
        for (int c = 0; c < N; c++) {
            char val = board[r][c];
            if (val == '.') continue;
            if (rows[r].contains(val)) return false;
            rows[r].add(val);
            if (cols[c].contains(val)) return false;
            cols[c].add(val);
            int idx = (r / 3) * 3 + c / 3;  // correct
            if (boxes[idx].contains(val)) return false;
            boxes[idx].add(val);
        }
    }
    return true;
}`,
      debugSteps: [
        "Place digit '5' at (0,0) and '5' at (3,0). These are in different rows/cols but share the same top-left box.",
        "With the bug: idx for (0,0) = 0/3 + 0/3 = 0, idx for (3,0) = 3/3 + 0/3 = 1 → different boxes, so the duplicate is missed.",
        "With the fix: idx for (0,0) = (0/3)*3 + 0/3 = 0, idx for (3,0) = (3/3)*3 + 0/3 = 3 → still different boxes — now try (0,0) and (1,1): fix gives (0/3)*3+(1/3)=0 for both. Duplicate caught.",
      ],
    },
    masteryQuiz: [
      {
        category: "concept",
        question: "A board has '5' at (0,0) and '5' at (3,0). Which constraint is violated?",
        options: ["Row constraint (same row)", "Column constraint (same column)", "Box constraint (same 3×3 box)", "No constraint — they are in different rows"],
        answer: 1,
        hint: "Both cells are in column 0. Check: are they in the same row? Same box?",
      },
      {
        category: "dry-run",
        question: "After processing cell (2,6) with digit '7', what is the boxKey added to seen?",
        options: ["'box267'", "'box027'", "'box127'", "'box207'"],
        answer: 1,
        hint: "r/3 = 2/3 = 0 (integer division), c/3 = 6/3 = 2. Key = 'box' + 0 + 2 + '7'",
      },
      {
        category: "concept",
        question: "Why are empty cells '.' always skipped?",
        options: [
          "They slow down the set lookup",
          "An empty cell has no digit — it cannot create a duplicate",
          "Java char comparison fails for '.'",
          "The problem only gives non-empty boards",
        ],
        answer: 1,
        hint: "Validation only cares about digits that break the rules — a missing digit can't duplicate anything.",
      },
      {
        category: "complexity",
        question: "Why is time complexity O(1) even though there are two nested loops?",
        options: [
          "HashSet operations are O(1)",
          "The board is always 9×9 — the size never grows with input",
          "The loops only run 3 times each",
          "Java JIT optimizes away the loops",
        ],
        answer: 1,
        hint: "Big-O measures growth with input size n. What is 'n' here?",
      },
      {
        category: "debug",
        question: "Using boxKey = 'box' + r + c + '5': cells (0,0) and (1,1) both have digit 5 (same box). Is the bug caught?",
        options: [
          "Yes — both produce the same key",
          "No — they produce 'box005' and 'box115', different keys",
          "Yes — row check catches it first",
          "No — the set silently drops duplicates",
        ],
        answer: 1,
        hint: "Compute the boxKey for each cell using the buggy formula and compare.",
      },
      {
        category: "optimization",
        question: "The better approach uses 27 sets; the optimal uses 1. What is the main advantage of 1 set?",
        options: [
          "Faster Big-O time complexity",
          "Less object allocation; all 27 constraints encoded as string keys in one structure",
          "Avoids integer division entirely",
          "Reduces space from O(n) to O(1)",
        ],
        answer: 1,
        hint: "Both are O(1) for a fixed board. Think about lines of code and number of objects created.",
      },
    ],
    takeaways: [
      "Every filled cell belongs to exactly 3 groups: one row, one column, one box — all three must be checked.",
      "Box index formula: (r/3)*3 + c/3. Integer division groups rows 0–2 → 0, 3–5 → 1, 6–8 → 2. The *3 is the most commonly forgotten part.",
      "Use HashSet<Character>[] — one HashSet per row, one per column, one per box (27 total). rows[r].contains(val) before rows[r].add(val) is the explicit, readable pattern.",
      "The board is always 9×9 (81 cells) — both time and space are O(1) even with nested loops.",
      "You are validating, not solving. Empty cells '.' are always legal — skip them with continue.",
    ],
    visualSummary:
      "Brute (per-cell scan with erase+restore) → Better (explicit row/col/box check with .contains()) → Optimal (same three HashSets, cleaner with explicit contains+add). The box index formula (r/3)*3 + c/3 is the key insight.",
    timedPrompt:
      "Solve Valid Sudoku in 25 minutes. Start by drawing a 9×9 grid and labeling the 9 boxes 0–8. Verbalize the three constraints, code the brute isValidPlacement helper first, then evolve to the single-set approach. Focus on getting the box key formula exactly right.",
    relatedPatterns: ["Hash Set", "Arrays & Hashing", "Contains Duplicate", "Encode and Decode Strings"],
    optimalSteps: [
      {
        title: "Initialise one HashSet<String> to track all three constraint groups",
        lines: ["Set<String> seen = new HashSet<>();"],
      },
      {
        title: "Iterate every cell on the 9×9 board",
        lines: ["for (int r = 0; r < 9; r++)", "    for (int c = 0; c < 9; c++)"],
      },
      {
        title: "Read the current cell value",
        lines: ["char ch = board[r][c];"],
      },
      {
        title: "If the cell is '.' → skip it immediately",
        lines: ["if (ch == '.') continue;"],
      },
      {
        title: "Build three unique string keys for row, column, and box",
        lines: [
          'String rowKey = "row" + r + ch;',
          'String colKey = "col" + c + ch;',
          'String boxKey = "box" + (r/3) + (c/3) + ch;',
          "// Box formula: integer-divide both coords by 3",
          "// rows 0-2 → r/3 = 0,  rows 3-5 → 1,  rows 6-8 → 2",
        ],
      },
      {
        title: "Try to add each key — if any add() returns false, a duplicate exists → return false",
        lines: [
          "if (!seen.add(rowKey)  // duplicate in this row",
          " || !seen.add(colKey)  // duplicate in this col",
          " || !seen.add(boxKey)) // duplicate in this box",
          "    return false;",
          "// Set.add() returns false when element already present",
        ],
      },
      {
        title: "After all 81 cells pass → return true",
        lines: ["return true;"],
      },
    ],
  },

  "encode-and-decode-strings": {
    pattern: "String Encoding",
    analogy:
      "Ship a bundle of packages by writing each package's length, a delimiter, then the contents — the decoder reads length first so contents can include any characters.",
    intuition:
      "Design encode/decode so any list of strings round-trips correctly, even when strings contain delimiters or digits.",

    // ── Beginner overview fields ──────────────────────────────────────────
    realWorldAnalogy:
      "Think of shipping boxes with a label on each one that says how big it is. When the truck arrives, the receiver reads the label first to know exactly how many items to pull out — they never need to guess where one box ends and the next begins. Length-prefix encoding works the same way: stamp the size before the content.",

    examples: [
      {
        input:  'strs = ["neet","code"]',
        output: '"4#neet4#code"',
        explanation: "Each word is prefixed with its length and a '#'. The decoder reads '4', skips '#', takes 4 chars → 'neet', then repeats.",
      },
      {
        input:  'strs = ["we","say",":","yes"]',
        output: '"2#we3#say1#:3#yes"',
        explanation: "':' is just a 1-char string. Length-prefix handles it fine — no special casing needed.",
      },
      {
        input:  'strs = [""]',
        output: '"0#"',
        explanation: "An empty string is valid. Length 0 means the decoder reads 0 chars and correctly gets ''.",
      },
    ],

    constraints: [
      "0 <= strs.length <= 200",
      "0 <= strs[i].length <= 200",
      "strs[i] contains any possible characters, including special characters",
    ],

    whyTricky: [
      "You can pick any delimiter — until you realise the strings themselves can contain that delimiter, breaking your split.",
      "Beginners forget that an empty string is a valid input that still needs to round-trip correctly.",
      "The decode loop uses two pointers (i and j) — it looks like extra complexity but it's the only way to locate multi-digit lengths.",
    ],

    hiddenClues: [
      "'Contains any possible characters' is the key constraint — it rules out every simple delimiter approach.",
      "You need to encode the length, not just the content, so the decoder never needs to search for a boundary.",
      "The '#' separates length digits from the payload, not one string from the next — that's what makes multi-char strings safe.",
    ],

    interviewerFocus: [
      "Can you explain why a simple delimiter (comma, space) fails? The interviewer wants to hear 'strings can contain the delimiter'.",
      "Do you handle the empty string '' and the empty list [] correctly?",
      "Can you trace through a decode step-by-step — what exactly do i and j represent at each moment?",
      "Do you use Integer.parseInt for multi-digit lengths, not just s.charAt(i) - '0'?",
    ],

    commonMisunderstandings: [
      "Using a single delimiter (e.g., comma join) and assuming strings won't contain it — they can contain anything.",
      "Reading length as a single character ('0' - '0') — fails immediately for strings of length 10 or more.",
      "Confusing what '#' separates: it separates the length NUMBER from the payload, not strings from each other.",
    ],

    edgeCases: [
      "Empty string '' — must encode as '0#' and decode back to ''.",
      "String containing '#' or digits — length-prefix handles this transparently since we read by count, not by scanning for a symbol.",
      "Empty list [] — encode returns '' and decode returns an empty list.",
      "String of length ≥ 10 — length is multi-digit; single-char parsing will corrupt the output.",
    ],

    whyBruteFirst: `Starting with comma-join forces you to confront the exact flaw: when a string contains a comma, split(',') returns wrong results. Once you see that flaw, the insight 'I need to know each string's length before reading it' becomes obvious — that's the entire motivation for length-prefix encoding. You arrive at the optimal solution naturally rather than memorising it.`,

    hiddenObservations: [
      "The encoder loop is trivial — append length, '#', then the string.",
      "All the complexity lives in the decoder — you scan for '#' to find where the length ends, then jump exactly len chars.",
      "Once you encode the length, '#' only needs to mark the end of that length number — it never appears in the payload parsing logic.",
    ],

    // ── Approach-level improvements ───────────────────────────────────────
    bruteExtra: {
      intuition: "Join all strings with a comma. Dead simple — until you try it on ['a,b', 'c'] and get back three strings instead of two.",
      whyBeginners: "Every beginner thinks of join/split first. That's good — it reveals the core problem immediately.",
      theory: "String.join(',') collapses the list into one string. Split(',') tries to reverse it. The flaw: your delimiter must never appear in the content, but the problem says strings can contain any character.",
      logicSteps: [
        "Join strs with a chosen delimiter (e.g., comma).",
        "To decode, split the encoded string on that delimiter.",
        "Test with ['a,b', 'c'] — encode gives 'a,b,c', decode gives ['a', 'b', 'c']. Wrong.",
        "Conclude: any fixed delimiter can be defeated by string content.",
      ],
    },

    betterExtra: {
      intuition: "Prefix each string with its length so the decoder always knows exactly how many characters to read — no delimiter scanning required.",
      whyBeginners: "Once you see that any delimiter can appear in the content, the natural next question is: what if I just tell the decoder how long each string is? That's the whole idea.",
      theory: "Format each string as '{length}#{content}'. The decoder reads digits until '#', parses the integer, then extracts exactly that many characters. '#' only marks the end of the length field.",
      logicSteps: [
        "Encode: for each string s, append s.length() + '#' + s to a StringBuilder.",
        "Decode: start at i = 0. Let j scan right until s.charAt(j) == '#'.",
        "Parse Integer.parseInt(s.substring(i, j)) to get len.",
        "Set i = j + 1 (skip '#'), extract s.substring(i, i + len), advance i += len.",
        "Repeat until i reaches the end of the string.",
      ],
    },

    optimalExtra: {
      intuition: "Use a non-printable Unicode character (char 257) as the separator — it's almost never present in real strings. For the empty list, return char(258) as a unique sentinel so the decoder can distinguish 'empty list' from 'list with one empty string'.",
      whyBeginners: "After length-prefix, this is the approach most contest solutions use — it's compact and the split/join code is trivial.",
      theory: "char(257) (Unicode Latin Extended-A) is above the ASCII range and rarely appears in practical input. The -1 argument to split() ensures trailing empty strings are preserved. char(258) as the empty-list sentinel avoids ambiguity with split returning [''] for an empty string.",
      logicSteps: [
        "If strs is empty, return Character.toString((char) 258) — a sentinel that decode recognises.",
        "Otherwise join all strings with char(257) as separator.",
        "Decode: if the encoded string equals char(258), return an empty list.",
        "Otherwise split on char(257) with -1 limit to preserve trailing empty strings.",
      ],
      algorithmSteps: [
        {
          step: 1,
          title: "Understand why any delimiter fails",
          why: "The problem says strings can contain 'any possible characters'. So comma, pipe, newline — all can appear in the content. You cannot split on them safely.",
          hint: "Try encoding ['a,b', 'c'] with comma-join. What does the decode produce?",
          code: `// This breaks when strings contain commas
String broken = String.join(",", strs);
// ["a,b","c"] → "a,b,c" → decode gives ["a","b","c"] — wrong`,
        },
        {
          step: 2,
          title: "The key insight: encode the length",
          why: "If you stamp the length of each string before the string itself, the decoder never needs a special boundary character — it just reads exactly that many chars.",
          hint: "What if you wrote '4#neet' instead of just 'neet'? How would the decoder know to read 4 chars?",
          code: `// Format: {length}#{content}
// ["neet","code"] → "4#neet4#code"
// Decoder reads '4', skips '#', takes 4 chars → "neet"`,
        },
        {
          step: 3,
          title: "Write the encoder",
          why: "Append length + '#' + string for every element. That's all the encoder does.",
          hint: "StringBuilder is more efficient than String concatenation in a loop.",
          code: `String encode(List<String> strs) {
    StringBuilder sb = new StringBuilder();
    for (String s : strs) {
        sb.append(s.length()).append('#').append(s);
    }
    return sb.toString();
}`,
        },
        {
          step: 4,
          title: "Write the decoder with two pointers",
          why: "i marks the start of each length field. j scans right to find the '#'. Then we extract exactly len characters starting at j+1.",
          hint: "After extracting a string, where should i move? To i + len — past the content you just read.",
          code: `List<String> decode(String s) {
    List<String> res = new ArrayList<>();
    int i = 0;
    while (i < s.length()) {
        int j = i;
        while (s.charAt(j) != '#') j++;   // find end of length field
        int len = Integer.parseInt(s.substring(i, j));
        i = j + 1;                          // skip '#'
        res.add(s.substring(i, i + len));   // extract exactly len chars
        i += len;                           // advance past this string
    }
    return res;
}`,
        },
      ],
    },
    optimal: `public String encode(List<String> strs) {
    if (strs.size() == 0) {
        return Character.toString((char) 258);
    }
    String separator = Character.toString((char) 257);
    StringBuilder sb = new StringBuilder();
    for (String s : strs) {
        sb.append(s);
        sb.append(separator);
    }
    sb.deleteCharAt(sb.length() - 1);
    return sb.toString();
}

public List<String> decode(String s) {
    if (s.equals(Character.toString((char) 258))) {
        return new ArrayList<>();
    }
    String separator = Character.toString((char) 257);
    return Arrays.asList(s.split(separator, -1));
}`,
    better: `public String encode(List<String> strs) {
    StringBuilder sb = new StringBuilder();
    for (String s : strs) {
        sb.append(s.length()).append('#').append(s);
    }
    return sb.toString();
}

public List<String> decode(String s) {
    List<String> res = new ArrayList<>();
    int i = 0;
    while (i < s.length()) {
        int j = i;
        while (s.charAt(j) != '#') j++;
        int len = Integer.parseInt(s.substring(i, j));
        i = j + 1;
        res.add(s.substring(i, i + len));
        i += len;
    }
    return res;
}`,
    brute: `public String encode(List<String> strs) {
    return String.join(",", strs);
}

public List<String> decode(String s) {
    return Arrays.asList(s.split(","));
}`,
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    betterTime: "O(n)",
    betterSpace: "O(n)",
    optimalDry: [
      { label: "Encode [\"neet\",\"code\"]", lines: ["sep = char(257)", "Result: \"neet\" + sep + \"code\""] },
      { label: "Decode", lines: ["split on char(257) with -1", "Returns [\"neet\", \"code\"]"] },
      { label: "Encode []", lines: ["strs.size() == 0", "Return char(258) sentinel"] },
      { label: "Decode char(258)", lines: ["Recognise sentinel", "Return empty ArrayList"] },
    ],
    fixTheCode: {
      brokenCode: `public List<String> decode(String s) {
    // Bug: uses split limit of 0 (drops trailing empty strings)
    String separator = Character.toString((char) 257);
    return Arrays.asList(s.split(separator));
}`,
      bugs: [
        "split(separator) without -1 limit silently drops trailing empty strings — [\"a\", \"\"] decodes back as [\"a\"].",
      ],
      fixedCode: `public List<String> decode(String s) {
    if (s.equals(Character.toString((char) 258))) {
        return new ArrayList<>();
    }
    String separator = Character.toString((char) 257);
    return Arrays.asList(s.split(separator, -1));
}`,
      debugSteps: [
        "Test encode([\"a\", \"\"]) then decode the result — broken code loses the trailing empty string.",
        "Add -1 as the second argument to split() to preserve trailing empty tokens.",
        "Also add the char(258) sentinel check for the empty list case.",
      ],
    },
    masteryQuiz: [
      {
        category: "concept",
        question: "Why not join with comma only?",
        options: ["Commas are faster", "Strings may contain commas", "HashMap needed", "Recursion"],
        answer: 1,
      },
      {
        category: "dry-run",
        question: "What does encode([]) return?",
        options: ["\"\"", "char(257)", "char(258)", "null"],
        answer: 2,
      },
      {
        category: "debug",
        question: "Decoder finds string length by?",
        options: ["Split on space", "Digits before '#'", "Fixed width", "Random"],
        answer: 1,
      },
      {
        category: "complexity",
        question: "Total encode+decode time for total chars n?",
        options: ["O(n²)", "O(n)", "O(log n)", "O(1)"],
        answer: 1,
      },
    ],
    takeaways: [
      "Length-prefix encoding handles arbitrary string content.",
      "Use '#' delimiter between length and payload.",
      "Parse length with Integer.parseInt, not single char minus '0'.",
    ],
    optimalSteps: [
      {
        title: "Handle the empty list — return a unique sentinel char(258)",
        lines: [
          "if (strs.size() == 0) {",
          "    return Character.toString((char) 258);",
          "}",
          "// char(258) is never a valid join result, so decode can detect it",
        ],
      },
      {
        title: "Define the separator as char(257) — a non-printable Unicode character",
        lines: [
          'String separator = Character.toString((char) 257);',
          "// Above ASCII range, rarely present in real strings",
        ],
      },
      {
        title: "Append each string followed by the separator",
        lines: [
          "for (String s : strs) {",
          "    sb.append(s);",
          "    sb.append(separator);",
          "}",
        ],
      },
      {
        title: "Remove the trailing separator (last char in the builder)",
        lines: ["sb.deleteCharAt(sb.length() - 1);", "return sb.toString();"],
      },
      {
        title: "Decode — check for the empty-list sentinel first",
        lines: [
          "if (s.equals(Character.toString((char) 258))) {",
          "    return new ArrayList<>();",
          "}",
        ],
      },
      {
        title: "Split on char(257) with limit -1 to preserve trailing empty strings",
        lines: [
          "return Arrays.asList(s.split(separator, -1));",
          "// -1 keeps trailing empty strings e.g. ['a', '']",
        ],
      },
    ],
  },

  "longest-consecutive-sequence": {
    pattern: "Hash Set",
    analogy:
      "Drop all numbers in a set, then only start counting a streak when the previous number is missing — like finding chain starts without re-walking entire chains.",
    intuition:
      "Return length of the longest consecutive elements sequence. Order in the array does not matter; sequence means +1 steps.",
    optimal: `public int longestConsecutive(int[] nums) {
    if(nums.length ==0){
        return 0;
    }
    HashSet<Integer> numSet = new HashSet<>();
    for(int i=0; i<nums.length; i++){
        numSet.add(nums[i]);
    }
    int longestSub = 1;
    for(int num:numSet){
        if(numSet.contains(num-1)){
            continue;
        }
        else{
            int currentNum = num;
            int currentSub = 1;
            while(numSet.contains(currentNum+1)){
                currentNum++;
                currentSub++;
            }
            longestSub = Math.max(longestSub, currentSub);
        }
    }
    return longestSub;
}`,
    brute: `int longestConsecutiveBrute(int[] nums) {
    int best = 0;
    Set<Integer> set = new HashSet<>();
    for (int n : nums) set.add(n);
    for (int n : set) {
        int len = 0;
        int cur = n;
        while (set.contains(cur)) {
            len++;
            cur++;
        }
        best = Math.max(best, len);
    }
    return best;
}`,
    better: `int longestConsecutiveSort(int[] nums) {
    if (nums.length == 0) return 0;
    Arrays.sort(nums);
    int best = 1, cur = 1;
    for (int i = 1; i < nums.length; i++) {
        if (nums[i] == nums[i - 1]) continue;
        if (nums[i] == nums[i - 1] + 1) cur++;
        else cur = 1;
        best = Math.max(best, cur);
    }
    return best;
}`,
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
    bruteTime: "O(n²)",
    bruteSpace: "O(n)",
    betterTime: "O(n log n)",
    betterSpace: "O(1)",
    optimalDry: [
      { label: "nums = [100, 4, 200, 1, 3, 2]", lines: ["set = {100,4,200,1,3,2}"] },
      { label: "n = 100", lines: ["99 in set → skip (not a start)"] },
      { label: "n = 4", lines: ["3 in set → skip"] },
      { label: "n = 1", lines: ["0 not in set → start streak", "1,2,3,4 → len 4", "best = 4"] },
    ],
    fixTheCode: {
      brokenCode: `int longestConsecutive(int[] nums) {
    Set<Integer> set = new HashSet<>();
    for (int n : nums) set.add(n);
    int best = 0;
    for (int n : nums) {
        int len = 1;
        while (set.contains(n + len)) len++;
        best = Math.max(best, len);
    }
    return best;
}`,
      bugs: [
        "Iterates nums array — duplicates restart the same streak many times.",
        "Never skips non-start elements → approaches O(n²).",
      ],
      fixedCode: `int longestConsecutive(int[] nums) {
    Set<Integer> set = new HashSet<>();
    for (int n : nums) set.add(n);
    int best = 0;
    for (int n : set) {
        if (set.contains(n - 1)) continue;
        int len = 1;
        while (set.contains(n + len)) len++;
        best = Math.max(best, len);
    }
    return best;
}`,
      debugSteps: [
        "Trace [1,2,0,1] — broken code recounts from duplicate 1.",
        "Iterate the set, not the raw array.",
        "Only expand when n-1 is absent.",
      ],
    },
    masteryQuiz: [
      {
        category: "concept",
        question: "When do you start counting a streak?",
        options: ["Every element", "Only when n-1 missing", "After sort", "Smallest n"],
        answer: 1,
      },
      {
        category: "complexity",
        question: "Why is optimal O(n)?",
        options: ["Sort once", "Each number visited constant times", "Binary search", "Two pointers"],
        answer: 1,
      },
      {
        category: "optimization",
        question: "Sort approach time?",
        options: ["O(n)", "O(n log n)", "O(n²)", "O(1)"],
        answer: 1,
      },
      {
        category: "dry-run",
        question: "Longest streak in [1,2,0,1]?",
        options: ["2", "3", "4", "1"],
        answer: 1,
      },
    ],
    takeaways: [
      "HashSet gives O(1) contains checks for neighbors.",
      "Only start a streak at sequence beginnings (no n-1).",
      "Sort works but O(n log n) — set + smart starts is O(n).",
    ],
  },
};
