import type { GrindProblemContent } from "../types";

export const groupAnagramsGrind: GrindProblemContent = {
  slug: "group-anagrams",
  pattern: "Hash Map",
  dataStructures: ["HashMap", "Sorting"],
  depth: "full",
  realWorldAnalogy:
    "Imagine you have a pile of scrambled word cards. You want to group them so that all anagrams sit together. 'listen', 'silent', 'enlist' go in one pile. 'evil', 'live', 'veil' go in another. You're sorting by meaning, not alphabetical order.",
  analogy:
    "Given a list of words, group all anagrams together. Words in the same group have the same letters (just rearranged).",
  intuition:
    "Return a list of lists, where each inner list contains all anagrams grouped together. Order doesn't matter.",
  whyTricky: [
    "How do you IDENTIFY which words are anagrams? You can't compare every pair.",
    "How do you GROUP them once identified? You need a key that represents 'anagram-ness'.",
    "What's the most efficient key? Sorted letters, or frequency count?",
  ],
  hiddenClues: [
    "The 'key' to grouping is: every anagram will sort to the same string.",
    "'listen' sorted = 'eilnst'. 'silent' sorted = 'eilnst'. Same key!",
    "Use HashMap: key=sorted string, value=list of all words with that key.",
  ],
  constraints: [
    "1 ≤ strs.length ≤ 10^4",
    "0 ≤ strs[i].length ≤ 100",
    "strs[i] consists of lowercase English letters",
  ],
  examples: [
    {
      input: 'strs = ["eat","tea","ate","eat","tan","ate"]',
      output: '[["eat","tea","ate","eat"],["tan"]]',
      explanation:
        "'eat', 'tea', 'ate', 'ate' all have same letters (grouped). 'tan' is alone.",
    },
    {
      input: 'strs = [""]',
      output: '[[""]]',
      explanation: "Empty string groups by itself.",
    },
  ],
  edgeCases: [
    "Single character words → each is its own 'sorted' version",
    "Empty string → should be grouped separately",
    "All words are anagrams → one big group",
    "No words are anagrams → each in its own group",
  ],
  interviewerFocus: [
    "How do you identify if two words are anagrams?",
    "What's a good 'key' to group by?",
    "Could you use frequency count instead of sorting?",
    "Why HashMap instead of other data structures?",
  ],
  whyBruteFirst:
    "The brute force is to compare every word with every other word. Slow but clear. Then we realize: 'if I sort each word, anagrams have the same sorted form!' That's the insight.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Compare Every Pair",
      intuition: "Compare each word with every other word. If they're anagrams, group them together.",
      whyBeginners: "Simple idea: just check if two words are anagrams, then manually build groups.",
      theory: "For each word, check if it's already in a group. If not, find all anagrams and add them to a new group.",
      logicSteps: [
        "Create an empty list of groups",
        "For each word in the input list:",
        "  Check if this word is already in some group",
        "  If not, create a new group for it",
        "  Find ALL other words that are anagrams of this word",
        "  Add all of them to this group",
        "Return all groups",
      ],
      code: `List<List<String>> groupAnagrams(String[] strs) {
    List<List<String>> result = new ArrayList<>();
    boolean[] visited = new boolean[strs.length];

    // For each word
    for (int i = 0; i < strs.length; i++) {
        if (visited[i]) continue;  // Already in a group

        // Create new group for this word
        List<String> group = new ArrayList<>();
        group.add(strs[i]);
        visited[i] = true;

        // Find all anagrams of strs[i]
        for (int j = i + 1; j < strs.length; j++) {
            if (!visited[j] && isAnagram(strs[i], strs[j])) {
                group.add(strs[j]);
                visited[j] = true;
            }
        }
        result.add(group);
    }
    return result;
}

// Helper: check if two strings are anagrams
private boolean isAnagram(String a, String b) {
    if (a.length() != b.length()) return false;
    int[] count = new int[26];
    for (int i = 0; i < a.length(); i++) {
        count[a.charAt(i) - 'a']++;
        count[b.charAt(i) - 'a']--;
    }
    for (int c : count) if (c != 0) return false;
    return true;
}`,
      codeAnnotations: [
        {
          line: "boolean[] visited",
          why: "Track which words are already grouped so we don't process them twice.",
        },
        {
          line: "if (visited[i]) continue",
          why: "Skip words already in a group.",
        },
        {
          line: "isAnagram(strs[i], strs[j])",
          why: "Helper function: check if two words are anagrams (frequency count approach).",
        },
      ],
      dryRun: [
        {
          label: 'strs = ["eat","tea","ate"]',
          lines: [
            "i=0: strs[0]='eat', create group=['eat']",
            "  j=1: isAnagram('eat','tea')? yes → add 'tea'",
            "  j=2: isAnagram('eat','ate')? yes → add 'ate'",
            "  group=['eat','tea','ate']",
            "i=1: strs[1]='tea' already visited, skip",
            "i=2: strs[2]='ate' already visited, skip",
            "result = [['eat','tea','ate']]",
          ],
        },
      ],
      timeComplexity: "O(n² × m log m)",
      timeWhy: "n words, checking every pair = n². For each pair, check if anagram = O(m log m) where m is word length (sorting). Total = O(n² × m log m).",
      spaceComplexity: "O(n)",
      spaceWhy: "visited array of size n.",
      weaknesses: [
        "Very slow for large inputs. n² is bad when n is 10,000.",
        "Unnecessary work comparing words we know aren't anagrams.",
      ],
      mistakes: [
        {
          bug: "Forgot to mark visited",
          why: "You'll add the same word to multiple groups.",
        },
      ],
      quiz: {
        question: "Why is this brute force O(n²)?",
        options: [
          "Two nested loops comparing pairs",
          "Sorting takes n² time",
          "HashMap access is O(n)",
          "String comparison is O(n²)",
        ],
        answer: 0,
      },
    },
    {
      level: "optimal",
      title: "Optimal — HashMap with Sorted String as Key",
      intuition: "Sort each word. Anagrams have the same sorted form. Use that sorted form as a key in a HashMap. All anagrams group under the same key.",
      whyBeginners: "Genius idea: instead of comparing pairs, just sort each word. 'eat', 'tea', 'ate' all sort to 'aet'. Use 'aet' as the key!",
      theory: "HashMap: key = sorted version of word, value = list of all words with that sorted key.",
      logicSteps: [
        "Create a HashMap: key=sorted string, value=list of words",
        "For each word in input:",
        "  Sort the word alphabetically",
        "  Use sorted version as key",
        "  Add word to the list for that key",
        "Return all the lists from the HashMap",
      ],
      code: `List<List<String>> groupAnagrams(String[] strs) {
    // HashMap: key=sorted string, value=list of words with that sorted form
    Map<String, List<String>> map = new HashMap<>();

    for (String word : strs) {
        // Step 1: Sort the word to get the key
        char[] chars = word.toCharArray();
        Arrays.sort(chars);
        String key = new String(chars);  // Sorted version: "eat" → "aet"

        // Step 2: If key doesn't exist, create a new list
        if (!map.containsKey(key)) {
            map.put(key, new ArrayList<>());
        }

        // Step 3: Add word to the list for this key
        map.get(key).add(word);
    }

    // Step 4: Return all lists
    return new ArrayList<>(map.values());
}`,
      codeAnnotations: [
        {
          line: "Map<String, List<String>> map",
          why: "HashMap storing: key=sorted string, value=list of anagrams with that sorted form.",
        },
        {
          line: "Arrays.sort(chars)",
          why: "'eat' → ['e','a','t'] → sorted → ['a','e','t'] → 'aet'",
        },
        {
          line: "new String(chars)",
          why: "Convert char array back to string. This is the key.",
        },
        {
          line: "if (!map.containsKey(key))",
          why: "Only create list if we haven't seen this key before.",
        },
        {
          line: "map.values()",
          why: "Return all the lists (the groups). Order doesn't matter!",
        },
      ],
      dryRun: [
        {
          label: 'strs = ["eat","tea","ate"]',
          lines: [
            "Initialize map = {}",
            "",
            "word='eat':",
            "  chars=['e','a','t']",
            "  After sort: ['a','e','t']",
            "  key='aet'",
            "  map['aet'] = ['eat']",
            "",
            "word='tea':",
            "  chars=['t','e','a']",
            "  After sort: ['a','e','t']",
            "  key='aet'",
            "  map['aet'] = ['eat','tea']",
            "",
            "word='ate':",
            "  chars=['a','t','e']",
            "  After sort: ['a','e','t']",
            "  key='aet'",
            "  map['aet'] = ['eat','tea','ate']",
            "",
            "Return map.values() = [['eat','tea','ate']]",
          ],
        },
      ],
      timeComplexity: "O(n × m log m)",
      timeWhy: "n words. For each word, sort it = O(m log m) where m is word length. Total = O(n × m log m). Much better than O(n² × m log m)!",
      spaceComplexity: "O(n × m)",
      spaceWhy: "HashMap stores all n words (each of size ~m). Worst case all words are unique = O(n × m).",
      weaknesses: [
        "Sorting each word takes O(m log m). Could use frequency count O(m) instead, but sorting is simpler to understand.",
      ],
      mistakes: [
        {
          bug: "Used unsorted word as key",
          why: "Then 'eat' and 'tea' would have different keys and wouldn't group.",
        },
        {
          bug: "Forgot to check if key exists before adding",
          why: "NullPointerException when trying to add to non-existent list.",
        },
      ],
      quiz: {
        question: "Why does sorting the word create a valid grouping key?",
        options: [
          "Sorting removes duplicates",
          "Anagrams become identical after sorting",
          "Sorting alphabetically is standard",
          "It makes HashMap faster",
        ],
        answer: 1,
      },
      pausePrompt: "Before reading: manually sort 'listen', 'silent', 'enlist'. What do you get?",
    },
  ],
  visualSummary: "Brute force: O(n²) comparing pairs. Optimal: O(n × m log m) using HashMap with sorted string as key.",
  fixTheCode: {
    brokenCode: `List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> map = new HashMap<>();

    for (String word : strs) {
        // BUG: forgot to sort!
        String key = word;

        if (!map.containsKey(key)) {
            map.put(key, new ArrayList<>());
        }
        map.get(key).add(word);
    }
    return new ArrayList<>(map.values());
}`,
    bugs: [
      "Used unsorted word as key. 'eat' and 'tea' are different keys!",
      "Won't group anagrams because they have different orderings.",
    ],
    fixedCode: `List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> map = new HashMap<>();

    for (String word : strs) {
        // FIX: sort the word to create the key
        char[] chars = word.toCharArray();
        Arrays.sort(chars);
        String key = new String(chars);

        if (!map.containsKey(key)) {
            map.put(key, new ArrayList<>());
        }
        map.get(key).add(word);
    }
    return new ArrayList<>(map.values());
}`,
    debugSteps: [
      "Test: ['eat','tea','ate'] → Without sort: 3 separate groups (wrong!)",
      "Test: ['eat','tea','ate'] → With sort: all under key 'aet' (correct!)",
      "The sort is the crucial step that identifies anagrams",
    ],
  },
  timedMinutes: 20,
  timedPrompt: "Code the HashMap solution in 20 minutes. Explain why sorting is the key insight.",
  masteryQuiz: [
    {
      category: "concept",
      question: "What property do all anagrams share when sorted?",
      options: [
        "Same length",
        "Same first letter",
        "Identical sorted form",
        "Same frequency count",
      ],
      answer: 2,
    },
    {
      category: "technique",
      question: "Why use HashMap instead of sorting the entire list?",
      options: [
        "HashMap is faster to sort",
        "HashMap groups by key automatically",
        "Sorting takes O(n²) time",
        "HashMap uses less memory",
      ],
      answer: 1,
    },
    {
      category: "complexity",
      question: "Time complexity of optimal solution?",
      options: [
        "O(n log n)",
        "O(n × m log m) where m is word length",
        "O(n²)",
        "O(n)",
      ],
      answer: 1,
    },
  ],
  takeaways: [
    "Use a HashMap with a 'canonical form' as key (sorted string for anagrams)",
    "Sorting each word = identifying its anagram family",
    "Could also use frequency count instead of sorting (O(m) instead of O(m log m))",
    "Return map.values() to get all the groups",
  ],
  relatedPatterns: [
    "Valid Anagram (identify if two words are anagrams)",
    "Word Pattern (similar grouping idea with different pattern)",
  ],
};
