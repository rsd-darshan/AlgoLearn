import type { CodeBankEntry } from "./types";

export const dp1dBank: Record<string, CodeBankEntry> = {
  "climbing-stairs": {
    brute: `int climbStairsBrute(int n) {
    if (n <= 1) return 1;
    return climbStairsBrute(n - 1) + climbStairsBrute(n - 2);
}`,
    optimal: `public int climbStairs(int n) {
    if(n==1){
        return 1;
    }
    int one = 1;
    int two = 2;
    for (int i=3; i<=n; i++){
        int steps = one + two;
        one = two;
        two = steps;
    }
    return two;
}`,
    bruteTime: "O(2^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "min-cost-climbing-stairs": {
    brute: `int minCostClimbingStairsBrute(int[] cost) {
    return Math.min(dfs(cost, 0), dfs(cost, 1));
}
int dfs(int[] cost, int i) {
    if (i >= cost.length) return 0;
    return cost[i] + Math.min(dfs(cost, i + 1), dfs(cost, i + 2));
}`,
    optimal: `public static int minCostClimbingStairs(int[] cost) {
    if (cost.length == 1) return cost[0];
    if (cost.length == 2) return Math.min(cost[0], cost[1]);
    int first = cost[0];
    int second = cost[1];
    for (int i = 2; i < cost.length; i++) {
        int current = Math.min(first, second) + cost[i];
        first = second;
        second = current;
    }
    return Math.min(first, second);
}`,
    bruteTime: "O(2^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "house-robber": {
    brute: `int robBrute(int[] nums) {
    return robFrom(nums, 0);
}
int robFrom(int[] nums, int i) {
    if (i >= nums.length) return 0;
    return Math.max(nums[i] + robFrom(nums, i + 2), robFrom(nums, i + 1));
}`,
    optimal: `public int rob(int[] nums) {
    int rob1 = 0;
    int rob2 = 0;
    int max = 0;
    for(int i=0; i<nums.length; i++){
        max = Math.max(rob1+nums[i], rob2);
        rob1 = rob2;
        rob2 = max;
    }
    return max;
}`,
    bruteTime: "O(2^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "house-robber-ii": {
    brute: `int robBrute(int[] nums) {
    if (nums.length == 1) return nums[0];
    int best = 0;
    for (int skip = 0; skip <= 1; skip++) {
        int sum = 0;
        for (int i = skip; i < nums.length; i += 2) sum += nums[i];
        best = Math.max(best, sum);
    }
    return best;
}`,
    optimal: `public int rob(int[] nums) {
    int rob1 = 0;
    int rob2 = 0;
    int max1 = nums[0];
    int max2 = 0;
    for(int i=0; i<nums.length-1; i++){
        max1= Math.max(rob1+nums[i], rob2);
        rob1= rob2;
        rob2= max1;
    }
    rob1=0;
    rob2=0;
    for(int i=1; i<nums.length; i++){
        max2= Math.max(rob1+nums[i], rob2);
        rob1= rob2;
        rob2= max2;
    }
    return Math.max(max1, max2);
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(1)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "longest-palindromic-substring": {
    brute: `String longestPalindromeBrute(String s) {
    int bestStart = 0, bestLen = 1;
    for (int i = 0; i < s.length(); i++) {
        for (int j = i; j < s.length(); j++) {
            if (isPal(s, i, j) && j - i + 1 > bestLen) {
                bestStart = i;
                bestLen = j - i + 1;
            }
        }
    }
    return s.substring(bestStart, bestStart + bestLen);
}
boolean isPal(String s, int l, int r) {
    while (l < r) {
        if (s.charAt(l++) != s.charAt(r--)) return false;
    }
    return true;
}`,
    optimal: `public String longestPalindrome(String s) {
    if(s == null || s.length() < 1){
        return "";
    }
    int left = 0; int right = 0;
    for(int i=0; i<s.length(); i++){
        int len1 = checkPalindrome(s, i, i);
        int len2 = checkPalindrome(s, i, i+1);
        int len = Math.max(len1, len2);
        if(len > right - left){
            left = i-(len - 1)/2;
            right = i + len/2;
        }
    }
    return s.substring(left,right+1);
}
public int checkPalindrome(String s, int left, int right){
    int L = left, R = right;
    while(L >=0 && R<s.length() && s.charAt(L) == s.charAt(R)){
        L--;
        R++;
    }
    return R-L-1;
}`,
    bruteTime: "O(n³)",
    bruteSpace: "O(1)",
    optimalTime: "O(n²)",
    optimalSpace: "O(1)",
  },

  "palindromic-substrings": {
    brute: `int countSubstringsBrute(String s) {
    int count = 0;
    for (int i = 0; i < s.length(); i++) {
        for (int j = i; j < s.length(); j++) {
            if (isPal(s, i, j)) count++;
        }
    }
    return count;
}
boolean isPal(String s, int l, int r) {
    while (l < r) {
        if (s.charAt(l++) != s.charAt(r--)) return false;
    }
    return true;
}`,
    optimal: `public int countSubstrings(String s) {
    int count = 0;
    for (int center = 0; center < 2 * s.length() - 1; center++) {
        int left  = center / 2;
        int right = left + center % 2;
        while (left >= 0 && right < s.length() && s.charAt(left) == s.charAt(right)) {
            count++;
            left--;
            right++;
        }
    }
    return count;
}`,
    bruteTime: "O(n³)",
    bruteSpace: "O(1)",
    optimalTime: "O(n²)",
    optimalSpace: "O(1)",
  },

  "decode-ways": {
    brute: `int numDecodingsBrute(String s) {
    return dfs(s, 0);
}
int dfs(String s, int i) {
    if (i == s.length()) return 1;
    if (s.charAt(i) == '0') return 0;
    int ways = dfs(s, i + 1);
    if (i + 1 < s.length()) {
        int two = Integer.parseInt(s.substring(i, i + 2));
        if (two >= 10 && two <= 26) ways += dfs(s, i + 2);
    }
    return ways;
}`,
    optimal: `public int numDecodings(String s) {
    if (s.charAt(0) == '0'){
        return 0;
    }
    int one = 1;
    int two = 1;
    for(int i=1; i<s.length(); i++){
        int current = 0;
        if(s.charAt(i) != '0'){
            current = one;
        }
        int value = Integer.parseInt(s.substring(i-1, i+1));
        if(value >=10 && value <=26){
            current = current+two;
        }
        two = one;
        one = current;
    }
   return one; 
}`,
    bruteTime: "O(2^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "coin-change": {
    brute: `int coinChangeBrute(int[] coins, int amount) {
    int[] ans = {amount + 1};
    dfs(coins, amount, 0, ans);
    return ans[0] > amount ? -1 : ans[0];
}
void dfs(int[] coins, int rem, int used, int[] ans) {
    if (rem == 0) { ans[0] = Math.min(ans[0], used); return; }
    if (rem < 0) return;
    for (int c : coins) dfs(coins, rem - c, used + 1, ans);
}`,
    optimal: `public int coinChange(int[] coins, int amount) {
    int amt[] = new int[amount+1];
    Arrays.fill(amt, amount+1);
    amt[0] = 0;
    for(int i=1; i<=amount; i++){
        for(int j=0; j<coins.length; j++){
            if(i >= coins[j]){
                amt[i] = Math.min(amt[i], 1+amt[i-coins[j]]);
            }
        }
    }
    if(amt[amount] < amount+1){
        return amt[amount];
    }
    return -1;
}`,
    bruteTime: "O(amount^n)",
    bruteSpace: "O(amount)",
    optimalTime: "O(n · amount)",
    optimalSpace: "O(amount)",
  },

  "maximum-product-subarray": {
    brute: `int maxProductBrute(int[] nums) {
    int best = Integer.MIN_VALUE;
    for (int i = 0; i < nums.length; i++) {
        int prod = 1;
        for (int j = i; j < nums.length; j++) {
            prod *= nums[j];
            best = Math.max(best, prod);
        }
    }
    return best;
}`,
    optimal: `public int maxProduct(int[] nums) {
    if(nums.length == 0){
        return 0;
    }
    int min = nums[0];
    int max = nums[0];
    int result = max;
    for(int i=1; i<nums.length; i++){
        int cur = nums[i];
        int temp = Math.max(cur, Math.max(max*cur, min*cur));
        min = Math.min(cur, Math.min(min*cur, max*cur));
        max = temp;
        result = Math.max(result, max);
    }
    return result;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "word-break": {
    brute: `boolean wordBreakBrute(String s, List<String> wordDict) {
    Set<String> dict = new HashSet<>(wordDict);
    return dfs(s, 0, dict);
}
boolean dfs(String s, int i, Set<String> dict) {
    if (i == s.length()) return true;
    for (int j = i + 1; j <= s.length(); j++) {
        if (dict.contains(s.substring(i, j)) && dfs(s, j, dict)) return true;
    }
    return false;
}`,
    optimal: `public boolean wordBreak(String s, List<String> wordDict) {
    boolean[] dp = new boolean[s.length()+1];
    dp[0] = true;
    Set<String> wordSet = new HashSet<>(wordDict);
    for(int i=1; i<=s.length(); i++){
        for(int j=i-1; j>=0; j-- ){
            if(dp[j] && wordSet.contains(s.substring(j,i))){
                dp[i] = true;
                break;
            }
        }
    }
    return dp[s.length()];
}`,
    bruteTime: "O(2^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n² + total dict)",
    optimalSpace: "O(n)",
  },

  "longest-increasing-subsequence": {
    brute: `int lengthOfLISBrute(int[] nums) {
    int best = 0;
    for (int mask = 0; mask < (1 << nums.length); mask++) {
        int prev = Integer.MIN_VALUE, len = 0;
        for (int i = 0; i < nums.length; i++) {
            if ((mask & (1 << i)) != 0) {
                if (nums[i] <= prev) { len = 0; break; }
                prev = nums[i];
                len++;
            }
        }
        best = Math.max(best, len);
    }
    return best;
}`,
    optimal: `public int lengthOfLIS(int[] nums) {
    int[] lis = new int[nums.length];
    Arrays.fill(lis, 1);
    int max = 1;
    for (int i = 1; i < nums.length; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[i] > nums[j]) {
                lis[i] = Math.max(lis[i], 1 + lis[j]);
                max = Math.max(max, lis[i]);
            }
        }
    }
    return max;
}`,
    bruteTime: "O(2^n · n)",
    bruteSpace: "O(1)",
    optimalTime: "O(n log n)",
    optimalSpace: "O(n)",
  },

  "partition-equal-subset-sum": {
    brute: `boolean canPartitionBrute(int[] nums) {
    int sum = 0;
    for (int x : nums) sum += x;
    if ((sum & 1) == 1) return false;
    int target = sum / 2;
    return subsetSum(nums, 0, target);
}
boolean subsetSum(int[] nums, int i, int rem) {
    if (rem == 0) return true;
    if (i == nums.length || rem < 0) return false;
    return subsetSum(nums, i + 1, rem - nums[i]) || subsetSum(nums, i + 1, rem);
}`,
    optimal: `public static boolean canPartition(int[] nums) {
    int totalSum = 0;
    for (int num : nums) {
        totalSum += num;
    }
    if (totalSum % 2 != 0) {
        return false;
    }
    int target = totalSum / 2;
    boolean[] dp = new boolean[target + 1];
    dp[0] = true;  
    for (int num : nums) {
        for (int j = target; j >= num; j--) {
            if (dp[j - num]) {
                dp[j] = true;
            }
        }
    }
    return dp[target];
}`,
    bruteTime: "O(2^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n · S)",
    optimalSpace: "O(S)",
  },
};
