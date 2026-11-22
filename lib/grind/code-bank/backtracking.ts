import type { CodeBankEntry } from "./types";

export const backtrackingBank: Record<string, CodeBankEntry> = {
  subsets: {
    brute: `List<List<Integer>> subsetsBrute(int[] nums) {
    List<List<Integer>> ans = new ArrayList<>();
    int n = nums.length;
    for (int mask = 0; mask < (1 << n); mask++) {
        List<Integer> path = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if ((mask & (1 << i)) != 0) path.add(nums[i]);
        }
        ans.add(path);
    }
    return ans;
}`,
    optimal: `public List<List<Integer>> subsets(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    generateSubsets(0, nums, new ArrayList<>(), result);
    return result;
}

private void generateSubsets(int index, int[] nums, List<Integer> current, List<List<Integer>> result) {
    result.add(new ArrayList<>(current));
    for (int i = index; i < nums.length; i++) {
        current.add(nums[i]);
        generateSubsets(i + 1, nums, current, result);
        current.remove(current.size() - 1);
    }
}`,
    bruteTime: "O(n · 2^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n · 2^n)",
    optimalSpace: "O(n)",
    pattern: "Backtracking",
  },

  "combination-sum": {
    brute: `List<List<Integer>> combinationSumBrute(int[] candidates, int target) {
    List<List<Integer>> ans = new ArrayList<>();
    brute(candidates, target, 0, new ArrayList<>(), ans);
    return ans;
}

void brute(int[] c, int target, int start, List<Integer> path, List<List<Integer>> ans) {
    if (target == 0) {
        ans.add(new ArrayList<>(path));
        return;
    }
    if (target < 0) return;
    for (int i = start; i < c.length; i++) {
        path.add(c[i]);
        brute(c, target - c[i], i + 1, path, ans);
        path.remove(path.size() - 1);
    }
}`,
    optimal: `public List<List<Integer>> combinationSum(int[] candidates, int target) {
    List<List<Integer>> res = new ArrayList<List<Integer>>();
    List<Integer> combination = new ArrayList<>();
    backTrack(target, res, combination, 0, candidates);
    return res;
}
public void backTrack(int target, List<List<Integer>> res, List<Integer> combination, 
                      int start, int[] candidates){
    if(target == 0){
        res.add(new ArrayList<Integer>(combination));
    }
    else if(target <0){
        return;
    }
    for(int i=start; i<candidates.length; i++){
        combination.add(candidates[i]);
        backTrack(target-candidates[i], res, combination, i, candidates);
        combination.remove(combination.size()-1);
    }
}`,
    bruteTime: "O(2^target)",
    bruteSpace: "O(target)",
    optimalTime: "O(2^target)",
    optimalSpace: "O(target)",
    pattern: "Backtracking",
  },

  permutations: {
    brute: `List<List<Integer>> permuteBrute(int[] nums) {
    List<List<Integer>> ans = new ArrayList<>();
    permute(nums, new boolean[nums.length], new ArrayList<>(), ans);
    return ans;
}

void permute(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> ans) {
    if (path.size() == nums.length) {
        ans.add(new ArrayList<>(path));
        return;
    }
    for (int i = 0; i < nums.length; i++) {
        if (used[i]) continue;
        used[i] = true;
        path.add(nums[i]);
        permute(nums, used, path, ans);
        used[i] = false;
        path.remove(path.size() - 1);
    }
}`,
    optimal: `public List<List<Integer>> permute(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    boolean[] used = new boolean[nums.length];
    backtrack(result, new ArrayList<>(), nums, used);
    return result;
}

private void backtrack(List<List<Integer>> result, List<Integer> current, int[] nums, boolean[] used) {
    if (current.size() == nums.length) {
        result.add(new ArrayList<>(current));
        return;
    }
    for (int i = 0; i < nums.length; i++) {
        if (!used[i]) {
            current.add(nums[i]);
            used[i] = true;
            backtrack(result, current, nums, used);
            used[i] = false;
            current.remove(current.size() - 1);
        }
    }
}`,
    bruteTime: "O(n · n!)",
    bruteSpace: "O(n)",
    optimalTime: "O(n · n!)",
    optimalSpace: "O(n)",
    pattern: "Backtracking",
  },

  "subsets-ii": {
    brute: `List<List<Integer>> subsetsWithDupBrute(int[] nums) {
    Set<String> seen = new HashSet<>();
    List<List<Integer>> ans = new ArrayList<>();
    int n = nums.length;
    for (int mask = 0; mask < (1 << n); mask++) {
        List<Integer> path = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if ((mask & (1 << i)) != 0) path.add(nums[i]);
        }
        Collections.sort(path);
        String key = path.toString();
        if (seen.add(key)) ans.add(path);
    }
    return ans;
}`,
    optimal: `public List<List<Integer>> subsetsWithDup(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    Arrays.sort(nums); 
    backtrack(result, new ArrayList<>(), nums, 0);
    return result;
}
private void backtrack(List<List<Integer>> result, List<Integer> current, int[] nums, int start) {
    result.add(new ArrayList<>(current));
    for (int i = start; i < nums.length; i++) {
        if (i > start && nums[i] == nums[i - 1]) {
            continue;
        }
        current.add(nums[i]);
        backtrack(result, current, nums, i + 1);
        current.remove(current.size() - 1);
    }
}`,
    bruteTime: "O(n · 2^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n · 2^n)",
    optimalSpace: "O(n)",
    pattern: "Backtracking",
  },

  "combination-sum-ii": {
    brute: `List<List<Integer>> combinationSum2Brute(int[] candidates, int target) {
    List<List<Integer>> ans = new ArrayList<>();
    brute(candidates, target, 0, new ArrayList<>(), ans);
    return ans;
}

void brute(int[] c, int target, int start, List<Integer> path, List<List<Integer>> ans) {
    if (target == 0) {
        ans.add(new ArrayList<>(path));
        return;
    }
    if (target < 0) return;
    for (int i = start; i < c.length; i++) {
        path.add(c[i]);
        brute(c, target - c[i], i + 1, path, ans);
        path.remove(path.size() - 1);
    }
}`,
    optimal: `public List<List<Integer>> combinationSum2(int[] candidates, int target) {
    List<List<Integer>> result = new ArrayList<>();
    Arrays.sort(candidates); 
    backtrack(result, new ArrayList<>(), candidates, target, 0);
    return result;
}
private void backtrack(List<List<Integer>> result, List<Integer> current, int[] candidates, int target, int start) {
    if (target == 0) {
        result.add(new ArrayList<>(current));
        return;
    }
    for (int i = start; i < candidates.length; i++) {
        if (i > start && candidates[i] == candidates[i - 1]) {
            continue;
        }
        if (target - candidates[i] < 0) {
            break;
        }
        current.add(candidates[i]);
        backtrack(result, current, candidates, target - candidates[i], i + 1);
        current.remove(current.size() - 1);
    }
}`,
    bruteTime: "O(2^n)",
    bruteSpace: "O(n)",
    optimalTime: "O(2^n)",
    optimalSpace: "O(n)",
    pattern: "Backtracking",
  },

  "word-search": {
    brute: `boolean existBrute(char[][] board, String word) {
    for (int i = 0; i < board.length; i++) {
        for (int j = 0; j < board[0].length; j++) {
            boolean[][] used = new boolean[board.length][board[0].length];
            if (dfs(board, i, j, word, 0, used)) return true;
        }
    }
    return false;
}

boolean dfs(char[][] b, int i, int j, String w, int k, boolean[][] used) {
    if (k == w.length()) return true;
    if (i < 0 || i >= b.length || j < 0 || j >= b[0].length || used[i][j] || b[i][j] != w.charAt(k)) {
        return false;
    }
    used[i][j] = true;
    boolean ok = dfs(b, i + 1, j, w, k + 1, used) || dfs(b, i - 1, j, w, k + 1, used)
              || dfs(b, i, j + 1, w, k + 1, used) || dfs(b, i, j - 1, w, k + 1, used);
    used[i][j] = false;
    return ok;
}`,
    optimal: `public char[][] board;
public int rows;
public int cols;
public boolean exist(char[][] board, String word) {
    this.board = board;
    this.rows = board.length;
    this.cols = board[0].length;
    for(int r = 0; r<rows; r++){
        for(int c=0; c<cols; c++){
            if(backtrack(r,c,word, 0)){
                return true;
            }
        }
    }
    return false;
}
public boolean backtrack(int row, int col, String word, int index){
    if(index >= word.length()){
        return true;
    }
    if(row < 0 || row >= rows || col < 0 || col >= cols || this.board[row][col] != word.charAt(index)){
        return false;
    }
    int [] rowdir = {0,1,0,-1};
    int[] coldir = {1,0,-1,0};
    this.board[row][col] = '#';
    boolean ret = false;
    for(int d = 0; d<4; d++){
        ret = backtrack(row + rowdir[d], col + coldir[d], word, index+1);
        if(ret){
            break;
        }
    }
    board[row][col] = word.charAt(index);
    return ret;
}`,
    bruteTime: "O(n · m · 4^L)",
    bruteSpace: "O(n · m)",
    optimalTime: "O(n · m · 4^L)",
    optimalSpace: "O(L)",
    pattern: "Backtracking",
  },

  "palindrome-partitioning": {
    brute: `List<List<String>> partitionBrute(String s) {
    List<List<String>> ans = new ArrayList<>();
    List<String> path = new ArrayList<>();
    for (int mask = 0; mask < (1 << (s.length() - 1)); mask++) {
        path.clear();
        int start = 0;
        for (int i = 0; i < s.length() - 1; i++) {
            if ((mask & (1 << i)) != 0) {
                path.add(s.substring(start, i + 1));
                start = i + 1;
            }
        }
        path.add(s.substring(start));
        if (path.stream().allMatch(this::isPal)) {
            ans.add(new ArrayList<>(path));
        }
    }
    return ans;
}

boolean isPal(String t) {
    int l = 0, r = t.length() - 1;
    while (l < r) if (t.charAt(l++) != t.charAt(r--)) return false;
    return true;
}`,
    optimal: `public List<List<String>> partition(String s) {
    List<List<String>> result = new ArrayList<>();
    backtrack(result, new ArrayList<>(), s, 0);
    return result;
}
private void backtrack(List<List<String>> result, List<String> current, String s, int start) {
    if (start == s.length()) {
        result.add(new ArrayList<>(current));
        return;
    }
    for (int end = start; end < s.length(); end++) {
        if (isPalindrome(s, start, end)) {
            current.add(s.substring(start, end + 1));
            backtrack(result, current, s, end + 1);
            current.remove(current.size() - 1);
        }
    }
}
private boolean isPalindrome(String s, int start, int end) {
    while (start < end) {
        if (s.charAt(start++) != s.charAt(end--)) {
            return false;
        }
    }
    return true;
}`,
    bruteTime: "O(2^n · n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n · 2^n)",
    optimalSpace: "O(n)",
    pattern: "Backtracking",
  },

  "letter-combinations-of-a-phone-number": {
    brute: `String[] PAD = { "", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz" };

List<String> letterCombinationsBrute(String digits) {
    List<String> ans = new ArrayList<>();
    if (digits.isEmpty()) return ans;
    build("", 0, digits, ans);
    return ans;
}

void build(String cur, int i, String digits, List<String> ans) {
    if (i == digits.length()) {
        ans.add(cur);
        return;
    }
    for (char c : PAD[digits.charAt(i) - '0'].toCharArray()) {
        build(cur + c, i + 1, digits, ans);
    }
}`,
    optimal: `public List<String> letterCombinations(String digits) {
    List<String> result = new ArrayList<>();
    if (digits == null || digits.length() == 0) return result;
    String[] map = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};
    backtrack(digits, 0, new StringBuilder(), result, map);
    return result;
}

private void backtrack(String digits, int idx, StringBuilder sb, List<String> result, String[] map) {
    if (idx == digits.length()) { result.add(sb.toString()); return; }
    String letters = map[digits.charAt(idx) - '0'];
    for (char c : letters.toCharArray()) {
        sb.append(c);
        backtrack(digits, idx + 1, sb, result, map);
        sb.deleteCharAt(sb.length() - 1);
    }
}`,
    bruteTime: "O(4^n · n)",
    bruteSpace: "O(n)",
    optimalTime: "O(4^n · n)",
    optimalSpace: "O(n)",
    pattern: "Backtracking",
  },

  "n-queens": {
    brute: `List<List<String>> solveNQueensBrute(int n) {
    List<List<String>> ans = new ArrayList<>();
    int[] cols = new int[n];
    Arrays.fill(cols, -1);
    place(0, n, cols, ans);
    return ans;
}

void place(int row, int n, int[] cols, List<List<String>> ans) {
    if (row == n) {
        ans.add(buildBoard(cols, n));
        return;
    }
    for (int c = 0; c < n; c++) {
        boolean ok = true;
        for (int r = 0; r < row; r++) {
            if (cols[r] == c || Math.abs(cols[r] - c) == row - r) {
                ok = false;
                break;
            }
        }
        if (!ok) continue;
        cols[row] = c;
        place(row + 1, n, cols, ans);
        cols[row] = -1;
    }
}

List<String> buildBoard(int[] cols, int n) {
    List<String> board = new ArrayList<>();
    for (int r = 0; r < n; r++) {
        char[] row = new char[n];
        Arrays.fill(row, '.');
        row[cols[r]] = 'Q';
        board.add(new String(row));
    }
    return board;
}`,
    optimal: `public List<List<String>> solveNQueens(int n) {
    char[][] board = new char[n][n];
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            board[i][j] = '.';
        }
    }
    List<List<String>> result = new ArrayList<>();
    backtrack(board, 0, result);
    return result;
}
private void backtrack(char[][] board, int col, List<List<String>> result) {
    if (col == board.length) {
        result.add(construct(board));
        return;
    }
    for (int i = 0; i < board.length; i++) {
        if (isValid(board, i, col)) {
            board[i][col] = 'Q';
            backtrack(board, col + 1, result);
            board[i][col] = '.';
        }
    }
}
private boolean isValid(char[][] board, int row, int col) {
    for (int i = 0; i < col; i++) {
        if (board[row][i] == 'Q') {
            return false;
        }
    }
    for (int i = row, j = col; i >= 0 && j >= 0; i--, j--) {
        if (board[i][j] == 'Q') {
            return false;
        }
    }
    for (int i = row, j = col; i < board.length && j >= 0; i++, j--) {
        if (board[i][j] == 'Q') {
            return false;
        }
    }
    return true;
}
private List<String> construct(char[][] board) {
    List<String> result = new ArrayList<>();
    for (int i = 0; i < board.length; i++) {
        String row = new String(board[i]);
        result.add(row);
    }
    return result;
}`,
    bruteTime: "O(n!)",
    bruteSpace: "O(n)",
    optimalTime: "O(n!)",
    optimalSpace: "O(n)",
    pattern: "Backtracking",
  },
};
