import type { CodeBankEntry } from "./types";

export const mathBitsBank: Record<string, CodeBankEntry> = {
  "rotate-image": {
    brute: `void rotateBrute(int[][] matrix) {
    int n = matrix.length;
    int[][] copy = new int[n][n];
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < n; c++) copy[c][n - 1 - r] = matrix[r][c];
    }
    for (int r = 0; r < n; r++) matrix[r] = copy[r];
}`,
    optimal: `public void rotate(int[][] matrix) {
    int n = matrix.length;
    for(int i=0; i<(n+1)/2 ; i++){
        for(int j=0; j< n/2; j++){
            int temp = matrix[n-1-j][i];
            matrix[n-1-j][i] = matrix[n-1-i][n-j-1];
            matrix[n-1-i][n-j-1] = matrix[j][n-1-i];
            matrix[j][n-1-i] = matrix[i][j];
            matrix[i][j] = temp;
        }
    }
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(n²)",
    optimalTime: "O(n²)",
    optimalSpace: "O(1)",
  },

  "spiral-matrix": {
    brute: `List<Integer> spiralOrderBrute(int[][] matrix) {
    int m = matrix.length, n = matrix[0].length;
    boolean[][] seen = new boolean[m][n];
    List<Integer> ans = new ArrayList<>();
    int r = 0, c = 0, dr = 0, dc = 1;
    for (int k = 0; k < m * n; k++) {
        ans.add(matrix[r][c]);
        seen[r][c] = true;
        int nr = r + dr, nc = c + dc;
        if (nr < 0 || nc < 0 || nr >= m || nc >= n || seen[nr][nc]) {
            int tmp = dr; dr = dc; dc = -tmp;
            nr = r + dr; nc = c + dc;
        }
        r = nr; c = nc;
    }
    return ans;
}`,
    optimal: `public List<Integer> spiralOrder(int[][] matrix) {
    int visited = 101;
    int rows = matrix.length;
    int columns = matrix[0].length;
    int row = 0, col = 0;
    int[][] directions = {{0,1}, {1,0}, {0,-1},{-1,0}};
    int currentdirection = 0, changedirection = 0;
    List<Integer> ans = new ArrayList<>();
    ans.add(matrix[0][0]);
    matrix[0][0] = visited;
    while(changedirection<2){
        while(row + directions[currentdirection][0] >= 0 &&
                row + directions[currentdirection][0] < rows &&
                col + directions[currentdirection][1] >= 0 && 
                col + directions[currentdirection][1] < columns &&
                matrix[row+directions[currentdirection][0]][col + directions[currentdirection][1]] != visited){
                changedirection = 0;
            row = row + directions[currentdirection][0];
            col = col + directions[currentdirection][1];
            ans.add(matrix[row][col]);
            matrix[row][col] = visited;
        }
        currentdirection = (currentdirection + 1) % 4;
        changedirection++;
    }
    return ans;
}`,
    bruteTime: "O(m · n)",
    bruteSpace: "O(m · n)",
    optimalTime: "O(m · n)",
    optimalSpace: "O(1)",
  },

  "set-matrix-zeroes": {
    brute: `void setZeroesBrute(int[][] matrix) {
    int rows = matrix.length, cols = matrix[0].length;
    Set<Integer> zeroRows = new HashSet<>();
    Set<Integer> zeroCols = new HashSet<>();
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (matrix[r][c] == 0) {
                zeroRows.add(r);
                zeroCols.add(c);
            }
        }
    }
    for (int r : zeroRows) Arrays.fill(matrix[r], 0);
    for (int c : zeroCols) {
        for (int r = 0; r < rows; r++) matrix[r][c] = 0;
    }
}`,
    optimal: `public void setZeroes(int[][] matrix) {
    Boolean firstcol = false;
    int r = matrix.length;
    int c = matrix[0].length;
    for(int i=0 ; i<r; i++){
        if(matrix[i][0] == 0){
            firstcol = true;
        }
        for(int j=1; j<c; j++){
            if(matrix[i][j] == 0){
                matrix[i][0] = 0;
                matrix[0][j] = 0;
            }
        }
    }
    for(int i = 1; i<r; i++){
        for(int j=1; j<c; j++){
            if(matrix[i][0] == 0 || matrix[0][j] == 0){
                matrix[i][j] = 0;
            }
        }
    }
    if(matrix[0][0] == 0){
        for (int j=0; j<c; j++){
            matrix[0][j] = 0;
        }
    }
    if(firstcol){
        for (int i=0; i<r; i++){
            matrix[i][0] = 0;
        }
    }
}`,
    bruteTime: "O(m · n)",
    bruteSpace: "O(m + n)",
    optimalTime: "O(m · n)",
    optimalSpace: "O(1)",
  },

  "happy-number": {
    brute: `boolean isHappyBrute(int n) {
    Set<Integer> seen = new HashSet<>();
    while (n != 1 && seen.add(n)) n = next(n);
    return n == 1;
}
int next(int n) {
    int sum = 0;
    while (n > 0) { int d = n % 10; sum += d * d; n /= 10; }
    return sum;
}`,
    optimal: `public static boolean isHappy(int n) {
    Set<Integer> seenNumbers = new HashSet<>();
    while (n != 1 && !seenNumbers.contains(n)) {
        seenNumbers.add(n);
        n = getSumOfSquares(n);
    }
    return n == 1;
}
private static int getSumOfSquares(int n) {
    int sum = 0;
    while (n > 0) {
        int digit = n % 10;
        sum += digit * digit;
        n /= 10;
    }
    return sum;
}`,
    bruteTime: "O(log n)",
    bruteSpace: "O(log n)",
    optimalTime: "O(log n)",
    optimalSpace: "O(1)",
  },

  "plus-one": {
    brute: `int[] plusOneBrute(int[] digits) {
    String s = "";
    for (int d : digits) s += d;
    java.math.BigInteger n = new java.math.BigInteger(s).add(java.math.BigInteger.ONE);
    char[] chars = n.toString().toCharArray();
    int[] ans = new int[chars.length];
    for (int i = 0; i < chars.length; i++) ans[i] = chars[i] - '0';
    return ans;
}`,
    optimal: `public static int[] plusOne(int[] digits) {
    for (int i = digits.length - 1; i >= 0; i--) {
        if (digits[i] < 9) {
            digits[i]++;  
            return digits;
        }
        digits[i] = 0;
    }
    int[] newDigits = new int[digits.length + 1];
    newDigits[0] = 1;  
    return newDigits;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "powx-n": {
    brute: `double myPowBrute(double x, int n) {
    long N = n;
    if (N < 0) { x = 1 / x; N = -N; }
    double ans = 1.0;
    for (long i = 0; i < N; i++) ans *= x;
    return ans;
}`,
    optimal: `public double myPow(double x, int n) {
    if (n == 0) return 1;
    long N = n;
    if (N < 0) {
        x = 1 / x;
        N = -N;
    }
    double result = 1;
    double currentProduct = x;
    while (N > 0) {
        if (N % 2 == 1) {
            result *= currentProduct;
        }
        currentProduct *= currentProduct; 
        N /= 2; 
    }
    return result;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(1)",
    optimalTime: "O(log n)",
    optimalSpace: "O(1)",
  },

  "multiply-strings": {
    brute: `String multiplyBrute(String num1, String num2) {
    java.math.BigInteger a = new java.math.BigInteger(num1);
    java.math.BigInteger b = new java.math.BigInteger(num2);
    return a.multiply(b).toString();
}`,
    optimal: `public String multiply(String num1, String num2) {
    if (num1.equals("0") || num2.equals("0")) return "0";  
    int[] result = new int[num1.length() + num2.length()];
    for (int i = num1.length() - 1; i >= 0; i--) {
        for (int j = num2.length() - 1; j >= 0; j--) {
            int digit1 = num1.charAt(i) - '0';
            int digit2 = num2.charAt(j) - '0';
            int mul = digit1 * digit2;
            int posLow = i + j + 1;
            int posHigh = i + j;
            int sum = mul + result[posLow];
            result[posLow] = sum % 10; 
            result[posHigh] += sum / 10; 
        }
    }
    StringBuilder product = new StringBuilder();
    for (int num : result) {
        if (!(product.length() == 0 && num == 0)) {
            product.append(num);
        }
    }
    return product.length() == 0 ? "0" : product.toString();
}`,
    bruteTime: "O(n · m)",
    bruteSpace: "O(n + m)",
    optimalTime: "O(n · m)",
    optimalSpace: "O(n + m)",
  },

  "detect-squares": {
    brute: `class DetectSquaresBrute {
    List<int[]> points = new ArrayList<>();
    void add(int[] point) { points.add(point); }
    int count(int[] point) {
        int ans = 0;
        for (int[] p : points) {
            if (p[0] == point[0] || p[1] == point[1]) continue;
            int dx = Math.abs(p[0] - point[0]);
            int dy = Math.abs(p[1] - point[1]);
            if (dx != dy) continue;
            if (has(p[0], point[1]) && has(point[0], p[1])) ans++;
        }
        return ans;
    }
    boolean has(int x, int y) {
        for (int[] p : points) if (p[0] == x && p[1] == y) return true;
        return false;
    }
}`,
    optimal: `**************** Java Solution ***********************
class DetectSquares {
    private Map<Integer, Map<Integer, Integer>> pointsCount;
    public DetectSquares() {
        pointsCount = new HashMap<>();
    }
    public void add(int[] point) {
        int x = point[0], y = point[1];
        pointsCount.putIfAbsent(x, new HashMap<>());
        pointsCount.get(x).put(y, pointsCount.get(x).getOrDefault(y, 0) + 1);
    }
    public int count(int[] point) {
        int x1 = point[0], y1 = point[1];
        int totalSquares = 0;
        if (!pointsCount.containsKey(x1)) {
            return 0;
        }
        for (Map.Entry<Integer, Integer> entry : pointsCount.get(x1).entrySet()) {
            int y2 = entry.getKey();
            int countY2 = entry.getValue();
            if (y2 == y1) {
                continue;
            }
            int sideLength = Math.abs(y2 - y1);
            totalSquares += countSquares(x1, y1, x1 + sideLength, y1, y2, countY2);
            totalSquares += countSquares(x1, y1, x1 - sideLength, y1, y2, countY2);
        }
        return totalSquares;
    }
    private int countSquares(int x1, int y1, int x3, int y3, int y2, int countY2) {
        if (pointsCount.containsKey(x3)) {
            Map<Integer, Integer> x3Points = pointsCount.get(x3);
            return x3Points.getOrDefault(y1, 0) * x3Points.getOrDefault(y2, 0) * countY2;
        }
        return 0;
    }
}`,
    bruteTime: "O(n) per query",
    bruteSpace: "O(n)",
    optimalTime: "O(n) per query",
    optimalSpace: "O(n)",
  },

  "single-number": {
    brute: `int singleNumberBrute(int[] nums) {
    Map<Integer, Integer> cnt = new HashMap<>();
    for (int n : nums) cnt.merge(n, 1, Integer::sum);
    for (int n : cnt.keySet()) if (cnt.get(n) == 1) return n;
    return -1;
}`,
    optimal: `public int singleNumber(int[] nums) {
    int result = 0;
    for (int num : nums) {
        result ^= num; 
    }
    return result;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "number-of-1-bits": {
    brute: `int hammingWeightBrute(int n) {
    int count = 0;
    for (int i = 0; i < 32; i++) {
        if (((n >>> i) & 1) == 1) count++;
    }
    return count;
}`,
    optimal: `public int hammingWeight(int n) {
    int count=0;
    while (n != 0){
        count++;
        n = (n & (n-1));
    }
    return count;
}`,
    bruteTime: "O(32)",
    bruteSpace: "O(1)",
    optimalTime: "O(k)",
    optimalSpace: "O(1)",
  },

  "counting-bits": {
    brute: `int[] countBitsBrute(int n) {
    int[] bits = new int[n + 1];
    for (int i = 0; i <= n; i++) {
        int x = i, c = 0;
        while (x != 0) { x &= (x - 1); c++; }
        bits[i] = c;
    }
    return bits;
}`,
    optimal: `public int[] countBits(int n) {
    int[] ans = new int[n + 1];
    ans[0] = 0;
    for (int i = 1; i <= n; i++) {
        ans[i] = ans[i & (i - 1)] + 1;
    }
    return ans;
}`,
    bruteTime: "O(n · log n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
  },

  "reverse-bits": {
    brute: `int reverseBitsBrute(int n) {
    String s = String.format("%32s", Integer.toBinaryString(n)).replace(' ', '0');
    return (int) Long.parseLong(new StringBuilder(s).reverse().toString(), 2);
}`,
    optimal: `public int reverseBits(int n) {
    int reverse = 0;
    for (int i=0; i<32; i++){
        reverse = reverse << 1;
        reverse = reverse | (n & 1);
        n = n>> 1;
    }
    return reverse;
}`,
    bruteTime: "O(32)",
    bruteSpace: "O(32)",
    optimalTime: "O(1)",
    optimalSpace: "O(1)",
  },

  "missing-number": {
    brute: `int missingNumberBrute(int[] nums) {
    Set<Integer> set = new HashSet<>();
    for (int x : nums) set.add(x);
    for (int i = 0; i <= nums.length; i++) {
        if (!set.contains(i)) return i;
    }
    return -1;
}`,
    optimal: `public int missingNumber(int[] nums) {
    int xor = 0;
    for (int i = 0; i<=nums.length; i++){
        xor = xor ^ i;
    }
    for (int i = 0; i < nums.length; i++){
        xor = xor ^ nums[i];
    }
    return xor;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "sum-of-two-integers": {
    brute: `int getSumBrute(int a, int b) {
    return a + b;
}`,
    optimal: `public int getSum(int a, int b) {
    while(b != 0){
        int temp = a ^ b;
        int carry = (a & b) << 1;
        a = temp;
        b = carry;
    }
    return a;
}`,
    bruteTime: "O(1)",
    bruteSpace: "O(1)",
    optimalTime: "O(log n)",
    optimalSpace: "O(1)",
  },

  "reverse-integer": {
    brute: `int reverseBrute(int x) {
    String s = String.valueOf(Math.abs((long) x));
    String rev = new StringBuilder(s).reverse().toString();
    long ans = Long.parseLong(rev);
    if (x < 0) ans = -ans;
    if (ans < Integer.MIN_VALUE || ans > Integer.MAX_VALUE) return 0;
    return (int) ans;
}`,
    optimal: `public int reverse(int x) {
    int rev = 0;
    while (x != 0) {
        int pop = x % 10;
        x /= 10;
        if (rev > Integer.MAX_VALUE / 10 || (rev == Integer.MAX_VALUE / 10 && pop > 7)) {
            return 0;  
        }
        if (rev < Integer.MIN_VALUE / 10 || (rev == Integer.MIN_VALUE / 10 && pop < -8)) {
            return 0;  
        }
        rev = rev * 10 + pop;
    }
    return rev;
}`,
    bruteTime: "O(log n)",
    bruteSpace: "O(log n)",
    optimalTime: "O(log n)",
    optimalSpace: "O(1)",
  },
};
