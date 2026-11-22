import type { CodeBankEntry } from "./types";

export const linkedListBank: Record<string, CodeBankEntry> = {
  "reverse-linked-list": {
    pattern: "Linked List",
    analogy: "Flip every arrow in a treasure hunt so the last clue becomes the starting point.",
    intuition: "Reverse in-place by rewiring next pointers: save next, point curr back to prev, slide both forward.",
    whyTricky: [
      "Forgetting to save next before rewiring loses the rest of the list.",
      "Returning curr instead of prev after the loop.",
      "Brute force rebuild works but wastes O(n) extra space.",
    ],
    hiddenClues: ["In-place reversal", "Three pointers: prev, curr, next", "New head is prev when curr is null"],
    brute: `ListNode reverseBrute(ListNode head) {
    List<Integer> vals = new ArrayList<>();
    ListNode cur = head;
    while (cur != null) {
        vals.add(cur.val);
        cur = cur.next;
    }
    Collections.reverse(vals);
    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;
    for (int v : vals) {
        tail.next = new ListNode(v);
        tail = tail.next;
    }
    return dummy.next;
}`,
    optimal: `public ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode curr = head;
    while(curr!= null){
        ListNode temp = curr.next;
        curr.next = prev;
        prev= curr;
        curr = temp;
    }
    return prev;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
    bruteDry: [
      { label: "1→2→3", lines: ["vals=[1,2,3]", "reverse → [3,2,1]", "rebuild new list 3→2→1"] },
    ],
    optimalDry: [
      { label: "Step 1", lines: ["prev=null, curr=1", "next=2, 1→null, prev=1, curr=2"] },
      { label: "Step 2", lines: ["prev=1, curr=2", "2→1, prev=2, curr=3"] },
      { label: "Done", lines: ["curr=null → return prev=3 (new head)"] },
    ],
    visualSummary: "Brute: copy values → reverse array → rebuild. Optimal: flip pointers in one pass O(1) space.",
    fixTheCode: {
      brokenCode: `ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode curr = head;
    while (curr != null) {
        curr.next = prev;
        prev = curr;
        curr = curr.next; // lost rest of list — should save next first
    }
    return prev;
}`,
      bugs: ["Sets curr.next = prev before saving curr.next — skips nodes after the first flip."],
      fixedCode: `ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode curr = head;
    while (curr != null) {
        ListNode next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`,
      debugSteps: ["Trace 1→2→3", "After first iteration curr jumps to null", "Save next before rewiring"],
    },
    masteryQuiz: [
      { category: "concept", question: "Which pointer is the new head after reversal?", options: ["curr", "prev", "head", "next"], answer: 1 },
      { category: "dry-run", question: "After processing node 2 in 1→2→3, prev points to?", options: ["1", "2", "3", "null"], answer: 1 },
      { category: "complexity", question: "Optimal space complexity?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: 1 },
    ],
    takeaways: ["Save next before flip", "Return prev not curr", "Three-pointer template for in-place reversal"],
    relatedPatterns: ["Linked List", "Two Pointers"],
  },

  "merge-two-sorted-lists": {
    pattern: "Linked List",
    analogy: "Merge two sorted lines of people by always picking whoever has the smaller ticket number.",
    intuition: "Dummy head + tail pointer; attach the smaller of l1/l2 each step; append leftovers.",
    whyTricky: [
      "Forgetting to attach remaining nodes after one list ends.",
      "Creating new nodes instead of rewiring existing ones.",
      "Brute sort ignores that lists are already sorted.",
    ],
    hiddenClues: ["Both lists sorted", "Dummy node simplifies head handling", "Compare and advance one pointer"],
    brute: `ListNode mergeTwoListsBrute(ListNode l1, ListNode l2) {
    List<Integer> vals = new ArrayList<>();
    while (l1 != null) { vals.add(l1.val); l1 = l1.next; }
    while (l2 != null) { vals.add(l2.val); l2 = l2.next; }
    Collections.sort(vals);
    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;
    for (int v : vals) {
        tail.next = new ListNode(v);
        tail = tail.next;
    }
    return dummy.next;
}`,
    optimal: `public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
    ListNode dummy = new ListNode(1);
    ListNode merge = dummy;
    while(list1 != null && list2 != null){
        if(list1.val <= list2.val){
            merge.next = list1;
            list1 = list1.next;
        }
        else{
            merge.next = list2;
            list2 = list2.next;
        }
        merge = merge.next;
    }
    if(merge.next == list1){
        merge.next = list2;
    }
    else{
        merge.next = list1;
    }
    return dummy.next;
}`,
    bruteTime: "O(n log n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n + m)",
    optimalSpace: "O(1)",
    bruteDry: [{ label: "1→3, 2→4", lines: ["vals=[1,3,2,4]", "sort → [1,2,3,4]", "rebuild"] }],
    optimalDry: [
      { label: "Compare 1 vs 2", lines: ["attach 1", "l1→3, tail at 1"] },
      { label: "Compare 3 vs 2", lines: ["attach 2", "l2→4"] },
      { label: "Compare 3 vs 4", lines: ["attach 3, then append 4"] },
    ],
    visualSummary: "Brute: collect + sort O(n log n). Optimal: merge like merge sort merge step O(n+m).",
    fixTheCode: {
      brokenCode: `ListNode mergeTwoLists(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;
    while (l1 != null && l2 != null) {
        if (l1.val <= l2.val) {
            tail.next = l1;
            l1 = l1.next;
        } else {
            tail.next = l2;
            l2 = l2.next;
        }
        // forgot tail = tail.next
    }
    return dummy.next;
}`,
      bugs: ["Never advances tail — infinite loop re-attaching same node."],
      fixedCode: `ListNode mergeTwoLists(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;
    while (l1 != null && l2 != null) {
        if (l1.val <= l2.val) {
            tail.next = l1;
            l1 = l1.next;
        } else {
            tail.next = l2;
            l2 = l2.next;
        }
        tail = tail.next;
    }
    tail.next = (l1 != null) ? l1 : l2;
    return dummy.next;
}`,
      debugSteps: ["Trace two nodes", "Notice tail stuck at dummy", "Advance tail after each attach"],
    },
    masteryQuiz: [
      { category: "concept", question: "Why use a dummy head?", options: ["Sort faster", "Avoid special-casing first node", "Save memory", "Required for recursion"], answer: 1 },
      { category: "dry-run", question: "After attaching smaller node, what must update?", options: ["Only l1", "tail and the list pointer that was used", "Return head", "Nothing"], answer: 1 },
      { category: "complexity", question: "Optimal time?", options: ["O(n log n)", "O(n + m)", "O(n²)", "O(1)"], answer: 1 },
    ],
    takeaways: ["Dummy + tail pattern", "Append leftover list in one line", "Don't sort when already sorted"],
    relatedPatterns: ["Linked List", "Merge k Sorted Lists"],
  },

  "reorder-list": {
    pattern: "Linked List",
    analogy: "Interleave two decks: first card, last card, second card, second-to-last, and so on.",
    intuition: "Find middle, reverse second half, merge alternating nodes from first and second halves.",
    whyTricky: [
      "Finding the correct middle (slow/fast for even vs odd length).",
      "Must reverse second half before merging.",
      "Merging must not create cycles — detach carefully.",
    ],
    hiddenClues: ["L0→Ln→L1→Ln-1 pattern", "Split at middle", "Reverse + zip merge"],
    brute: `void reorderListBrute(ListNode head) {
    List<Integer> vals = new ArrayList<>();
    ListNode cur = head;
    while (cur != null) {
        vals.add(cur.val);
        cur = cur.next;
    }
    int i = 0, j = vals.size() - 1;
    cur = head;
    while (i < j) {
        cur.val = vals.get(i++);
        cur = cur.next;
        cur.val = vals.get(j--);
        cur = cur.next;
    }
    if (i == j && cur != null) cur.val = vals.get(i);
}`,
    optimal: `public void reorderList(ListNode head) {
    if(head == null){
        return;
    }
    ListNode slow = head, fast = head;
    while(fast != null && fast.next != null){
        slow = slow.next;
        fast = fast.next.next;
    }
    ListNode prev = null, curr = slow, temp;
    while(curr != null){
        temp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = temp;
    }
    ListNode first = head, second = prev;
    while (second.next != null){
        temp = first.next;
        first.next = second;
        first = temp;
        temp = second.next;
        second.next = first;
        second = temp;
    }
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
    bruteDry: [{ label: "1→2→3→4", lines: ["vals=[1,2,3,4]", "rewrite values → 1,4,2,3"] }],
    optimalDry: [
      { label: "Find mid", lines: ["slow at 2, split: 1→2 | 3→4"] },
      { label: "Reverse 2nd", lines: ["3→4 becomes 4→3"] },
      { label: "Zip", lines: ["1→4→2→3"] },
    ],
    visualSummary: "Brute: store values and rewrite. Optimal: mid → reverse half → alternating merge in-place.",
    fixTheCode: {
      brokenCode: `void reorderList(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    // forgot slow.next = null — first half still links into second
    ListNode second = slow.next;
    // ... reverse and merge
}`,
      bugs: ["Never breaks link at middle — zip merge creates a cycle."],
      fixedCode: `void reorderList(ListNode head) {
    if (head == null || head.next == null) return;
    ListNode slow = head, fast = head;
    while (fast.next != null && fast.next.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    ListNode second = slow.next;
    slow.next = null;
    // reverse second half, then zip merge
}`,
      debugSteps: ["Draw list after 'find mid'", "Check if first half still points into second", "Set slow.next = null before reverse"],
    },
    masteryQuiz: [
      { category: "concept", question: "Three phases of optimal solution?", options: ["Sort, merge, print", "Mid, reverse half, zip", "Hash, swap, delete", "BFS only"], answer: 1 },
      { category: "dry-run", question: "After split on 1→2→3→4, first half ends at?", options: ["3", "2", "4", "1"], answer: 1 },
      { category: "complexity", question: "Optimal extra space?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: 1 },
    ],
    takeaways: ["Slow/fast for midpoint", "Cut list before reverse", "Zip merge with saved next pointers"],
    relatedPatterns: ["Linked List", "Two Pointers", "Reverse Linked List"],
  },

  "remove-nth-node-from-end-of-list": {
    pattern: "Two Pointers",
    analogy: "Two runners on a track: give the second a n-step head start; when the first finishes, the second is at the node to remove.",
    intuition: "Dummy node + fast advances n+1 steps, then both move until fast hits null; slow.next is the target.",
    whyTricky: [
      "Off-by-one on how far fast moves before the chase.",
      "Removing head requires dummy node.",
      "Brute two-pass works but interview wants one pass.",
    ],
    hiddenClues: ["Nth from end = length - n from start", "Gap of n between pointers", "Dummy handles head removal"],
    brute: `ListNode removeNthFromEndBrute(ListNode head, int n) {
    int len = 0;
    ListNode cur = head;
    while (cur != null) { len++; cur = cur.next; }
    if (n == len) return head.next;
    cur = head;
    for (int i = 0; i < len - n - 1; i++) cur = cur.next;
    cur.next = cur.next.next;
    return head;
}`,
    optimal: `public ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(1);
    dummy.next = head;
    ListNode front = dummy;
    ListNode back = dummy;
    for(int i=0; i<=n; i++){
        front = front.next;
    }
    while(front != null){
        front = front.next;
        back = back.next;
    }
    back.next = back.next.next;
    return dummy.next;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(1)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
    bruteDry: [{ label: "1→2→3→4→5, n=2", lines: ["len=5", "stop at node 3", "remove 4 → 1→2→3→5"] }],
    optimalDry: [
      { label: "Fast +n+1", lines: ["fast moves 3 steps from dummy on n=2"] },
      { label: "Chase", lines: ["both advance until fast=null", "slow before node to delete"] },
      { label: "Remove", lines: ["slow.next = slow.next.next"] },
    ],
    visualSummary: "Brute: count length then second walk. Optimal: one pass with n+1 gap via dummy + two pointers.",
    fixTheCode: {
      brokenCode: `ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode slow = head, fast = head;
    for (int i = 0; i < n; i++) fast = fast.next;
    while (fast != null) {
        slow = slow.next;
        fast = fast.next;
    }
    slow.next = slow.next.next; // fails when removing head
    return head;
}`,
      bugs: ["No dummy node — cannot remove head; slow ends on node to delete not before it."],
      fixedCode: `ListNode removeNthFromEnd(ListNode head, int n) {
    ListNode dummy = new ListNode(0, head);
    ListNode slow = dummy, fast = dummy;
    for (int i = 0; i <= n; i++) fast = fast.next;
    while (fast != null) {
        slow = slow.next;
        fast = fast.next;
    }
    slow.next = slow.next.next;
    return dummy.next;
}`,
      debugSteps: ["Test n equals list length (remove head)", "Add dummy", "Move fast n+1 steps not n"],
    },
    masteryQuiz: [
      { category: "concept", question: "Why dummy node?", options: ["Faster traversal", "Remove head uniformly", "Required for sorting", "Memory"], answer: 1 },
      { category: "dry-run", question: "Fast moves how many steps initially for n=2?", options: ["2", "3", "1", "n"], answer: 1 },
      { category: "debug", question: "Bug when removing head without dummy?", options: ["NullPointer", "Can't skip first node cleanly", "Infinite loop", "Wrong val"], answer: 1 },
    ],
    takeaways: ["Dummy for head edge case", "Fast leads by n+1", "slow ends BEFORE node to delete"],
    relatedPatterns: ["Two Pointers", "Linked List"],
  },

  "copy-list-with-random-pointer": {
    pattern: "Hash Map",
    analogy: "Clone a scavenger hunt: first build a copy of every clue location, then wire each copy's random bonus clue.",
    intuition: "Pass 1: map each old node to its deep copy. Pass 2: set next and random on copies using the map.",
    whyTricky: [
      "Random pointer can point anywhere — can't resolve in one pass without map.",
      "Interleaving trick saves space but is harder to explain.",
      "Must copy before wiring random or you lose old references.",
    ],
    hiddenClues: ["Deep copy every node", "Map old → new", "Two passes: create then link"],
    brute: `Node copyRandomListBrute(Node head) {
    if (head == null) return null;
    Map<Node, Node> map = new HashMap<>();
    Node cur = head;
    while (cur != null) {
        map.put(cur, new Node(cur.val));
        cur = cur.next;
    }
    cur = head;
    while (cur != null) {
        map.get(cur).next = map.get(cur.next);
        map.get(cur).random = map.get(cur.random);
        cur = cur.next;
    }
    return map.get(head);
}`,
    optimal: `HashMap<Node, Node> visitedNode = new HashMap<Node, Node>();
public Node copyRandomList(Node head) {
    if(head == null){
        return null;
    }
    if(this.visitedNode.containsKey(head)){
        return this.visitedNode.get(head);
    }
       Node node = new Node(head.val, null, null);
       this.visitedNode.put(head, node);
       node.next = copyRandomList(head.next);
       node.random = copyRandomList(head.random);
       return node;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(n)",
    bruteDry: [{ label: "A→B, A.random=C", lines: ["map A→A', B→B', C→C'", "wire A'.next=B', A'.random=C'"] }],
    optimalDry: [{ label: "Pass 1", lines: ["Create copy for each node, store in map"] }, { label: "Pass 2", lines: ["Set next/random on copies via map lookups"] }],
    visualSummary: "Two-pass HashMap clone: create all copies, then wire next and random. O(n) time and space.",
    fixTheCode: {
      brokenCode: `Node copyRandomList(Node head) {
    Map<Node, Node> map = new HashMap<>();
    Node cur = head;
    while (cur != null) {
        Node copy = new Node(cur.val);
        copy.next = cur.next == null ? null : new Node(cur.next.val); // wrong: new nodes each time
        map.put(cur, copy);
        cur = cur.next;
    }
    return map.get(head);
}`,
      bugs: ["Creates fresh nodes when wiring next instead of using map — random links break."],
      fixedCode: `Node copyRandomList(Node head) {
    if (head == null) return null;
    Map<Node, Node> map = new HashMap<>();
    Node cur = head;
    while (cur != null) {
        map.put(cur, new Node(cur.val));
        cur = cur.next;
    }
    cur = head;
    while (cur != null) {
        Node copy = map.get(cur);
        copy.next = map.get(cur.next);
        copy.random = map.get(cur.random);
        cur = cur.next;
    }
    return map.get(head);
}`,
      debugSteps: ["Separate create pass from link pass", "Always fetch partner from map", "map.get(null) returns null safely"],
    },
    masteryQuiz: [
      { category: "concept", question: "Why two passes?", options: ["Sorting", "Random may point ahead — need all copies first", "Recursion limit", "Java requirement"], answer: 1 },
      { category: "complexity", question: "Space for map approach?", options: ["O(1)", "O(n)", "O(log n)", "O(n²)"], answer: 1 },
      { category: "debug", question: "map.get(null) returns?", options: ["Exception", "null", "head", "Undefined"], answer: 1 },
    ],
    takeaways: ["Clone nodes first, wire second", "HashMap old→new", "Handles null next/random via map.get"],
    relatedPatterns: ["Hash Map", "Linked List"],
  },

  "add-two-numbers": {
    pattern: "Linked List",
    analogy: "Add two numbers on paper digit-by-digit from the ones place, carrying overflow to the next column.",
    intuition: "Walk both lists while carry exists; sum digits + carry; build result with dummy tail.",
    whyTricky: [
      "Lists can differ in length — loop until both null AND carry is 0.",
      "Creating new nodes vs mutating — must append new digit nodes.",
      "Carry after last digit (e.g. 5+5=10).",
    ],
    hiddenClues: ["Reverse digit order in lists", "carry variable", "Dummy + tail for building"],
    brute: `ListNode addTwoNumbersBrute(ListNode l1, ListNode l2) {
    BigInteger a = BigInteger.ZERO, b = BigInteger.ZERO;
    BigInteger ten = BigInteger.TEN;
    while (l1 != null) { a = a.multiply(ten).add(BigInteger.valueOf(l1.val)); l1 = l1.next; }
    while (l2 != null) { b = b.multiply(ten).add(BigInteger.valueOf(l2.val)); l2 = l2.next; }
    BigInteger sum = a.add(b);
    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;
    if (sum.equals(BigInteger.ZERO)) return new ListNode(0);
    while (sum.compareTo(BigInteger.ZERO) > 0) {
        tail.next = new ListNode(sum.mod(ten).intValue());
        tail = tail.next;
        sum = sum.divide(ten);
    }
    return reverseList(dummy.next); // need reverse helper for digit order
}`,
    optimal: `public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode ans = dummy;
    int carry = 0;
    while(l1 != null || l2 != null || carry != 0){
        int x = (l1 != null) ? l1.val : 0;
        int y = (l2 != null) ? l2.val : 0;
        int sum = carry+ x+y;
        carry = sum/10;
        ans.next = new ListNode(sum%10);
        ans = ans.next;
        if(l1 != null){
            l1 = l1.next;
        }
        if(l2 != null){
            l2 = l2.next;
        }
    }
    return dummy.next;
}`,
    bruteTime: "O(max(m,n))",
    bruteSpace: "O(max(m,n))",
    optimalTime: "O(max(m,n))",
    optimalSpace: "O(max(m,n))",
    bruteDry: [{ label: "2→4→3 + 5→6→4", lines: ["BigInteger 342+465=807", "build digits, reverse"] }],
    optimalDry: [
      { label: "3+4+carry0", lines: ["sum=7, digit 7, carry 0"] },
      { label: "4+6", lines: ["sum=10, digit 0, carry 1"] },
      { label: "2+5+carry1", lines: ["sum=8 → 7→0→8"] },
    ],
    visualSummary: "Simulate grade-school addition with carry. One pass O(max(m,n)) — no BigInteger needed.",
    fixTheCode: {
      brokenCode: `ListNode addTwoNumbers(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;
    int carry = 0;
    while (l1 != null && l2 != null) {
        int sum = l1.val + l2.val + carry;
        carry = sum / 10;
        tail.next = new ListNode(sum % 10);
        tail = tail.next;
        l1 = l1.next;
        l2 = l2.next;
    }
    return dummy.next;
}`,
      bugs: ["Stops when one list ends — ignores remaining digits and final carry."],
      fixedCode: `ListNode addTwoNumbers(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;
    int carry = 0;
    while (l1 != null || l2 != null || carry != 0) {
        int sum = carry;
        if (l1 != null) { sum += l1.val; l1 = l1.next; }
        if (l2 != null) { sum += l2.val; l2 = l2.next; }
        carry = sum / 10;
        tail.next = new ListNode(sum % 10);
        tail = tail.next;
    }
    return dummy.next;
}`,
      debugSteps: ["Test 9→9 + 1", "Loop must continue while carry≠0", "Use OR not AND in while condition"],
    },
    masteryQuiz: [
      { category: "concept", question: "Loop condition should include carry because?", options: ["Style", "Final carry creates extra digit", "Sorting", "Null nodes"], answer: 1 },
      { category: "dry-run", question: "7+8 digit sum carry?", options: ["0", "1", "7", "8"], answer: 1 },
      { category: "complexity", question: "Optimal time?", options: ["O(n log n)", "O(max(m,n))", "O(n²)", "O(1)"], answer: 1 },
    ],
    takeaways: ["carry / 10 and sum % 10", "Loop while l1 OR l2 OR carry", "Dummy tail builder"],
    relatedPatterns: ["Linked List", "Math"],
  },

  "linked-list-cycle": {
    pattern: "Floyd Cycle",
    analogy: "Two hikers on a circular trail — if the fast one laps the slow one, the path loops.",
    intuition: "Slow moves 1 step, fast moves 2; if they meet, cycle exists.",
    whyTricky: [
      "Hash set brute is easy but O(n) space.",
      "Must compare nodes not values.",
      "Empty list and single node without cycle return false.",
    ],
    hiddenClues: ["Cycle = revisiting node reference", "Floyd tortoise-hare", "fast reaches null if no cycle"],
    brute: `boolean hasCycleBrute(ListNode head) {
    Set<ListNode> seen = new HashSet<>();
    ListNode cur = head;
    while (cur != null) {
        if (seen.contains(cur)) return true;
        seen.add(cur);
        cur = cur.next;
    }
    return false;
}`,
    optimal: `public boolean hasCycle(ListNode head) {
    if(head == null ){
        return false;
    }
    ListNode slow = head;
    ListNode fast = head.next;
    while(slow != null || fast != null){
        if(fast == null || fast.next == null){
            return false;
        }
        if(fast == slow){
            return true;
        }
        slow = slow.next;
        fast = fast.next.next;
    }
    return false;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
    bruteDry: [{ label: "3→2→0→-4→back to 2", lines: ["seen={3,2,0,-4}", "next is 2 in set → true"] }],
    optimalDry: [
      { label: "Start", lines: ["slow=3, fast=3"] },
      { label: "Step", lines: ["slow=2, fast=0"] },
      { label: "Meet", lines: ["slow=0, fast=0 → cycle"] },
    ],
    visualSummary: "Brute: HashSet of visited nodes. Optimal: Floyd cycle detection O(1) space.",
    fixTheCode: {
      brokenCode: `boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow.val == fast.val) return true; // compares values not nodes
    }
    return false;
}`,
      bugs: ["Duplicate values in acyclic list falsely report cycle."],
      fixedCode: `boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}`,
      debugSteps: ["Test distinct values 1→2→3", "Compare references with ==", "Not .val equality"],
    },
    masteryQuiz: [
      { category: "concept", question: "Floyd uses how much extra space?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: 1 },
      { category: "dry-run", question: "Fast moves per iteration?", options: ["1", "2", "3", "n"], answer: 1 },
      { category: "debug", question: "Compare what for meeting?", options: ["val", "Node reference", "Index", "Hash"], answer: 1 },
    ],
    takeaways: ["Tortoise-hare template", "Compare node identity", "Fast null check includes fast.next"],
    relatedPatterns: ["Floyd Cycle", "Linked List", "Find the Duplicate Number"],
  },

  "find-the-duplicate-number": {
    pattern: "Floyd Cycle",
    analogy: "Each index points to another like a linked list; duplicate value creates a cycle entry.",
    intuition: "Treat array as linked list where i → nums[i]; Floyd finds cycle start = duplicate.",
    whyTricky: [
      "Array looks unlike a linked list until you see index-as-next.",
      "Cannot modify array in O(1) space approach.",
      "Binary search on value range is alternative optimal.",
    ],
    hiddenClues: ["Values 1..n, n+1 elements", "Pigeonhole → duplicate exists", "Index jumps define edges"],
    brute: `int findDuplicateBrute(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int x : nums) {
        if (seen.contains(x)) return x;
        seen.add(x);
    }
    return -1;
}`,
    optimal: `public int findDuplicate(int[] nums) {
    int slow = nums[0];
    int fast = nums[nums[0]];
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[nums[fast]];
    }
    slow = 0;
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
    bruteDry: [{ label: "[1,3,4,2,2]", lines: ["seen 1,3,4,2", "2 again → duplicate 2"] }],
    optimalDry: [
      { label: "Phase 1", lines: ["slow/fast on index graph until meet"] },
      { label: "Phase 2", lines: ["reset slow to 0, advance both 1 step", "meet at duplicate 2"] },
    ],
    visualSummary: "Brute: HashSet. Optimal: Floyd on implicit linked list from index → nums[i].",
    fixTheCode: {
      brokenCode: `int findDuplicate(int[] nums) {
    int slow = 0, fast = 0;
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[nums[fast]];
    }
    return slow;
}`,
      bugs: ["Starts with slow==fast — loop never runs; missing phase-2 cycle entrance step."],
      fixedCode: `int findDuplicate(int[] nums) {
    int slow = nums[0], fast = nums[0];
    do {
        slow = nums[slow];
        fast = nums[nums[fast]];
    } while (slow != fast);
    slow = nums[0];
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;
}`,
      debugSteps: ["Use do-while for first phase", "Start slow at nums[0] in phase 2", "Trace [1,3,4,2,2]"],
    },
    masteryQuiz: [
      { category: "concept", question: "Why is this a linked list problem?", options: ["Sorted array", "Each index points to another index", "Tree structure", "Stack"], answer: 1 },
      { category: "complexity", question: "Floyd space?", options: ["O(n)", "O(1)", "O(log n)", "O(n log n)"], answer: 1 },
      { category: "optimization", question: "Alternative O(log n) approach?", options: ["BFS", "Binary search on value range", "Sorting", "Heap"], answer: 1 },
    ],
    takeaways: ["Index-as-pointer graph", "Floyd phase 1 + 2", "Pigeonhole guarantees duplicate"],
    relatedPatterns: ["Floyd Cycle", "Binary Search", "Linked List Cycle"],
  },

  "lru-cache": {
    pattern: "Design",
    analogy: "A bookshelf with limited space — when full, remove the book you haven't opened longest.",
    intuition: "HashMap for O(1) lookup + doubly linked list for O(1) move-to-front and evict-from-back.",
    whyTricky: [
      "Must implement get AND put in O(1) average.",
      "Updating existing key must refresh recency.",
      "Dummy head/tail nodes simplify edge cases.",
    ],
    hiddenClues: ["Least recently used = tail before dummy", "Move node to head on access", "Evict tail when over capacity"],
    brute: `class LRUCacheBrute {
    Map<Integer, Integer> map = new HashMap<>();
    List<Integer> order = new ArrayList<>();
    int cap;
    LRUCacheBrute(int capacity) { cap = capacity; }
    public int get(int key) {
        if (!map.containsKey(key)) return -1;
        order.remove(Integer.valueOf(key));
        order.add(key);
        return map.get(key);
    }
    public void put(int key, int value) {
        if (map.containsKey(key)) {
            order.remove(Integer.valueOf(key));
        } else if (map.size() == cap) {
            int evict = order.remove(0);
            map.remove(evict);
        }
        map.put(key, value);
        order.add(key);
    }
}`,
    optimal: `**************** Java Solution ***********************
import java.util.HashMap;
public class LRUCache {
    private static class Node {
        int key;
        int value;
        Node prev;
        Node next;
        public Node(int key, int value) {
            this.key = key;
            this.value = value;
        }
    }
    private final int capacity;
    private final HashMap<Integer, Node> map;
    private final Node head;
    private final Node tail;
    public LRUCache(int capacity) {
        this.capacity = capacity;
        map = new HashMap<>();
        head = new Node(0, 0);
        tail = new Node(0, 0);
        head.next = tail;
        tail.prev = head;
    }
    public int get(int key) {
        if (!map.containsKey(key)) {
            return -1;
        }
        Node node = map.get(key);
        remove(node);
        insertAtHead(node);
        return node.value;
    }
    public void put(int key, int value) {
        if (map.containsKey(key)) {
            Node node = map.get(key);
            node.value = value;
            remove(node);
            insertAtHead(node);
        } else {
            if (map.size() == capacity) {
                map.remove(tail.prev.key);
                remove(tail.prev);
            }
            Node newNode = new Node(key, value);
            map.put(key, newNode);
            insertAtHead(newNode);
        }
    }
    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
    private void insertAtHead(Node node) {
        node.next = head.next;
        node.next.prev = node;
        head.next = node;
        node.prev = head;
    }
}`,
    bruteTime: "O(1) get amortized? O(n) due to list remove",
    bruteSpace: "O(capacity)",
    optimalTime: "O(1)",
    optimalSpace: "O(capacity)",
    bruteDry: [{ label: "cap=2", lines: ["put 1,1 put 2,2 get 1 → refresh 1", "put 3 evicts key 2 (O(n) scan in brute)"] }],
    optimalDry: [
      { label: "get(1)", lines: ["move node 1 to head"] },
      { label: "put(3,3)", lines: ["evict tail.prev key 2", "insert 3 at head"] },
    ],
    visualSummary: "Brute: ArrayList order O(n) eviction. Optimal: HashMap + doubly linked list all O(1).",
    fixTheCode: {
      brokenCode: `public void put(int key, int value) {
    if (map.size() == cap && !map.containsKey(key)) {
        Node lru = tail.prev;
        map.remove(lru.key);
        // forgot remove(lru) from linked list
    }
    Node node = new Node(key, value);
    map.put(key, node);
    insertHead(node);
}`,
      bugs: ["Evicts from map but leaves stale node in list — corrupts structure."],
      fixedCode: `public void put(int key, int value) {
    if (map.containsKey(key)) {
        Node node = map.get(key);
        node.val = value;
        remove(node);
        insertHead(node);
    } else {
        if (map.size() == cap) {
            Node lru = tail.prev;
            remove(lru);
            map.remove(lru.key);
        }
        Node node = new Node(key, value);
        map.put(key, node);
        insertHead(node);
    }
}`,
      debugSteps: ["After evict, verify tail.prev links correctly", "Always remove before map.remove", "Update existing key path"],
    },
    masteryQuiz: [
      { category: "concept", question: "Why doubly linked list?", options: ["Sorting", "O(1) remove arbitrary node", "Less memory", "Recursion"], answer: 1 },
      { category: "complexity", question: "Optimal get/put time?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], answer: 1 },
      { category: "dry-run", question: "LRU node location?", options: ["head.next", "tail.prev", "head", "tail"], answer: 1 },
    ],
    takeaways: ["Map + DLL template", "Dummy head/tail", "Refresh on get and update put"],
    relatedPatterns: ["Design", "Hash Map", "Linked List"],
  },

  "merge-k-sorted-lists": {
    pattern: "Heap / Divide",
    analogy: "Merge k sorted newspaper stacks by always picking the smallest front page across stacks.",
    intuition: "Min-heap of list heads; pop smallest, attach to result, push its next.",
    whyTricky: [
      "Sequential merge one-by-one is O(kn) — too slow.",
      "Heap comparator must use node.val.",
      "Don't forget to advance the list after pop.",
    ],
    hiddenClues: ["k sorted lists", "Always pick min among k heads", "PriorityQueue in Java"],
    brute: `ListNode mergeKListsBrute(ListNode[] lists) {
    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;
    while (true) {
        int minIdx = -1;
        for (int i = 0; i < lists.length; i++) {
            if (lists[i] == null) continue;
            if (minIdx == -1 || lists[i].val < lists[minIdx].val) minIdx = i;
        }
        if (minIdx == -1) break;
        tail.next = lists[minIdx];
        tail = tail.next;
        lists[minIdx] = lists[minIdx].next;
    }
    return dummy.next;
}`,
    better: `ListNode mergeKListsHeap(ListNode[] lists) {
    PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);
    for (ListNode node : lists) if (node != null) pq.offer(node);
    ListNode dummy = new ListNode(0), tail = dummy;
    while (!pq.isEmpty()) {
        ListNode node = pq.poll();
        tail.next = node;
        tail = tail.next;
        if (node.next != null) pq.offer(node.next);
    }
    return dummy.next;
}`,
    optimal: `public ListNode mergeKLists(ListNode[] lists) {
    PriorityQueue<Integer> minHeap = new PriorityQueue<>();
    for(ListNode list: lists){
        while(list != null){
            minHeap.add(list.val);
            list = list.next;
        }
    }
    ListNode dummy = new ListNode(1);
    ListNode merge = dummy;
    while( !minHeap.isEmpty()){
        merge.next = new ListNode(minHeap.remove());
        merge = merge.next;
    }
    return dummy.next;
}`,
    bruteTime: "O(kn)",
    bruteSpace: "O(1)",
    betterTime: "O(n log k)",
    betterSpace: "O(k)",
    optimalTime: "O(n log k)",
    optimalSpace: "O(log k)",
    bruteDry: [{ label: "3 lists", lines: ["Scan all k heads each round", "Many repeated scans"] }],
    betterDry: [{ label: "Heap", lines: ["Push heads 1,1,2", "Pop 1, push its next → 4"] }],
    optimalDry: [{ label: "Divide", lines: ["merge pairs recursively", "log k levels of mergeTwoLists"] }],
    visualSummary: "Brute O(kn) scan → heap O(n log k) → divide & conquer merge also O(n log k).",
    fixTheCode: {
      brokenCode: `ListNode mergeKLists(ListNode[] lists) {
    PriorityQueue<ListNode> pq = new PriorityQueue<>();
    for (ListNode node : lists) if (node != null) pq.offer(node);
    // default pq compares references — wrong order
}`,
      bugs: ["PriorityQueue without comparator — nodes not ordered by val."],
      fixedCode: `PriorityQueue<ListNode> pq = new PriorityQueue<>((a, b) -> a.val - b.val);`,
      debugSteps: ["Poll should return smallest val", "Add lambda comparator", "Re-run on [[1,4,5],[1,3,4],[2,6]]"],
    },
    masteryQuiz: [
      { category: "concept", question: "Heap stores what at each step?", options: ["All nodes", "Current head of each list", "Only max", "Indices"], answer: 1 },
      { category: "complexity", question: "Heap solution time?", options: ["O(kn)", "O(n log k)", "O(n²)", "O(n)"], answer: 1 },
      { category: "optimization", question: "After polling node, next step?", options: ["Stop", "Push node.next if non-null", "Sort again", "Clear heap"], answer: 1 },
    ],
    takeaways: ["Min-heap of k heads", "Divide & conquer merge pairs", "Reuse mergeTwoLists"],
    relatedPatterns: ["Heap", "Divide and Conquer", "Merge Two Sorted Lists"],
  },

  "reverse-nodes-in-k-group": {
    pattern: "Linked List",
    analogy: "Reverse k cards at a time from the top of a deck; leave fewer than k cards as-is at the bottom.",
    intuition: "Count k nodes; if enough, reverse that segment in-place; connect with prev group; repeat.",
    whyTricky: [
      "Must save connections between groups.",
      "Partial tail (< k nodes) stays unchanged.",
      "Iterative reversal inside while loop needs careful pointer bookkeeping.",
    ],
    hiddenClues: ["Reverse exactly k then skip", "Check k nodes exist first", "Dummy simplifies head reversal"],
    brute: `ListNode reverseKGroupBrute(ListNode head, int k) {
    List<Integer> vals = new ArrayList<>();
    ListNode cur = head;
    while (cur != null) { vals.add(cur.val); cur = cur.next; }
    for (int i = 0; i + k <= vals.size(); i += k) {
        int lo = i, hi = i + k - 1;
        while (lo < hi) {
            int tmp = vals.get(lo);
            vals.set(lo, vals.get(hi));
            vals.set(hi, tmp);
            lo++; hi--;
        }
    }
    cur = head;
    for (int v : vals) { cur.val = v; cur = cur.next; }
    return head;
}`,
    optimal: `public ListNode reverseKGroup(ListNode head, int k) {
    ListNode ptr = head;
    ListNode ktail = null;
    ListNode newHead = null;
    while(ptr != null){
        int count = 0;
        ptr = head;
        while(count<k && ptr!= null){
            ptr=ptr.next;
            count++;
        }
        if(count == k){
            ListNode revHead = reverseLinkedList(head,k);
            if(newHead == null){
                newHead = revHead;
            }
            if(ktail != null){
                ktail.next = revHead;
            }
            ktail = head;
            head = ptr;
        }
    }
    if(ktail != null){
        ktail.next = head;
    }
    return newHead == null ? head:newHead;
}
public ListNode reverseLinkedList(ListNode head, int k){
    ListNode newHead = null;
    ListNode ptr = head;
    while(k>0){
        ListNode nextNode = ptr.next;
        ptr.next = newHead;
        newHead = ptr;
        ptr = nextNode;
        k--;
    }
    return newHead;
}`,
    bruteTime: "O(n)",
    bruteSpace: "O(n)",
    optimalTime: "O(n)",
    optimalSpace: "O(1)",
    bruteDry: [{ label: "1→2→3→4→5, k=2", lines: ["swap values in pairs → 2→1→4→3→5"] }],
    optimalDry: [
      { label: "Group 1", lines: ["reverse 1→2 → 2→1, connect to rest"] },
      { label: "Group 2", lines: ["reverse 3→4 → 4→3"] },
      { label: "Tail", lines: ["5 alone (< k) unchanged"] },
    ],
    visualSummary: "Brute: value swap in array. Optimal: in-place segment reverse with groupPrev anchor.",
    fixTheCode: {
      brokenCode: `ListNode reverseKGroup(ListNode head, int k) {
    ListNode cur = head;
    while (cur != null) {
        // reverse k nodes starting at cur without checking if k exist
        cur = cur.next;
    }
    return head;
}`,
      bugs: ["Reverses partial final group — violates problem constraint."],
      fixedCode: `ListNode reverseKGroup(ListNode head, int k) {
    ListNode dummy = new ListNode(0, head);
    ListNode groupPrev = dummy;
    while (true) {
        ListNode kth = groupPrev;
        for (int i = 0; i < k && kth != null; i++) kth = kth.next;
        if (kth == null) break;
        // reverse segment groupPrev.next..kth
        // ...
    }
    return dummy.next;
}`,
      debugSteps: ["Find kth node before reversing", "Break if < k nodes remain", "Connect reversed segment to groupNext"],
    },
    masteryQuiz: [
      { category: "concept", question: "What happens to final group with < k nodes?", options: ["Reverse anyway", "Leave unchanged", "Delete", "Merge"], answer: 1 },
      { category: "dry-run", question: "groupPrev after reversing a group?", options: ["Stays at dummy", "Moves to old head of group", "Becomes null", "Jumps to tail"], answer: 1 },
      { category: "complexity", question: "Optimal space?", options: ["O(k)", "O(1)", "O(n)", "O(log n)"], answer: 1 },
    ],
    takeaways: ["Find kth before reverse", "prev starts at groupNext", "Dummy + groupPrev pointer"],
    relatedPatterns: ["Linked List", "Reverse Linked List"],
  },
};
