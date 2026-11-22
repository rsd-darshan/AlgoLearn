import { getNeetCodeProblem } from "@/lib/neetcode150/catalog";
import { generateGrindContent } from "./generate-all";
import type { GrindProblemContent } from "./types";
import { containsDuplicateGrind } from "./content/contains-duplicate";
import { validAnagramGrind } from "./content/valid-anagram";
import { twoSumGrind } from "./content/two-sum";
import { groupAnagramsGrind } from "./content/group-anagrams";
import { topKFrequentElementsGrind } from "./content/top-k-frequent-elements";
import { productOfArrayExceptSelfGrind } from "./content/product-of-array-except-self";
import { longestConsecutiveSequenceGrind } from "./content/longest-consecutive-sequence";
import { validSudokuGrind } from "./content/valid-sudoku";
import { encodeDecodeStringsGrind } from "./content/encode-and-decode-strings";
import { validPalindromeGrind } from "./content/valid-palindrome";
import { twoSumIIGrind } from "./content/two-sum-ii-input-array-is-sorted";
import { threeSum } from "./content/3sum";
import { containerWithMostWaterGrind } from "./content/container-with-most-water";
import { trappingRainWaterGrind } from "./content/trapping-rain-water";
import { bestTimeToBuyAndSellStockGrind } from "./content/best-time-to-buy-and-sell-stock";
import { longestSubstringWithoutRepeatingCharactersGrind } from "./content/longest-substring-without-repeating-characters";
import { longestRepeatingCharacterReplacementGrind } from "./content/longest-repeating-character-replacement";
import { permutationInStringGrind } from "./content/permutation-in-string";
import { minimumWindowSubstringGrind } from "./content/minimum-window-substring";
import { slidingWindowMaximumGrind } from "./content/sliding-window-maximum";
import { validParenthesesGrind } from "./content/valid-parentheses";
import { minStackGrind } from "./content/min-stack";
import { evaluateReversePolishNotationGrind } from "./content/evaluate-reverse-polish-notation";
import { generateParenthesesGrind } from "./content/generate-parentheses";
import { dailyTemperaturesGrind } from "./content/daily-temperatures";
import { carFleetGrind } from "./content/car-fleet";
import { largestRectangleInHistogramGrind } from "./content/largest-rectangle-in-histogram";
import { binarySearchGrind } from "./content/binary-search";
import { searchA2DMatrixGrind } from "./content/search-a-2d-matrix";
import { kokoEatingBananasGrind } from "./content/koko-eating-bananas";
import { findMinimumInRotatedSortedArrayGrind } from "./content/find-minimum-in-rotated-sorted-array";
import { searchInRotatedSortedArrayGrind } from "./content/search-in-rotated-sorted-array";
import { timeBasedKeyValueStoreGrind } from "./content/time-based-key-value-store";
import { medianOfTwoSortedArraysGrind } from "./content/median-of-two-sorted-arrays";
import { reverseLinkedListGrind } from "./content/reverse-linked-list";
import { mergeTwoSortedListsGrind } from "./content/merge-two-sorted-lists";
import { reorderListGrind } from "./content/reorder-list";
import { removeNthNodeFromEndOfListGrind } from "./content/remove-nth-node-from-end-of-list";
import { copyListWithRandomPointerGrind } from "./content/copy-list-with-random-pointer";
import { addTwoNumbersGrind } from "./content/add-two-numbers";
import { linkedListCycleGrind } from "./content/linked-list-cycle";
import { findTheDuplicateNumberGrind } from "./content/find-the-duplicate-number";
import { lruCacheGrind } from "./content/lru-cache";
import { mergeKSortedListsGrind } from "./content/merge-k-sorted-lists";
import { reverseNodesInKGroupGrind } from "./content/reverse-nodes-in-k-group";
import { invertBinaryTreeGrind } from "./content/invert-binary-tree";
import { maximumDepthOfBinaryTreeGrind } from "./content/maximum-depth-of-binary-tree";
import { diameterOfBinaryTreeGrind } from "./content/diameter-of-binary-tree";
import { balancedBinaryTreeGrind } from "./content/balanced-binary-tree";
import { sameTreeGrind } from "./content/same-tree";
import { subtreeOfAnotherTreeGrind } from "./content/subtree-of-another-tree";
import { lowestCommonAncestorOfABinarySearchTreeGrind } from "./content/lowest-common-ancestor-of-a-binary-search-tree";
import { binaryTreeLevelOrderTraversalGrind } from "./content/binary-tree-level-order-traversal";
import { binaryTreeRightSideViewGrind } from "./content/binary-tree-right-side-view";
import { countGoodNodesInBinaryTreeGrind } from "./content/count-good-nodes-in-binary-tree";
import { validateBinarySearchTreeGrind } from "./content/validate-binary-search-tree";
import { kthSmallestElementInABSTGrind } from "./content/kth-smallest-element-in-a-bst";
import { constructBinaryTreeFromPreorderAndInorderTraversalGrind } from "./content/construct-binary-tree-from-preorder-and-inorder-traversal";
import { binaryTreeMaximumPathSumGrind } from "./content/binary-tree-maximum-path-sum";
import { serializeAndDeserializeBinaryTreeGrind } from "./content/serialize-and-deserialize-binary-tree";
import { implementTriePrefixTreeGrind } from "./content/implement-trie-prefix-tree";
import { designAddAndSearchWordsDataStructureGrind } from "./content/design-add-and-search-words-data-structure";
import { wordSearchIIGrind } from "./content/word-search-ii";
import { kthLargestElementInAStreamGrind } from "./content/kth-largest-element-in-a-stream";
import { lastStoneWeightGrind } from "./content/last-stone-weight";
import { kClosestPointsToOriginGrind } from "./content/k-closest-points-to-origin";
import { kthLargestElementInAnArrayGrind } from "./content/kth-largest-element-in-an-array";
import { taskSchedulerGrind } from "./content/task-scheduler";
import { designTwitterGrind } from "./content/design-twitter";
import { findMedianFromDataStreamGrind } from "./content/find-median-from-data-stream";
import { subsetsGrind } from "./content/subsets";
import { combinationSumGrind } from "./content/combination-sum";
import { permutationsGrind } from "./content/permutations";
import { subsetsIIGrind } from "./content/subsets-ii";
import { combinationSumIIGrind } from "./content/combination-sum-ii";
import { wordSearchGrind } from "./content/word-search";
import { palindromePartitioningGrind } from "./content/palindrome-partitioning";
import { letterCombinationsOfAPhoneNumberGrind } from "./content/letter-combinations-of-a-phone-number";
import { nQueensGrind } from "./content/n-queens";
import { climbingStairsGrind } from "./content/climbing-stairs";
import { minCostClimbingStairsGrind } from "./content/min-cost-climbing-stairs";
import { houseRobberGrind } from "./content/house-robber";
import { houseRobberIIGrind } from "./content/house-robber-ii";
import { longestPalindromicSubstringGrind } from "./content/longest-palindromic-substring";
import { palindromicSubstringsGrind } from "./content/palindromic-substrings";
import { decodeWaysGrind } from "./content/decode-ways";
import { coinChangeGrind } from "./content/coin-change";
import { maximumProductSubarrayGrind } from "./content/maximum-product-subarray";
import { wordBreakGrind } from "./content/word-break";
import { longestIncreasingSubsequenceGrind } from "./content/longest-increasing-subsequence";
import { partitionEqualSubsetSumGrind } from "./content/partition-equal-subset-sum";
import { uniquePathsGrind } from "./content/unique-paths";
import { longestCommonSubsequenceGrind } from "./content/longest-common-subsequence";
import { bestTimeToBuyAndSellStockWithCooldownGrind } from "./content/best-time-to-buy-and-sell-stock-with-cooldown";
import { coinChange2Grind } from "./content/coin-change-2";
import { targetSumGrind } from "./content/target-sum";
import { interleavingStringGrind } from "./content/interleaving-string";
import { longestIncreasingPathInAMatrixGrind } from "./content/longest-increasing-path-in-a-matrix";
import { editDistanceGrind } from "./content/edit-distance";
import { distinctSubsequencesGrind } from "./content/distinct-subsequences";
import { burstBalloonsGrind } from "./content/burst-balloons";
import { regularExpressionMatchingGrind } from "./content/regular-expression-matching";
import { numberOfIslandsGrind } from "./content/number-of-islands";
import { cloneGraphGrind } from "./content/clone-graph";
import { maxAreaOfIslandGrind } from "./content/max-area-of-island";
import { pacificAtlanticWaterFlowGrind } from "./content/pacific-atlantic-water-flow";
import { surroundedRegionsGrind } from "./content/surrounded-regions";
import { rottingOrangesGrind } from "./content/rotting-oranges";
import { wallsAndGatesGrind } from "./content/walls-and-gates";
import { courseScheduleGrind } from "./content/course-schedule";
import { courseScheduleIIGrind } from "./content/course-schedule-ii";
import { redundantConnectionGrind } from "./content/redundant-connection";
import { numberOfConnectedComponentsGrind } from "./content/number-of-connected-components-in-an-undirected-graph";
import { graphValidTreeGrind } from "./content/graph-valid-tree";
import { wordLadderGrind } from "./content/word-ladder";
import { reconstructItineraryGrind } from "./content/reconstruct-itinerary";
import { minCostToConnectAllPointsGrind } from "./content/min-cost-to-connect-all-points";
import { maximumSubarrayGrind } from "./content/maximum-subarray";
import { jumpGameGrind } from "./content/jump-game";
import { jumpGameIIGrind } from "./content/jump-game-ii";
import { gasStationGrind } from "./content/gas-station";
import { handOfStraightsGrind } from "./content/hand-of-straights";
import { mergeTripletsToFormTargetTripletGrind } from "./content/merge-triplets-to-form-target-triplet";
import { partitionLabelsGrind } from "./content/partition-labels";
import { validParenthesisStringGrind } from "./content/valid-parenthesis-string";
import { insertIntervalGrind } from "./content/insert-interval";
import { mergeIntervalsGrind } from "./content/merge-intervals";
import { nonOverlappingIntervalsGrind } from "./content/non-overlapping-intervals";
import { meetingRoomsGrind } from "./content/meeting-rooms";
import { meetingRoomsIIGrind } from "./content/meeting-rooms-ii";
import { rotateImageGrind } from "./content/rotate-image";
import { spiralMatrixGrind } from "./content/spiral-matrix";
import { setMatrixZeroesGrind } from "./content/set-matrix-zeroes";
import { happyNumberGrind } from "./content/happy-number";
import { plusOneGrind } from "./content/plus-one";
import { powXNGrind } from "./content/powx-n";
import { multiplyStringsGrind } from "./content/multiply-strings";
import { detectSquaresGrind } from "./content/detect-squares";
import { singleNumberGrind } from "./content/single-number";
import { numberOf1BitsGrind } from "./content/number-of-1-bits";
import { countingBitsGrind } from "./content/counting-bits";
import { reverseBitsGrind } from "./content/reverse-bits";
import { missingNumberGrind } from "./content/missing-number";
import { sumOfTwoIntegersGrind } from "./content/sum-of-two-integers";
import { reverseIntegerGrind } from "./content/reverse-integer";
import { networkDelayTimeGrind } from "./content/network-delay-time";
import { swimInRisingWaterGrind } from "./content/swim-in-rising-water";
import { alienDictionaryGrind } from "./content/alien-dictionary";
import { cheapestFlightsWithinKStopsGrind } from "./content/cheapest-flights-within-k-stops";
import { minimumIntervalToIncludeEachQueryGrind } from "./content/minimum-interval-to-include-each-query";

