import type { GrindProblemContent } from "../types";

export const designTwitterGrind: GrindProblemContent = {
  slug: "design-twitter",
  pattern: "Heap + Design",
  dataStructures: ["Max-Heap", "HashMap", "HashSet"],
  depth: "full",
  realWorldAnalogy: "A social media feed showing the 10 most recent posts from people you follow, merged together in chronological order - like combining several sorted news streams and picking the most recent items.",
  analogy: "Design a simplified Twitter: postTweet, getNewsFeed (10 most recent tweets from followees + self), follow, unfollow.",
  intuition: "Store tweets per user with a global timestamp counter. For news feed, gather each followee's recent tweets and merge using a max-heap (ordered by timestamp) to get the top 10 most recent.",
  whyTricky: ["Must track global ordering across ALL users using a monotonically increasing timestamp/counter.", "Merging multiple users' tweet lists efficiently requires a heap, not just concatenation+sort every time."],
  hiddenClues: ["Global counter increments on every postTweet (gives chronological ordering).", "Each user's tweets stored as a list; only need to look at each user's MOST RECENT tweets for the top-10 merge.", "Max-heap merges: only need to consider the most recent tweet from each candidate user at a time."],
  constraints: ["1 ≤ userId, followerId, followeeId ≤ 500", "0 ≤ tweetId ≤ 10^4", "All operations combined ≤ 3×10^4"],
  examples: [
    {
      input: "postTweet(1,5), getNewsFeed(1)→[5], follow(1,2), postTweet(2,6), getNewsFeed(1)→[6,5]",
      output: "Feed shows most recent tweets from self and followees",
      explanation: "After following user 2, their tweets appear in user 1's feed, most recent first.",
    },
  ],
  edgeCases: ["User follows themselves (should not double-count)", "Unfollow before ever following", "More than 10 tweets across followees"],
  interviewerFocus: ["Why use a heap instead of collecting all tweets and sorting?", "How ensure global chronological ordering?"],
  whyBruteFirst: "Brute: collect ALL tweets from all followees, sort by time, take top 10. Optimal: max-heap merge, only examining recent tweets lazily.",
  approaches: [
    {
      level: "brute",
      title: "Brute Force — Collect All, Sort",
      intuition: "Gather every tweet from the user and all followees, sort by timestamp descending, take top 10.",
      whyBeginners: "Simple: get everything, sort it, grab the newest 10.",
      theory: "O(total tweets × log(total tweets)) per getNewsFeed call.",
      logicSteps: ["Collect all tweets from self + followees", "Sort by timestamp descending", "Take first 10"],
      code: `class Twitter {
    Map<Integer, List<int[]>> tweets = new HashMap<>();  // userId -> [(time, tweetId)]
    Map<Integer, Set<Integer>> following = new HashMap<>();
    int time = 0;

    void postTweet(int userId, int tweetId) {
        tweets.putIfAbsent(userId, new ArrayList<>());
        tweets.get(userId).add(new int[]{time++, tweetId});
    }

    List<Integer> getNewsFeed(int userId) {
        List<int[]> allTweets = new ArrayList<>(tweets.getOrDefault(userId, new ArrayList<>()));
        for (int followeeId : following.getOrDefault(userId, new HashSet<>())) {
            allTweets.addAll(tweets.getOrDefault(followeeId, new ArrayList<>()));
        }
        allTweets.sort((a, b) -> b[0] - a[0]);

        List<Integer> result = new ArrayList<>();
        for (int i = 0; i < Math.min(10, allTweets.size()); i++) {
            result.add(allTweets.get(i)[1]);
        }
        return result;
    }

    void follow(int followerId, int followeeId) {
        following.putIfAbsent(followerId, new HashSet<>());
        following.get(followerId).add(followeeId);
    }

    void unfollow(int followerId, int followeeId) {
        if (following.containsKey(followerId)) {
            following.get(followerId).remove(followeeId);
        }
    }
}`,
      codeAnnotations: [],
      dryRun: [],
      timeComplexity: "O(T log T) per feed request",
      timeWhy: "T = total tweets across all followees, sorted every call.",
      spaceComplexity: "O(total tweets)",
      spaceWhy: "Store every tweet ever posted.",
      weaknesses: ["Re-sorts ALL tweets even though we only need the top 10 - very wasteful for users with many tweets."],
      mistakes: [],
      quiz: {
        question: "Can we avoid sorting everything?",
        options: ["No", "Yes, use a max-heap to merge only the most recent candidates lazily", "Maybe", "Unlikely"],
        answer: 1,
      },
    },
    {
      level: "optimal",
      title: "Optimal — Max-Heap Merge (Lazy)",
      intuition: "Only look at each followee's MOST RECENT tweet at a time. Use a max-heap by timestamp to merge these candidates, popping the top and adding that user's NEXT most recent tweet.",
      whyBeginners: "Like merging multiple sorted stacks of papers by date: always take the most recent paper from the top candidates, then look at what's next on THAT particular stack.",
      theory: "O(F log F) per feed request where F = number of followees (plus self), much better when tweet counts are large.",
      logicSteps: [
        "Track global increasing timestamp for each postTweet",
        "getNewsFeed: for self + each followee, add their most recent tweet index to max-heap",
        "Pop from heap (most recent tweet), add to result, push that user's PREVIOUS tweet if exists",
        "Repeat until 10 tweets collected or heap empty",
      ],
      code: `class Twitter {
    Map<Integer, List<int[]>> tweets = new HashMap<>();  // userId -> [(time, tweetId)]
    Map<Integer, Set<Integer>> following = new HashMap<>();
    int time = 0;

    void postTweet(int userId, int tweetId) {
        tweets.putIfAbsent(userId, new ArrayList<>());
        tweets.get(userId).add(new int[]{time++, tweetId});
    }

    List<Integer> getNewsFeed(int userId) {
        // Max-heap: [time, tweetId, userId, indexInUserList]
        PriorityQueue<int[]> maxHeap = new PriorityQueue<>((a, b) -> b[0] - a[0]);

        Set<Integer> users = new HashSet<>(following.getOrDefault(userId, new HashSet<>()));
        users.add(userId);  // Include own tweets

        for (int uid : users) {
            List<int[]> userTweets = tweets.get(uid);
            if (userTweets != null && !userTweets.isEmpty()) {
                int lastIdx = userTweets.size() - 1;
                int[] tweet = userTweets.get(lastIdx);
                maxHeap.offer(new int[]{tweet[0], tweet[1], uid, lastIdx});
            }
        }

        List<Integer> result = new ArrayList<>();
        while (!maxHeap.isEmpty() && result.size() < 10) {
            int[] curr = maxHeap.poll();
            result.add(curr[1]);  // tweetId

            int uid = curr[2], idx = curr[3];
            if (idx > 0) {
                int[] prevTweet = tweets.get(uid).get(idx - 1);
                maxHeap.offer(new int[]{prevTweet[0], prevTweet[1], uid, idx - 1});
            }
        }

        return result;
    }

    void follow(int followerId, int followeeId) {
        if (followerId == followeeId) return;
        following.putIfAbsent(followerId, new HashSet<>());
        following.get(followerId).add(followeeId);
    }

    void unfollow(int followerId, int followeeId) {
        if (following.containsKey(followerId)) {
            following.get(followerId).remove(followeeId);
        }
    }
}`,
      codeAnnotations: [
        {
          line: "for (int uid : users) { ... maxHeap.offer(new int[]{tweet[0], tweet[1], uid, lastIdx}) }",
          why: "Seed the heap with only each user's SINGLE most recent tweet - not their entire history.",
        },
        {
          line: "if (idx > 0) { ... maxHeap.offer(new int[]{prevTweet[0], ...}) }",
          why: "After consuming a user's tweet, add their NEXT most recent one as a new candidate.",
        },
      ],
      dryRun: [],
      timeComplexity: "O(F log F)",
      timeWhy: "F = number of followees+self; heap never grows beyond F candidates at once.",
      spaceComplexity: "O(F)",
      spaceWhy: "Heap holds at most one candidate per followed user at a time.",
      weaknesses: ["More complex implementation than brute-force sort."],
      mistakes: [
        {
          bug: "Added ALL of a user's tweets to heap upfront",
          why: "Wasteful - only need to consider one candidate per user at a time, expanding lazily.",
        },
        {
          bug: "Didn't include self in the followee set for news feed",
          why: "News feed should include the user's OWN tweets too, not just followees.",
        },
      ],
      quiz: {
        question: "Why only add each user's MOST RECENT tweet initially?",
        options: ["Saves memory only", "Heap only needs to compare 'current candidates'; expand lazily as each is consumed", "Required by heap structure", "Arbitrary optimization"],
        answer: 1,
      },
    },
  ],
  visualSummary: "Brute: collect all + sort O(T log T). Optimal: lazy max-heap merge O(F log F).",
  fixTheCode: {
    brokenCode: `List<Integer> getNewsFeed(int userId) {
    PriorityQueue<int[]> maxHeap = new PriorityQueue<>((a, b) -> b[0] - a[0]);

    Set<Integer> users = new HashSet<>(following.getOrDefault(userId, new HashSet<>()));
    // BUG: forgot to add self!

    for (int uid : users) {
        List<int[]> userTweets = tweets.get(uid);
        if (userTweets != null && !userTweets.isEmpty()) {
            int lastIdx = userTweets.size() - 1;
            int[] tweet = userTweets.get(lastIdx);
            maxHeap.offer(new int[]{tweet[0], tweet[1], uid, lastIdx});
        }
    }
    // ... rest same
}`,
    bugs: [
      "Doesn't add the user's own ID to the 'users' set.",
      "News feed would miss the user's own tweets entirely.",
    ],
    fixedCode: `List<Integer> getNewsFeed(int userId) {
    PriorityQueue<int[]> maxHeap = new PriorityQueue<>((a, b) -> b[0] - a[0]);

    Set<Integer> users = new HashSet<>(following.getOrDefault(userId, new HashSet<>()));
    users.add(userId);  // FIX: include own tweets

    for (int uid : users) {
        List<int[]> userTweets = tweets.get(uid);
        if (userTweets != null && !userTweets.isEmpty()) {
            int lastIdx = userTweets.size() - 1;
            int[] tweet = userTweets.get(lastIdx);
            maxHeap.offer(new int[]{tweet[0], tweet[1], uid, lastIdx});
        }
    }
    // ... rest same
}`,
    debugSteps: [
      "Broken: user's own posted tweets never appear in their own feed",
      "Fixed: feed correctly includes both own tweets and followees' tweets",
    ],
  },
  timedMinutes: 35,
  timedPrompt: "Code the lazy max-heap merge design in 35 minutes.",
  masteryQuiz: [
    {
      category: "concept",
      question: "Why only seed heap with ONE tweet per user initially?",
      options: ["Arbitrary", "Avoids loading entire tweet history; expand lazily only as needed", "Required syntax", "Saves no time"],
      answer: 1,
    },
    {
      category: "design",
      question: "News feed should include?",
      options: ["Only followees' tweets", "Own tweets AND followees' tweets", "Only own tweets", "Random selection"],
      answer: 1,
    },
  ],
  takeaways: [
    "Global timestamp counter provides chronological ordering across all users.",
    "Lazy max-heap merge: only consider one candidate tweet per user at a time.",
    "Remember to include the user's own tweets in their news feed.",
  ],
  relatedPatterns: [
    "Merge k Sorted Lists (similar lazy heap-merge pattern)",
    "Task Scheduler (heap-based greedy design)",
  ],
};
