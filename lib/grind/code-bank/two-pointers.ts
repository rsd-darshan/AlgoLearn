import type { CodeBankEntry } from "./types";

export const twoPointersBank: Record<string, CodeBankEntry> = {
  "valid-palindrome": {
    brute: `boolean isPalindromeBrute(String s) {
    StringBuilder sb = new StringBuilder();
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        if (Character.isLetterOrDigit(c)) {
            sb.append(Character.toLowerCase(c));
        }
    }
    String cleaned = sb.toString();
    int n = cleaned.length();
    for (int i = 0; i < n / 2; i++) {
        if (cleaned.charAt(i) != cleaned.charAt(n - 1 - i)) {
            return false;
        }
    }
    return true;
}`,
    optimal: `public boolean isPalindrome(String s) {
    int left = 0;
    int right = s.length() - 1;
    while(left<right){
        while(left<right && !Character.isLetterOrDigit(s.charAt(left))){
            left++;
        }
        while(left<right && !Character.isLetterOrDigit(s.charAt(right))){
            right--;
        }
        if(Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))){
            return false;
        }
        left++;
        right--;
    }
    return true;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "two-sum-ii-input-array-is-sorted": {
    brute: `int[] twoSumBrute(int[] numbers, int target) {
    for (int i = 0; i < numbers.length; i++) {
        for (int j = i + 1; j < numbers.length; j++) {
            if (numbers[i] + numbers[j] == target) {
                return new int[]{i + 1, j + 1};
            }
        }
    }
    return new int[]{-1, -1};
}`,
    optimal: `public int[] twoSum(int[] numbers, int target) {
    int left = 0;
    int right= numbers.length - 1;
    while(left < right){
        if(numbers[left] + numbers[right] > target){
            right = right - 1;
        }
        else if(numbers[left] + numbers[right] < target){
            left = left+1;
        }
        else{
            return new int[]{left+1, right+1};
        }
    }
    return null;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "3sum": {
    brute: `List<List<Integer>> threeSumBrute(int[] nums) {
    List<List<Integer>> ans = new ArrayList<>();
    Set<String> seen = new HashSet<>();
    int n = nums.length;
    for (int i = 0; i < n - 2; i++) {
        for (int j = i + 1; j < n - 1; j++) {
            for (int k = j + 1; k < n; k++) {
                if (nums[i] + nums[j] + nums[k] == 0) {
                    int a = nums[i], b = nums[j], c = nums[k];
                    int x = Math.min(a, Math.min(b, c));
                    int z = Math.max(a, Math.max(b, c));
                    int y = a + b + c - x - z;
                    String key = x + "," + y + "," + z;
                    if (seen.add(key)) {
                        ans.add(List.of(a, b, c));
                    }
                }
            }
        }
    }
    return ans;
}`,
    optimal: `public List<List<Integer>> threeSum(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();
    for (int i = 0; i<nums.length && nums[i] <=0; i++){
        if (i == 0 || nums[i] != nums[i-1]){
            twoSum2(nums, i, result);
        }
    }
    return result;
}
void twoSum2(int[] nums, int i, List<List<Integer>> result){
    int left = i+1;
    int right = nums.length - 1;
    while(left < right){
        int sum = nums[i] + nums[left] + nums[right];
        if(sum < 0){
            ++left;
        }
        else if (sum > 0){
            --right;
        }
        else{
            result.add(Arrays.asList(nums[i], nums[left++], nums[right--]));
            while(left < right && nums[left] == nums[left-1]){
                ++left;
            }
        }
    }
}`,
    bruteTime: "O(n³)",
    bruteSpace: "O(n)",
    optimalTime: "O(n²)",
    optimalSpace: "O(1)",
  },

  "container-with-most-water": {
    brute: `int maxAreaBrute(int[] height) {
    int best = 0;
    for (int i = 0; i < height.length; i++) {
        for (int j = i + 1; j < height.length; j++) {
            int h = Math.min(height[i], height[j]);
            best = Math.max(best, h * (j - i));
        }
    }
    return best;
}`,
    optimal: `public int maxArea(int[] height) {
    int max = 0;
    int left = 0;
    int right = height.length - 1;
    while (left<right){
        int width = Math.min(height[left], height[right]);
        int length = right - left;
        max = Math.max(max, width*length);
        if(height[left] < height[right]){
            left++;
        }
        else{
            right--;
        }
    }
    return max;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },

  "trapping-rain-water": {
    brute: `int trapBrute(int[] h) {
    int ans = 0;
    for (int i = 0; i < h.length; i++) {
        int leftMax = 0, rightMax = 0;
        for (int j = 0; j <= i; j++) leftMax = Math.max(leftMax, h[j]);
        for (int j = i; j < h.length; j++) rightMax = Math.max(rightMax, h[j]);
        ans += Math.min(leftMax, rightMax) - h[i];
    }
    return ans;
}`,
    optimal: `public int trap(int[] height) {
   int left = 0;
    int right = height.length - 1;
    int total = 0;
    int leftMax = height[0];
    int rightMax = height[right];
    while(left<right){
        if(height[left] < height[right]){
            leftMax = Math.max(leftMax, height[left]);
            if(leftMax-height[left] >0){
                total=total+leftMax-height[left];
            }
            left++;
        }
        else{
            rightMax = Math.max(rightMax,height[right]);
            if(rightMax - height[right] > 0){
                total = total+rightMax-height[right];
            }
            right--;
        }
    }
    return total;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(1)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
  },
};
