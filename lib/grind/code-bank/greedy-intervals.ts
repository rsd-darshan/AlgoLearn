import type { CodeBankEntry } from "./types";

export const greedyIntervalsBank: Record<string, CodeBankEntry> = {
  "maximum-subarray": {
    brute: `int maxSubArrayBrute(int[] nums) {
    int best = Integer.MIN_VALUE;
    for (int i = 0; i < nums.length; i++) {
        int sum = 0;
        for (int j = i; j < nums.length; j++) {
            sum += nums[j];
            best = Math.max(best, sum);
        }
    }
    return best;
}`,
    optimal: `public int maxSubArray(int[] nums) {
    int currentSum = 0;
    int maxNum = nums[0];
    for(int i=0; i<nums.length; i++){
        if(currentSum < 0){
            currentSum = 0;
        }
        currentSum = currentSum+nums[i];
        maxNum = Math.max(maxNum, currentSum);
    }
    return maxNum;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "jump-game": {
    brute: `boolean canJumpBrute(int[] nums) {
    return dfs(nums, 0);
}
boolean dfs(int[] nums, int i) {
    if (i == nums.length - 1) return true;
    for (int step = 1; step <= nums[i]; step++) {
        if (i + step < nums.length && dfs(nums, i + step)) return true;
    }
    return false;
}`,
    optimal: `public boolean canJump(int[] nums) {
    int finall = nums.length - 1;
    for(int i=nums.length-2; i>=0; i--){
        if(i+nums[i] >= finall){
            finall=i;
        }
    }
    if(finall == 0){
        return true;
    }
    return false;
}`,
    bruteTime: "O(n · max jump)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "jump-game-ii": {
    brute: `int jumpBrute(int[] nums) {
    int n = nums.length;
    int[] dp = new int[n];
    Arrays.fill(dp, Integer.MAX_VALUE);
    dp[0] = 0;
    for (int i = 0; i < n; i++) {
        if (dp[i] == Integer.MAX_VALUE) continue;
        for (int step = 1; step <= nums[i]; step++) {
            if (i + step < n) dp[i + step] = Math.min(dp[i + step], dp[i] + 1);
        }
    }
    return dp[n - 1];
}`,
    optimal: `public int jump(int[] nums) {
    int jump=0, currMax = 0, currEnd = 0;
    for(int i=0; i<nums.length-1; i++){
        currMax = Math.max(currMax, i+nums[i]);
        if(i == currEnd){
            jump++;
            currEnd = currMax;
        }
    }
    return jump;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "gas-station": {
    brute: `int canCompleteCircuitBrute(int[] gas, int[] cost) {
    int n = gas.length;
    for (int start = 0; start < n; start++) {
        int tank = 0;
        for (int i = 0; i < n; i++) {
            int idx = (start + i) % n;
            tank += gas[idx] - cost[idx];
            if (tank < 0) break;
        }
        if (tank >= 0) return start;
    }
    return -1;
}`,
    optimal: `public int canCompleteCircuit(int[] gas, int[] cost) {
    int totalGas = 0;
    int totalCost = 0;
    int tank = 0;
    int startIndex = 0;
    for (int i = 0; i < gas.length; i++) {
        totalGas += gas[i];
        totalCost += cost[i];
        tank += gas[i] - cost[i];
        if (tank < 0) {
            startIndex = i + 1;
            tank = 0;
        }
    }
    if (totalGas < totalCost) {
        return -1;
    }
    return startIndex;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "hand-of-straights": {
    brute: `boolean isNStraightHandBrute(int[] hand, int groupSize) {
    if (hand.length % groupSize != 0) return false;
    Arrays.sort(hand);
    List<Integer> list = new ArrayList<>();
    for (int x : hand) list.add(x);
    while (!list.isEmpty()) {
        int start = list.get(0);
        for (int v = start; v < start + groupSize; v++) {
            int idx = list.indexOf(v);
            if (idx == -1) return false;
            list.remove(idx);
        }
    }
    return true;
}`,
    optimal: `public boolean isNStraightHand(int[] hand, int groupSize) {
    if (hand.length % groupSize != 0) return false; 
    TreeMap<Integer, Integer> cardCounts = new TreeMap<>();
    for (int card : hand) {
        cardCounts.put(card, cardCounts.getOrDefault(card, 0) + 1);
    }
    while (!cardCounts.isEmpty()) {
        int first = cardCounts.firstKey(); 
        for (int i = 0; i < groupSize; i++) {
            int currentCard = first + i;
            if (!cardCounts.containsKey(currentCard)) {
                return false; 
            }
            int count = cardCounts.get(currentCard);
            if (count == 1) {
                cardCounts.remove(currentCard);
            } else {
                cardCounts.put(currentCard, count - 1);
            }
        }
    }
    return true;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(n)",
    optimalTime: "O(n log n)",
    optimalSpace: "O(n)",
  },

  "merge-triplets-to-form-target-triplet": {
    brute: `boolean mergeTripletsBrute(int[][] triplets, int[] target) {
    return dfs(triplets, 0, new int[3], target);
}
boolean dfs(int[][] t, int i, int[] cur, int[] target) {
    if (cur[0] > target[0] || cur[1] > target[1] || cur[2] > target[2]) return false;
    if (cur[0] == target[0] && cur[1] == target[1] && cur[2] == target[2]) return true;
    if (i == t.length) return false;
    int[] next = cur.clone();
    for (int j = 0; j < 3; j++) next[j] = Math.max(next[j], t[i][j]);
    return dfs(t, i + 1, cur, target) || dfs(t, i + 1, next, target);
}`,
    optimal: `public boolean mergeTriplets(int[][] triplets, int[] target) {
    int[] maxValues = new int[3];
    for (int[] triplet : triplets) {
        if (triplet[0] <= target[0] && triplet[1] <= target[1] && triplet[2] <= target[2]) {
            maxValues[0] = Math.max(maxValues[0], triplet[0]);
            maxValues[1] = Math.max(maxValues[1], triplet[1]);
            maxValues[2] = Math.max(maxValues[2], triplet[2]);
        }
    }
    return maxValues[0] == target[0] && maxValues[1] == target[1] && maxValues[2] == target[2];
}`,
    bruteTime: "O(2^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "partition-labels": {
    brute: `List<Integer> partitionLabelsBrute(String s) {
    List<Integer> ans = new ArrayList<>();
    int start = 0;
    while (start < s.length()) {
        int end = start;
        for (int i = start; i <= end; i++) {
            for (int j = 0; j < s.length(); j++) {
                if (s.charAt(j) == s.charAt(i)) end = Math.max(end, j);
            }
        }
        ans.add(end - start + 1);
        start = end + 1;
    }
    return ans;
}`,
    optimal: `public List<Integer> partitionLabels(String s) {
    int[] lastOccurrence = new int[26]; 
    for (int i = 0; i < s.length(); i++) {
        lastOccurrence[s.charAt(i) - 'a'] = i;
    }
    List<Integer> result = new ArrayList<>();
    int partitionEnd = 0;
    int partitionStart = 0;
    for (int i = 0; i < s.length(); i++) {
        partitionEnd = Math.max(partitionEnd, lastOccurrence[s.charAt(i) - 'a']);
        if (i == partitionEnd) {
            result.add(partitionEnd - partitionStart + 1);
            partitionStart = i + 1; 
        }
    }
    return result;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "valid-parenthesis-string": {
    brute: `boolean checkValidStringBrute(String s) {
    return dfs(s, 0, 0);
}
boolean dfs(String s, int i, int open) {
    if (open < 0) return false;
    if (i == s.length()) return open == 0;
    char c = s.charAt(i);
    if (c == '(') return dfs(s, i + 1, open + 1);
    if (c == ')') return dfs(s, i + 1, open - 1);
    return dfs(s, i + 1, open + 1) || dfs(s, i + 1, open - 1) || dfs(s, i + 1, open);
}`,
    optimal: `public boolean checkValidString(String s) {
    int minOpen = 0;  
    int maxOpen = 0;  
    for (char c : s.toCharArray()) {
        if (c == '(') {
            minOpen++;
            maxOpen++;
        } else if (c == ')') {
            minOpen--;
            maxOpen--;
        } else {
            minOpen--;  
            maxOpen++;  
        }
        if (maxOpen < 0) {
            return false;
        }
        minOpen = Math.max(minOpen, 0);
    }
    return minOpen == 0;
}`,
    bruteTime: "O(3^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "insert-interval": {
    brute: `int[][] insertBrute(int[][] intervals, int[] newInterval) {
    List<int[]> all = new ArrayList<>(Arrays.asList(intervals));
    all.add(newInterval);
    int[][] merged = merge(all.toArray(new int[0][]));
    return merged;
}
int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
    List<int[]> ans = new ArrayList<>();
    int[] curr = intervals[0].clone();
    for (int i = 1; i < intervals.length; i++) {
        if (intervals[i][0] <= curr[1]) curr[1] = Math.max(curr[1], intervals[i][1]);
        else { ans.add(curr); curr = intervals[i].clone(); }
    }
    ans.add(curr);
    return ans.toArray(new int[0][]);
}`,
    optimal: `public int[][] insert(int[][] intervals, int[] newInterval) {
    int newStart = newInterval[0];
    int newEnd = newInterval[1];
    int left = 0;
    int right = intervals.length;
    LinkedList<int[]> output = new LinkedList<int[]>();
    while(left<right && newStart>intervals[left][0]){
        output.add(intervals[left]);
        left++;
    }
    int[] interval = new int[2];
    if(output.isEmpty() || output.getLast()[1] < newStart){
        output.add(newInterval);
    }
    else{
        interval = output.removeLast();
        interval[1] = Math.max(interval[1],newEnd);
        output.add(interval);
    }
    while(left < right){
        interval = intervals[left];
        left++;
        int start = interval[0], end=interval[1];
        if(output.getLast()[1] < start){
            output.add(interval);
        }
        else{
            interval = output.removeLast();
            interval[1] = Math.max(interval[1],end);
            output.add(interval);
        }
    }
    return output.toArray(new int[output.size()][2]);
}`,
    bruteTime: "O(n log n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
  },

  "merge-intervals": {
    brute: `int[][] mergeBrute(int[][] intervals) {
    List<int[]> merged = new ArrayList<>();
    boolean[] used = new boolean[intervals.length];
    for (int i = 0; i < intervals.length; i++) {
        if (used[i]) continue;
        int[] curr = intervals[i].clone();
        used[i] = true;
        boolean changed = true;
        while (changed) {
            changed = false;
            for (int j = 0; j < intervals.length; j++) {
                if (used[j]) continue;
                if (intervals[j][0] <= curr[1] && intervals[j][1] >= curr[0]) {
                    curr[0] = Math.min(curr[0], intervals[j][0]);
                    curr[1] = Math.max(curr[1], intervals[j][1]);
                    used[j] = true;
                    changed = true;
                }
            }
        }
        merged.add(curr);
    }
    return merged.toArray(new int[0][]);
}`,
    optimal: `public int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a,b) -> Integer.compare(a[0], b[0]));
    LinkedList<int[]> ans = new LinkedList<>();
    for(int[] interval:intervals){
        if(ans.isEmpty() || ans.getLast()[1] < interval[0]){
            ans.add(interval);
        }
        else{
            ans.getLast()[1] = Math.max(ans.getLast()[1], interval[1]);
        }
    }
    return ans.toArray(new int[ans.size()][]);
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(n)",
    optimalTime: "O(n log n)",
    optimalSpace: "O(n)",
  },

  "non-overlapping-intervals": {
    brute: `int eraseOverlapIntervalsBrute(int[][] intervals) {
    int n = intervals.length, best = 0;
    for (int mask = 0; mask < (1 << n); mask++) {
        List<int[]> kept = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if ((mask & (1 << i)) != 0) kept.add(intervals[i]);
        }
        if (noOverlap(kept)) best = Math.max(best, kept.size());
    }
    return n - best;
}
boolean noOverlap(List<int[]> ivs) {
    for (int i = 0; i < ivs.size(); i++) {
        for (int j = i + 1; j < ivs.size(); j++) {
            if (ivs.get(i)[0] < ivs.get(j)[1] && ivs.get(j)[0] < ivs.get(i)[1]) return false;
        }
    }
    return true;
}`,
    optimal: `public int eraseOverlapIntervals(int[][] intervals) {
  if(intervals.length == 0){
      return 0;
  }
  Arrays.sort(intervals,(a,b) -> Integer.compare(a[0],b[0]));
  int prev = 0; 
  int count = 0;
  for(int i=1;i< intervals.length; i++){
      if(intervals[prev][1] > intervals[i][0]){
          if(intervals[prev][1] > intervals[i][1]){
              prev = i;
          }
          count++;
      }
      else{
          prev = i;
      }
  }
  return count;
}`,
    bruteTime: "O(2^n · n²)",
    bruteSpace: "O(n)",
    optimalTime: "O(n log n)",
    optimalSpace: "O(1)",
  },

  "meeting-rooms": {
    brute: `boolean canAttendMeetingsBrute(int[][] intervals) {
    for (int i = 0; i < intervals.length; i++) {
        for (int j = i + 1; j < intervals.length; j++) {
            if (intervals[i][0] < intervals[j][1] && intervals[j][0] < intervals[i][1]) {
                return false;
            }
        }
    }
    return true;
}`,
    optimal: `public boolean canAttendMeetings(int[][] intervals) {
    Arrays.sort(intervals,(a,b) -> Integer.compare(a[0],b[0]));
    for(int i=0; i<intervals.length-1; i++){
        if(intervals[i][1]>intervals[i+1][0]){
            return false;
        }
    }
    return true;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    optimalTime: "O(n log n)",
    optimalSpace: "O(1)",
  },

  "meeting-rooms-ii": {
    brute: `int minMeetingRoomsBrute(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);
    List<int[]> rooms = new ArrayList<>();
    for (int[] iv : intervals) {
        boolean placed = false;
        for (int[] room : rooms) {
            if (room[1] <= iv[0]) {
                room[0] = iv[0];
                room[1] = iv[1];
                placed = true;
                break;
            }
        }
        if (!placed) rooms.add(new int[]{iv[0], iv[1]});
    }
    return rooms.size();
}`,
    optimal: `public int minMeetingRooms(int[][] intervals) {
    if(intervals.length == 0){
        return 0;
    }
    int[] start= new int[intervals.length];
    int[] end = new int[intervals.length];
    for(int i=0; i<intervals.length;i++){
        start[i] = intervals[i][0];
        end[i] = intervals[i][1];
    }
    Arrays.sort(start);
    Arrays.sort(end);
    int startptr = 0;
    int endptr = 0;
    int result = 0;
    while(startptr< start.length){
        if(start[startptr] >= end[endptr]){
            result--;
            endptr++;
        }
        result++;
        startptr++;
    }
    return result;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(n)",
    optimalTime: "O(n log n)",
    optimalSpace: "O(n)",
  },
};
