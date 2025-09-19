const questionsData = [
    {
        name: "All Coding Problems",
        questions: [
            // Randomly ordered questions
            {
                title: "Find the Number of Islands",
                methodology: `<ol><li>DFS/BFS from each unvisited land cell</li><li>Mark visited cells during traversal</li><li>Count number of separate traversals</li></ol>`,
                code: "",
                timeComplexity: "O(m × n)",
                spaceComplexity: "O(m × n)"
            },
            {
                title: "Merge Two Sorted Linked Lists",
                methodology: `<ol><li>Use dummy head for result</li><li>Compare heads, attach smaller</li><li>Attach remaining list when one ends</li></ol>`,
                code: "",
                timeComplexity: "O(m + n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Calculate the Factorial of a Number",
                methodology: `<ol><li>Multiply all numbers from 1 to n</li><li>Base case: 0! = 1, 1! = 1</li><li>Recursive: n! = n × (n-1)!</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1) iterative, O(n) recursive"
            },
            {
                title: "Binary Tree Maximum Path Sum",
                methodology: `<ol><li>For each node, calculate max path through it</li><li>Return max gain from node to parent</li><li>Track global maximum path sum</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(h)"
            },
            {
                title: "Implement strStr()",
                methodology: `<ol><li>Iterate through haystack</li><li>At each position, check if needle matches</li><li>Return first matching index</li></ol>`,
                code: "",
                timeComplexity: "O(n × m) naive, O(n) KMP",
                spaceComplexity: "O(1) naive, O(m) KMP"
            },
            {
                title: "Sort Colors",
                methodology: `<ol><li>Dutch National Flag algorithm</li><li>Three pointers: low, mid, high</li><li>Swap based on value at mid</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "House Robber Problem",
                methodology: `<ol><li>DP: max money at each house</li><li>Either rob current + prev-2, or skip</li><li>dp[i] = max(nums[i] + dp[i-2], dp[i-1])</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1) optimized"
            },
            {
                title: "Find the Middle Element of a Linked List",
                methodology: `<ol><li>Two pointers: slow and fast</li><li>Fast moves 2 steps, slow 1 step</li><li>When fast reaches end, slow is at middle</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Generate Parentheses",
                methodology: `<ol><li>Backtracking with open/close counts</li><li>Add '(' if open < n</li><li>Add ')' if close < open</li></ol>`,
                code: "",
                timeComplexity: "O(4^n / √n)",
                spaceComplexity: "O(n)"
            },
            {
                title: "Check if a Number is Prime",
                methodology: `<ol><li>Check divisibility up to √n</li><li>Skip even numbers after 2</li><li>Early return if divisible</li></ol>`,
                code: "",
                timeComplexity: "O(√n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Longest Substring Without Repeating Characters",
                methodology: `<ol><li>Sliding window with character set</li><li>Expand right, contract left on duplicates</li><li>Track maximum window size</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(min(m,n))"
            },
            {
                title: "Sum of Root to Leaf Binary Numbers",
                methodology: `<ol><li>DFS maintaining current binary number</li><li>At each node: num = num*2 + node.val</li><li>Add to sum at leaf nodes</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(h)"
            },
            {
                title: "Design Your Own HashMap",
                methodology: `<ol><li>Array of buckets (linked lists)</li><li>Hash function to find bucket</li><li>Handle collisions with chaining</li></ol>`,
                code: "",
                timeComplexity: "O(1) average, O(n) worst",
                spaceComplexity: "O(n)"
            },
            {
                title: "Rotate an Array by N Elements",
                methodology: `<ol><li>Reverse entire array</li><li>Reverse first k elements</li><li>Reverse remaining n-k elements</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Word Break Problem",
                methodology: `<ol><li>DP: can break string[0..i]</li><li>Check all words ending at position i</li><li>dp[i] = true if word exists and dp[j] is true</li></ol>`,
                code: "",
                timeComplexity: "O(n² × m)",
                spaceComplexity: "O(n)"
            },
            {
                title: "Clone a Graph",
                methodology: `<ol><li>Use HashMap to track cloned nodes</li><li>DFS/BFS to traverse original</li><li>Create clones and connect edges</li></ol>`,
                code: "",
                timeComplexity: "O(V + E)",
                spaceComplexity: "O(V)"
            },
            {
                title: "Implement Stack Using Queues",
                methodology: `<ol><li>Use two queues</li><li>Push: add to q1</li><li>Pop: move n-1 items to q2, return last</li></ol>`,
                code: "",
                timeComplexity: "O(1) push, O(n) pop",
                spaceComplexity: "O(n)"
            },
            {
                title: "Find the Least Common Multiple (LCM)",
                methodology: `<ol><li>LCM(a,b) = (a × b) / GCD(a,b)</li><li>Use Euclidean algorithm for GCD</li><li>Handle overflow carefully</li></ol>`,
                code: "",
                timeComplexity: "O(log min(a,b))",
                spaceComplexity: "O(1)"
            },
            {
                title: "Binary Tree Zigzag Level Order Traversal",
                methodology: `<ol><li>Level order with alternating direction</li><li>Use deque or reverse alternate levels</li><li>Track level number for direction</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(w)"
            },
            {
                title: "Coin Change Problem",
                methodology: `<ol><li>DP: min coins for each amount</li><li>For each coin, update future amounts</li><li>dp[i] = min(dp[i], dp[i-coin] + 1)</li></ol>`,
                code: "",
                timeComplexity: "O(amount × coins)",
                spaceComplexity: "O(amount)"
            },
            {
                title: "Find Pair With Given Sum in an Array",
                methodology: `<ol><li>Use HashSet for complements</li><li>For each num, check if target-num exists</li><li>Add current number to set</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(n)"
            },
            {
                title: "Palindrome Linked List",
                methodology: `<ol><li>Find middle using two pointers</li><li>Reverse second half</li><li>Compare both halves</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Search in a Matrix",
                methodology: `<ol><li>Treat as sorted array: index = row*cols + col</li><li>Binary search on virtual array</li><li>Or start top-right, move left/down</li></ol>`,
                code: "",
                timeComplexity: "O(log(m×n)) or O(m+n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Generate Fibonacci Numbers",
                methodology: `<ol><li>Start with 0, 1</li><li>Each number = sum of previous two</li><li>Use two variables to track last two</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Flatten Binary Tree to Linked List",
                methodology: `<ol><li>Morris traversal or recursion</li><li>Move left subtree to right</li><li>Attach original right to end of left</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1) Morris, O(h) recursive"
            },
            {
                title: "Container with Most Water",
                methodology: `<ol><li>Two pointers at start and end</li><li>Move pointer with smaller height</li><li>Track maximum area</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Implement LRU Cache",
                methodology: `<ol><li>HashMap for O(1) lookup</li><li>Doubly linked list for order</li><li>Move to head on access, evict from tail</li></ol>`,
                code: "",
                timeComplexity: "O(1) all operations",
                spaceComplexity: "O(capacity)"
            },
            {
                title: "Word Search",
                methodology: `<ol><li>DFS from each cell</li><li>Mark visited cells temporarily</li><li>Backtrack if path fails</li></ol>`,
                code: "",
                timeComplexity: "O(m×n×4^L)",
                spaceComplexity: "O(L)"
            },
            {
                title: "Remove N-th Node from End of List",
                methodology: `<ol><li>Two pointers with n gap</li><li>Move both until fast reaches end</li><li>Remove node at slow pointer</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Find the Greatest Common Divisor (GCD)",
                methodology: `<ol><li>Euclidean algorithm</li><li>GCD(a,b) = GCD(b, a%b)</li><li>Base case: GCD(a,0) = a</li></ol>`,
                code: "",
                timeComplexity: "O(log min(a,b))",
                spaceComplexity: "O(1)"
            },
            {
                title: "Serialize and Deserialize Binary Tree",
                methodology: `<ol><li>Preorder traversal with null markers</li><li>Use queue/recursion to rebuild</li><li>Track position in serialized string</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(n)"
            },
            {
                title: "Minimum Size Subarray Sum",
                methodology: `<ol><li>Sliding window approach</li><li>Expand right, contract left when sum ≥ target</li><li>Track minimum window size</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Clone a Linked List with Random Pointer",
                methodology: `<ol><li>Interweave: insert copies after originals</li><li>Set random pointers using original.random.next</li><li>Separate the two lists</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Valid Anagram",
                methodology: `<ol><li>Count character frequencies</li><li>Compare frequency maps</li><li>Or sort and compare strings</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1) for fixed alphabet"
            },
            {
                title: "Implement Binary Search Tree",
                methodology: `<ol><li>Insert: traverse based on value comparison</li><li>Search: similar to insert</li><li>Delete: handle 3 cases (0,1,2 children)</li></ol>`,
                code: "",
                timeComplexity: "O(h) all operations",
                spaceComplexity: "O(1)"
            },
            {
                title: "Longest Increasing Subsequence",
                methodology: `<ol><li>DP: LIS ending at each position</li><li>Or binary search with patience sorting</li><li>Track subsequence length</li></ol>`,
                code: "",
                timeComplexity: "O(n²) DP, O(n log n) binary search",
                spaceComplexity: "O(n)"
            },
            {
                title: "First Missing Positive Integer",
                methodology: `<ol><li>Place each number at index num-1</li><li>Swap until correct position or out of range</li><li>First index where i+1 ≠ nums[i]</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Sum of Three Values",
                methodology: `<ol><li>Sort array, fix first number</li><li>Two pointers for remaining pair</li><li>Skip duplicates for unique triplets</li></ol>`,
                code: "",
                timeComplexity: "O(n²)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Evaluate Reverse Polish Notation",
                methodology: `<ol><li>Use stack for operands</li><li>For operator: pop two, apply, push result</li><li>Final stack top is answer</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(n)"
            },
            {
                title: "Partition Equal Subset Sum",
                methodology: `<ol><li>Find if sum/2 is achievable</li><li>DP: can make sum with subset</li><li>0/1 knapsack variant</li></ol>`,
                code: "",
                timeComplexity: "O(n × sum)",
                spaceComplexity: "O(sum)"
            },
            {
                title: "Find the Height of a Binary Tree",
                methodology: `<ol><li>Recursively find height of subtrees</li><li>Height = 1 + max(left, right)</li><li>Base case: null node has height 0</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(h)"
            },
            {
                title: "Reverse a String",
                methodology: `<ol><li>Two pointers: start and end</li><li>Swap characters and move inward</li><li>Stop when pointers meet</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1) or O(n) if string immutable"
            },
            {
                title: "Product of All Array Elements Except Self",
                methodology: `<ol><li>Left pass: product of all elements before</li><li>Right pass: multiply by products after</li><li>No division needed</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1) output array not counted"
            },
            {
                title: "Check if a Binary Tree is Balanced",
                methodology: `<ol><li>Check height difference at each node</li><li>Return -1 for unbalanced subtree</li><li>Height difference must be ≤ 1</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(h)"
            },
            {
                title: "Sliding Window Maximum",
                methodology: `<ol><li>Deque maintains decreasing order</li><li>Remove elements outside window</li><li>Front is always maximum</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(k)"
            },
            {
                title: "Solve N-Queens Problem",
                methodology: `<ol><li>Backtracking: place queens row by row</li><li>Check column and diagonal conflicts</li><li>Use sets for efficient conflict checking</li></ol>`,
                code: "",
                timeComplexity: "O(n!)",
                spaceComplexity: "O(n)"
            },
            {
                title: "Squares of a Sorted Array",
                methodology: `<ol><li>Two pointers at start and end</li><li>Compare absolute values</li><li>Place larger square at end of result</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(n)"
            },
            {
                title: "Linked List Cycle Length",
                methodology: `<ol><li>Floyd's algorithm to detect cycle</li><li>Once found, traverse cycle counting nodes</li><li>Stop when back at meeting point</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Find the Sum of Digits of a Number",
                methodology: `<ol><li>Extract last digit with mod 10</li><li>Add to sum</li><li>Remove last digit with division by 10</li></ol>`,
                code: "",
                timeComplexity: "O(log n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Binary Tree Right Side View",
                methodology: `<ol><li>Level order traversal</li><li>Add last node of each level</li><li>Or DFS prioritizing right subtree</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(h)"
            },
            {
                title: "String Compression",
                methodology: `<ol><li>Two pointers: read and write</li><li>Count consecutive characters</li><li>Write char and count if > 1</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Find the Square Root of a Number",
                methodology: `<ol><li>Binary search between 0 and n</li><li>Check if mid² ≤ n < (mid+1)²</li><li>Or use Newton's method</li></ol>`,
                code: "",
                timeComplexity: "O(log n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Invert Binary Tree",
                methodology: `<ol><li>Recursively swap left and right children</li><li>Process each subtree</li><li>Base case: null node</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(h)"
            },
            {
                title: "Group Anagrams",
                methodology: `<ol><li>Use sorted string as key</li><li>Or use character frequency as key</li><li>Group words with same key</li></ol>`,
                code: "",
                timeComplexity: "O(n × k log k)",
                spaceComplexity: "O(n × k)"
            },
            {
                title: "Design Circular Queue",
                methodology: `<ol><li>Fixed size array with head/tail pointers</li><li>Use modulo for wrap-around</li><li>Track size or use one empty slot</li></ol>`,
                code: "",
                timeComplexity: "O(1) all operations",
                spaceComplexity: "O(k)"
            },
            {
                title: "Calculate the Power of a Number",
                methodology: `<ol><li>Fast exponentiation: divide power by 2</li><li>If even: x^n = (x²)^(n/2)</li><li>If odd: x^n = x × x^(n-1)</li></ol>`,
                code: "",
                timeComplexity: "O(log n)",
                spaceComplexity: "O(log n) recursive"
            },
            {
                title: "Rearrange a Linked List",
                methodology: `<ol><li>Find middle, split list</li><li>Reverse second half</li><li>Merge alternating nodes</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Path Sum",
                methodology: `<ol><li>DFS tracking current sum</li><li>At leaf, check if sum equals target</li><li>Subtract node value when backtracking</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(h)"
            },
            {
                title: "Detect a Cycle in a Linked List",
                methodology: `<ol><li>Floyd's cycle detection (slow/fast pointers)</li><li>Fast moves 2x speed</li><li>They meet if cycle exists</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Count and Say",
                methodology: `<ol><li>Start with "1"</li><li>Read previous: count consecutive digits</li><li>Build next sequence from counts</li></ol>`,
                code: "",
                timeComplexity: "O(2^n)",
                spaceComplexity: "O(2^n)"
            },
            {
                title: "Word Ladder",
                methodology: `<ol><li>BFS with word transformations</li><li>Try changing each character</li><li>Use set for valid words</li></ol>`,
                code: "",
                timeComplexity: "O(M² × N)",
                spaceComplexity: "O(M² × N)"
            },
            {
                title: "Implement Stack with Max API",
                methodology: `<ol><li>Main stack + max stack</li><li>Max stack tracks maximum at each level</li><li>O(1) max operation</li></ol>`,
                code: "",
                timeComplexity: "O(1) all operations",
                spaceComplexity: "O(n)"
            },
            {
                title: "Binary Tree Tilt",
                methodology: `<ol><li>Post-order traversal</li><li>Calculate sum of subtree</li><li>Tilt = |left_sum - right_sum|</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(h)"
            },
            {
                title: "Multiply Strings",
                methodology: `<ol><li>Multiply digit by digit</li><li>Result position: i + j</li><li>Handle carries, build result string</li></ol>`,
                code: "",
                timeComplexity: "O(m × n)",
                spaceComplexity: "O(m + n)"
            },
            {
                title: "Find All Anagrams in a String",
                methodology: `<ol><li>Sliding window with frequency map</li><li>Compare window with pattern frequencies</li><li>Slide and update counts</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Linked List Cycle Start Point",
                methodology: `<ol><li>Floyd's to find cycle</li><li>Reset slow to head</li><li>Move both one step until they meet</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Implement Queue Using Stacks",
                methodology: `<ol><li>Two stacks: inbox and outbox</li><li>Push to inbox</li><li>Pop from outbox (refill from inbox if empty)</li></ol>`,
                code: "",
                timeComplexity: "O(1) amortized",
                spaceComplexity: "O(n)"
            },
            {
                title: "Sum of Left Leaves",
                methodology: `<ol><li>Traverse tree with parent info</li><li>Check if node is left child and leaf</li><li>Sum all left leaves</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(h)"
            },
            {
                title: "Check if a String is a Palindrome",
                methodology: `<ol><li>Two pointers from start and end</li><li>Compare characters moving inward</li><li>Skip non-alphanumeric if needed</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Fibonacci Number",
                methodology: `<ol><li>Base cases: F(0)=0, F(1)=1</li><li>F(n) = F(n-1) + F(n-2)</li><li>Use iteration or memoization</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1) iterative"
            },
            {
                title: "Find the Missing Number",
                methodology: `<ol><li>XOR all numbers and indices</li><li>Or use sum formula: n*(n+1)/2</li><li>Missing = expected - actual sum</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Shuffle an Array",
                methodology: `<ol><li>Fisher-Yates shuffle</li><li>For each position, swap with random later element</li><li>Ensure uniform distribution</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(n)"
            },
            {
                title: "Convert Sorted Array to Binary Search Tree",
                methodology: `<ol><li>Middle element as root</li><li>Recursively build left from left half</li><li>Recursively build right from right half</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(log n)"
            },
            {
                title: "Longest Palindromic Substring",
                methodology: `<ol><li>Expand around centers</li><li>Check odd and even length palindromes</li><li>Track longest found</li></ol>`,
                code: "",
                timeComplexity: "O(n²)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Merge K Sorted Linked Lists",
                methodology: `<ol><li>Min heap with first node of each list</li><li>Extract min, add next from same list</li><li>Continue until heap empty</li></ol>`,
                code: "",
                timeComplexity: "O(N log k)",
                spaceComplexity: "O(k)"
            },
            {
                title: "Remove Duplicates from Sorted Linked List",
                methodology: `<ol><li>Compare current with next</li><li>Skip next if duplicate</li><li>Move to next if different</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Binary Tree Pruning",
                methodology: `<ol><li>Post-order traversal</li><li>Prune subtrees not containing 1</li><li>Return null if node and subtrees have no 1</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(h)"
            },
            {
                title: "Check if a Number is a Perfect Square",
                methodology: `<ol><li>Binary search from 1 to n</li><li>Check if mid² equals n</li><li>No floating point needed</li></ol>`,
                code: "",
                timeComplexity: "O(log n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Intersection Point in Y Shaped Linked Lists",
                methodology: `<ol><li>Find length difference</li><li>Advance longer list by difference</li><li>Move both until they meet</li></ol>`,
                code: "",
                timeComplexity: "O(m + n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Determine Host Byte Order (Endianness)",
                methodology: `<ol><li>Create multi-byte number (0x1234)</li><li>Cast to byte pointer</li><li>Check first byte (0x12=big, 0x34=little)</li></ol>`,
                code: "",
                timeComplexity: "O(1)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Add Binary",
                methodology: `<ol><li>Add from right to left</li><li>Track carry bit</li><li>Build result string backwards</li></ol>`,
                code: "",
                timeComplexity: "O(max(m,n))",
                spaceComplexity: "O(max(m,n))"
            },
            {
                title: "Move All Zeros to the Beginning of the Array",
                methodology: `<ol><li>Two pointers: write position and read</li><li>Copy non-zeros to end positions</li><li>Fill remaining with zeros</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Closest Meeting Point",
                methodology: `<ol><li>Manhattan distance: minimize separately for x,y</li><li>Median minimizes sum of distances</li><li>Find median of x and y coordinates</li></ol>`,
                code: "",
                timeComplexity: "O(mn log(mn))",
                spaceComplexity: "O(mn)"
            },
            {
                title: "Arrange the Largest Number",
                methodology: `<ol><li>Custom comparator: compare concatenations</li><li>Sort with: (a+b) > (b+a)</li><li>Handle leading zeros</li></ol>`,
                code: "",
                timeComplexity: "O(n log n)",
                spaceComplexity: "O(n)"
            },
            {
                title: "Level Order Traversal",
                methodology: `<ol><li>BFS using queue</li><li>Process level by level</li><li>Track level size for grouping</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(w)"
            },
            {
                title: "Implement Binary Search on a Sorted Array",
                methodology: `<ol><li>Set left=0, right=n-1</li><li>Find mid, compare with target</li><li>Eliminate half each iteration</li></ol>`,
                code: "",
                timeComplexity: "O(log n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "0/1 Knapsack Problem",
                methodology: `<ol><li>DP table: max value for weight capacity</li><li>Include item or exclude</li><li>dp[w] = max(dp[w], val + dp[w-weight])</li></ol>`,
                code: "",
                timeComplexity: "O(n × W)",
                spaceComplexity: "O(W)"
            },
            {
                title: "Stock Buy Sell to Maximize Profit",
                methodology: `<ol><li>Track minimum price seen</li><li>Calculate profit at each price</li><li>Update maximum profit</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Find Perimeter of Island",
                methodology: `<ol><li>For each land cell</li><li>Add 4 to perimeter</li><li>Subtract 2 for each adjacent land</li></ol>`,
                code: "",
                timeComplexity: "O(mn)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Reverse a Linked List",
                methodology: `<ol><li>Track prev, current, next</li><li>Reverse current's pointer</li><li>Move all pointers forward</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Find the Smallest Common Number",
                methodology: `<ol><li>Three pointers for three arrays</li><li>If all equal, found common</li><li>Advance pointer with smallest value</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Climbing Stairs",
                methodology: `<ol><li>DP: ways to reach each step</li><li>Can reach from step-1 or step-2</li><li>dp[i] = dp[i-1] + dp[i-2]</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Longest Common Subsequence",
                methodology: `<ol><li>2D DP table</li><li>If match: 1 + diagonal</li><li>Else: max(top, left)</li></ol>`,
                code: "",
                timeComplexity: "O(m × n)",
                spaceComplexity: "O(m × n)"
            },
            {
                title: "Combination Sum",
                methodology: `<ol><li>Backtracking with current sum</li><li>Include element (can reuse)</li><li>Or skip to next element</li></ol>`,
                code: "",
                timeComplexity: "O(N^(T/M))",
                spaceComplexity: "O(T/M)"
            },
            {
                title: "Find the Prime Factors of a Number",
                methodology: `<ol><li>Divide by 2 while even</li><li>Try odd divisors from 3 to √n</li><li>Remaining n>2 is prime factor</li></ol>`,
                code: "",
                timeComplexity: "O(√n)",
                spaceComplexity: "O(log n)"
            },
            {
                title: "Next Element Greater than Subset",
                methodology: `<ol><li>Use stack for unresolved elements</li><li>Pop smaller elements when larger found</li><li>Remaining stack elements have no greater</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(n)"
            },
            {
                title: "Make Columns and Rows Zeros",
                methodology: `<ol><li>Use first row/column as markers</li><li>Mark zeros in first pass</li><li>Set zeros in second pass</li></ol>`,
                code: "",
                timeComplexity: "O(mn)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Inorder, Preorder, and Postorder Traversals",
                methodology: `<ol><li>Inorder: left, root, right</li><li>Preorder: root, left, right</li><li>Postorder: left, right, root</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(h)"
            },
            {
                title: "Diameter of Binary Tree",
                methodology: `<ol><li>At each node: left height + right height</li><li>Track maximum diameter globally</li><li>Return height to parent</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(h)"
            },
            {
                title: "Count the Number of Set Bits in a Number",
                methodology: `<ol><li>Brian Kernighan: n & (n-1) clears last bit</li><li>Count iterations until n = 0</li><li>Or check each bit with shifting</li></ol>`,
                code: "",
                timeComplexity: "O(log n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Sort an Array Using Quicksort Algorithm",
                methodology: `<ol><li>Choose pivot (median of three)</li><li>Partition: smaller left, larger right</li><li>Recursively sort partitions</li></ol>`,
                code: "",
                timeComplexity: "O(n log n) average",
                spaceComplexity: "O(log n)"
            },
            {
                title: "Rearrange a Linked List in Place",
                methodology: `<ol><li>Find middle node</li><li>Reverse second half</li><li>Merge alternating from both halves</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Add Two Numbers Represented by Linked Lists",
                methodology: `<ol><li>Add digits with carry</li><li>Create new node for sum % 10</li><li>Propagate carry to next position</li></ol>`,
                code: "",
                timeComplexity: "O(max(m,n))",
                spaceComplexity: "O(max(m,n))"
            },
            {
                title: "Generate Subsets",
                methodology: `<ol><li>Backtracking: include or exclude element</li><li>Or iterate with bit manipulation</li><li>2^n total subsets</li></ol>`,
                code: "",
                timeComplexity: "O(2^n × n)",
                spaceComplexity: "O(n)"
            },
            {
                title: "Find the Lowest Common Ancestor",
                methodology: `<ol><li>If node is p or q, return it</li><li>Search left and right subtrees</li><li>If both return non-null, current is LCA</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(h)"
            },
            {
                title: "Check Validity of Tic-Tac-Toe Board",
                methodology: `<ol><li>Count X and O moves</li><li>Check difference ≤ 1, X starts</li><li>Verify only one winner or valid state</li></ol>`,
                code: "",
                timeComplexity: "O(1)",
                spaceComplexity: "O(1)"
            },
            {
                title: "Implement Regular Expression Matching",
                methodology: `<ol><li>DP: match pattern[0..j] with string[0..i]</li><li>Handle * (zero or more) and . (any)</li><li>Check previous states for *</li></ol>`,
                code: "",
                timeComplexity: "O(m × n)",
                spaceComplexity: "O(m × n)"
            },
            {
                title: "Find the First Non-Repeating Character",
                methodology: `<ol><li>Count frequency of all characters</li><li>Find first with count = 1</li><li>Use LinkedHashMap to maintain order</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1) for fixed alphabet"
            },
            {
                title: "Flatten a Multilevel Doubly Linked List",
                methodology: `<ol><li>DFS: when child found, traverse child</li><li>Connect child list between current and next</li><li>Update prev/next pointers correctly</li></ol>`,
                code: "",
                timeComplexity: "O(n)",
                spaceComplexity: "O(depth)"
            },
            {
                title: "Merge an Array With Overlapping Intervals",
                methodology: `<ol><li>Sort by start time</li><li>Compare each with last merged</li><li>Merge if overlapping, else add new</li></ol>`,
                code: "",
                timeComplexity: "O(n log n)",
                spaceComplexity: "O(n)"
            },
            {
                title: "Search in a Rotated Array",
                methodology: `<ol><li>Find pivot using binary search</li><li>Determine which half is sorted</li><li>Check if target in sorted half</li></ol>`,
                code: "",
                timeComplexity: "O(log n)",
                spaceComplexity: "O(1)"
            }
        ]
    }
];