import type { CodeBankEntry } from "./types";

export const dp2dBank: Record<string, CodeBankEntry> = {
  "unique-paths": {
    brute: `int uniquePathsBrute(int m, int n) {
    return dfs(0, 0, m - 1, n - 1);
}
int dfs(int r, int c, int mr, int mc) {
    if (r == mr && c == mc) return 1;
    if (r > mr || c > mc) return 0;
    return dfs(r + 1, c, mr, mc) + dfs(r, c + 1, mr, mc);
}`,
    optimal: `public int uniquePaths(int m, int n) {
    int [][] dp = new int[m][n];
    for(int[] row:dp){
        Arrays.fill(row,1);
    }
    for(int i=1; i<m;i++){
        for(int j=1; j<n; j++){
            dp[i][j] = dp[i-1][j]+dp[i][j-1];
        }
    }
    return dp[m-1][n-1];
}`,
    bruteTime: "O(2^(m+n))",
    bruteSpace: "O(m + n)",
    optimalTime: "O(m · n)",
    optimalSpace: "O(n)",
  },

  "longest-common-subsequence": {
    brute: `int longestCommonSubsequenceBrute(String a, String b) {
    return lcs(a, 0, b, 0);
}
int lcs(String a, int i, String b, int j) {
    if (i == a.length() || j == b.length()) return 0;
    if (a.charAt(i) == b.charAt(j)) return 1 + lcs(a, i + 1, b, j + 1);
    return Math.max(lcs(a, i + 1, b, j), lcs(a, i, b, j + 1));
}`,
    optimal: `public static int longestCommonSubsequence(String text1, String text2) {
    int m = text1.length();
    int n = text2.length();
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    return dp[m][n];
}`,
    bruteTime: "O(2^(n+m))",
    bruteSpace: "O(n + m)",
    optimalTime: "O(n · m)",
    optimalSpace: "O(m)",
  },

  "best-time-to-buy-and-sell-stock-with-cooldown": {
    brute: `int maxProfitBrute(int[] prices) {
    return dfs(prices, 0, false, 0);
}
int dfs(int[] p, int i, boolean hold, int profit) {
    if (i == p.length) return profit;
    int skip = dfs(p, i + 1, hold, profit);
    if (hold) {
        return Math.max(skip, dfs(p, i + 2, false, profit + p[i]));
    }
    return Math.max(skip, dfs(p, i + 1, true, profit - p[i]));
}`,
    optimal: `public int maxProfit(int[] prices) {
    if (prices == null || prices.length <= 1) return 0;
    int n = prices.length;
    int[] buy = new int[n];
    int[] sell = new int[n];
    int[] rest = new int[n];
    buy[0] = -prices[0];  
    sell[0] = 0;          
    rest[0] = 0;          
    for (int i = 1; i < n; i++) {
        buy[i] = Math.max(buy[i-1], rest[i-1] - prices[i]);
        sell[i] = Math.max(sell[i-1], buy[i-1] + prices[i]);
        rest[i] = Math.max(rest[i-1], sell[i-1]);
    }
    return Math.max(sell[n-1], rest[n-1]); 
}`,
    bruteTime: "O(2^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "coin-change-2": {
    brute: `int changeBrute(int amount, int[] coins) {
    return dfs(coins, 0, amount);
}
int dfs(int[] coins, int i, int rem) {
    if (rem == 0) return 1;
    if (rem < 0 || i == coins.length) return 0;
    return dfs(coins, i, rem - coins[i]) + dfs(coins, i + 1, rem);
}`,
    optimal: `public int change(int amount, int[] coins) {
    int[] dp = new int[amount + 1];
    dp[0] = 1;  
    for (int coin : coins) {
        for (int j = coin; j <= amount; j++) {
            dp[j] += dp[j - coin];
        }
    }
    return dp[amount];
}`,
    bruteTime: "O(2^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n · amount)",
    optimalSpace: "O(amount)",
  },

  "target-sum": {
    brute: `int findTargetSumWaysBrute(int[] nums, int target) {
    return dfs(nums, 0, 0, target);
}
int dfs(int[] nums, int i, int sum, int target) {
    if (i == nums.length) return sum == target ? 1 : 0;
    return dfs(nums, i + 1, sum + nums[i], target) + dfs(nums, i + 1, sum - nums[i], target);
}`,
    optimal: `public int findTargetSumWays(int[] nums, int target) {
int sum = 0;
for (int num : nums) {
    sum += num;
}
if ((target + sum) % 2 != 0 || sum < Math.abs(target)) return 0;
int S1 = (target + sum) / 2;
if (S1 < 0) return 0;
int[] dp = new int[S1 + 1];
dp[0] = 1;  
for (int num : nums) {
    for (int j = S1; j >= num; j--) {
        dp[j] += dp[j - num];
    }
}
return dp[S1];
}`,
    bruteTime: "O(2^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n · S)",
    optimalSpace: "O(S)",
  },

  "interleaving-string": {
    brute: `boolean isInterleaveBrute(String s1, String s2, String s3) {
    if (s1.length() + s2.length() != s3.length()) return false;
    return dfs(s1, 0, s2, 0, s3, 0);
}
boolean dfs(String s1, int i, String s2, int j, String s3, int k) {
    if (k == s3.length()) return true;
    if (i < s1.length() && s1.charAt(i) == s3.charAt(k) && dfs(s1, i + 1, s2, j, s3, k + 1)) return true;
    if (j < s2.length() && s2.charAt(j) == s3.charAt(k) && dfs(s1, i, s2, j + 1, s3, k + 1)) return true;
    return false;
}`,
    optimal: `public boolean isInterleave(String s1, String s2, String s3) {
    int m = s1.length();
    int n = s2.length();
    int l = s3.length();
    if (m + n != l) {
        return false;
    }
    boolean[][] dp = new boolean[m + 1][n + 1];
    dp[0][0] = true;
    for (int i = 1; i <= m; i++) {
        dp[i][0] = dp[i - 1][0] && s1.charAt(i - 1) == s3.charAt(i - 1);
    }
    for (int j = 1; j <= n; j++) {
        dp[0][j] = dp[0][j - 1] && s2.charAt(j - 1) == s3.charAt(j - 1);
    }
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            dp[i][j] = (dp[i - 1][j] && s1.charAt(i - 1) == s3.charAt(i + j - 1)) || 
                       (dp[i][j - 1] && s2.charAt(j - 1) == s3.charAt(i + j - 1));
        }
    }
    return dp[m][n];
}`,
    bruteTime: "O(2^(n+m))",
    bruteSpace: "O(n + m)",
    optimalTime: "O(n · m)",
    optimalSpace: "O(m)",
  },

  "longest-increasing-path-in-a-matrix": {
    brute: `int longestIncreasingPathBrute(int[][] matrix) {
    int m = matrix.length, n = matrix[0].length, best = 0;
    for (int r = 0; r < m; r++) {
        for (int c = 0; c < n; c++) {
            best = Math.max(best, dfs(matrix, r, c, -1));
        }
    }
    return best;
}
int dfs(int[][] m, int r, int c, int prev) {
    if (r < 0 || c < 0 || r >= m.length || c >= m[0].length || m[r][c] <= prev) return 0;
    int val = m[r][c], best = 1;
    best = Math.max(best, 1 + dfs(m, r + 1, c, val));
    best = Math.max(best, 1 + dfs(m, r - 1, c, val));
    best = Math.max(best, 1 + dfs(m, r, c + 1, val));
    best = Math.max(best, 1 + dfs(m, r, c - 1, val));
    return best;
}`,
    optimal: `private static final int[][] dirs = {{0, 1}, {1, 0}, {0, -1}, {-1, 0}};
private int m, n;
public int longestIncreasingPath(int[][] matrix) {
    if (matrix.length == 0) return 0;
    m = matrix.length; n = matrix[0].length;
    int[][] cache = new int[m][n];
    int ans = 0;
    for (int i = 0; i < m; ++i)
        for (int j = 0; j < n; ++j)
            ans = Math.max(ans, dfs(matrix, i, j, cache));
    return ans;
}
private int dfs(int[][] matrix, int i, int j, int[][] cache) {
    if (cache[i][j] != 0) return cache[i][j];
    for (int[] d : dirs) {
        int x = i + d[0], y = j + d[1];
        if (0 <= x && x < m && 0 <= y && y < n && matrix[x][y] > matrix[i][j])
            cache[i][j] = Math.max(cache[i][j], dfs(matrix, x, y, cache));
    }
    return ++cache[i][j];
}`,
    bruteTime: "O(2^(m·n))",
    bruteSpace: "O(m · n)",
    optimalTime: "O(m · n)",
    optimalSpace: "O(m · n)",
  },

  "distinct-subsequences": {
    brute: `int numDistinctBrute(String s, String t) {
    return dfs(s, 0, t, 0);
}
int dfs(String s, int i, String t, int j) {
    if (j == t.length()) return 1;
    if (i == s.length()) return 0;
    int ways = dfs(s, i + 1, t, j);
    if (s.charAt(i) == t.charAt(j)) ways += dfs(s, i + 1, t, j + 1);
    return ways;
}`,
    optimal: `public int numDistinct(String s, String t) {
    int m = s.length();
    int n = t.length();
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 0; i <= m; i++) {
        dp[i][0] = 1;
    }
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s.charAt(i - 1) == t.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1] + dp[i - 1][j];
            } else {
                dp[i][j] = dp[i - 1][j];
            }
        }
    }
    return dp[m][n];
}`,
    bruteTime: "O(2^n)",
    bruteSpace: "O(n + m)",
    optimalTime: "O(n · m)",
    optimalSpace: "O(m)",
  },

  "edit-distance": {
    brute: `int minDistanceBrute(String a, String b) {
    return edit(a, 0, b, 0);
}
int edit(String a, int i, String b, int j) {
    if (i == a.length()) return b.length() - j;
    if (j == b.length()) return a.length() - i;
    if (a.charAt(i) == b.charAt(j)) return edit(a, i + 1, b, j + 1);
    return 1 + Math.min(edit(a, i + 1, b, j + 1), Math.min(edit(a, i + 1, b, j), edit(a, i, b, j + 1)));
}`,
    optimal: `public int minDistance(String word1, String word2) {
    int m = word1.length();
    int n = word2.length();
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 0; i <= m; i++) {
        dp[i][0] = i;
    }
    for (int j = 0; j <= n; j++) {
        dp[0][j] = j;
    }
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = Math.min(Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1), dp[i - 1][j - 1] + 1);
            }
        }
    }
    return dp[m][n];
}`,
    bruteTime: "O(3^(n+m))",
    bruteSpace: "O(n + m)",
    optimalTime: "O(n · m)",
    optimalSpace: "O(m)",
  },

  "burst-balloons": {
    brute: `int maxCoinsBrute(int[] nums) {
    int n = nums.length;
    int[] a = new int[n + 2];
    a[0] = a[n + 1] = 1;
    for (int i = 0; i < n; i++) a[i + 1] = nums[i];
    return dfs(a, 1, n);
}
int dfs(int[] a, int l, int r) {
    if (l > r) return 0;
    int best = 0;
    for (int k = l; k <= r; k++) {
        int coins = a[l - 1] * a[k] * a[r + 1] + dfs(a, l, k - 1) + dfs(a, k + 1, r);
        best = Math.max(best, coins);
    }
    return best;
}`,
    optimal: `public int maxCoins(int[] nums) {
    int n = nums.length;
    int[] extendedNums = new int[n + 2];
    extendedNums[0] = 1;
    extendedNums[n + 1] = 1;
    for (int i = 1; i <= n; i++) {
        extendedNums[i] = nums[i - 1];
    }
    int[][] dp = new int[n + 2][n + 2];
    for (int length = 1; length <= n; length++) {  
        for (int left = 1; left <= n - length + 1; left++) {
            int right = left + length - 1;
            for (int i = left; i <= right; i++) {
                int coins = extendedNums[left - 1] * extendedNums[i] * extendedNums[right + 1];
                coins += dp[left][i - 1] + dp[i + 1][right];
                dp[left][right] = Math.max(dp[left][right], coins);
            }
        }
    }
    return dp[1][n];
}`,
    bruteTime: "O(n · 2^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n³)",
    optimalSpace: "O(n²)",
  },

  "regular-expression-matching": {
    brute: `boolean isMatchBrute(String s, String p) {
    return match(s, 0, p, 0);
}
boolean match(String s, int i, String p, int j) {
    if (j == p.length()) return i == s.length();
    boolean first = i < s.length() && (p.charAt(j) == s.charAt(i) || p.charAt(j) == '.');
    if (j + 1 < p.length() && p.charAt(j + 1) == '*') {
        return match(s, i, p, j + 2) || (first && match(s, i + 1, p, j));
    }
    return first && match(s, i + 1, p, j + 1);
}`,
    optimal: `public boolean isMatch(String s, String p) {
    if(s == null || p == null){
        return false;
    }
    boolean[][] dp = new boolean[s.length()+1][p.length()+1];
    dp[0][0] = true;
    for(int i=0; i<p.length(); i++){
        if(p.charAt(i) == '*' && dp[0][i-1]){
            dp[0][i+1] = true;
        }
    }
    for(int i=0; i<s.length(); i++){
        for(int j=0; j<p.length(); j++){
            if(p.charAt(j) =='.'){
                dp[i+1][j+1] = dp[i][j];
            }
            if(p.charAt(j) == s.charAt(i)){
                dp[i+1][j+1] = dp[i][j];
            }
            if(p.charAt(j) == '*'){
                if(p.charAt(j-1)!= s.charAt(i) && p.charAt(j-1)!= '.'){
                    dp[i+1][j+1] = dp[i+1][j-1];
                }    
                else{
                    dp[i+1][j+1] = (dp[i+1][j] || dp[i][j+1] || dp[i+1][j-1]);
                }
            }
        }
    }
        return dp[s.length()][p.length()];
    }`,
    bruteTime: "O(2^(n+m))",
    bruteSpace: "O(n + m)",
    optimalTime: "O(n · m)",
    optimalSpace: "O(n · m)",
  },
};
