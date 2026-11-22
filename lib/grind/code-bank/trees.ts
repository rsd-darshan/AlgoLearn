import type { CodeBankEntry } from "./types";

export const treesBank: Record<string, CodeBankEntry> = {
  "invert-binary-tree": {
    pattern: "DFS/BFS",
    analogy: "Swap left and right branches at every family reunion photo — mirror the whole tree.",
    intuition: "Recursively swap left and right children at each node, then invert both subtrees.",
    whyTricky: [
      "Must swap BEFORE or AFTER recursion — order matters for clarity not correctness.",
      "Null base case is easy to forget.",
      "BFS with queue also works but DFS is simpler to write.",
    ],
    hiddenClues: ["Mirror the tree", "Swap children at every node", "Post-order or pre-order both work"],
    brute: `TreeNode invertTreeBrute(TreeNode root) {
    if (root == null) return null;
    TreeNode leftCopy = cloneTree(invertTreeBrute(root.left));
    TreeNode rightCopy = cloneTree(invertTreeBrute(root.right));
    root.left = rightCopy;
    root.right = leftCopy;
    return root;
}
TreeNode cloneTree(TreeNode node) {
    if (node == null) return null;
    return new TreeNode(node.val, cloneTree(node.left), cloneTree(node.right));
}`,
    optimal: `public TreeNode invertTree(TreeNode root) {
    if (root == null){
        return null;
    }
    TreeNode right = invertTree(root.right);
    TreeNode left = invertTree(root.left);
    root.left = right;
    root.right = left;
    return root;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(h)",
    bruteDry: [{ label: "4,2,7", lines: ["Clone inverted subtrees — extra allocation"] }],
    optimalDry: [
      { label: "Node 4", lines: ["swap 2 and 7 children", "invert left subtree", "invert right subtree"] },
      { label: "Result", lines: ["4 left=7 right=2 with mirrored grandchildren"] },
    ],
    visualSummary: "DFS swap left/right at each node O(n). In-place O(h) stack space.",
    fixTheCode: {
      brokenCode: `TreeNode invertTree(TreeNode root) {
    if (root == null) return null;
    invertTree(root.left);
    invertTree(root.right);
    // forgot to swap
    return root;
}`,
      bugs: ["Recurses but never swaps children — tree unchanged."],
      fixedCode: `TreeNode invertTree(TreeNode root) {
    if (root == null) return null;
    TreeNode tmp = root.left;
    root.left = invertTree(root.right);
    root.right = invertTree(tmp);
    return root;
}`,
      debugSteps: ["Print root.left/right before return", "Add swap after recursive calls", "Test single node"],
    },
    masteryQuiz: [
      { category: "concept", question: "Core operation at each node?", options: ["Sort children", "Swap left and right", "Delete root", "Add parent"], answer: 1 },
      { category: "complexity", question: "Time complexity?", options: ["O(h)", "O(n)", "O(log n)", "O(1)"], answer: 1 },
      { category: "dry-run", question: "Base case?", options: ["root.val==0", "root==null", "No children", "h==0"], answer: 1 },
    ],
    takeaways: ["Swap then recurse (or recurse then swap)", "Null guard first", "Classic warm-up DFS"],
    relatedPatterns: ["DFS/BFS", "Trees", "Same Tree"],
  },

  "maximum-depth-of-binary-tree": {
    pattern: "DFS",
    analogy: "Count floors in a building — go to the deepest room and track how many stairs you took.",
    intuition: "Depth = 1 + max(depth(left), depth(right)); empty tree depth 0.",
    whyTricky: [
      "Confusing height vs depth (same here).",
      "BFS level count is alternative.",
      "Stack overflow on skewed tree with recursion.",
    ],
    hiddenClues: ["Longest path from root to leaf", "1 + max of subtrees", "Null returns 0"],
    brute: `int maxDepthBrute(TreeNode root) {
    if (root == null) return 0;
    int max = 0;
    List<TreeNode> nodes = new ArrayList<>();
    collectNodes(root, nodes);
    for (TreeNode n : nodes) {
        max = Math.max(max, depthToRoot(n, root));
    }
    return max;
}`,
    optimal: `public int maxDepth(TreeNode root) {
    if(root == null){
        return 0;
    }
    else{
        int leftmax= maxDepth(root.left);
        int rightmax = maxDepth(root.right);
        return java.lang.Math.max(leftmax, rightmax) + 1;
    }
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(h)",
    bruteDry: [{ label: "Skewed tree", lines: ["Recompute depth for every node — redundant"] }],
    optimalDry: [
      { label: "3,9,20,null,null,15,7", lines: ["left depth 1, right depth 2", "maxDepth=1+2=3"] },
    ],
    visualSummary: "Recursive 1 + max(left, right). One visit per node O(n).",
    fixTheCode: {
      brokenCode: `int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return Math.max(maxDepth(root.left), maxDepth(root.right)); // missing +1
}`,
      bugs: ["Doesn't count current node — depth one too short."],
      fixedCode: `int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
      debugSteps: ["Single node should return 1", "Add 1 for current level", "Trace leaf returns 1"],
    },
    masteryQuiz: [
      { category: "concept", question: "Empty tree depth?", options: ["1", "0", "-1", "null"], answer: 1 },
      { category: "complexity", question: "Optimal time?", options: ["O(n)", "O(n²)", "O(log n)", "O(h) only"], answer: 0 },
      { category: "dry-run", question: "Single node depth?", options: ["0", "1", "2", "Depends"], answer: 1 },
    ],
    takeaways: ["1 + max(children)", "Null → 0", "BFS alternative counts levels"],
    relatedPatterns: ["DFS", "BFS", "Diameter of Binary Tree"],
  },

  "diameter-of-binary-tree": {
    pattern: "DFS",
    analogy: "Longest route between any two rooms in a building — may not pass through the lobby.",
    intuition: "At each node, diameter through node = leftHeight + rightHeight; track global max.",
    whyTricky: [
      "Longest path may not include root.",
      "Need height helper returning int, updating global max as side effect.",
      "Count edges not nodes — leftHeight + rightHeight gives edges through node.",
    ],
    hiddenClues: ["Any two nodes", "Path length in edges", "Combine subtree heights at each node"],
    brute: `int diameterBrute(TreeNode root) {
    if (root == null) return 0;
    int throughRoot = height(root.left) + height(root.right);
    return Math.max(throughRoot,
        Math.max(diameterBrute(root.left), diameterBrute(root.right)));
}
int height(TreeNode node) {
    if (node == null) return 0;
    return 1 + Math.max(height(node.left), height(node.right));
}`,
    optimal: `int maxDiameter = 0; 
public int diameterOfBinaryTree(TreeNode root) {
    getHeight(root);
    return maxDiameter;
}
private int getHeight(TreeNode node) {
    if (node == null) return 0; 
    int leftHeight = getHeight(node.left); 
    int rightHeight = getHeight(node.right); 
    maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight);
    return 1 + Math.max(leftHeight, rightHeight);
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(h)",
    optimalTime: "O(n)",
    optimalSpace: "O(h)",
    bruteDry: [{ label: "Recompute heights", lines: ["height called repeatedly on same subtrees"] }],
    optimalDry: [
      { label: "Leaf", lines: ["left=0, right=0, diameter candidate 0, return 1"] },
      { label: "Internal", lines: ["update global diameter with left+right", "return 1+max"] },
    ],
    visualSummary: "Brute recomputes heights O(n²). Optimal: one DFS computes height + updates diameter.",
    fixTheCode: {
      brokenCode: `int diameterOfBinaryTree(TreeNode root) {
    if (root == null) return 0;
    int left = diameterOfBinaryTree(root.left);
    int right = diameterOfBinaryTree(root.right);
    return left + right + 1; // counts nodes not edges, wrong combine
}`,
      bugs: ["Treats diameter as only through root and adds 1 for node count incorrectly."],
      fixedCode: `int diameter = 0;
int diameterOfBinaryTree(TreeNode root) {
    height(root);
    return diameter;
}
int height(TreeNode node) {
    if (node == null) return 0;
    int l = height(node.left), r = height(node.right);
    diameter = Math.max(diameter, l + r);
    return 1 + Math.max(l, r);
}`,
      debugSteps: ["Use global max for best path anywhere", "Return height from helper", "Diameter uses left+right edges"],
    },
    masteryQuiz: [
      { category: "concept", question: "Diameter through node uses?", options: ["left+right heights", "Only left", "Root val", "BFS levels"], answer: 0 },
      { category: "complexity", question: "Optimal time?", options: ["O(n²)", "O(n)", "O(h)", "O(log n)"], answer: 1 },
      { category: "debug", question: "Diameter counts?", options: ["Nodes", "Edges", "Levels", "Values"], answer: 1 },
    ],
    takeaways: ["Global max during height DFS", "left+right at each node", "Don't only check root path"],
    relatedPatterns: ["DFS", "Maximum Depth", "Binary Tree Maximum Path Sum"],
  },

  "balanced-binary-tree": {
    pattern: "DFS",
    analogy: "A mobile sculpture is balanced if no side hangs more than one level lower than the other.",
    intuition: "Return height if balanced; if |leftH - rightH| > 1 return -1 sentinel up the tree.",
    whyTricky: [
      "Naive check height at every node is O(n²).",
      "Must short-circuit when subtree already unbalanced.",
      "Sentinel -1 propagates imbalance.",
    ],
    hiddenClues: ["Every node |left-right| ≤ 1", "Combine height + balance check", "Early exit with -1"],
    brute: `boolean isBalancedBrute(TreeNode root) {
    if (root == null) return true;
    int diff = Math.abs(height(root.left) - height(root.right));
    return diff <= 1 && isBalancedBrute(root.left) && isBalancedBrute(root.right);
}
int height(TreeNode node) {
    if (node == null) return 0;
    return 1 + Math.max(height(node.left), height(node.right));
}`,
    optimal: `public boolean isBalanced(TreeNode root) {
    if (root == null) {
        return true;
    }
    int leftHeight = getHeight(root.left);
    int rightHeight = getHeight(root.right);
    if (Math.abs(leftHeight - rightHeight) > 1) {
        return false;
    }
    return isBalanced(root.left) && isBalanced(root.right);
}
private int getHeight(TreeNode node) {
    if (node == null) {
        return 0;
    }
    int leftHeight = getHeight(node.left);
    int rightHeight = getHeight(node.right);
    return Math.max(leftHeight, rightHeight) + 1;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(h)",
    optimalTime: "O(n)",
    optimalSpace: "O(h)",
    bruteDry: [{ label: "Deep tree", lines: ["Recompute height for every node"] }],
    optimalDry: [
      { label: "Balanced node", lines: ["left=1, right=1, return 2"] },
      { label: "Unbalanced", lines: ["|left-right|>1 → return -1 immediately"] },
    ],
    visualSummary: "Single DFS returns height or -1 if unbalanced — O(n) one pass.",
    fixTheCode: {
      brokenCode: `boolean isBalanced(TreeNode root) {
    if (root == null) return true;
    return Math.abs(height(root.left) - height(root.right)) <= 1;
}`,
      bugs: ["Only checks root balance — ignores imbalance deeper in tree."],
      fixedCode: `boolean isBalanced(TreeNode root) {
    return check(root) != -1;
}
int check(TreeNode node) {
    if (node == null) return 0;
    int left = check(node.left);
    if (left == -1) return -1;
    int right = check(node.right);
    if (right == -1) return -1;
    if (Math.abs(left - right) > 1) return -1;
    return 1 + Math.max(left, right);
}`,
      debugSteps: ["Test tree unbalanced only in left subtree", "Recurse on both sides", "Propagate -1"],
    },
    masteryQuiz: [
      { category: "concept", question: "Sentinel -1 means?", options: ["Height 0", "Subtree unbalanced", "Null node", "Leaf"], answer: 1 },
      { category: "complexity", question: "Optimal vs brute time?", options: ["Both O(n)", "O(n) vs O(n²)", "Both O(n²)", "O(log n)"], answer: 1 },
      { category: "dry-run", question: "Allowed height difference?", options: ["0 only", "At most 1", "Any", "2"], answer: 1 },
    ],
    takeaways: ["Combine balance + height", "-1 short-circuit", "Check all nodes not just root"],
    relatedPatterns: ["DFS", "Maximum Depth"],
  },

  "same-tree": {
    pattern: "DFS",
    analogy: "Compare two family trees node-by-node — structure and names must match exactly.",
    intuition: "Both null → true; one null → false; vals must match and recurse left+right.",
    whyTricky: [
      "Must check structure not just values.",
      "Order matters: p.left vs q.left not cross compare unless problem says.",
      "Iterative BFS with two queues works too.",
    ],
    hiddenClues: ["Identical structure and values", "Symmetric recursion", "Short-circuit on first mismatch"],
    brute: `boolean isSameTreeBrute(TreeNode p, TreeNode q) {
    List<Integer> preP = new ArrayList<>(), preQ = new ArrayList<>();
    preorder(p, preP); preorder(q, preQ);
    return preP.equals(preQ);
}
void preorder(TreeNode node, List<Integer> list) {
    if (node == null) { list.add(null); return; }
    list.add(node.val);
    preorder(node.left, list);
    preorder(node.right, list);
}`,
    optimal: `public boolean isSameTree(TreeNode p, TreeNode q) {
    if (p == null && q == null) {
        return true;
    }
    if (p == null || q == null){
        return false;
    }
    if(p.val != q.val){
        return false;
    }
    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(h)",
    bruteDry: [{ label: "Serialize both", lines: ["Include null markers in preorder lists", "Compare lists"] }],
    optimalDry: [
      { label: "Match", lines: ["p.val==q.val, recurse both left pairs and right pairs"] },
      { label: "Mismatch", lines: ["One null → false immediately"] },
    ],
    visualSummary: "Direct recursive structural compare O(n). Brute serializes then compares.",
    fixTheCode: {
      brokenCode: `boolean isSameTree(TreeNode p, TreeNode q) {
    if (p == null || q == null) return false;
    return p.val == q.val
        && isSameTree(p.left, q.left)
        && isSameTree(p.right, q.right);
}`,
      bugs: ["Both null should be true — returns false for two empty trees."],
      fixedCode: `boolean isSameTree(TreeNode p, TreeNode q) {
    if (p == null && q == null) return true;
    if (p == null || q == null) return false;
    return p.val == q.val
        && isSameTree(p.left, q.left)
        && isSameTree(p.right, q.right);
}`,
      debugSteps: ["Test p=null q=null", "Handle both-null before either-null", "Then compare vals"],
    },
    masteryQuiz: [
      { category: "concept", question: "Both trees empty?", options: ["false", "true", "null", "error"], answer: 1 },
      { category: "dry-run", question: "Compare which children?", options: ["p.left vs q.right", "p.left vs q.left", "Only roots", "Random"], answer: 1 },
      { category: "complexity", question: "Optimal time?", options: ["O(n)", "O(n²)", "O(h)", "O(1)"], answer: 0 },
    ],
    takeaways: ["Both null true", "One null false", "Match val + both subtrees"],
    relatedPatterns: ["DFS", "Subtree of Another Tree", "Invert Binary Tree"],
  },

  "subtree-of-another-tree": {
    pattern: "DFS",
    analogy: "Check if a smaller family tree appears as an exact branch inside a larger one.",
    intuition: "At each node of root, if isSameTree(node, subRoot) return true; else search left/right.",
    whyTricky: [
      "Must reuse same-tree check.",
      "subRoot can match at any node of root.",
      "String serialization can false-positive without null markers.",
    ],
    hiddenClues: ["Same tree helper", "Try match at every root node", "Pre-order with isSame check"],
    brute: `boolean isSubtreeBrute(TreeNode root, TreeNode subRoot) {
    String sRoot = serialize(root);
    String sSub = serialize(subRoot);
    return sRoot.contains(sSub);
}
String serialize(TreeNode node) {
    if (node == null) return "#,";
    return node.val + "," + serialize(node.left) + serialize(node.right);
}`,
    optimal: `public boolean isSame(TreeNode s, TreeNode t){
    if(s == null && t == null){
        return true;
    }
    if(s == null || t == null){
        return false;
    }
    if(s.val != t.val){
        return false;
    }
    return isSame(s.left, t.left) && isSame(s.right, t.right);
}
public boolean isSubtree(TreeNode root, TreeNode subRoot) {
    if(root == null){
        return false;
    }
    if(isSame(root, subRoot)){
        return true;
    }
    return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}`,
    bruteTime: "O(n + m)",
    bruteSpace: "O(n + m)",
    optimalTime: "O(n × m)",
    optimalSpace: "O(h)",
    bruteDry: [{ label: "Serialize", lines: ["root='3,4,#,...', check if contains sub serialization"] }],
    optimalDry: [
      { label: "Try at 3", lines: ["isSameTree fails"] },
      { label: "Try at 4", lines: ["matches subRoot → true"] },
    ],
    visualSummary: "DFS root: isSameTree at each node OR recurse. Reuse same-tree logic.",
    fixTheCode: {
      brokenCode: `boolean isSubtree(TreeNode root, TreeNode subRoot) {
    return isSameTree(root, subRoot);
}`,
      bugs: ["Only checks if entire root equals subRoot — misses deeper matches."],
      fixedCode: `boolean isSubtree(TreeNode root, TreeNode subRoot) {
    if (root == null) return false;
    if (isSameTree(root, subRoot)) return true;
    return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
}`,
      debugSteps: ["Draw match starting at non-root node", "OR left/right recursive search", "Reuse isSameTree"],
    },
    masteryQuiz: [
      { category: "concept", question: "Key helper function?", options: ["Sort", "isSameTree", "invertTree", "maxDepth"], answer: 1 },
      { category: "debug", question: "Naive substring serialize risk?", options: ["Too slow", "False match without null markers", "Memory", "Sorted order"], answer: 1 },
      { category: "dry-run", question: "If root null?", options: ["true", "false", "null", "check subRoot"], answer: 1 },
    ],
    takeaways: ["isSameTree at every node", "OR recurse left/right", "Careful serialization if used"],
    relatedPatterns: ["DFS", "Same Tree"],
  },

  "lowest-common-ancestor-of-a-binary-search-tree": {
    pattern: "BST",
    analogy: "In a sorted org chart, the lowest manager where one report is left and one is right.",
    intuition: "If both targets smaller → go left; both larger → go right; else current node is LCA.",
    whyTricky: [
      "BST ordering lets you decide direction without storing path.",
      "Values unique in many versions — p and q distinct.",
      "General binary tree LCA is harder (needs post-order).",
    ],
    hiddenClues: ["BST property", "Split point where p and q diverge", "No parent pointers needed"],
    brute: `TreeNode lowestCommonAncestorBrute(TreeNode root, TreeNode p, TreeNode q) {
    List<TreeNode> pathP = new ArrayList<>(), pathQ = new ArrayList<>();
    findPath(root, p, pathP);
    findPath(root, q, pathQ);
    TreeNode lca = null;
    for (int i = 0; i < Math.min(pathP.size(), pathQ.size()); i++) {
        if (pathP.get(i) != pathQ.get(i)) break;
        lca = pathP.get(i);
    }
    return lca;
}`,
    optimal: `public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    int parentval = root.val;
    int pVal= p.val;
    int qVal = q.val;
    if(pVal > parentval && qVal > parentval){
       return lowestCommonAncestor(root.right, p, q);
    }
    if(pVal<parentval && qVal<parentval){
        return lowestCommonAncestor(root.left, p, q);
    }
    else{
        return root;
    }
}`,
    bruteTime: "O(h)",
    bruteSpace: "O(h)",
    optimalTime: "O(h)",
    optimalSpace: "O(1)",
    bruteDry: [{ label: "Paths", lines: ["pathP=[6,2,0], pathQ=[6,8,7]", "last common 6"] }],
    optimalDry: [
      { label: "p=2,q=8 at 6", lines: ["one left one right → return 6"] },
      { label: "p=2,q=0", lines: ["both left → go to 2"] },
    ],
    visualSummary: "BST: walk toward split where p and q diverge — O(h) time, O(1) space.",
    fixTheCode: {
      brokenCode: `TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    if (p.val < root.val) return lowestCommonAncestor(root.left, p, q);
    if (p.val > root.val) return lowestCommonAncestor(root.right, p, q);
    return root;
}`,
      bugs: ["Only compares p to root — wrong direction when q is on other side."],
      fixedCode: `TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    while (root != null) {
        if (p.val < root.val && q.val < root.val) root = root.left;
        else if (p.val > root.val && q.val > root.val) root = root.right;
        else return root;
    }
    return null;
}`,
      debugSteps: ["Consider p left, q right of root", "Both must be same side to continue", "Else current is LCA"],
    },
    masteryQuiz: [
      { category: "concept", question: "When stop and return root?", options: ["Always at root", "p and q on different sides or equal", "At leaf", "p.val==q.val"], answer: 1 },
      { category: "complexity", question: "Optimal space?", options: ["O(n)", "O(h)", "O(1)", "O(log n)"], answer: 2 },
      { category: "dry-run", question: "Both p,q less than root?", options: ["Go right", "Go left", "Return root", "Stop"], answer: 1 },
    ],
    takeaways: ["Use BST ordering", "Split node is LCA", "Iterative O(1) space"],
    relatedPatterns: ["BST", "Binary Search"],
  },

  "binary-tree-level-order-traversal": {
    pattern: "BFS",
    analogy: "Read a family reunion photo row by row, left to right.",
    intuition: "Queue BFS; snapshot queue size each level; poll all nodes at that level, add children.",
    whyTricky: [
      "Must group by level not single flat list.",
      "Snapshot size BEFORE polling level.",
      "Null root returns empty list.",
    ],
    hiddenClues: ["Level order = BFS", "for (i=0; i<size; i++) poll", "Add left then right child"],
    brute: `List<List<Integer>> levelOrderBrute(TreeNode root) {
    List<List<Integer>> res = new ArrayList<>();
    if (root == null) return res;
    Map<Integer, List<Integer>> levels = new HashMap<>();
    dfs(root, 0, levels);
    for (int i = 0; i <= Collections.max(levels.keySet()); i++)
        res.add(levels.get(i));
    return res;
}
void dfs(TreeNode node, int depth, Map<Integer, List<Integer>> levels) {
    if (node == null) return;
    levels.computeIfAbsent(depth, k -> new ArrayList<>()).add(node.val);
    dfs(node.left, depth + 1, levels);
    dfs(node.right, depth + 1, levels);
}`,
    optimal: `List<List<Integer>> ans = new ArrayList<>();
public void order(TreeNode node, int level){
    if(ans.size() == level){
        ans.add(new ArrayList<Integer>());
    }
    ans.get(level).add(node.val);
    if(node.left != null){
        order(node.left, level+1);
    }
    if(node.right != null){
        order(node.right, level+1);
    }
}
public List<List<Integer>> levelOrder(TreeNode root) {
    if(root == null){
        return ans;
    }
    order(root, 0);
    return ans;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
    bruteDry: [{ label: "DFS depth map", lines: ["depth 0: [3]", "depth 1: [9,20]", "depth 2: [15,7]"] }],
    optimalDry: [
      { label: "Level 0", lines: ["size=1, poll 3, add 9,20"] },
      { label: "Level 1", lines: ["size=2, poll 9 and 20, add 15,7"] },
    ],
    visualSummary: "BFS with per-level size snapshot. Classic queue template for tree layers.",
    fixTheCode: {
      brokenCode: `List<List<Integer>> levelOrder(TreeNode root) {
    Queue<TreeNode> q = new LinkedList<>();
    q.offer(root);
    while (!q.isEmpty()) {
        TreeNode node = q.poll();
        // adds one node per level list — wrong grouping
    }
    return res;
}`,
      bugs: ["Polls one node at a time without level boundaries — flat BFS not grouped."],
      fixedCode: `while (!q.isEmpty()) {
    int size = q.size();
    List<Integer> level = new ArrayList<>();
    for (int i = 0; i < size; i++) {
        TreeNode node = q.poll();
        level.add(node.val);
        if (node.left != null) q.offer(node.left);
        if (node.right != null) q.offer(node.right);
    }
    res.add(level);
}`,
      debugSteps: ["Capture q.size() at start of each level", "Inner for loop polls entire level", "Then add level list to result"],
    },
    masteryQuiz: [
      { category: "concept", question: "Data structure for level order?", options: ["Stack", "Queue", "Heap", "Set"], answer: 1 },
      { category: "dry-run", question: "When record level size?", options: ["After polling", "Before inner for-loop", "Never", "At end"], answer: 1 },
      { category: "complexity", question: "Time?", options: ["O(n)", "O(n log n)", "O(h)", "O(n²)"], answer: 0 },
    ],
    takeaways: ["BFS + size snapshot", "Offer children after poll", "Empty root → []"],
    relatedPatterns: ["BFS", "Binary Tree Right Side View"],
  },

  "binary-tree-right-side-view": {
    pattern: "BFS/DFS",
    analogy: "Stand to the right of the tree — the first node you see at each depth is the right side view.",
    intuition: "BFS: last node in each level. DFS: visit right before left, record first node at each depth.",
    whyTricky: [
      "Right side = last node per level in BFS.",
      "DFS must track depth and only record first visit at each depth.",
      "Not simply all right children.",
    ],
    hiddenClues: ["One node per depth", "Last in level (BFS) or first right-first DFS", "Depth tracking"],
    brute: `List<Integer> rightSideViewBrute(TreeNode root) {
    List<List<Integer>> levels = levelOrder(root);
    List<Integer> res = new ArrayList<>();
    for (List<Integer> level : levels) res.add(level.get(level.size() - 1));
    return res;
}`,
    optimal: `public List<Integer> rightSideView(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    if (root == null) {
        return result;
    }
    Queue<TreeNode> queue = new LinkedList<>();
    queue.add(root);
    while (!queue.isEmpty()) {
        int levelSize = queue.size();
        for (int i = 0; i < levelSize; i++) {
            TreeNode currentNode = queue.poll();
            if (i == levelSize - 1) {
                result.add(currentNode.val);
            }
            if (currentNode.left != null) {
                queue.add(currentNode.left);
            }
            if (currentNode.right != null) {
                queue.add(currentNode.right);
            }
        }
    }
    return result;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(h)",
    bruteDry: [{ label: "Full level order", lines: ["Take last of each level list"] }],
    optimalDry: [
      { label: "DFS right first", lines: ["depth 0: add 1", "depth 1: add 3 (right before left)"] },
    ],
    visualSummary: "DFS right-first records first node per depth. Equivalent to last node in BFS level.",
    fixTheCode: {
      brokenCode: `void dfs(TreeNode node, int depth, List<Integer> res) {
    if (node == null) return;
    res.add(node.val); // adds every node
    dfs(node.right, depth + 1, res);
    dfs(node.left, depth + 1, res);
}`,
      bugs: ["Adds all nodes — not one per depth."],
      fixedCode: `void dfs(TreeNode node, int depth, List<Integer> res) {
    if (node == null) return;
    if (depth == res.size()) res.add(node.val);
    dfs(node.right, depth + 1, res);
    dfs(node.left, depth + 1, res);
}`,
      debugSteps: ["res.size() equals current depth when first seen", "Visit right child first", "Skip duplicate depths"],
    },
    masteryQuiz: [
      { category: "concept", question: "DFS order for this problem?", options: ["Left first", "Right first", "Inorder", "Random"], answer: 1 },
      { category: "dry-run", question: "When add to result in DFS?", options: ["Every node", "depth == res.size()", "Leaf only", "Root only"], answer: 1 },
      { category: "complexity", question: "Time?", options: ["O(n)", "O(h)", "O(log n)", "O(n²)"], answer: 0 },
    ],
    takeaways: ["One node per depth", "Right-before-left DFS", "BFS last-in-level equivalent"],
    relatedPatterns: ["BFS", "DFS", "Level Order Traversal"],
  },

  "count-good-nodes-in-binary-tree": {
    pattern: "DFS",
    analogy: "A hiker is 'good' if no one on the path from the trailhead had a higher badge number.",
    intuition: "DFS passing max-so-far; count node if node.val >= max; update max for children.",
    whyTricky: [
      "Root is always good.",
      "Max tracks path from root not global tree max.",
      "Use max(maxSoFar, node.val) when recursing.",
    ],
    hiddenClues: ["Path max from root", "Good if val >= path max", "Preorder with updated max"],
    brute: `int goodNodesBrute(TreeNode root) {
    int count = 0;
    List<TreeNode> nodes = new ArrayList<>();
    collect(root, nodes);
    for (TreeNode n : nodes) {
        if (isGood(n, root)) count++;
    }
    return count;
}
boolean isGood(TreeNode node, TreeNode root) {
    int max = Integer.MIN_VALUE;
    for (TreeNode p : pathFromRoot(node, root))
        max = Math.max(max, p.val);
    return node.val >= max;
}`,
    optimal: `public int goodNodes(TreeNode root) {
    return countGoodNodes(root, Integer.MIN_VALUE);
}
private int countGoodNodes(TreeNode node, int maxSoFar) {
    if (node == null) {
        return 0;
    }
    int count = 0;
    if (node.val >= maxSoFar) {
        count = 1; 
        maxSoFar = node.val; 
    }
    count += countGoodNodes(node.left, maxSoFar);
    count += countGoodNodes(node.right, maxSoFar);
    return count;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(h)",
    optimalTime: "O(n)",
    optimalSpace: "O(h)",
    bruteDry: [{ label: "Per node path scan", lines: ["Recompute path max for every node"] }],
    optimalDry: [
      { label: "Root 3", lines: ["maxSoFar=3, count=1"] },
      { label: "Child 4", lines: ["4>=3 good; max becomes 4"] },
      { label: "Child 1 under 4", lines: ["1<4 not good"] },
    ],
    visualSummary: "DFS carry max on path from root. Count when node.val >= maxSoFar.",
    fixTheCode: {
      brokenCode: `int dfs(TreeNode node, int maxSoFar) {
    if (node == null) return 0;
    int count = (node.val >= maxSoFar) ? 1 : 0;
    return count + dfs(node.left, maxSoFar) + dfs(node.right, maxSoFar);
    // forgot to update maxSoFar
}`,
      bugs: ["Never updates maxSoFar — descendants compare against stale max."],
      fixedCode: `int dfs(TreeNode node, int maxSoFar) {
    if (node == null) return 0;
    int count = (node.val >= maxSoFar) ? 1 : 0;
    maxSoFar = Math.max(maxSoFar, node.val);
    return count + dfs(node.left, maxSoFar) + dfs(node.right, maxSoFar);
}`,
      debugSteps: ["Update max before recursing to children", "Root val as initial maxSoFar", "Trace decreasing path"],
    },
    masteryQuiz: [
      { category: "concept", question: "maxSoFar tracks max on?", options: ["Entire tree", "Path from root", "Left subtree", "Level"], answer: 1 },
      { category: "dry-run", question: "Root always good?", options: ["No", "Yes", "Only if val>0", "If leaf"], answer: 1 },
      { category: "complexity", question: "Optimal time?", options: ["O(n²)", "O(n)", "O(h)", "O(log n)"], answer: 1 },
    ],
    takeaways: ["Pass max down path", "Update max before children", "Root counts as good"],
    relatedPatterns: ["DFS", "Validate BST"],
  },

  "validate-binary-search-tree": {
    pattern: "BST",
    analogy: "Every branch must stay within the min-max ticket range allowed by ancestors.",
    intuition: "DFS with (min, max) bounds; node must be in (min, max); pass tighter bounds to children.",
    whyTricky: [
      "Only checking node vs immediate children fails (e.g. left-right grandchild).",
      "Use long or null bounds for MIN/MAX.",
      "Inorder strictly increasing is alternative.",
    ],
    hiddenClues: ["All left descendants < node < all right", "Range shrinks down tree", "Not just parent compare"],
    brute: `boolean isValidBSTBrute(TreeNode root) {
    if (root == null) return true;
    return validLeft(root.left, root.val) && validRight(root.right, root.val)
        && isValidBSTBrute(root.left) && isValidBSTBrute(root.right);
}
boolean validLeft(TreeNode node, int val) {
    if (node == null) return true;
    if (node.val >= val) return false;
    return validLeft(node.left, val) && validLeft(node.right, val);
}`,
    optimal: `public Integer prev;
public boolean isValidBST(TreeNode root) {
    prev = null;
    return inOrder(root);
}
public boolean inOrder(TreeNode root){
    if(root == null){
        return true;
    }
    if(!inOrder(root.left)){
        return false;
    }
    if(prev != null && root.val<= prev){
        return false;
    }
    prev = root.val;
    return inOrder(root.right);
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(h)",
    optimalTime: "O(n)",
    optimalSpace: "O(h)",
    bruteDry: [{ label: "Only local check", lines: ["Misses 5 in left subtree of 10 with root 5"] }],
    optimalDry: [
      { label: "Node 5", lines: ["range (-∞, +∞)", "left bound null, right null OK"] },
      { label: "Left child 1", lines: ["max bound 5", "right child must be <5"] },
    ],
    visualSummary: "Pass (min,max) ranges down tree O(n). Brute local compare misses global BST rule.",
    fixTheCode: {
      brokenCode: `boolean isValidBST(TreeNode root) {
    if (root == null) return true;
    if (root.left != null && root.left.val >= root.val) return false;
    if (root.right != null && root.right.val <= root.val) return false;
    return isValidBST(root.left) && isValidBST(root.right);
}`,
      bugs: ["Only compares immediate children — violates BST on deeper nodes."],
      fixedCode: `boolean isValidBST(TreeNode root) {
    return validate(root, null, null);
}
boolean validate(TreeNode node, Integer min, Integer max) {
    if (node == null) return true;
    if (min != null && node.val <= min) return false;
    if (max != null && node.val >= max) return false;
    return validate(node.left, min, node.val)
        && validate(node.right, node.val, max);
}`,
      debugSteps: ["Test tree with bad grandchild", "Pass bounds not just parent val", "Use <= and >= carefully"],
    },
    masteryQuiz: [
      { category: "concept", question: "Left child max bound?", options: ["Parent val", "node.val from parent", "Infinity", "0"], answer: 1 },
      { category: "debug", question: "Local parent check fails when?", options: ["Large tree", "Bad node deep in subtree", "Null root", "Duplicates allowed"], answer: 1 },
      { category: "complexity", question: "Optimal time?", options: ["O(n)", "O(n²)", "O(h)", "O(log n)"], answer: 0 },
    ],
    takeaways: ["Range propagation", "Integer bounds nullable", "Inorder alternative"],
    relatedPatterns: ["BST", "DFS", "Kth Smallest in BST"],
  },

  "kth-smallest-element-in-a-bst": {
    pattern: "Inorder",
    analogy: "BST inorder reads sorted numbers — the kth number read is the answer.",
    intuition: "Iterative inorder with stack; count nodes visited; return kth popped value.",
    whyTricky: [
      "Recursive inorder works but stack simulates it.",
      "Go left as far as possible, then process, then go right.",
      "k is 1-indexed.",
    ],
    hiddenClues: ["BST inorder sorted", "Stop early at k", "Stack-based inorder"],
    brute: `int kthSmallestBrute(TreeNode root, int k) {
    List<Integer> vals = new ArrayList<>();
    inorder(root, vals);
    return vals.get(k - 1);
}
void inorder(TreeNode node, List<Integer> vals) {
    if (node == null) return;
    inorder(node.left, vals);
    vals.add(node.val);
    inorder(node.right, vals);
}`,
    optimal: `public int kthSmallest(TreeNode root, int k) {
    int[] count = {0};
    int[] result = {0};
    inorder(root, k, count, result);
    return result[0];
}

private void inorder(TreeNode node, int k, int[] count, int[] result) {
    if (node == null) return;
    inorder(node.left, k, count, result);
    count[0]++;
    if (count[0] == k) {
        result[0] = node.val;
        return;
    }
    inorder(node.right, k, count, result);
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(h + k)",
    optimalSpace: "O(h)",
    bruteDry: [{ label: "Full inorder", lines: ["[1,2,3,4]", "k=3 → 3"] }],
    optimalDry: [
      { label: "Push left spine", lines: ["stack 3,1", "pop 1, k=2"] },
      { label: "Pop 2", lines: ["k=1"] },
      { label: "Pop 3", lines: ["k=0 → return 3"] },
    ],
    visualSummary: "Inorder traversal — iterative stack stops at kth node. Brute stores all values.",
    fixTheCode: {
      brokenCode: `int kthSmallest(TreeNode root, int k) {
    if (root == null) return -1;
    int leftCount = size(root.left);
    if (k == leftCount + 1) return root.val;
    if (k <= leftCount) return kthSmallest(root.left, k);
    return kthSmallest(root.right, k - leftCount - 1);
}
int size(TreeNode node) { /* O(n) each call */ return node == null ? 0 : 1 + size(node.left) + size(node.right); }`,
      bugs: ["Works logically but size() is O(n) per node — O(n²) total without caching."],
      fixedCode: `int kthSmallest(TreeNode root, int k) {
    Deque<TreeNode> stack = new ArrayDeque<>();
    TreeNode cur = root;
    while (cur != null || !stack.isEmpty()) {
        while (cur != null) { stack.push(cur); cur = cur.left; }
        cur = stack.pop();
        if (--k == 0) return cur.val;
        cur = cur.right;
    }
    return -1;
}`,
      debugSteps: ["Avoid recomputing subtree sizes", "Use inorder count", "Decrement k on each pop"],
    },
    masteryQuiz: [
      { category: "concept", question: "Why inorder on BST?", options: ["Preorder sorted", "Inorder gives sorted order", "Postorder", "Level order"], answer: 1 },
      { category: "dry-run", question: "After pop, next move?", options: ["Go left", "Go right", "Stop", "Push root"], answer: 1 },
      { category: "complexity", question: "Iterative early-stop time?", options: ["O(n) always", "O(h + k)", "O(h)", "O(k²)"], answer: 1 },
    ],
    takeaways: ["Inorder = sorted in BST", "Stack template", "Decrement k on visit"],
    relatedPatterns: ["Inorder", "BST", "Validate BST"],
  },

  "construct-binary-tree-from-preorder-and-inorder-traversal": {
    pattern: "Tree Build",
    analogy: "First photo in preorder is the group leader; inorder splits members into left and right teams.",
    intuition: "preorder[0]=root; find root in inorder to split left/right; recurse on subarrays.",
    whyTricky: [
      "Copying subarrays is O(n) per level → O(n²).",
      "HashMap inorder value → index for O(1) split.",
      "Subarray bounds with leftSize from inorder split.",
    ],
    hiddenClues: ["Preorder gives root first", "Inorder locates root middle", "Map indices for speed"],
    brute: `TreeNode buildTreeBrute(int[] preorder, int[] inorder) {
    if (preorder.length == 0) return null;
    int rootVal = preorder[0];
    TreeNode root = new TreeNode(rootVal);
    int idx = 0;
    while (inorder[idx] != rootVal) idx++;
    int[] leftIn = Arrays.copyOfRange(inorder, 0, idx);
    int[] rightIn = Arrays.copyOfRange(inorder, idx + 1, inorder.length);
    int[] leftPre = Arrays.copyOfRange(preorder, 1, 1 + leftIn.length);
    int[] rightPre = Arrays.copyOfRange(preorder, 1 + leftIn.length, preorder.length);
    root.left = buildTreeBrute(leftPre, leftIn);
    root.right = buildTreeBrute(rightPre, rightIn);
    return root;
}`,
    optimal: `public TreeNode buildTree(int[] preorder, int[] inorder) {
    Map<Integer, Integer> inMap = new HashMap<>();
    for (int i = 0; i < inorder.length; i++) inMap.put(inorder[i], i);
    return build(preorder, 0, preorder.length - 1, inorder, 0, inorder.length - 1, inMap);
}

private TreeNode build(int[] pre, int ps, int pe, int[] in, int is, int ie, Map<Integer, Integer> inMap) {
    if (ps > pe || is > ie) return null;
    TreeNode root = new TreeNode(pre[ps]);
    int mid = inMap.get(root.val);
    int leftSize = mid - is;
    root.left  = build(pre, ps + 1, ps + leftSize, in, is, mid - 1, inMap);
    root.right = build(pre, ps + leftSize + 1, pe, in, mid + 1, ie, inMap);
    return root;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
    bruteDry: [{ label: "pre=[3,9,20], in=[9,3,20]", lines: ["root 3", "copy subarrays for 9 and 20"] }],
    optimalDry: [
      { label: "Root 3", lines: ["mid=1 in inorder", "leftSize=1"] },
      { label: "Recurse", lines: ["pre[1..1]=9, pre[2..2]=20"] },
    ],
    visualSummary: "Root from preorder[0]; split inorder; recurse with index ranges + HashMap O(n).",
    fixTheCode: {
      brokenCode: `root.left = build(pre, preLo + 1, preHi, in, inLo, mid - 1, map);`,
      bugs: ["Left preorder range too large — includes right subtree nodes."],
      fixedCode: `int leftSize = mid - inLo;
root.left = build(pre, preLo + 1, preLo + leftSize, in, inLo, mid - 1, map);
root.right = build(pre, preLo + leftSize + 1, preHi, in, mid + 1, inHi, map);`,
      debugSteps: ["Compute leftSize from inorder", "Left pre range length = leftSize", "Right pre starts after leftSize"],
    },
    masteryQuiz: [
      { category: "concept", question: "Which traversal gives root first?", options: ["Inorder", "Preorder", "Postorder", "Level"], answer: 1 },
      { category: "dry-run", question: "leftSize equals?", options: ["mid", "mid - inLo", "preHi - preLo", "inHi"], answer: 1 },
      { category: "optimization", question: "HashMap stores?", options: ["Preorder indices", "Inorder value → index", "Node refs", "Heights"], answer: 1 },
    ],
    takeaways: ["Preorder root, inorder split", "leftSize drives pre ranges", "Map for O(1) mid lookup"],
    relatedPatterns: ["Tree Build", "DFS", "Hash Map"],
  },

  "binary-tree-maximum-path-sum": {
    pattern: "DFS",
    analogy: "Best toll-road profit through the network — path can bend anywhere, not required through root.",
    intuition: "Post-order: gain = max(0, left)+val+max(0,right) updates global; return max(0,val+max(left,right)) to parent.",
    whyTricky: [
      "Negative nodes — use max(0, subtree contribution).",
      "Global max vs return value to parent differ.",
      "Path is any connected sequence — not necessarily root-to-leaf.",
    ],
    hiddenClues: ["Split at node for best path", "Return one arm to parent", "Global max side effect"],
    brute: `int maxPathSumBrute(TreeNode root) {
    int max = Integer.MIN_VALUE;
    List<TreeNode> nodes = new ArrayList<>();
    collect(root, nodes);
    for (TreeNode start : nodes)
        for (TreeNode end : nodes)
            max = Math.max(max, pathSum(start, end, root));
    return max;
}`,
    optimal: `int maxSum = Integer.MIN_VALUE;
public int maxGain(TreeNode node){
    if(node == null){
        return 0;
    }
    int leftGain = Math.max(maxGain(node.left), 0);
    int rightGain = Math.max(maxGain(node.right),0);
    int priceNewPath = node.val + leftGain + rightGain;
    maxSum = Math.max(maxSum, priceNewPath);
    return node.val+Math.max(leftGain, rightGain);
}
public int maxPathSum(TreeNode root) {
    maxGain(root);
    return maxSum;
}`,
    bruteTime: "O(n²)",
    bruteSpace: "O(h)",
    optimalTime: "O(n)",
    optimalSpace: "O(h)",
    bruteDry: [{ label: "All pairs", lines: ["Try every start/end node path — expensive"] }],
    optimalDry: [
      { label: "Node -10", lines: ["left=0, right=0, path through -10 maybe skip with max(0,.)"] },
      { label: "Node 2", lines: ["left=1, right=3, update max with 1+2+3=6", "return 2+3=5 to parent"] },
    ],
    visualSummary: "Post-order: update global with left+val+right; return val+best child to parent.",
    fixTheCode: {
      brokenCode: `int gain(TreeNode node) {
    if (node == null) return 0;
    int left = gain(node.left);
    int right = gain(node.right);
    maxSum = Math.max(maxSum, left + node.val + right);
    return node.val + Math.max(left, right);
}`,
      bugs: ["Allows negative subtree contributions — path sum incorrectly low."],
      fixedCode: `int gain(TreeNode node) {
    if (node == null) return 0;
    int left = Math.max(0, gain(node.left));
    int right = Math.max(0, gain(node.right));
    maxSum = Math.max(maxSum, left + node.val + right);
    return node.val + Math.max(left, right);
}`,
      debugSteps: ["Wrap child gains with max(0,...)", "Global uses both arms", "Return only one arm + val"],
    },
    masteryQuiz: [
      { category: "concept", question: "Return to parent uses how many children?", options: ["Both", "At most one branch", "None", "All ancestors"], answer: 1 },
      { category: "dry-run", question: "Why max(0, child gain)?", options: ["Style", "Skip negative-contribution subtrees", "BST rule", "Height"], answer: 1 },
      { category: "complexity", question: "Optimal time?", options: ["O(n)", "O(n²)", "O(h)", "O(log n)"], answer: 0 },
    ],
    takeaways: ["Global max at each node split", "Return single arm", "max(0, child) for negatives"],
    relatedPatterns: ["DFS", "Diameter of Binary Tree"],
  },

  "serialize-and-deserialize-binary-tree": {
    pattern: "BFS/DFS",
    analogy: "Write a family tree as a string recipe; rebuild by reading tokens in the same order.",
    intuition: "BFS with 'null' markers for missing children; deserialize by reading queue order and rebuilding.",
    whyTricky: [
      "Must encode nulls to preserve tree shape.",
      "Delimiter choice — commas with null token 'null'.",
      "Preorder with # nulls is DFS alternative.",
    ],
    hiddenClues: ["Lossless format needs null markers", "BFS level order common", "Queue rebuild mirrors serialize"],
    brute: `public class CodecBrute {
    public String serialize(TreeNode root) {
        return new Gson().toJson(root); // requires custom TreeNode adapter or breaks
    }
    public TreeNode deserialize(String data) {
        return null;
    }
}`,
    optimal: `public class Codec {
    public String recserialize(TreeNode root, String str){
        if(root == null){
            str += "null,";
        }
        else{
            str += str.valueOf(root.val) +",";
            str = recserialize(root.left, str);
            str = recserialize(root.right, str);
        }
        return str;
    }
    public String serialize(TreeNode root) {
        return recserialize(root, "");
    }
    public TreeNode recdeserialize(List<String> strs){
        if(strs.get(0).equals("null")){
            strs.remove(0);
            return null;
        }
        TreeNode root = new TreeNode(Integer.valueOf(strs.get(0)));
        strs.remove(0);
        root.left= recdeserialize(strs);
        root.right = recdeserialize(strs);
        return root;
    }
    public TreeNode deserialize(String data) {
        String[] strArray = data.split(",");
        List<String> strList = new LinkedList<String>(Arrays.asList(strArray));
        return recdeserialize(strList);
    }
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
    bruteDry: [{ label: "JSON without nulls", lines: ["Cannot distinguish missing children — shape lost"] }],
    optimalDry: [
      { label: "Serialize 1,2,3", lines: ["1,2,3,null,null,null,null,"] },
      { label: "Deserialize", lines: ["Read 1 as root", "assign left=2 right=3 from queue"] },
    ],
    visualSummary: "BFS serialize with null tokens; deserialize with queue assigning left/right in order.",
    fixTheCode: {
      brokenCode: `public String serialize(TreeNode root) {
    if (root == null) return "";
    return root.val + "," + serialize(root.left) + serialize(root.right);
}`,
      bugs: ["Preorder without null markers — cannot deserialize unambiguously."],
      fixedCode: `public String serialize(TreeNode root) {
    if (root == null) return "";
    StringBuilder sb = new StringBuilder();
    Queue<TreeNode> q = new LinkedList<>();
    q.offer(root);
    while (!q.isEmpty()) {
        TreeNode node = q.poll();
        if (node == null) sb.append("null,");
        else {
            sb.append(node.val).append(",");
            q.offer(node.left);
            q.offer(node.right);
        }
    }
    return sb.toString();
}`,
      debugSteps: ["Include null placeholders in output", "BFS ensures shape preserved", "Match deserialize index order"],
    },
    masteryQuiz: [
      { category: "concept", question: "Why encode null?", options: ["Compression", "Preserve tree structure", "Sorting", "BST only"], answer: 1 },
      { category: "dry-run", question: "Deserialize assigns children in?", options: ["Random order", "Left then right per parent", "Right only", "Level reverse"], answer: 1 },
      { category: "complexity", question: "Both operations time?", options: ["O(n)", "O(n log n)", "O(h)", "O(n²)"], answer: 0 },
    ],
    takeaways: ["Null markers required", "BFS serialize/deserialize pair", "Queue drives rebuild"],
    relatedPatterns: ["BFS", "DFS", "Tree Build"],
  },
};