const handcrafted: Record<string, GrindProblemContent> = {
  "contains-duplicate": containsDuplicateGrind,
  "valid-anagram": validAnagramGrind,
  "two-sum": twoSumGrind,
  "group-anagrams": groupAnagramsGrind,
  "top-k-frequent-elements": topKFrequentElementsGrind,
  "product-of-array-except-self": productOfArrayExceptSelfGrind,
  "longest-consecutive-sequence": longestConsecutiveSequenceGrind,
  "valid-sudoku": validSudokuGrind,
  "encode-and-decode-strings": encodeDecodeStringsGrind,
  "valid-palindrome": validPalindromeGrind,
  "two-sum-ii-input-array-is-sorted": twoSumIIGrind,
  "3sum": threeSum,
  "container-with-most-water": containerWithMostWaterGrind,
  "trapping-rain-water": trappingRainWaterGrind,
  "best-time-to-buy-and-sell-stock": bestTimeToBuyAndSellStockGrind,
  "longest-substring-without-repeating-characters": longestSubstringWithoutRepeatingCharactersGrind,
  "longest-repeating-character-replacement": longestRepeatingCharacterReplacementGrind,
  "permutation-in-string": permutationInStringGrind,
  "minimum-window-substring": minimumWindowSubstringGrind,
  "sliding-window-maximum": slidingWindowMaximumGrind,
  "valid-parentheses": validParenthesesGrind,
  "min-stack": minStackGrind,
  "evaluate-reverse-polish-notation": evaluateReversePolishNotationGrind,
  "generate-parentheses": generateParenthesesGrind,
  "daily-temperatures": dailyTemperaturesGrind,
  "car-fleet": carFleetGrind,
  "largest-rectangle-in-histogram": largestRectangleInHistogramGrind,
  "binary-search": binarySearchGrind,
  "search-a-2d-matrix": searchA2DMatrixGrind,
  "koko-eating-bananas": kokoEatingBananasGrind,
  "find-minimum-in-rotated-sorted-array": findMinimumInRotatedSortedArrayGrind,
  "search-in-rotated-sorted-array": searchInRotatedSortedArrayGrind,
  "time-based-key-value-store": timeBasedKeyValueStoreGrind,
  "median-of-two-sorted-arrays": medianOfTwoSortedArraysGrind,
  "reverse-linked-list": reverseLinkedListGrind,
  "merge-two-sorted-lists": mergeTwoSortedListsGrind,
  "reorder-list": reorderListGrind,
  "remove-nth-node-from-end-of-list": removeNthNodeFromEndOfListGrind,
  "copy-list-with-random-pointer": copyListWithRandomPointerGrind,
  "add-two-numbers": addTwoNumbersGrind,
  "linked-list-cycle": linkedListCycleGrind,
  "find-the-duplicate-number": findTheDuplicateNumberGrind,
  "lru-cache": lruCacheGrind,
  "merge-k-sorted-lists": mergeKSortedListsGrind,
  "reverse-nodes-in-k-group": reverseNodesInKGroupGrind,
  "invert-binary-tree": invertBinaryTreeGrind,
  "maximum-depth-of-binary-tree": maximumDepthOfBinaryTreeGrind,
  "diameter-of-binary-tree": diameterOfBinaryTreeGrind,
  "balanced-binary-tree": balancedBinaryTreeGrind,
  "same-tree": sameTreeGrind,
  "subtree-of-another-tree": subtreeOfAnotherTreeGrind,
  "lowest-common-ancestor-of-a-binary-search-tree": lowestCommonAncestorOfABinarySearchTreeGrind,
  "binary-tree-level-order-traversal": binaryTreeLevelOrderTraversalGrind,
  "binary-tree-right-side-view": binaryTreeRightSideViewGrind,
  "count-good-nodes-in-binary-tree": countGoodNodesInBinaryTreeGrind,
  "validate-binary-search-tree": validateBinarySearchTreeGrind,
  "kth-smallest-element-in-a-bst": kthSmallestElementInABSTGrind,
  "construct-binary-tree-from-preorder-and-inorder-traversal": constructBinaryTreeFromPreorderAndInorderTraversalGrind,
  "binary-tree-maximum-path-sum": binaryTreeMaximumPathSumGrind,
  "serialize-and-deserialize-binary-tree": serializeAndDeserializeBinaryTreeGrind,
  "implement-trie-prefix-tree": implementTriePrefixTreeGrind,
  "design-add-and-search-words-data-structure": designAddAndSearchWordsDataStructureGrind,
  "word-search-ii": wordSearchIIGrind,
  "kth-largest-element-in-a-stream": kthLargestElementInAStreamGrind,
  "last-stone-weight": lastStoneWeightGrind,
  "k-closest-points-to-origin": kClosestPointsToOriginGrind,
  "kth-largest-element-in-an-array": kthLargestElementInAnArrayGrind,
  "task-scheduler": taskSchedulerGrind,
  "design-twitter": designTwitterGrind,
  "find-median-from-data-stream": findMedianFromDataStreamGrind,
  "subsets": subsetsGrind,
  "combination-sum": combinationSumGrind,
  "permutations": permutationsGrind,
  "subsets-ii": subsetsIIGrind,
  "combination-sum-ii": combinationSumIIGrind,
  "word-search": wordSearchGrind,
  "palindrome-partitioning": palindromePartitioningGrind,
  "letter-combinations-of-a-phone-number": letterCombinationsOfAPhoneNumberGrind,
  "n-queens": nQueensGrind,
  "climbing-stairs": climbingStairsGrind,
  "min-cost-climbing-stairs": minCostClimbingStairsGrind,
  "house-robber": houseRobberGrind,
  "house-robber-ii": houseRobberIIGrind,
  "longest-palindromic-substring": longestPalindromicSubstringGrind,
  "palindromic-substrings": palindromicSubstringsGrind,
  "decode-ways": decodeWaysGrind,
  "coin-change": coinChangeGrind,
  "maximum-product-subarray": maximumProductSubarrayGrind,
  "word-break": wordBreakGrind,
  "longest-increasing-subsequence": longestIncreasingSubsequenceGrind,
  "partition-equal-subset-sum": partitionEqualSubsetSumGrind,
  "unique-paths": uniquePathsGrind,
  "longest-common-subsequence": longestCommonSubsequenceGrind,
  "best-time-to-buy-and-sell-stock-with-cooldown": bestTimeToBuyAndSellStockWithCooldownGrind,
  "coin-change-2": coinChange2Grind,
  "target-sum": targetSumGrind,
  "interleaving-string": interleavingStringGrind,
  "longest-increasing-path-in-a-matrix": longestIncreasingPathInAMatrixGrind,
  "edit-distance": editDistanceGrind,
  "distinct-subsequences": distinctSubsequencesGrind,
  "burst-balloons": burstBalloonsGrind,
  "regular-expression-matching": regularExpressionMatchingGrind,
  "number-of-islands": numberOfIslandsGrind,
  "clone-graph": cloneGraphGrind,
  "max-area-of-island": maxAreaOfIslandGrind,
  "pacific-atlantic-water-flow": pacificAtlanticWaterFlowGrind,
  "surrounded-regions": surroundedRegionsGrind,
  "rotting-oranges": rottingOrangesGrind,
  "walls-and-gates": wallsAndGatesGrind,
  "course-schedule": courseScheduleGrind,
  "course-schedule-ii": courseScheduleIIGrind,
  "redundant-connection": redundantConnectionGrind,
  "number-of-connected-components-in-an-undirected-graph": numberOfConnectedComponentsGrind,
  "graph-valid-tree": graphValidTreeGrind,
  "word-ladder": wordLadderGrind,
  "reconstruct-itinerary": reconstructItineraryGrind,
  "min-cost-to-connect-all-points": minCostToConnectAllPointsGrind,
  "maximum-subarray": maximumSubarrayGrind,
  "jump-game": jumpGameGrind,
  "jump-game-ii": jumpGameIIGrind,
  "gas-station": gasStationGrind,
  "hand-of-straights": handOfStraightsGrind,
  "merge-triplets-to-form-target-triplet": mergeTripletsToFormTargetTripletGrind,
  "partition-labels": partitionLabelsGrind,
  "valid-parenthesis-string": validParenthesisStringGrind,
  "insert-interval": insertIntervalGrind,
  "merge-intervals": mergeIntervalsGrind,
  "non-overlapping-intervals": nonOverlappingIntervalsGrind,
  "meeting-rooms": meetingRoomsGrind,
  "meeting-rooms-ii": meetingRoomsIIGrind,
  "rotate-image": rotateImageGrind,
  "spiral-matrix": spiralMatrixGrind,
  "set-matrix-zeroes": setMatrixZeroesGrind,
  "happy-number": happyNumberGrind,
  "plus-one": plusOneGrind,
  "powx-n": powXNGrind,
  "multiply-strings": multiplyStringsGrind,
  "detect-squares": detectSquaresGrind,
  "single-number": singleNumberGrind,
  "number-of-1-bits": numberOf1BitsGrind,
  "counting-bits": countingBitsGrind,
  "reverse-bits": reverseBitsGrind,
  "missing-number": missingNumberGrind,
  "sum-of-two-integers": sumOfTwoIntegersGrind,
  "reverse-integer": reverseIntegerGrind,
  "network-delay-time": networkDelayTimeGrind,
  "swim-in-rising-water": swimInRisingWaterGrind,
  "alien-dictionary": alienDictionaryGrind,
  "cheapest-flights-within-k-stops": cheapestFlightsWithinKStopsGrind,
  "minimum-interval-to-include-each-query": minimumIntervalToIncludeEachQueryGrind,
};

export function getGrindContent(slug: string): GrindProblemContent | null {
  if (handcrafted[slug]) return handcrafted[slug];
  const meta = getNeetCodeProblem(slug);
  if (!meta) return null;
  return generateGrindContent(meta);
}
