// 支持的语言类型
export type Locale = 'en' | 'es' | 'zh'

// 默认语言
export const defaultLocale: Locale = 'en'
// 可用语言列表
export const locales: Locale[] = ['en', 'es', 'zh']

// 语言显示名称
export const localeNames: Record<Locale, string> = {
  en: 'English',
  es: 'Español',
  zh: '中文',
}

export interface Translations {
  // 元数据
  siteTitle: string
  siteDescription: string

  // 欢迎页
  welcomeTitle: string
  welcomeDescription: string
  playPauseShortcut: string
  stepShortcut: string

  // 侧边栏
  searchPlaceholder: string
  algorithmsCount: string // "{count} 个算法"
  algorithmCountLabel: string // 屏幕阅读器用 "{count} 个算法"
  expandSidebar: string
  collapseSidebar: string

  // 代码面板
  tabCode: string
  tabAbout: string
  selectAlgorithmCode: string
  expandCodePanel: string
  collapseCodePanel: string
  variables: string

  // 播放控件
  speed: string
  skipToStart: string
  stepBackward: string
  playPause: string
  stepForward: string
  skipToEnd: string
  step: string // "步骤 {n}:"
  controlsLabel: string
  progressStep: string // "步骤 {current} / {total}"
  speedLevel: string // "速度等级 {n} / 5"

  // 拖动调节柄
  resizeSidebar: string
  resizeCodePanel: string

  // 移动端 / 无障碍标签
  sidebarAriaLabel: string
  codePanelAriaLabel: string
  visualizationLabel: string
  mobileMenuTitle: string
  openMenu: string
  closeMenu: string
  closePanel: string
  viewCode: string
  languageLabel: string

  // 404 页面
  notFoundTitle: string
  notFoundDescription: string
  backToHome: string

  // 图形可视化器
  queue: string
  stack: string
  empty: string
  distances: string

  // 分类
  categories: Record<string, string>

  // 算法描述
  algorithmDescriptions: Record<string, string>
}

// 完整翻译数据（英文 + 西班牙语 + 中文）
export const translations: Record<Locale, Translations> = {
  en: {
    siteTitle: 'alg0.dev - Algorithm Visualizer',
    siteDescription:
      'A modern, interactive algorithm visualizer. Learn algorithms through beautiful step-by-step visualizations.',

    welcomeTitle: 'Welcome to alg0.dev',
    welcomeDescription:
      'Select an algorithm from the sidebar to start visualizing.\nWatch algorithms come to life with step-by-step animations.',
    playPauseShortcut: 'Play / Pause',
    stepShortcut: 'Step',

    searchPlaceholder: 'Search algorithms...',
    algorithmsCount: '{count} algorithms',
    algorithmCountLabel: '{count} algorithms',
    expandSidebar: 'Expand sidebar',
    collapseSidebar: 'Collapse sidebar',

    tabCode: 'Code',
    tabAbout: 'Explanation',
    selectAlgorithmCode: 'Select an algorithm to view its code',
    expandCodePanel: 'Expand code panel',
    collapseCodePanel: 'Collapse code panel',
    variables: 'Variables',

    speed: 'Speed',
    skipToStart: 'Skip to start',
    stepBackward: 'Step backward (←)',
    playPause: 'Play/Pause (Space)',
    stepForward: 'Step forward (→)',
    skipToEnd: 'Skip to end',
    step: 'Step {n}:',
    controlsLabel: 'Playback controls',
    progressStep: 'Step {current} of {total}',
    speedLevel: 'Speed level {n} of 5',

    resizeSidebar: 'Resize sidebar',
    resizeCodePanel: 'Resize code panel',

    sidebarAriaLabel: 'Algorithm categories',
    codePanelAriaLabel: 'Code and details panel',
    visualizationLabel: 'Algorithm visualization',
    mobileMenuTitle: 'Algorithms',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    closePanel: 'Close panel',
    viewCode: 'View code',
    languageLabel: 'Language',

    notFoundTitle: '404 — Page not found',
    notFoundDescription: "The page you're looking for doesn't exist or has been moved.",
    backToHome: 'Back to home',

    queue: 'Queue',
    stack: 'Stack',
    empty: 'empty',
    distances: 'Distances',

    categories: {
      Concepts: 'Concepts',
      'Data Structures': 'Data Structures',
      Sorting: 'Sorting',
      Searching: 'Searching',
      Graphs: 'Graphs',
      'Dynamic Programming': 'Dynamic Programming',
      Backtracking: 'Backtracking',
      'Divide and Conquer': 'Divide and Conquer',
      Math: 'Math',
    },

    algorithmDescriptions: {
      'big-o-notation': `Big O Notation

Big O Notation describes how an algorithm's running time or space requirements grow relative to the input size. It focuses on the worst-case scenario and ignores constants and lower-order terms.

Common complexities (fastest to slowest):
  O(1)       — Constant: same time regardless of input size
  O(log n)   — Logarithmic: halves the problem each step (binary search)
  O(n)       — Linear: processes each element once
  O(n log n) — Linearithmic: efficient sorting (Merge Sort, Quick Sort)
  O(n²)      — Quadratic: nested loops (Bubble Sort, brute force)
  O(2^n)     — Exponential: doubles with each new element
  O(n!)      — Factorial: all permutations

Why it matters:
  For n = 1,000: O(n) = 1,000 operations, O(n²) = 1,000,000 operations
  Choosing the right algorithm can mean seconds vs. hours of computation.

Rules of Big O:
  1. Drop constants: O(2n) → O(n)
  2. Drop lower-order terms: O(n² + n) → O(n²)
  3. Focus on the dominant term as n grows large`,

      recursion: `Recursion

Recursion is a programming technique where a function calls itself to solve smaller instances of the same problem. It's one of the most powerful concepts in computer science.

Every recursive function needs two parts:
  1. Base case — the condition that stops the recursion
  2. Recursive case — the function calls itself with a smaller input

How the call stack works:
  - Each function call is pushed onto the call stack
  - When a base case is reached, results propagate back up
  - The stack unwinds as each call returns its result

Common patterns:
  - Factorial: n! = n × (n-1)!
  - Fibonacci: F(n) = F(n-1) + F(n-2)
  - Tree traversals: process node, then recurse on children
  - Divide and conquer: split problem, solve halves, combine

Pitfalls:
  - Stack overflow: too many recursive calls exhaust memory
  - Redundant computation: naive recursion can be exponential
  - Solution: use memoization or convert to iteration

Recursive algorithms in this visualizer:
  Quick Sort, Merge Sort, DFS, N-Queens, Sudoku Solver, Tower of Hanoi`,

      stack: `Stack

A Stack is a linear data structure that follows the LIFO principle — Last In, First Out. Like a stack of plates: you add and remove from the top only.

Operations:
  push(item) — add to top       O(1)
  pop()      — remove from top   O(1)
  peek()     — view top          O(1)
  isEmpty()  — check if empty    O(1)

Applications:
  - Undo/redo functionality
  - Browser history (back/forward)
  - Function call stack
  - Depth-First Search (DFS)
  - Expression evaluation and parsing
  - Balanced parentheses checking

Space Complexity: O(n) for n elements`,

      queue: `Queue

A Queue is a linear data structure that follows the FIFO principle — First In, First Out. Like a line at a store: the first person in line is served first.

Operations:
  enqueue(item) — add to back       O(1)
  dequeue()     — remove from front  O(1)
  front()       — view front         O(1)
  isEmpty()     — check if empty     O(1)

Applications:
  - Task scheduling (CPU, printer)
  - Breadth-First Search (BFS)
  - Message buffers and event queues
  - Rate limiting
  - Order processing systems

Space Complexity: O(n) for n elements`,

      'two-pointers': `Two Pointers

Two Pointers is a technique where two indices move through a data structure (usually an array) to solve problems efficiently.

Common patterns:
  - Left & Right: start from both ends, move inward
  - Slow & Fast: both start from beginning at different speeds

Time Complexity: O(n) — each pointer moves at most n times
Space Complexity: O(1) — only two variables

Classic problems:
  - Two Sum (sorted array)
  - Container with most water
  - Remove duplicates in-place
  - Palindrome checking
  - Linked list cycle detection (slow/fast)`,

      'sliding-window': `Sliding Window

Sliding Window maintains a dynamic range (window) over a sequence, expanding and contracting to solve substring/subarray problems efficiently.

How it works:
1. Expand the window by moving the right pointer
2. If a condition is violated, shrink from the left
3. Track the best result seen so far

Time Complexity: O(n) — each character is visited at most twice
Space Complexity: O(min(n, alphabet))

Classic problems:
  - Longest substring without repeating chars
  - Minimum window substring
  - Maximum sum subarray of size k
  - Longest repeating character replacement`,

      'space-complexity': `Space Complexity

Space Complexity measures the amount of memory an algorithm uses relative to the input size. Like time complexity, we use Big O notation.

Common space complexities:
  O(1)     — Constant: fixed number of variables
  O(log n) — Logarithmic: recursive call stack depth
  O(n)     — Linear: one copy of the input
  O(n²)    — Quadratic: 2D matrix of input size

Important distinction:
  - Auxiliary space: extra memory beyond the input
  - Total space: input + auxiliary

Examples:
  O(1): in-place sorting (Bubble Sort), variable swaps
  O(log n): recursive binary search (call stack)
  O(n): Merge Sort (temporary arrays), hash tables
  O(n²): DP tables, adjacency matrices`,

      memoization: `Memoization

Memoization is an optimization technique that stores the results of expensive function calls and returns the cached result when the same inputs occur again.

Without memoization (Fibonacci):
  fib(5) calls fib(4) + fib(3)
  fib(4) calls fib(3) + fib(2) — fib(3) computed AGAIN!
  Exponential: O(2^n) time

With memoization:
  Each value is computed ONCE and cached
  Subsequent calls with the same input return instantly
  Linear: O(n) time, O(n) space

Key insight: trade space for time
  - Store results in a dictionary/array
  - Before computing, check if result exists
  - Dramatic speedup for overlapping subproblems`,

      'greedy-vs-dp': `Greedy vs Dynamic Programming

Both Greedy and DP solve optimization problems, but they differ fundamentally:

Greedy:
  - Makes the locally optimal choice at each step
  - Fast: usually O(n log n) or O(n)
  - Does NOT always find the global optimum
  - Works when the "greedy choice property" holds

Dynamic Programming:
  - Considers ALL possible choices
  - Finds the globally optimal solution — always
  - Slower: usually O(n × m) time and space
  - Works for problems with overlapping subproblems

Example — Coin Change with coins [1, 4, 6], amount 8:
  Greedy picks 6+1+1 = 3 coins (suboptimal!)
  DP finds 4+4 = 2 coins (optimal!)`,

      'linked-list': `Linked List

A Linked List is a linear data structure where each element (node) contains a value and a pointer to the next node.

Unlike arrays, elements are not in contiguous memory — each node can be anywhere, connected by pointers.

Operations:
  append:  add node at the end       — O(1) with tail pointer
  prepend: add node at the beginning — O(1)
  search:  traverse to find a value  — O(n)
  delete:  remove a node by value    — O(n)
  access:  traverse from head        — O(n)

Advantages:
  - O(1) insertion/deletion at known positions
  - Dynamic size, no wasted memory

Disadvantages:
  - O(n) access by index (no random access)
  - Extra memory for pointers
  - Not cache-friendly`,

      'hash-table': `Hash Table

A Hash Table maps keys to values using a hash function. It provides near-constant time O(1) for insert, lookup, and delete operations.

How it works:
1. A hash function converts the key into an array index
2. The value is stored at that index (bucket)
3. If two keys hash to the same index → collision

Collision handling (chaining):
  Each bucket stores a list of entries.
  Multiple keys can share the same bucket.

Time Complexity:
  Average: O(1) for set, get, delete
  Worst:   O(n) when all keys collide

Space Complexity: O(n)

Applications: caches, databases, symbol tables, counting frequencies, deduplication`,

      'binary-search-tree': `Binary Search Tree (BST)

A BST is a tree where each node has at most two children, and for every node:
  - Left subtree contains only values less than the node
  - Right subtree contains only values greater than the node

This ordering enables efficient search by halving the search space at each step.

Operations:
  insert: compare and go left/right — O(h)
  search: compare and go left/right — O(h)
  delete: find and restructure      — O(h)

Where h = height of the tree:
  Balanced tree: h = O(log n) — efficient!
  Degenerate:    h = O(n) — like a linked list

Applications: ordered data storage, range queries, priority queues (with balancing)`,

      heap: `Heap (Min Heap)

A Heap is a complete binary tree where every parent is smaller (min-heap) or larger (max-heap) than its children. It's stored as an array.

Array-to-tree mapping (0-indexed):
  Parent of i:      Math.floor((i - 1) / 2)
  Left child of i:  2 * i + 1
  Right child of i: 2 * i + 2

Operations:
  insert:     add at end, bubble up   — O(log n)
  extractMin: remove root, bubble down — O(log n)
  peek:       return root             — O(1)

Applications:
  - Priority queues
  - Heap Sort
  - Dijkstra's algorithm
  - Finding k-th smallest/largest`,

      'bubble-sort': `Bubble Sort

Bubble Sort is a simple comparison-based sorting algorithm. It repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order.

The algorithm gets its name because smaller elements "bubble" to the top of the list with each pass.

How it works:
1. Compare each pair of adjacent elements
2. Swap them if the left element is greater
3. After each pass, the largest unsorted element settles in its final position
4. Repeat until no swaps are needed

Time Complexity:
  Best:    O(n) — already sorted
  Average: O(n²)
  Worst:   O(n²)

Space Complexity: O(1) — in-place

Properties:
  - Stable sort
  - Adaptive
  - In-place

Mainly used for educational purposes. For production, prefer Quick Sort or Merge Sort.`,

      'selection-sort': `Selection Sort

Selection Sort divides the array into a sorted and unsorted region. It repeatedly selects the smallest element from the unsorted region and moves it to the end of the sorted region.

How it works:
1. Find the minimum element in the unsorted portion
2. Swap it with the first unsorted element
3. Move the boundary between sorted and unsorted one element to the right
4. Repeat until the entire array is sorted

Time Complexity:
  Best:    O(n²)
  Average: O(n²)
  Worst:   O(n²)

Space Complexity: O(1) — in-place

Properties:
  - Not stable (can change relative order of equal elements)
  - Not adaptive
  - In-place
  - Minimizes the number of swaps: O(n)

Useful when memory writes are expensive, as it performs at most O(n) swaps.`,

      'insertion-sort': `Insertion Sort

Insertion Sort builds the sorted array one element at a time. It picks each element and inserts it into its correct position in the already-sorted portion of the array.

How it works:
1. Start from the second element (first element is trivially sorted)
2. Pick the current element as the "key"
3. Compare the key with elements in the sorted portion
4. Shift larger elements to the right
5. Insert the key into its correct position

Time Complexity:
  Best:    O(n) — already sorted
  Average: O(n²)
  Worst:   O(n²) — reverse sorted

Space Complexity: O(1) — in-place

Properties:
  - Stable sort
  - Adaptive (efficient for nearly sorted data)
  - In-place
  - Online (can sort as data is received)

Excellent for small datasets or nearly sorted data. Often used as the base case in hybrid sorting algorithms like Timsort.`,

      'quick-sort': `Quick Sort

Quick Sort is a highly efficient, divide-and-conquer sorting algorithm. It works by selecting a "pivot" element and partitioning the array around it.

How it works:
1. Choose a pivot element (here, the last element)
2. Partition: rearrange so elements smaller than pivot are on the left, larger on the right
3. The pivot is now in its final sorted position
4. Recursively apply to the left and right sub-arrays

Time Complexity:
  Best:    O(n log n)
  Average: O(n log n)
  Worst:   O(n²) — when pivot is always the smallest/largest

Space Complexity: O(log n) average, O(n) worst — recursive call stack

Properties:
  - Not stable
  - In-place (with Lomuto partition)
  - Cache-friendly

Quick Sort is one of the fastest general-purpose sorting algorithms in practice. Used in many standard library implementations.`,

      'merge-sort': `Merge Sort

Merge Sort is a stable, divide-and-conquer sorting algorithm. It divides the array into halves, recursively sorts each half, then merges the sorted halves.

How it works:
1. Divide the array into two halves
2. Recursively sort each half
3. Merge the two sorted halves into a single sorted array
4. The merge step compares elements from both halves and places them in order

Time Complexity:
  Best:    O(n log n)
  Average: O(n log n)
  Worst:   O(n log n)

Space Complexity: O(n) — requires temporary array

Properties:
  - Stable sort
  - Not in-place (requires O(n) extra space)
  - Predictable performance (always O(n log n))
  - Parallelizable

Merge Sort guarantees O(n log n) performance regardless of input. Ideal when stability is required or for sorting linked lists.`,

      'binary-search': `Binary Search

Binary Search is an efficient algorithm for finding a target value in a sorted array. It works by repeatedly dividing the search interval in half.

Prerequisite: The array must be sorted.

How it works:
1. Compare the target with the middle element
2. If equal, we found the target
3. If target is smaller, search the left half
4. If target is larger, search the right half
5. Repeat until found or search space is empty

Time Complexity:
  Best:    O(1) — target is at the middle
  Average: O(log n)
  Worst:   O(log n)

Space Complexity: O(1) — iterative version

Binary Search is fundamental in computer science and is used extensively in databases, file systems, and as a building block for more complex algorithms.`,

      'linear-search': `Linear Search

Linear Search (or Sequential Search) is the simplest searching algorithm. It checks every element in the list sequentially until the target is found or the list is exhausted.

How it works:
1. Start from the first element
2. Compare each element with the target
3. If a match is found, return the index
4. If the end is reached without a match, return -1

Time Complexity:
  Best:    O(1) — target is the first element
  Average: O(n)
  Worst:   O(n) — target is last or not present

Space Complexity: O(1)

Properties:
  - Works on unsorted arrays
  - No preprocessing needed
  - Simple to implement

Linear Search is useful for small datasets or unsorted data where more efficient algorithms cannot be applied.`,

      bfs: `Breadth-First Search (BFS)

BFS is a graph traversal algorithm that explores all vertices at the present depth before moving to vertices at the next depth level. It uses a queue data structure.

How it works:
1. Start from a source node, mark it as visited, add to queue
2. Dequeue a node, process it
3. Enqueue all unvisited neighbors
4. Repeat until the queue is empty

Time Complexity: O(V + E)
  V = number of vertices, E = number of edges

Space Complexity: O(V) — for the queue and visited set

Applications:
  - Shortest path in unweighted graphs
  - Level-order traversal of trees
  - Finding connected components
  - Web crawling
  - Social network analysis (degrees of separation)

BFS guarantees finding the shortest path (fewest edges) between two nodes in an unweighted graph.`,

      dfs: `Depth-First Search (DFS)

DFS is a graph traversal algorithm that explores as far as possible along each branch before backtracking. It uses a stack (or recursion).

How it works:
1. Start from a source node, mark it as visited
2. Recursively visit each unvisited neighbor
3. Backtrack when no unvisited neighbors remain
4. Continue until all reachable nodes are visited

Time Complexity: O(V + E)
  V = number of vertices, E = number of edges

Space Complexity: O(V) — for the recursion stack and visited set

Applications:
  - Detecting cycles in graphs
  - Topological sorting
  - Finding connected components
  - Solving mazes and puzzles
  - Path finding

DFS explores deep paths first, which makes it useful for topological sorting and cycle detection, but it doesn't guarantee shortest paths.`,

      'n-queens': `N-Queens Problem

The N-Queens problem asks: how can N chess queens be placed on an N×N chessboard so that no two queens threaten each other?

A queen can attack any piece in the same row, column, or diagonal. Therefore, a solution requires that no two queens share the same row, column, or diagonal.

How it works (Backtracking):
1. Place queens one row at a time
2. For each row, try each column
3. Check if the position is safe (no conflicts)
4. If safe, place the queen and move to the next row
5. If no safe column exists, backtrack to the previous row

This visualization shows the 4-Queens problem on a 4×4 board.

Time Complexity: O(N!) — in the worst case
Space Complexity: O(N²) — for the board

The N-Queens problem is a classic example of backtracking algorithms and constraint satisfaction problems.`,

      'heap-sort': `Heap Sort

Heap Sort uses a binary heap data structure to sort elements. It first builds a max-heap from the array, then repeatedly extracts the maximum element.

How it works:
1. Build a max-heap from the input array
2. The largest element is now at the root (index 0)
3. Swap it with the last element, reduce heap size
4. Heapify the root to restore the max-heap property
5. Repeat until the heap is empty

Time Complexity:
  Best:    O(n log n)
  Average: O(n log n)
  Worst:   O(n log n)

Space Complexity: O(1) — in-place

Properties:
  - Not stable
  - In-place
  - Guaranteed O(n log n) performance

Heap Sort combines the best of Merge Sort (guaranteed O(n log n)) and Quick Sort (in-place). Useful when worst-case performance matters.`,

      'counting-sort': `Counting Sort

Counting Sort is a non-comparison-based sorting algorithm. It counts the occurrences of each value and uses arithmetic to determine positions.

How it works:
1. Find the range of input values (min to max)
2. Create a count array to store frequency of each value
3. Modify count array to store cumulative counts
4. Build the output array by placing elements at their correct positions

Time Complexity:
  Best:    O(n + k)
  Average: O(n + k)
  Worst:   O(n + k)
  where k is the range of input values

Space Complexity: O(n + k)

Properties:
  - Stable sort
  - Not in-place
  - Not comparison-based
  - Very efficient when k is small relative to n

Counting Sort is ideal for sorting integers within a known, small range. It's used as a subroutine in Radix Sort.`,

      'radix-sort': `Radix Sort

Radix Sort sorts numbers digit by digit, from the least significant digit to the most significant (LSD Radix Sort). It uses a stable sort (like Counting Sort) as a subroutine.

How it works:
1. Find the maximum number to determine the number of digits
2. For each digit position (ones, tens, hundreds, ...):
   a. Sort the array based on the current digit using a stable sort
3. After processing all digits, the array is sorted

Time Complexity:
  Best:    O(d × (n + k))
  Average: O(d × (n + k))
  Worst:   O(d × (n + k))
  where d = number of digits, k = base (10 for decimal)

Space Complexity: O(n + k)

Properties:
  - Stable sort
  - Not in-place
  - Not comparison-based
  - Efficient for integers and strings

Radix Sort can outperform comparison-based sorts when the number of digits is small relative to log(n).`,

      'shell-sort': `Shell Sort

Shell Sort is a generalization of Insertion Sort that allows the exchange of items that are far apart. It uses a decreasing gap sequence to progressively sort the array.

How it works:
1. Start with a large gap (typically n/2)
2. Perform a gapped insertion sort for the current gap
3. Reduce the gap (typically by half)
4. Repeat until gap is 1 (final pass is a standard insertion sort)

Time Complexity:
  Best:    O(n log n)
  Average: O(n^(3/2)) — depends on gap sequence
  Worst:   O(n²) — with n/2 gap sequence

Space Complexity: O(1) — in-place

Properties:
  - Not stable
  - In-place
  - Adaptive

Shell Sort is faster than Insertion Sort for larger arrays because it moves elements closer to their final position earlier. Performance depends heavily on the gap sequence chosen.`,
      'bucket-sort': `Bucket Sort

Bucket Sort is a distribution-based sorting algorithm that works by partitioning an array into a number of buckets. Each bucket is then sorted individually using another sorting algorithm or recursively applying the bucket sort.

How it works:
1. Find the range (min/max) to determine bucket indices
2. Create empty buckets based on a fixed size (e.g., 10 or 20)
3. Distribute elements into buckets: index = floor((value - min) / size)
4. Sort each non-empty bucket using Insertion Sort
5. Collect elements from sorted buckets back into the main array

Time Complexity:
  Best:    O(n + k) — uniform distribution
  Average: O(n + k)
  Worst:   O(n²) — all elements fall into one bucket

Space Complexity: O(n + k) — extra space for buckets

Properties:
  - Stable sort (if underlying sort is stable)
  - Not in-place
  - Data-distribution dependent`,

      'jump-search': `Jump Search

Jump Search works on sorted arrays by jumping ahead by fixed steps and then performing a linear search within the identified block.

How it works:
1. Calculate the optimal jump size: √n
2. Jump through the array in blocks until finding a block where the target could be
3. Perform a linear search within that block
4. Return the index if found, -1 otherwise

Time Complexity:
  Best:    O(1)
  Average: O(√n)
  Worst:   O(√n)

Space Complexity: O(1)

Properties:
  - Requires sorted array
  - Better than Linear Search, simpler than Binary Search
  - Optimal jump size is √n

Jump Search is useful when jumping back is costly (e.g., in linked lists) compared to Binary Search which requires random access.`,

      'interpolation-search': `Interpolation Search

Interpolation Search is an improved variant of Binary Search for uniformly distributed sorted data. Instead of always going to the middle, it estimates the position of the target based on its value.

How it works:
1. Estimate position: pos = low + ((target - arr[low]) × (high - low)) / (arr[high] - arr[low])
2. If arr[pos] equals target, return pos
3. If arr[pos] < target, search right portion
4. If arr[pos] > target, search left portion

Time Complexity:
  Best:    O(1)
  Average: O(log log n) — for uniform distribution
  Worst:   O(n) — for non-uniform distribution

Space Complexity: O(1)

Properties:
  - Requires sorted array
  - Best for uniformly distributed data
  - Can degrade to O(n) for skewed distributions

Interpolation Search can be significantly faster than Binary Search when data is uniformly distributed, as it makes better guesses about where the target might be.`,

      dijkstra: `Dijkstra's Algorithm

Dijkstra's Algorithm finds the shortest path from a source node to all other nodes in a weighted graph with non-negative edge weights.

How it works:
1. Initialize distances: source = 0, all others = ∞
2. Mark all nodes as unvisited
3. Pick the unvisited node with the smallest distance
4. For each unvisited neighbor, calculate the tentative distance
5. If the new distance is smaller, update it
6. Mark the current node as visited
7. Repeat until all nodes are visited

Time Complexity:
  O(V²) with simple array
  O((V + E) log V) with min-heap

Space Complexity: O(V)

Applications:
  - GPS navigation and route planning
  - Network routing protocols (OSPF)
  - Finding shortest paths in maps
  - Social network analysis

Dijkstra's Algorithm is one of the most important graph algorithms. It guarantees optimal solutions for graphs with non-negative weights.`,

      prim: `Prim's Algorithm

Prim's Algorithm finds a Minimum Spanning Tree (MST) for a weighted, connected, undirected graph. The MST connects all vertices with the minimum total edge weight.

How it works:
1. Start with any node as the initial tree
2. Find the minimum weight edge connecting the tree to a non-tree vertex
3. Add that edge and vertex to the tree
4. Repeat until all vertices are in the tree

Time Complexity:
  O(V²) with adjacency matrix
  O(E log V) with binary heap

Space Complexity: O(V)

Applications:
  - Network design (minimum cost wiring)
  - Approximation algorithms for NP-hard problems
  - Cluster analysis
  - Image segmentation

Prim's Algorithm is a greedy algorithm that always picks the cheapest edge to expand the tree. Compare with Kruskal's Algorithm, which sorts all edges globally.`,

      'topological-sort': `Topological Sort (Kahn's Algorithm)

Topological Sort produces a linear ordering of vertices in a Directed Acyclic Graph (DAG) such that for every directed edge u → v, vertex u comes before v in the ordering.

How it works (Kahn's Algorithm - BFS-based):
1. Compute the in-degree of each vertex
2. Add all vertices with in-degree 0 to a queue
3. While the queue is not empty:
   a. Dequeue a vertex, add it to the result
   b. For each outgoing edge, decrement the neighbor's in-degree
   c. If a neighbor's in-degree becomes 0, enqueue it
4. If all vertices are processed, the result is a valid topological order

Time Complexity: O(V + E)
Space Complexity: O(V)

Applications:
  - Task scheduling with dependencies
  - Build systems (Make, Gradle)
  - Course prerequisite planning
  - Package dependency resolution

Topological Sort is only possible for DAGs (Directed Acyclic Graphs). If the graph has a cycle, no valid ordering exists.`,

      'fibonacci-dp': `Fibonacci (Dynamic Programming)

The Fibonacci sequence is a classic example of dynamic programming. Each number is the sum of the two preceding ones: F(n) = F(n-1) + F(n-2).

How it works (Bottom-Up Tabulation):
1. Create a table to store computed values
2. Set base cases: F(0) = 0, F(1) = 1
3. Fill the table iteratively: F(i) = F(i-1) + F(i-2)
4. Return F(n)

Time Complexity: O(n)
Space Complexity: O(n) — can be optimized to O(1)

Comparison:
  - Naive recursion: O(2^n) — exponential
  - Memoization (top-down): O(n)
  - Tabulation (bottom-up): O(n)

Dynamic Programming avoids redundant computation by storing previously computed results. Fibonacci is the simplest illustration of this technique.`,

      knapsack: `0/1 Knapsack Problem

The 0/1 Knapsack Problem: given items with weights and values, and a maximum capacity, find the maximum value that can be carried without exceeding the capacity. Each item can be taken at most once.

How it works (Bottom-Up DP):
1. Create a 2D table: dp[i][w] = max value using first i items with capacity w
2. For each item i and capacity w:
   - If item doesn't fit: dp[i][w] = dp[i-1][w]
   - If item fits: dp[i][w] = max(dp[i-1][w], dp[i-1][w-weight[i]] + value[i])
3. dp[n][W] contains the optimal value

Time Complexity: O(n × W) — pseudo-polynomial
Space Complexity: O(n × W) — can be optimized to O(W)

Applications:
  - Resource allocation
  - Budget planning
  - Cargo loading
  - Cryptography

The Knapsack Problem is one of the fundamental problems in combinatorial optimization and is NP-hard in general.`,

      lcs: `Longest Common Subsequence (LCS)

LCS finds the longest subsequence common to two sequences. A subsequence is a sequence that appears in the same relative order, but not necessarily contiguous.

How it works (Bottom-Up DP):
1. Create a 2D table: dp[i][j] = length of LCS of first i chars of X and first j chars of Y
2. If characters match: dp[i][j] = dp[i-1][j-1] + 1
3. If they don't match: dp[i][j] = max(dp[i-1][j], dp[i][j-1])
4. dp[m][n] contains the LCS length

Time Complexity: O(m × n)
Space Complexity: O(m × n) — can be optimized to O(min(m, n))

Applications:
  - Diff tools (file comparison)
  - DNA sequence alignment
  - Version control systems
  - Spell checking

LCS is a fundamental problem in bioinformatics and text processing. It generalizes to the edit distance problem.`,

      'sudoku-solver': `Sudoku Solver

This solver uses backtracking to fill a Sudoku grid so that each row, column, and box contains all digits exactly once. This visualization uses a 4×4 variant with digits 1-4.

How it works (Backtracking):
1. Find an empty cell
2. Try each valid number (1 to N)
3. Check if the number is safe (not in same row, column, or box)
4. If safe, place it and recursively try to fill the next empty cell
5. If no valid number works, backtrack (remove the number and try the next)

Time Complexity: O(N^(N×N)) — worst case
Space Complexity: O(N×N) — for the board

Properties:
  - Always finds a solution if one exists
  - Backtracking prunes invalid branches early
  - Can be optimized with constraint propagation

Sudoku is a classic constraint satisfaction problem solved efficiently with backtracking.`,

      'maze-pathfinding': `Maze Pathfinding (BFS)

This algorithm uses Breadth-First Search to find the shortest path through a maze from start to finish, navigating around walls.

How it works:
1. Start BFS from the starting cell
2. Explore all 4 neighbors (up, down, left, right)
3. Skip walls and already-visited cells
4. Mark each explored cell and record its parent
5. When the end is reached, trace back through parents to find the path

Time Complexity: O(rows × cols)
Space Complexity: O(rows × cols)

Properties:
  - Guarantees the shortest path
  - Explores level by level (nearest cells first)
  - Works on unweighted grids

BFS-based pathfinding is fundamental in game development, robotics, and navigation systems. For weighted grids, Dijkstra's or A* would be used instead.`,

      'tower-of-hanoi': `Tower of Hanoi

The Tower of Hanoi is a classic recursive puzzle. Move all disks from the source peg to the target peg, one at a time, never placing a larger disk on top of a smaller one.

How it works (Recursive):
1. Move the top n-1 disks from source to auxiliary peg
2. Move the largest disk from source to target peg
3. Move the n-1 disks from auxiliary to target peg

Time Complexity: O(2^n - 1) — exactly 2^n - 1 moves
Space Complexity: O(n) — recursive call stack

Properties:
  - Minimum moves required: 2^n - 1
  - Classic example of divide and conquer
  - Demonstrates the power of recursion

The puzzle was invented by mathematician Édouard Lucas in 1883. Legend says monks in a temple are moving 64 golden disks — completing the puzzle would mark the end of the world (requiring 18,446,744,073,709,551,615 moves).`,

      'sieve-of-eratosthenes': `Sieve of Eratosthenes

The Sieve of Eratosthenes is a classic algorithm for finding all prime numbers up to a limit n. It works by iteratively marking the multiples of each prime, starting from 2.

How it works:
1. Create a boolean array marking 2..n as potentially prime
2. For each i from 2 up to √n, if i is still marked prime, mark every multiple of i (starting from i²) as composite
3. Numbers that remain marked after the loop are the primes ≤ n

Why start crossing from i²?
  All smaller multiples of i (2i, 3i, …, (i−1)i) have already been crossed by a smaller prime.

Time Complexity:
  Best:    O(n log log n)
  Average: O(n log log n)
  Worst:   O(n log log n)

Space Complexity: O(n)

Properties:
  - Deterministic, no randomness
  - Cache-friendly when n fits in memory
  - Foundational for number theory and cryptography preprocessing

Named after the Greek mathematician Eratosthenes of Cyrene (~276–194 BCE), this sieve remains one of the most efficient ways to find all small primes and is the basis for many factorization preprocessing steps.`,
    },
  },

  es: {
    siteTitle: 'alg0.dev - Visualizador de Algoritmos',
    siteDescription:
      'Un visualizador de algoritmos moderno e interactivo. Aprende algoritmos con hermosas visualizaciones paso a paso.',

    welcomeTitle: 'Bienvenido a alg0.dev',
    welcomeDescription:
      'Selecciona un algoritmo de la barra lateral para comenzar a visualizar.\nObserva cómo los algoritmos cobran vida con animaciones paso a paso.',
    playPauseShortcut: 'Reproducir / Pausar',
    stepShortcut: 'Paso',

    searchPlaceholder: 'Buscar algoritmos...',
    algorithmsCount: '{count} algoritmos',
    algorithmCountLabel: '{count} algoritmos',
    expandSidebar: 'Expandir barra lateral',
    collapseSidebar: 'Contraer barra lateral',

    tabCode: 'Código',
    tabAbout: 'Explicación',
    selectAlgorithmCode: 'Selecciona un algoritmo para ver su código',
    expandCodePanel: 'Expandir panel de código',
    collapseCodePanel: 'Contraer panel de código',
    variables: 'Variables',

    speed: 'Velocidad',
    skipToStart: 'Ir al inicio',
    stepBackward: 'Paso anterior (←)',
    playPause: 'Reproducir/Pausar (Espacio)',
    stepForward: 'Paso siguiente (→)',
    skipToEnd: 'Ir al final',
    step: 'Paso {n}:',
    controlsLabel: 'Controles de reproducción',
    progressStep: 'Paso {current} de {total}',
    speedLevel: 'Nivel de velocidad {n} de 5',

    resizeSidebar: 'Redimensionar barra lateral',
    resizeCodePanel: 'Redimensionar panel de código',

    sidebarAriaLabel: 'Categorías de algoritmos',
    codePanelAriaLabel: 'Panel de código y detalles',
    visualizationLabel: 'Visualización del algoritmo',
    mobileMenuTitle: 'Algoritmos',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    closePanel: 'Cerrar panel',
    viewCode: 'Ver código',
    languageLabel: 'Idioma',

    notFoundTitle: '404 — Página no encontrada',
    notFoundDescription: 'Lo sentimos, no pudimos encontrar la página que estás buscando.',
    backToHome: 'Volver al inicio',

    queue: 'Cola',
    stack: 'Pila',
    empty: 'vacía',
    distances: 'Distancias',

    categories: {
      Concepts: 'Conceptos',
      'Data Structures': 'Estructuras de Datos',
      Sorting: 'Ordenamiento',
      Searching: 'Búsqueda',
      Graphs: 'Grafos',
      'Dynamic Programming': 'Programación Dinámica',
      Backtracking: 'Backtracking',
      'Divide and Conquer': 'Divide y Vencerás',
      Math: 'Matemáticas',
    },

    algorithmDescriptions: {
      'big-o-notation': `Notación Big O

La Notación Big O describe cómo el tiempo de ejecución o los requisitos de espacio de un algoritmo crecen en relación al tamaño de la entrada. Se enfoca en el peor caso e ignora constantes y términos de menor orden.

Complejidades comunes (de más rápida a más lenta):
  O(1)       — Constante: mismo tiempo sin importar el tamaño de entrada
  O(log n)   — Logarítmica: divide el problema a la mitad en cada paso (búsqueda binaria)
  O(n)       — Lineal: procesa cada elemento una vez
  O(n log n) — Linearítmica: ordenamiento eficiente (Merge Sort, Quick Sort)
  O(n²)      — Cuadrática: bucles anidados (Bubble Sort, fuerza bruta)
  O(2^n)     — Exponencial: se duplica con cada nuevo elemento
  O(n!)      — Factorial: todas las permutaciones

Por qué importa:
  Para n = 1.000: O(n) = 1.000 operaciones, O(n²) = 1.000.000 operaciones
  Elegir el algoritmo correcto puede significar segundos vs. horas de cómputo.

Reglas de Big O:
  1. Eliminar constantes: O(2n) → O(n)
  2. Eliminar términos de menor orden: O(n² + n) → O(n²)
  3. Enfocarse en el término dominante cuando n crece`,

      recursion: `Recursión

La recursión es una técnica de programación donde una función se llama a sí misma para resolver instancias más pequeñas del mismo problema. Es uno de los conceptos más poderosos en las ciencias de la computación.

Toda función recursiva necesita dos partes:
  1. Caso base — la condición que detiene la recursión
  2. Caso recursivo — la función se llama con una entrada más pequeña

Cómo funciona la pila de llamadas:
  - Cada llamada a función se apila en la pila de llamadas
  - Cuando se alcanza un caso base, los resultados se propagan hacia arriba
  - La pila se desenrolla a medida que cada llamada retorna su resultado

Patrones comunes:
  - Factorial: n! = n × (n-1)!
  - Fibonacci: F(n) = F(n-1) + F(n-2)
  - Recorridos de árboles: procesar nodo, luego recurrir en hijos
  - Divide y vencerás: dividir problema, resolver mitades, combinar

Errores comunes:
  - Desbordamiento de pila: demasiadas llamadas recursivas agotan la memoria
  - Cálculos redundantes: la recursión ingenua puede ser exponencial
  - Solución: usar memoización o convertir a iteración

Algoritmos recursivos en este visualizador:
  Quick Sort, Merge Sort, DFS, N-Queens, Sudoku Solver, Torre de Hanoi`,

      stack: `Pila (Stack)

Una Pila es una estructura de datos lineal que sigue el principio LIFO — Último en Entrar, Primero en Salir. Como una pila de platos: solo puedes añadir y quitar del tope.

Operaciones:
  push(item) — añadir arriba        O(1)
  pop()      — retirar de arriba     O(1)
  peek()     — ver el de arriba      O(1)
  isEmpty()  — verificar si está vacía O(1)

Aplicaciones:
  - Deshacer/rehacer
  - Historial del navegador (atrás/adelante)
  - Pila de llamadas de funciones
  - Búsqueda en Profundidad (DFS)
  - Evaluación de expresiones y análisis sintáctico
  - Verificación de paréntesis balanceados

Complejidad Espacial: O(n) para n elementos`,

      queue: `Cola (Queue)

Una Cola es una estructura de datos lineal que sigue el principio FIFO — Primero en Entrar, Primero en Salir. Como una fila en una tienda: el primero en llegar es atendido primero.

Operaciones:
  enqueue(item) — añadir al final     O(1)
  dequeue()     — retirar del frente   O(1)
  front()       — ver el frente        O(1)
  isEmpty()     — verificar si está vacía O(1)

Aplicaciones:
  - Planificación de tareas (CPU, impresora)
  - Búsqueda en Anchura (BFS)
  - Buffers de mensajes y colas de eventos
  - Limitación de velocidad (rate limiting)
  - Sistemas de procesamiento de pedidos

Complejidad Espacial: O(n) para n elementos`,

      'two-pointers': `Dos Punteros (Two Pointers)

Dos Punteros es una técnica donde dos índices se mueven a través de una estructura de datos (generalmente un arreglo) para resolver problemas eficientemente.

Patrones comunes:
  - Izquierda y derecha: comienzan desde ambos extremos, avanzan hacia el centro
  - Lento y rápido: ambos empiezan desde el inicio a diferentes velocidades

Complejidad Temporal: O(n) — cada puntero se mueve como máximo n veces
Complejidad Espacial: O(1) — solo dos variables

Problemas clásicos:
  - Two Sum (arreglo ordenado)
  - Contenedor con más agua
  - Eliminar duplicados in-place
  - Verificación de palíndromos
  - Detección de ciclos en listas enlazadas (lento/rápido)`,

      'sliding-window': `Ventana Deslizante (Sliding Window)

La Ventana Deslizante mantiene un rango dinámico (ventana) sobre una secuencia, expandiéndose y contrayéndose para resolver problemas de subcadenas/subarreglos eficientemente.

Cómo funciona:
1. Expandir la ventana moviendo el puntero derecho
2. Si se viola una condición, contraer desde la izquierda
3. Registrar el mejor resultado encontrado

Complejidad Temporal: O(n) — cada carácter se visita como máximo dos veces
Complejidad Espacial: O(min(n, alfabeto))

Problemas clásicos:
  - Subcadena más larga sin caracteres repetidos
  - Subcadena mínima que contiene todos los caracteres
  - Suma máxima de subarreglo de tamaño k
  - Reemplazo más largo de caracteres repetidos`,

      'space-complexity': `Complejidad Espacial

La Complejidad Espacial mide la cantidad de memoria que usa un algoritmo en relación al tamaño de la entrada. Al igual que la complejidad temporal, se usa la notación Big O.

Complejidades espaciales comunes:
  O(1)     — Constante: número fijo de variables
  O(log n) — Logarítmica: profundidad de la pila de llamadas recursivas
  O(n)     — Lineal: una copia de la entrada
  O(n²)    — Cuadrática: matriz 2D del tamaño de la entrada

Distinción importante:
  - Espacio auxiliar: memoria extra más allá de la entrada
  - Espacio total: entrada + auxiliar

Ejemplos:
  O(1): ordenamiento in-place (Bubble Sort), intercambio de variables
  O(log n): búsqueda binaria recursiva (pila de llamadas)
  O(n): Merge Sort (arreglos temporales), tablas hash
  O(n²): tablas de DP, matrices de adyacencia`,

      memoization: `Memoización

La memoización es una técnica de optimización que almacena los resultados de llamadas a funciones costosas y devuelve el resultado cacheado cuando se repiten las mismas entradas.

Sin memoización (Fibonacci):
  fib(5) llama a fib(4) + fib(3)
  fib(4) llama a fib(3) + fib(2) — ¡fib(3) se calcula OTRA VEZ!
  Exponencial: O(2^n) tiempo

Con memoización:
  Cada valor se calcula UNA SOLA VEZ y se cachea
  Llamadas posteriores con la misma entrada retornan al instante
  Lineal: O(n) tiempo, O(n) espacio

Idea clave: intercambiar espacio por tiempo
  - Almacenar resultados en un diccionario/arreglo
  - Antes de calcular, verificar si el resultado ya existe
  - Aceleración drástica para subproblemas superpuestos`,

      'greedy-vs-dp': `Greedy vs Programación Dinámica

Tanto Greedy como DP resuelven problemas de optimización, pero difieren fundamentalmente:

Greedy (Voraz):
  - Elige la opción localmente óptima en cada paso
  - Rápido: generalmente O(n log n) u O(n)
  - NO siempre encuentra el óptimo global
  - Funciona cuando se cumple la "propiedad de elección voraz"

Programación Dinámica:
  - Considera TODAS las opciones posibles
  - Encuentra la solución globalmente óptima — siempre
  - Más lento: generalmente O(n × m) en tiempo y espacio
  - Funciona para problemas con subproblemas superpuestos

Ejemplo — Cambio de monedas con [1, 4, 6], cantidad 8:
  Greedy elige 6+1+1 = 3 monedas (¡subóptimo!)
  DP encuentra 4+4 = 2 monedas (¡óptimo!)`,

      'linked-list': `Lista Enlazada (Linked List)

Una Lista Enlazada es una estructura de datos lineal donde cada elemento (nodo) contiene un valor y un puntero al siguiente nodo.

A diferencia de los arreglos, los elementos no están en memoria contigua — cada nodo puede estar en cualquier parte, conectado por punteros.

Operaciones:
  append:  añadir al final          — O(1) con puntero tail
  prepend: añadir al inicio         — O(1)
  search:  recorrer para encontrar  — O(n)
  delete:  eliminar nodo por valor  — O(n)
  access:  recorrer desde la cabeza — O(n)

Ventajas:
  - Inserción/eliminación O(1) en posiciones conocidas
  - Tamaño dinámico, sin memoria desperdiciada

Desventajas:
  - Acceso O(n) por índice (sin acceso aleatorio)
  - Memoria extra para punteros
  - No es cache-friendly`,

      'hash-table': `Tabla Hash (Hash Table)

Una Tabla Hash mapea claves a valores usando una función hash. Proporciona tiempo casi constante O(1) para insertar, buscar y eliminar.

Cómo funciona:
1. Una función hash convierte la clave en un índice del arreglo
2. El valor se almacena en ese índice (bucket)
3. Si dos claves producen el mismo índice → colisión

Manejo de colisiones (encadenamiento):
  Cada bucket almacena una lista de entradas.
  Múltiples claves pueden compartir el mismo bucket.

Complejidad Temporal:
  Promedio: O(1) para set, get, delete
  Peor:     O(n) cuando todas las claves colisionan

Complejidad Espacial: O(n)

Aplicaciones: cachés, bases de datos, tablas de símbolos, conteo de frecuencias, deduplicación`,

      'binary-search-tree': `Árbol Binario de Búsqueda (BST)

Un BST es un árbol donde cada nodo tiene como máximo dos hijos, y para cada nodo:
  - El subárbol izquierdo contiene solo valores menores
  - El subárbol derecho contiene solo valores mayores

Este ordenamiento permite una búsqueda eficiente al dividir el espacio de búsqueda a la mitad en cada paso.

Operaciones:
  insert: comparar e ir a izquierda/derecha — O(h)
  search: comparar e ir a izquierda/derecha — O(h)
  delete: encontrar y reestructurar         — O(h)

Donde h = altura del árbol:
  Árbol balanceado: h = O(log n) — ¡eficiente!
  Degenerado:       h = O(n) — como una lista enlazada

Aplicaciones: almacenamiento de datos ordenados, consultas por rango, colas de prioridad (con balanceo)`,

      heap: `Montículo (Heap)

Un Heap es un árbol binario completo donde cada padre es menor (min-heap) o mayor (max-heap) que sus hijos. Se almacena como un arreglo.

Mapeo arreglo-árbol (índice base 0):
  Padre de i:       Math.floor((i - 1) / 2)
  Hijo izquierdo:   2 * i + 1
  Hijo derecho:     2 * i + 2

Operaciones:
  insert:     añadir al final, subir (bubble up)    — O(log n)
  extractMin: eliminar raíz, bajar (bubble down)    — O(log n)
  peek:       retornar la raíz                      — O(1)

Aplicaciones:
  - Colas de prioridad
  - Heap Sort
  - Algoritmo de Dijkstra
  - Encontrar el k-ésimo menor/mayor`,

      'bubble-sort': `Bubble Sort (Ordenamiento Burbuja)

Bubble Sort es un algoritmo de ordenamiento simple basado en comparaciones. Recorre repetidamente la lista, compara elementos adyacentes y los intercambia si están en el orden incorrecto.

El algoritmo recibe su nombre porque los elementos más pequeños "burbujean" hacia la parte superior de la lista con cada pasada.

Cómo funciona:
1. Compara cada par de elementos adyacentes
2. Intercámbialos si el elemento izquierdo es mayor
3. Después de cada pasada, el elemento más grande no ordenado queda en su posición final
4. Repite hasta que no se necesiten más intercambios

Complejidad Temporal:
  Mejor:    O(n) — ya ordenado
  Promedio: O(n²)
  Peor:     O(n²)

Complejidad Espacial: O(1) — in-place

Propiedades:
  - Ordenamiento estable
  - Adaptativo
  - In-place

Se usa principalmente con fines educativos. En producción, es preferible Quick Sort o Merge Sort.`,

      'selection-sort': `Selection Sort (Ordenamiento por Selección)

Selection Sort divide el arreglo en una región ordenada y otra sin ordenar. Selecciona repetidamente el elemento más pequeño de la región sin ordenar y lo mueve al final de la región ordenada.

Cómo funciona:
1. Encuentra el elemento mínimo en la porción sin ordenar
2. Intercámbialo con el primer elemento sin ordenar
3. Mueve el límite entre ordenado y sin ordenar un elemento a la derecha
4. Repite hasta que todo el arreglo esté ordenado

Complejidad Temporal:
  Mejor:    O(n²)
  Promedio: O(n²)
  Peor:     O(n²)

Complejidad Espacial: O(1) — in-place

Propiedades:
  - No es estable (puede cambiar el orden relativo de elementos iguales)
  - No es adaptativo
  - In-place
  - Minimiza el número de intercambios: O(n)

Útil cuando las escrituras en memoria son costosas, ya que realiza como máximo O(n) intercambios.`,

      'insertion-sort': `Insertion Sort (Ordenamiento por Inserción)

Insertion Sort construye el arreglo ordenado un elemento a la vez. Toma cada elemento y lo inserta en su posición correcta dentro de la porción ya ordenada del arreglo.

Cómo funciona:
1. Comienza desde el segundo elemento (el primero se considera trivialmente ordenado)
2. Toma el elemento actual como "clave"
3. Compara la clave con los elementos de la porción ordenada
4. Desplaza los elementos mayores hacia la derecha
5. Inserta la clave en su posición correcta

Complejidad Temporal:
  Mejor:    O(n) — ya ordenado
  Promedio: O(n²)
  Peor:     O(n²) — ordenado inversamente

Complejidad Espacial: O(1) — in-place

Propiedades:
  - Ordenamiento estable
  - Adaptativo (eficiente para datos casi ordenados)
  - In-place
  - Online (puede ordenar datos a medida que se reciben)

Excelente para conjuntos pequeños o datos casi ordenados. Frecuentemente usado como caso base en algoritmos de ordenamiento híbridos como Timsort.`,

      'quick-sort': `Quick Sort (Ordenamiento Rápido)

Quick Sort es un algoritmo de ordenamiento altamente eficiente basado en divide y vencerás. Funciona seleccionando un elemento "pivote" y particionando el arreglo alrededor de él.

Cómo funciona:
1. Elige un elemento pivote (aquí, el último elemento)
2. Particiona: reorganiza para que los elementos menores al pivote queden a la izquierda y los mayores a la derecha
3. El pivote queda en su posición final ordenada
4. Aplica recursivamente a los sub-arreglos izquierdo y derecho

Complejidad Temporal:
  Mejor:    O(n log n)
  Promedio: O(n log n)
  Peor:     O(n²) — cuando el pivote siempre es el menor/mayor

Complejidad Espacial: O(log n) promedio, O(n) peor caso — pila de llamadas recursivas

Propiedades:
  - No es estable
  - In-place (con partición de Lomuto)
  - Amigable con la caché

Quick Sort es uno de los algoritmos de ordenamiento de propósito general más rápidos en la práctica. Usado en muchas implementaciones de bibliotecas estándar.`,

      'merge-sort': `Merge Sort (Ordenamiento por Mezcla)

Merge Sort es un algoritmo de ordenamiento estable basado en divide y vencerás. Divide el arreglo en mitades, ordena recursivamente cada mitad y luego mezcla las mitades ordenadas.

Cómo funciona:
1. Divide el arreglo en dos mitades
2. Ordena recursivamente cada mitad
3. Mezcla las dos mitades ordenadas en un solo arreglo ordenado
4. El paso de mezcla compara elementos de ambas mitades y los coloca en orden

Complejidad Temporal:
  Mejor:    O(n log n)
  Promedio: O(n log n)
  Peor:     O(n log n)

Complejidad Espacial: O(n) — requiere arreglo temporal

Propiedades:
  - Ordenamiento estable
  - No es in-place (requiere O(n) de espacio extra)
  - Rendimiento predecible (siempre O(n log n))
  - Paralelizable

Merge Sort garantiza un rendimiento O(n log n) independientemente de la entrada. Ideal cuando se requiere estabilidad o para ordenar listas enlazadas.`,

      'binary-search': `Binary Search (Búsqueda Binaria)

Binary Search es un algoritmo eficiente para encontrar un valor objetivo en un arreglo ordenado. Funciona dividiendo repetidamente el intervalo de búsqueda a la mitad.

Prerrequisito: El arreglo debe estar ordenado.

Cómo funciona:
1. Compara el objetivo con el elemento del medio
2. Si son iguales, encontramos el objetivo
3. Si el objetivo es menor, busca en la mitad izquierda
4. Si el objetivo es mayor, busca en la mitad derecha
5. Repite hasta encontrar o agotar el espacio de búsqueda

Complejidad Temporal:
  Mejor:    O(1) — el objetivo está en el medio
  Promedio: O(log n)
  Peor:     O(log n)

Complejidad Espacial: O(1) — versión iterativa

Binary Search es fundamental en las ciencias de la computación y se usa extensamente en bases de datos, sistemas de archivos y como bloque de construcción para algoritmos más complejos.`,

      'linear-search': `Linear Search (Búsqueda Lineal)

Linear Search (o Búsqueda Secuencial) es el algoritmo de búsqueda más simple. Revisa cada elemento de la lista secuencialmente hasta encontrar el objetivo o agotar la lista.

Cómo funciona:
1. Comienza desde el primer elemento
2. Compara cada elemento con el objetivo
3. Si se encuentra una coincidencia, retorna el índice
4. Si se llega al final sin coincidencia, retorna -1

Complejidad Temporal:
  Mejor:    O(1) — el objetivo es el primer elemento
  Promedio: O(n)
  Peor:     O(n) — el objetivo es el último o no está presente

Complejidad Espacial: O(1)

Propiedades:
  - Funciona con arreglos sin ordenar
  - No necesita preprocesamiento
  - Simple de implementar

Linear Search es útil para conjuntos de datos pequeños o datos sin ordenar donde algoritmos más eficientes no pueden aplicarse.`,

      bfs: `Búsqueda en Anchura (BFS)

BFS es un algoritmo de recorrido de grafos que explora todos los vértices en la profundidad actual antes de pasar a los vértices del siguiente nivel de profundidad. Utiliza una estructura de datos de cola.

Cómo funciona:
1. Comienza desde un nodo origen, márcalo como visitado, agrégalo a la cola
2. Desencola un nodo, procésalo
3. Encola todos los vecinos no visitados
4. Repite hasta que la cola esté vacía

Complejidad Temporal: O(V + E)
  V = número de vértices, E = número de aristas

Complejidad Espacial: O(V) — para la cola y el conjunto de visitados

Aplicaciones:
  - Camino más corto en grafos no ponderados
  - Recorrido por niveles de árboles
  - Encontrar componentes conexos
  - Rastreo web (web crawling)
  - Análisis de redes sociales (grados de separación)

BFS garantiza encontrar el camino más corto (menos aristas) entre dos nodos en un grafo no ponderado.`,

      dfs: `Búsqueda en Profundidad (DFS)

DFS es un algoritmo de recorrido de grafos que explora lo más profundo posible a lo largo de cada rama antes de retroceder. Utiliza una pila (o recursión).

Cómo funciona:
1. Comienza desde un nodo origen, márcalo como visitado
2. Visita recursivamente cada vecino no visitado
3. Retrocede cuando no quedan vecinos sin visitar
4. Continúa hasta que todos los nodos alcanzables sean visitados

Complejidad Temporal: O(V + E)
  V = número de vértices, E = número de aristas

Complejidad Espacial: O(V) — para la pila de recursión y el conjunto de visitados

Aplicaciones:
  - Detección de ciclos en grafos
  - Ordenamiento topológico
  - Encontrar componentes conexos
  - Resolver laberintos y puzzles
  - Búsqueda de caminos

DFS explora caminos profundos primero, lo que lo hace útil para ordenamiento topológico y detección de ciclos, pero no garantiza caminos más cortos.`,

      'n-queens': `Problema de las N Reinas

El problema de las N Reinas pregunta: ¿cómo se pueden colocar N reinas de ajedrez en un tablero N×N de modo que ninguna reina amenace a otra?

Una reina puede atacar cualquier pieza en la misma fila, columna o diagonal. Por lo tanto, una solución requiere que ningún par de reinas comparta la misma fila, columna o diagonal.

Cómo funciona (Backtracking):
1. Coloca reinas una fila a la vez
2. Para cada fila, prueba cada columna
3. Verifica si la posición es segura (sin conflictos)
4. Si es segura, coloca la reina y pasa a la siguiente fila
5. Si no existe columna segura, retrocede a la fila anterior

Esta visualización muestra el problema de las 4 reinas en un tablero 4×4.

Complejidad Temporal: O(N!) — en el peor caso
Complejidad Espacial: O(N²) — para el tablero

El problema de las N Reinas es un ejemplo clásico de algoritmos de backtracking y problemas de satisfacción de restricciones.`,

      'heap-sort': `Heap Sort (Ordenamiento por Montículo)

Heap Sort utiliza una estructura de datos de montículo binario (heap) para ordenar elementos. Primero construye un max-heap del arreglo y luego extrae repetidamente el elemento máximo.

Cómo funciona:
1. Construir un max-heap a partir del arreglo
2. El elemento más grande está ahora en la raíz (índice 0)
3. Intercambiarlo con el último elemento, reducir el tamaño del heap
4. Aplicar heapify a la raíz para restaurar la propiedad del max-heap
5. Repetir hasta que el heap esté vacío

Complejidad Temporal:
  Mejor:    O(n log n)
  Promedio: O(n log n)
  Peor:     O(n log n)

Complejidad Espacial: O(1) — in-place

Propiedades:
  - No es estable
  - In-place
  - Rendimiento garantizado O(n log n)

Heap Sort combina lo mejor de Merge Sort (O(n log n) garantizado) y Quick Sort (in-place). Útil cuando el rendimiento en el peor caso importa.`,

      'counting-sort': `Counting Sort (Ordenamiento por Conteo)

Counting Sort es un algoritmo de ordenamiento no basado en comparaciones. Cuenta las ocurrencias de cada valor y usa aritmética para determinar posiciones.

Cómo funciona:
1. Encontrar el rango de valores de entrada (mín a máx)
2. Crear un arreglo de conteo para almacenar la frecuencia de cada valor
3. Modificar el arreglo de conteo para almacenar conteos acumulados
4. Construir el arreglo de salida colocando elementos en sus posiciones correctas

Complejidad Temporal:
  Mejor:    O(n + k)
  Promedio: O(n + k)
  Peor:     O(n + k)
  donde k es el rango de valores de entrada

Complejidad Espacial: O(n + k)

Propiedades:
  - Ordenamiento estable
  - No es in-place
  - No basado en comparaciones
  - Muy eficiente cuando k es pequeño respecto a n

Counting Sort es ideal para ordenar enteros dentro de un rango conocido y pequeño. Se usa como subrutina en Radix Sort.`,

      'radix-sort': `Radix Sort (Ordenamiento por Base)

Radix Sort ordena números dígito a dígito, desde el dígito menos significativo al más significativo (LSD Radix Sort). Usa un ordenamiento estable (como Counting Sort) como subrutina.

Cómo funciona:
1. Encontrar el número máximo para determinar la cantidad de dígitos
2. Para cada posición de dígito (unidades, decenas, centenas, ...):
   a. Ordenar el arreglo basándose en el dígito actual usando un ordenamiento estable
3. Después de procesar todos los dígitos, el arreglo está ordenado

Complejidad Temporal:
  Mejor:    O(d × (n + k))
  Promedio: O(d × (n + k))
  Peor:     O(d × (n + k))
  donde d = número de dígitos, k = base (10 para decimal)

Complejidad Espacial: O(n + k)

Propiedades:
  - Ordenamiento estable
  - No es in-place
  - No basado en comparaciones
  - Eficiente para enteros y cadenas

Radix Sort puede superar a los ordenamientos basados en comparaciones cuando el número de dígitos es pequeño respecto a log(n).`,

      'shell-sort': `Shell Sort (Ordenamiento Shell)

Shell Sort es una generalización de Insertion Sort que permite el intercambio de elementos que están lejos entre sí. Usa una secuencia de brechas decrecientes para ordenar progresivamente el arreglo.

Cómo funciona:
1. Comenzar con una brecha grande (típicamente n/2)
2. Realizar un insertion sort con brecha para la brecha actual
3. Reducir la brecha (típicamente a la mitad)
4. Repetir hasta que la brecha sea 1 (la pasada final es un insertion sort estándar)

Complejidad Temporal:
  Mejor:    O(n log n)
  Promedio: O(n^(3/2)) — depende de la secuencia de brechas
  Peor:     O(n²) — con secuencia de brechas n/2

Complejidad Espacial: O(1) — in-place

Propiedades:
  - No es estable
  - In-place
  - Adaptativo

Shell Sort es más rápido que Insertion Sort para arreglos grandes porque mueve elementos más cerca de su posición final antes. El rendimiento depende mucho de la secuencia de brechas elegida.`,
      'bucket-sort': `Bucket Sort (Ordenamiento por Cubetas)

Bucket Sort es un algoritmo de ordenamiento basado en la distribución que funciona particionando un arreglo en varias cubetas. Cada cubeta se ordena individualmente usando otro algoritmo de ordenamiento o aplicando recursivamente el mismo algoritmo.

Cómo funciona:
1. Encontrar el rango (mín/máx) para determinar los índices de las cubetas
2. Crear cubetas vacías basadas en un tamaño fijo (por ejemplo, 10 o 20)
3. Distribuir elementos en las cubetas: índice = suelo((valor - mín) / tamaño)
4. Ordenar cada cubeta no vacía usando Insertion Sort
5. Recolectar elementos de las cubetas ordenadas de vuelta al arreglo principal

Complejidad Temporal:
  Mejor:    O(n + k) — distribución uniforme
  Promedio: O(n + k)
  Peor:     O(n²) — todos los elementos caen en una sola cubeta

Complejidad Espacial: O(n + k) — espacio extra para cubetas

Propiedades:
  - Ordenamiento estable (si el ordenamiento subyacente lo es)
  - No es in-place
  - Dependiente de la distribución de los datos`,

      'jump-search': `Jump Search (Búsqueda por Saltos)

Jump Search funciona en arreglos ordenados saltando hacia adelante en pasos fijos y luego realizando una búsqueda lineal dentro del bloque identificado.

Cómo funciona:
1. Calcular el tamaño óptimo de salto: √n
2. Saltar a través del arreglo en bloques hasta encontrar uno donde podría estar el objetivo
3. Realizar una búsqueda lineal dentro de ese bloque
4. Retornar el índice si se encuentra, -1 en caso contrario

Complejidad Temporal:
  Mejor:    O(1)
  Promedio: O(√n)
  Peor:     O(√n)

Complejidad Espacial: O(1)

Propiedades:
  - Requiere arreglo ordenado
  - Mejor que búsqueda lineal, más simple que búsqueda binaria
  - Tamaño de salto óptimo: √n

Jump Search es útil cuando retroceder es costoso (por ejemplo, en listas enlazadas) comparado con Binary Search que requiere acceso aleatorio.`,

      'interpolation-search': `Interpolation Search (Búsqueda por Interpolación)

Interpolation Search es una variante mejorada de Binary Search para datos ordenados uniformemente distribuidos. En lugar de ir siempre al medio, estima la posición del objetivo basándose en su valor.

Cómo funciona:
1. Estimar posición: pos = low + ((objetivo - arr[low]) × (high - low)) / (arr[high] - arr[low])
2. Si arr[pos] es igual al objetivo, retornar pos
3. Si arr[pos] < objetivo, buscar en la porción derecha
4. Si arr[pos] > objetivo, buscar en la porción izquierda

Complejidad Temporal:
  Mejor:    O(1)
  Promedio: O(log log n) — para distribución uniforme
  Peor:     O(n) — para distribución no uniforme

Complejidad Espacial: O(1)

Propiedades:
  - Requiere arreglo ordenado
  - Mejor para datos uniformemente distribuidos
  - Puede degradarse a O(n) para distribuciones sesgadas

Interpolation Search puede ser significativamente más rápida que Binary Search cuando los datos están uniformemente distribuidos, ya que hace mejores estimaciones sobre dónde podría estar el objetivo.`,

      dijkstra: `Algoritmo de Dijkstra

El algoritmo de Dijkstra encuentra el camino más corto desde un nodo origen a todos los demás nodos en un grafo ponderado con pesos no negativos.

Cómo funciona:
1. Inicializar distancias: origen = 0, todos los demás = ∞
2. Marcar todos los nodos como no visitados
3. Seleccionar el nodo no visitado con la menor distancia
4. Para cada vecino no visitado, calcular la distancia tentativa
5. Si la nueva distancia es menor, actualizarla
6. Marcar el nodo actual como visitado
7. Repetir hasta que todos los nodos estén visitados

Complejidad Temporal:
  O(V²) con arreglo simple
  O((V + E) log V) con min-heap binario

Complejidad Espacial: O(V)

Aplicaciones:
  - Navegación GPS y planificación de rutas
  - Protocolos de enrutamiento de red (OSPF)
  - Encontrar caminos más cortos en mapas
  - Análisis de redes sociales

El algoritmo de Dijkstra es uno de los algoritmos de grafos más importantes. Garantiza soluciones óptimas para grafos con pesos no negativos.`,

      prim: `Algoritmo de Prim

El algoritmo de Prim encuentra un Árbol de Expansión Mínima (MST) para un grafo ponderado, conexo y no dirigido. El MST conecta todos los vértices con el peso total mínimo de aristas.

Cómo funciona:
1. Comenzar con cualquier nodo como árbol inicial
2. Encontrar la arista de peso mínimo que conecte el árbol con un vértice externo
3. Agregar esa arista y vértice al árbol
4. Repetir hasta que todos los vértices estén en el árbol

Complejidad Temporal:
  O(V²) con matriz de adyacencia
  O(E log V) con min-heap

Complejidad Espacial: O(V)

Aplicaciones:
  - Diseño de redes (cableado de costo mínimo)
  - Algoritmos de aproximación para problemas NP-duros
  - Análisis de clusters
  - Segmentación de imágenes

El algoritmo de Prim es un algoritmo voraz que siempre elige la arista más barata para expandir el árbol. Compárese con el algoritmo de Kruskal, que ordena todas las aristas globalmente.`,

      'topological-sort': `Ordenamiento Topológico (Algoritmo de Kahn)

El Ordenamiento Topológico produce un ordenamiento lineal de vértices en un Grafo Acíclico Dirigido (DAG) tal que para cada arista dirigida u → v, el vértice u aparece antes que v en el ordenamiento.

Cómo funciona (Algoritmo de Kahn - basado en BFS):
1. Calcular el grado de entrada de cada vértice
2. Agregar todos los vértices con grado de entrada 0 a una cola
3. Mientras la cola no esté vacía:
   a. Desencolar un vértice, agregarlo al resultado
   b. Para cada arista saliente, decrementar el grado de entrada del vecino
   c. Si el grado de entrada de un vecino llega a 0, encolarlo
4. Si todos los vértices fueron procesados, el resultado es un orden topológico válido

Complejidad Temporal: O(V + E)
Complejidad Espacial: O(V)

Aplicaciones:
  - Planificación de tareas con dependencias
  - Sistemas de compilación (Make, Gradle)
  - Planificación de prerrequisitos de cursos
  - Resolución de dependencias de paquetes

El Ordenamiento Topológico solo es posible para DAGs (Grafos Acíclicos Dirigidos). Si el grafo tiene un ciclo, no existe un ordenamiento válido.`,

      'fibonacci-dp': `Fibonacci (Programación Dinámica)

La secuencia de Fibonacci es un ejemplo clásico de programación dinámica. Cada número es la suma de los dos anteriores: F(n) = F(n-1) + F(n-2).

Cómo funciona (Tabulación Bottom-Up):
1. Crear una tabla para almacenar valores calculados
2. Establecer casos base: F(0) = 0, F(1) = 1
3. Llenar la tabla iterativamente: F(i) = F(i-1) + F(i-2)
4. Retornar F(n)

Complejidad Temporal: O(n)
Complejidad Espacial: O(n) — optimizable a O(1)

Comparación:
  - Recursión ingenua: O(2^n) — exponencial
  - Memoización (top-down): O(n)
  - Tabulación (bottom-up): O(n)

La Programación Dinámica evita cálculos redundantes almacenando resultados previamente computados. Fibonacci es la ilustración más simple de esta técnica.`,

      knapsack: `Problema de la Mochila 0/1

El Problema de la Mochila 0/1: dados artículos con pesos y valores, y una capacidad máxima, encontrar el valor máximo que se puede transportar sin exceder la capacidad. Cada artículo puede tomarse como máximo una vez.

Cómo funciona (DP Bottom-Up):
1. Crear una tabla 2D: dp[i][w] = valor máximo usando los primeros i artículos con capacidad w
2. Para cada artículo i y capacidad w:
   - Si el artículo no cabe: dp[i][w] = dp[i-1][w]
   - Si cabe: dp[i][w] = max(dp[i-1][w], dp[i-1][w-peso[i]] + valor[i])
3. dp[n][W] contiene el valor óptimo

Complejidad Temporal: O(n × W) — pseudo-polinomial
Complejidad Espacial: O(n × W) — optimizable a O(W)

Aplicaciones:
  - Asignación de recursos
  - Planificación de presupuestos
  - Carga de mercancías
  - Criptografía

El Problema de la Mochila es uno de los problemas fundamentales en optimización combinatoria y es NP-duro en general.`,

      lcs: `Subsecuencia Común más Larga (LCS)

LCS encuentra la subsecuencia más larga común a dos secuencias. Una subsecuencia es una secuencia que aparece en el mismo orden relativo, pero no necesariamente contigua.

Cómo funciona (DP Bottom-Up):
1. Crear una tabla 2D: dp[i][j] = longitud del LCS de los primeros i caracteres de X y los primeros j caracteres de Y
2. Si los caracteres coinciden: dp[i][j] = dp[i-1][j-1] + 1
3. Si no coinciden: dp[i][j] = max(dp[i-1][j], dp[i][j-1])
4. dp[m][n] contiene la longitud del LCS

Complejidad Temporal: O(m × n)
Complejidad Espacial: O(m × n) — optimizable a O(min(m, n))

Aplicaciones:
  - Herramientas diff (comparación de archivos)
  - Alineamiento de secuencias de ADN
  - Sistemas de control de versiones
  - Corrección ortográfica

LCS es un problema fundamental en bioinformática y procesamiento de texto. Se generaliza al problema de distancia de edición.`,

      'sudoku-solver': `Solucionador de Sudoku

Este solucionador usa backtracking para llenar una cuadrícula de Sudoku de modo que cada fila, columna y caja contenga todos los dígitos exactamente una vez. Esta visualización usa una variante 4×4 con dígitos 1-4.

Cómo funciona (Backtracking):
1. Encontrar una celda vacía
2. Probar cada número válido (1 a N)
3. Verificar si el número es seguro (no está en la misma fila, columna o caja)
4. Si es seguro, colocarlo e intentar recursivamente llenar la siguiente celda vacía
5. Si ningún número válido funciona, retroceder (quitar el número e intentar el siguiente)

Complejidad Temporal: O(N^(N×N)) — peor caso
Complejidad Espacial: O(N×N) — para el tablero

Propiedades:
  - Siempre encuentra una solución si existe
  - El backtracking poda ramas inválidas tempranamente
  - Puede optimizarse con propagación de restricciones

Sudoku es un problema clásico de satisfacción de restricciones resuelto eficientemente con backtracking.`,

      'maze-pathfinding': `Búsqueda de Camino en Laberinto (BFS)

Este algoritmo usa Búsqueda en Anchura para encontrar el camino más corto a través de un laberinto desde el inicio hasta el final, navegando alrededor de muros.

Cómo funciona:
1. Iniciar BFS desde la celda de inicio
2. Explorar los 4 vecinos (arriba, abajo, izquierda, derecha)
3. Omitir muros y celdas ya visitadas
4. Marcar cada celda explorada y registrar su padre
5. Cuando se alcanza el final, rastrear hacia atrás a través de los padres para encontrar el camino

Complejidad Temporal: O(filas × columnas)
Complejidad Espacial: O(filas × columnas)

Propiedades:
  - Garantiza el camino más corto
  - Explora nivel por nivel (celdas más cercanas primero)
  - Funciona en cuadrículas sin pesos

La búsqueda de caminos basada en BFS es fundamental en desarrollo de videojuegos, robótica y sistemas de navegación. Para cuadrículas ponderadas, se usaría Dijkstra o A* en su lugar.`,

      'tower-of-hanoi': `Torre de Hanoi

La Torre de Hanoi es un clásico rompecabezas recursivo. Mueve todos los discos de la torre origen a la torre destino, uno a la vez, sin colocar nunca un disco más grande sobre uno más pequeño.

Cómo funciona (Recursivo):
1. Mover los n-1 discos superiores de la torre origen a la auxiliar
2. Mover el disco más grande de la torre origen a la destino
3. Mover los n-1 discos de la torre auxiliar a la destino

Complejidad Temporal: O(2^n - 1) — exactamente 2^n - 1 movimientos
Complejidad Espacial: O(n) — pila de llamadas recursivas

Propiedades:
  - Movimientos mínimos requeridos: 2^n - 1
  - Ejemplo clásico de divide y vencerás
  - Demuestra el poder de la recursión

El rompecabezas fue inventado por el matemático Édouard Lucas en 1883. La leyenda dice que monjes en un templo están moviendo 64 discos dorados — completar el rompecabezas marcaría el fin del mundo (requiriendo 18.446.744.073.709.551.615 movimientos).`,

      'sieve-of-eratosthenes': `Criba de Eratóstenes

La Criba de Eratóstenes es un algoritmo clásico para encontrar todos los números primos hasta un límite n. Funciona marcando iterativamente los múltiplos de cada primo, empezando por 2.

Cómo funciona:
1. Crea un arreglo booleano marcando 2..n como potencialmente primos
2. Para cada i desde 2 hasta √n, si i sigue marcado como primo, marca todos sus múltiplos (empezando desde i²) como compuestos
3. Los números que permanezcan marcados al terminar el bucle son los primos ≤ n

¿Por qué empezar a tachar desde i²?
  Todos los múltiplos menores de i (2i, 3i, …, (i−1)i) ya fueron tachados por un primo más pequeño.

Complejidad Temporal:
  Mejor:    O(n log log n)
  Promedio: O(n log log n)
  Peor:     O(n log log n)

Complejidad Espacial: O(n)

Propiedades:
  - Determinista, sin aleatoriedad
  - Eficiente en caché cuando n cabe en memoria
  - Fundamento para teoría de números y preprocesamiento criptográfico

Lleva el nombre del matemático griego Eratóstenes de Cirene (~276–194 a.C.). Esta criba sigue siendo una de las formas más eficientes de encontrar todos los primos pequeños y es la base de muchos pasos de preprocesamiento para factorización.`,
    },
  },
  zh: {
    siteTitle: 'alg0.dev - 算法可视化',
    siteDescription: '一个现代、交互式的算法可视化工具。通过精美的分步动画学习算法。',

    welcomeTitle: '欢迎来到 alg0.dev',
    welcomeDescription: '从侧边栏选择一个算法开始可视化。\n观察算法通过分步动画生动呈现。',
    playPauseShortcut: '播放 / 暂停',
    stepShortcut: '步进',

    searchPlaceholder: '搜索算法...',
    algorithmsCount: '{count} 个算法',
    algorithmCountLabel: '{count} 个算法',
    expandSidebar: '展开侧边栏',
    collapseSidebar: '收起侧边栏',

    tabCode: '代码',
    tabAbout: '说明',
    selectAlgorithmCode: '选择一个算法以查看其代码',
    expandCodePanel: '展开代码面板',
    collapseCodePanel: '收起代码面板',
    variables: '变量',

    speed: '速度',
    skipToStart: '跳至开头',
    stepBackward: '后退一步 (←)',
    playPause: '播放/暂停 (空格)',
    stepForward: '前进一步 (→)',
    skipToEnd: '跳至末尾',
    step: '步骤 {n}:',
    controlsLabel: '播放控制',
    progressStep: '步骤 {current} / {total}',
    speedLevel: '速度等级 {n} / 5',

    resizeSidebar: '调整侧边栏大小',
    resizeCodePanel: '调整代码面板大小',

    sidebarAriaLabel: '算法分类',
    codePanelAriaLabel: '代码和详情面板',
    visualizationLabel: '算法可视化',
    mobileMenuTitle: '算法',
    openMenu: '打开菜单',
    closeMenu: '关闭菜单',
    closePanel: '关闭面板',
    viewCode: '查看代码',
    languageLabel: '语言',

    notFoundTitle: '404 — 页面未找到',
    notFoundDescription: '您要查找的页面不存在或已被移动。',
    backToHome: '返回首页',

    queue: '队列',
    stack: '栈',
    empty: '空',
    distances: '距离',

    categories: {
      Concepts: '概念',
      'Data Structures': '数据结构',
      Sorting: '排序',
      Searching: '搜索',
      Graphs: '图',
      'Dynamic Programming': '动态规划',
      Backtracking: '回溯',
      'Divide and Conquer': '分治法',
      Math: '数学',
    },

    algorithmDescriptions: {
      'big-o-notation': `大 O 表示法

大 O 表示法描述了算法的运行时间或空间需求相对于输入规模的增长情况。它关注最坏情况，忽略常数和低阶项。

常见复杂度（从快到慢）：
  O(1)       — 常数：无论输入大小，时间相同
  O(log n)   — 对数：每步将问题减半（二分查找）
  O(n)       — 线性：处理每个元素一次
  O(n log n) — 线性对数：高效排序（归并排序、快速排序）
  O(n²)      — 平方：嵌套循环（冒泡排序、暴力法）
  O(2^n)     — 指数：每新增一个元素翻倍
  O(n!)      — 阶乘：所有排列

为什么重要：
  对于 n = 1,000：O(n) = 1,000 次操作，O(n²) = 1,000,000 次操作
  选择正确的算法可能意味着计算耗时是秒还是小时。

大 O 规则：
  1. 去掉常数：O(2n) → O(n)
  2. 去掉低阶项：O(n² + n) → O(n²)
  3. 当 n 很大时关注主导项`,

      recursion: `递归

递归是一种编程技术，函数调用自身来解决同一问题的更小实例。它是计算机科学中最强大的概念之一。

每个递归函数需要两部分：
  1. 基准情况 — 停止递归的条件
  2. 递归情况 — 函数用更小的输入调用自身

调用栈如何工作：
  - 每个函数调用被推入调用栈
  - 当达到基准情况时，结果向上传播
  - 每个调用返回结果时栈展开

常见模式：
  - 阶乘：n! = n × (n-1)!
  - 斐波那契：F(n) = F(n-1) + F(n-2)
  - 树遍历：处理节点，然后对子节点递归
  - 分治法：分割问题，解决子问题，合并

常见陷阱：
  - 栈溢出：过多递归调用耗尽内存
  - 冗余计算：朴素递归可能是指数级的
  - 解决方案：使用记忆化或转换为迭代

本可视化工具中的递归算法：
  快速排序、归并排序、DFS、N皇后、数独求解、汉诺塔`,

      stack: `栈

栈是一种遵循 LIFO（后进先出）原则的线性数据结构。就像一摞盘子：只能从顶部添加和移除。

操作：
  push(item) — 添加到顶部    O(1)
  pop()      — 从顶部移除    O(1)
  peek()     — 查看顶部      O(1)
  isEmpty()  — 检查是否为空  O(1)

应用：
  - 撤销/重做功能
  - 浏览器历史记录（后退/前进）
  - 函数调用栈
  - 深度优先搜索（DFS）
  - 表达式求值和解析
  - 括号匹配检查

空间复杂度：n 个元素为 O(n)`,

      queue: `队列

队列是一种遵循 FIFO（先进先出）原则的线性数据结构。就像商店排队：先到的人先服务。

操作：
  enqueue(item) — 添加到队尾     O(1)
  dequeue()     — 从队首移除     O(1)
  front()       — 查看队首       O(1)
  isEmpty()     — 检查是否为空   O(1)

应用：
  - 任务调度（CPU、打印机）
  - 广度优先搜索（BFS）
  - 消息缓冲区和事件队列
  - 速率限制
  - 订单处理系统

空间复杂度：n 个元素为 O(n)`,

      'two-pointers': `双指针

双指针是一种通过两个索引在数据结构（通常是数组）中移动以高效解决问题的技术。

常见模式：
  - 左右指针：从两端开始，向中间移动
  - 快慢指针：都从起点开始，以不同速度移动

时间复杂度：O(n) — 每个指针最多移动 n 次
空间复杂度：O(1) — 仅两个变量

经典问题：
  - 两数之和（有序数组）
  - 盛最多水的容器
  - 原地删除重复项
  - 回文检查
  - 环形链表检测（快慢指针）`,

      'sliding-window': `滑动窗口

滑动窗口在序列上维护一个动态范围（窗口），通过扩展和收缩来高效解决子串/子数组问题。

如何工作：
1. 通过移动右指针扩展窗口
2. 若违反条件，从左侧收缩
3. 记录目前看到的最佳结果

时间复杂度：O(n) — 每个字符最多访问两次
空间复杂度：O(min(n, 字母表大小))

经典问题：
  - 无重复字符的最长子串
  - 最小覆盖子串
  - 大小为 k 的最大和子数组
  - 最长重复字符替换`,

      'space-complexity': `空间复杂度

空间复杂度衡量算法相对于输入规模所使用的内存量。与时间复杂度一样，我们使用大 O 表示法。

常见空间复杂度：
  O(1)     — 常数：固定数量的变量
  O(log n) — 对数：递归调用栈深度
  O(n)     — 线性：输入的一个副本
  O(n²)    — 平方：输入规模的二维矩阵

重要区别：
  - 辅助空间：输入之外的额外内存
  - 总空间：输入 + 辅助

示例：
  O(1)：原地排序（冒泡排序），变量交换
  O(log n)：递归二分查找（调用栈）
  O(n)：归并排序（临时数组），哈希表
  O(n²)：DP 表，邻接矩阵`,

      memoization: `记忆化

记忆化是一种优化技术，存储昂贵函数调用的结果，并在相同输入再次出现时返回缓存结果。

没有记忆化（斐波那契）：
  fib(5) 调用 fib(4) + fib(3)
  fib(4) 调用 fib(3) + fib(2) — fib(3) 被重复计算！
  指数时间：O(2^n)

有记忆化：
  每个值只计算一次并缓存
  后续相同输入的调用立即返回
  线性时间：O(n)，O(n) 空间

关键洞察：用空间换时间
  - 在字典/数组中存储结果
  - 计算前检查结果是否存在
  - 对重叠子问题有显著加速`,

      'greedy-vs-dp': `贪心 vs 动态规划

贪心和 DP 都解决优化问题，但有根本区别：

贪心：
  - 在每一步做出局部最优选择
  - 快：通常为 O(n log n) 或 O(n)
  - 不总能找到全局最优解
  - 当“贪心选择性质”成立时有效

动态规划：
  - 考虑所有可能的选择
  - 总能找到全局最优解
  - 较慢：通常 O(n × m) 时间和空间
  - 适用于有重叠子问题的问题

示例 — 硬币找零，硬币 [1, 4, 6]，金额 8：
  贪心选择 6+1+1 = 3 枚硬币（次优！）
  DP 找到 4+4 = 2 枚硬币（最优！）`,

      'linked-list': `链表

链表是一种线性数据结构，每个元素（节点）包含一个值和指向下一个节点的指针。

与数组不同，元素不在连续内存中 — 每个节点可以在任何位置，通过指针连接。

操作：
  append:  在末尾添加节点        — O(1)（有尾指针时）
  prepend: 在开头添加节点        — O(1)
  search:  遍历查找值            — O(n)
  delete:  按值删除节点          — O(n)
  access:  从头部遍历访问        — O(n)

优点：
  - 已知位置插入/删除 O(1)
  - 动态大小，无内存浪费

缺点：
  - 按索引访问 O(n)（无随机访问）
  - 指针需要额外内存
  - 缓存不友好`,

      'hash-table': `哈希表

哈希表使用哈希函数将键映射到值。它为插入、查找和删除操作提供接近常数时间 O(1)。

如何工作：
1. 哈希函数将键转换为数组索引
2. 值存储在该索引（桶）处
3. 如果两个键哈希到相同索引 → 冲突

冲突处理（拉链法）：
  每个桶存储一个条目列表。
  多个键可以共享同一个桶。

时间复杂度：
  平均：设置、获取、删除为 O(1)
  最差：所有键冲突时为 O(n)

空间复杂度：O(n)

应用：缓存、数据库、符号表、频率统计、去重`,

      'binary-search-tree': `二叉搜索树 (BST)

BST 是一种树，每个节点最多有两个子节点，且对每个节点：
  - 左子树只包含小于该节点的值
  - 右子树只包含大于该节点的值

这种有序性使搜索能够每步将搜索空间减半。

操作：
  insert: 比较并向左/右走   — O(h)
  search: 比较并向左/右走   — O(h)
  delete: 查找并重组       — O(h)

其中 h = 树的高度：
  平衡树：h = O(log n) — 高效！
  退化树：h = O(n) — 像链表

应用：有序数据存储、范围查询、优先队列（配合平衡）`,

      heap: `堆（最小堆）

堆是一个完全二叉树，每个父节点都小于（最小堆）或大于（最大堆）其子节点。它存储为数组。

数组到树的映射（0 索引）：
  节点 i 的父节点：     Math.floor((i - 1) / 2)
  节点 i 的左子节点：   2 * i + 1
  节点 i 的右子节点：   2 * i + 2

操作：
  insert:     在末尾添加，上浮   — O(log n)
  extractMin: 移除根，下沉      — O(log n)
  peek:       返回根            — O(1)

应用：
  - 优先队列
  - 堆排序
  - 迪杰斯特拉算法
  - 查找第 k 小/大`,

      'bubble-sort': `冒泡排序

冒泡排序是一种简单的基于比较的排序算法。它反复遍历列表，比较相邻元素，如果顺序错误则交换它们。

算法得名于较小的元素会像气泡一样慢慢“浮”到列表顶部。

工作原理：
1. 比较每一对相邻元素
2. 如果左元素大于右元素则交换
3. 每一轮遍历后，最大的未排序元素会沉淀到它的最终位置
4. 重复直到不再需要交换

时间复杂度：
  最好：O(n) —— 已排序
  平均：O(n²)
  最差：O(n²)

空间复杂度：O(1) —— 原地排序

属性：
  - 稳定排序
  - 自适应
  - 原地排序

主要用于教学目的。生产环境中推荐使用快速排序或归并排序。`,

      'selection-sort': `选择排序

选择排序将数组划分为已排序和未排序两个区域。它反复从未排序区域中选择最小的元素，并将其移动到已排序区域的末尾。

工作原理：
1. 在未排序部分中找到最小元素
2. 将其与第一个未排序元素交换
3. 将已排序与未排序的边界向右移动一个位置
4. 重复直到整个数组排序完成

时间复杂度：
  最好：O(n²)
  平均：O(n²)
  最差：O(n²)

空间复杂度：O(1) —— 原地排序

属性：
  - 不稳定（可能改变相等元素的相对顺序）
  - 非自适应
  - 原地排序
  - 交换次数最少：O(n)

当内存写操作昂贵时非常有用，因为最多执行 O(n) 次交换。`,

      'insertion-sort': `插入排序

插入排序一次构建一个已排序元素。它选取每个元素并将其插入到数组已排序部分的正确位置。

工作原理：
1. 从第二个元素开始（第一个元素已排序）
2. 选择当前元素作为“key”
3. 将 key 与已排序部分的元素进行比较
4. 将较大的元素向右移动
5. 将 key 插入到正确位置

时间复杂度：
  最好：O(n) —— 已排序
  平均：O(n²)
  最差：O(n²) —— 逆序排列

空间复杂度：O(1) —— 原地排序

属性：
  - 稳定排序
  - 自适应（对接近有序的数据高效）
  - 原地排序
  - 在线（可以在数据接收时进行排序）

非常适合小规模数据集或接近有序的数据。常作为 Timsort 等混合排序算法的基本方法。`,

      'quick-sort': `快速排序

快速排序是一种高效的分治排序算法。它通过选择一个“基准”元素并将数组围绕其进行分区来工作。

工作原理：
1. 选择一个基准元素（此处为最后一个元素）
2. 分区：重新排列，使小于基准的元素在左侧，大于基准的在右侧
3. 此时基准已在其最终排序位置
4. 递归地对左右子数组应用相同过程

时间复杂度：
  最好：O(n log n)
  平均：O(n log n)
  最差：O(n²) —— 当基准始终是最小或最大元素时

空间复杂度：平均 O(log n)，最差 O(n) —— 递归调用栈

属性：
  - 不稳定
  - 原地排序（使用 Lomuto 分区方案）
  - 缓存友好

快速排序是实践中最快的通用排序算法之一，被许多标准库实现采用。`,

      'merge-sort': `归并排序

归并排序是一种稳定的分治排序算法。它将数组分成两半，递归排序每一半，然后将排序好的两半合并。

工作原理：
1. 将数组分成两半
2. 递归排序每一半
3. 将两个已排序的数组合并为一个有序数组
4. 合并步骤比较来自两半的元素并按顺序放置

时间复杂度：
  最好：O(n log n)
  平均：O(n log n)
  最差：O(n log n)

空间复杂度：O(n) —— 需要临时数组

属性：
  - 稳定排序
  - 非原地排序（需要 O(n) 额外空间）
  - 性能可预测（始终 O(n log n)）
  - 可并行化

归并排序无论输入如何都能保证 O(n log n) 性能。当需要稳定性或对链表排序时非常理想。`,

      'binary-search': `二分查找

二分查找是一种在有序数组中查找目标值的高效算法。它通过反复将搜索区间一分为二来工作。

前提条件：数组必须已排序。

工作原理：
1. 将目标值与中间元素比较
2. 如果相等，则找到目标
3. 如果目标值更小，则搜索左半部分
4. 如果目标值更大，则搜索右半部分
5. 重复直到找到或搜索区间为空

时间复杂度：
  最好：O(1) —— 目标正好在中间位置
  平均：O(log n)
  最差：O(log n)

空间复杂度：O(1) —— 迭代版本

二分查找是计算机科学的基础，广泛用于数据库、文件系统中，也是更复杂算法的构建模块。`,

      'linear-search': `线性搜索

线性搜索（或顺序搜索）是最简单的搜索算法。它按顺序检查列表中的每个元素，直到找到目标或遍历完整个列表。

工作原理：
1. 从第一个元素开始
2. 将每个元素与目标进行比较
3. 如果找到匹配项，返回其索引
4. 如果遍历到末尾仍未匹配，返回 -1

时间复杂度：
  最好：O(1) —— 目标是第一个元素
  平均：O(n)
  最差：O(n) —— 目标在末尾或不存在

空间复杂度：O(1)

属性：
  - 适用于未排序数组
  - 无需预处理
  - 实现简单

线性搜索适用于小数据集或无法应用更高效算法的未排序数据。`,

      bfs: `广度优先搜索（BFS）

BFS 是一种图遍历算法，它会在进入下一深度层级之前，先探索完当前深度的所有顶点。该算法使用队列数据结构。

工作原理：
1. 从源节点开始，标记为已访问，加入队列
2. 将节点出队并处理
3. 将所有未访问的邻居节点入队
4. 重复直到队列为空

时间复杂度：O(V + E)
  V = 顶点数，E = 边数

空间复杂度：O(V) —— 用于队列和已访问集合

应用场景：
  - 无权图的最短路径
  - 树的层序遍历
  - 查找连通分量
  - 网络爬虫
  - 社交网络分析（分隔度数）

BFS 保证在无权图中找到两个节点之间的最短路径（边数最少）。`,

      dfs: `深度优先搜索（DFS）

DFS 是一种图遍历算法，它会沿着每条分支尽可能深入地探索，然后回溯。该算法使用栈（或递归）。

工作原理：
1. 从源节点开始，标记为已访问
2. 递归访问每个未访问的邻居节点
3. 当没有未访问的邻居时回溯
4. 继续直到所有可达节点都被访问

时间复杂度：O(V + E)
  V = 顶点数，E = 边数

空间复杂度：O(V) —— 用于递归栈和已访问集合

应用场景：
  - 检测图中的环
  - 拓扑排序
  - 查找连通分量
  - 解决迷宫和谜题
  - 路径寻找

DFS 优先探索深层路径，这使其适用于拓扑排序和环检测，但不能保证找到最短路径。`,

      'n-queens': `N 皇后问题

N 皇后问题要求：在一个 N×N 的棋盘上放置 N 个皇后，使得它们彼此之间无法攻击。

皇后可以攻击同一行、同一列或同一对角线上的任何棋子。因此，解需要保证没有两个皇后共享同一行、同一列或同一对角线。

工作原理（回溯）：
1. 一次放置一行皇后
2. 对于每一行，尝试每一列
3. 检查位置是否安全（无冲突）
4. 如果安全，放置皇后并移至下一行
5. 如果没有安全列，回溯到上一行

此可视化展示 5×5 棋盘上的 5 皇后问题。

时间复杂度：O(N!) —— 最坏情况
空间复杂度：O(N²) —— 用于棋盘存储

N 皇后问题是回溯算法和约束满足问题的经典示例。`,

      'heap-sort': `堆排序

堆排序使用二叉堆数据结构对元素排序。它首先从数组构建最大堆，然后反复提取最大元素。

工作原理：
1. 从输入数组构建最大堆
2. 最大元素现在在根位置（索引 0）
3. 将其与最后一个元素交换，减小堆大小
4. 对根进行堆化以恢复最大堆性质
5. 重复直到堆为空

时间复杂度：
  最好：O(n log n)
  平均：O(n log n)
  最差：O(n log n)

空间复杂度：O(1) —— 原地排序

属性：
  - 不稳定
  - 原地排序
  - 保证 O(n log n) 性能

堆排序结合了归并排序（保证 O(n log n)）和快速排序（原地）的优点。适用于最坏情况性能重要的场合。`,

      'counting-sort': `计数排序

计数排序是一种非比较排序算法。它统计每个值的出现次数，并使用算术计算确定位置。

工作原理：
1. 找到输入值的范围（最小到最大）
2. 创建计数数组存储每个值的频率
3. 修改计数数组以存储累积计数
4. 通过将元素放到正确位置来构建输出数组

时间复杂度：
  最好：O(n + k)
  平均：O(n + k)
  最差：O(n + k)
  其中 k 是输入值的范围

空间复杂度：O(n + k)

属性：
  - 稳定排序
  - 非原地排序
  - 非比较型
  - 当 k 相对于 n 很小时非常高效

计数排序非常适合于在已知的小范围内对整数排序。它被用作基数排序的子程序。`,

      'radix-sort': `基数排序

基数排序逐位对数字排序，从最低有效位到最高有效位（LSD 基数排序）。它使用稳定排序（如计数排序）作为子程序。

工作原理：
1. 找到最大值以确定位数
2. 对于每个数位（个位、十位、百位...）：
   a. 使用稳定排序根据当前数位对数组排序
3. 处理完所有数位后，数组有序

时间复杂度：
  最好：O(d × (n + k))
  平均：O(d × (n + k))
  最差：O(d × (n + k))
  其中 d = 位数，k = 基数（十进制为 10）

空间复杂度：O(n + k)

属性：
  - 稳定排序
  - 非原地排序
  - 非比较型
  - 对整数和字符串高效

当位数相对于 log(n) 较小时，基数排序的性能可能优于基于比较的排序。`,

      'shell-sort': `希尔排序

希尔排序是插入排序的泛化，允许交换距离较远的元素。它使用递减的间隔序列逐步排序数组。

工作原理：
1. 从一个较大的间隔开始（通常为 n/2）
2. 对当前间隔执行间隔插入排序
3. 减小间隔（通常减半）
4. 重复直到间隔为 1（最后一遍是标准插入排序）

时间复杂度：
  最好：O(n log n)
  平均：O(n^(3/2)) —— 取决于间隔序列
  最差：O(n²) —— 使用 n/2 间隔序列时

空间复杂度：O(1) —— 原地排序

属性：
  - 不稳定
  - 原地排序
  - 自适应

希尔排序对较大数组比插入排序更快，因为它更早地将元素移到接近最终位置。性能在很大程度上取决于所选的间隔序列。`,
      'bucket-sort': `桶排序

桶排序是一种基于分布的排序算法，通过将数组划分为若干个桶来工作。然后分别对每个桶进行排序，可以使用其他排序算法或递归应用桶排序。

工作原理：
1. 查找范围（最小/最大）以确定桶索引
2. 根据固定大小（例如 10 或 20）创建空桶
3. 将元素分配到桶中：索引 = floor((值 - 最小值) / 大小)
4. 使用插入排序对每个非空桶排序
5. 将排序好的桶中的元素收集回主数组

时间复杂度：
  最好：O(n + k) —— 均匀分布
  平均：O(n + k)
  最差：O(n²) —— 所有元素落在一个桶中

空间复杂度：O(n + k) —— 桶的额外空间

属性：
  - 稳定排序（如果底层排序是稳定的）
  - 非原地排序
  - 依赖数据分布`,

      'jump-search': `跳跃搜索

跳跃搜索通过在有序数组中按固定步长跳跃，然后在确定的块内执行线性搜索来工作。

工作原理：
1. 计算最优跳跃步长：√n
2. 按块在数组中跳跃，直到找到可能包含目标的块
3. 在该块内执行线性搜索
4. 如果找到则返回索引，否则返回 -1

时间复杂度：
  最好：O(1)
  平均：O(√n)
  最差：O(√n)

空间复杂度：O(1)

属性：
  - 需要有序数组
  - 优于线性搜索，比二分查找简单
  - 最优跳跃步长为 √n

跳跃搜索适用于回退成本高昂的情况（例如在链表中），相比之下二分查找需要随机访问。`,

      'interpolation-search': `插值搜索

插值搜索是二分查找的改进变体，适用于均匀分布的有序数据。它不是始终检查中间位置，而是根据值的大小来估算目标的位置。

工作原理：
1. 估算位置：pos = low + ((target - arr[low]) × (high - low)) / (arr[high] - arr[low])
2. 如果 arr[pos] 等于目标，返回 pos
3. 如果 arr[pos] < 目标，搜索右部分
4. 如果 arr[pos] > 目标，搜索左部分

时间复杂度：
  最好：O(1)
  平均：O(log log n) —— 适用于均匀分布
  最差：O(n) —— 非均匀分布

空间复杂度：O(1)

属性：
  - 需要有序数组
  - 最适合均匀分布的数据
  - 对于倾斜分布可能退化为 O(n)

当数据均匀分布时，插值搜索可能比二分查找显著更快，因为它能更好地猜测目标可能的位置。`,

      dijkstra: `迪杰斯特拉算法

迪杰斯特拉算法用于在具有非负边权的带权图中，查找从源节点到所有其他节点的最短路径。

工作原理：
1. 初始化距离：源节点 = 0，其他 = ∞
2. 将所有节点标记为未访问
3. 选择距离最小且未访问的节点
4. 对于每个未访问的邻居，计算临时距离
5. 如果新距离更小，则更新
6. 标记当前节点为已访问
7. 重复直到所有节点都被访问

时间复杂度：
  使用简单数组：O(V²)
  使用最小堆：O((V + E) log V)

空间复杂度：O(V)

应用场景：
  - GPS 导航和路线规划
  - 网络路由协议（OSPF）
  - 地图中的最短路径查找
  - 社交网络分析

迪杰斯特拉算法是最重要的图算法之一。它对非负权重图保证最优解。`,

      prim: `普里姆算法

普里姆算法用于寻找加权、连通、无向图的最小生成树（MST）。MST 用最小的总边权连接所有顶点。

工作原理：
1. 从任意节点作为初始树开始
2. 找到连接树到非树顶点的最小权重边
3. 将该边和顶点加入树
4. 重复直到所有顶点都在树中

时间复杂度：
  使用邻接矩阵：O(V²)
  使用二叉堆：O(E log V)

空间复杂度：O(V)

应用场景：
  - 网络设计（最小成本布线）
  - NP-hard 问题的近似算法
  - 聚类分析
  - 图像分割

普里姆算法是一种贪心算法，总是选择最便宜的边来扩展树。与克鲁斯卡尔算法相比，后者全局排序所有边。`,

      'topological-sort': `拓扑排序（卡恩算法）

拓扑排序为有向无环图（DAG）的顶点生成一个线性顺序，使得对于每条有向边 u → v，顶点 u 在排序中都出现在 v 之前。

工作原理（卡恩算法 - 基于 BFS）：
1. 计算每个顶点的入度
2. 将所有入度为 0 的顶点加入队列
3. 当队列不为空时：
   a. 将一个顶点出队，加入结果
   b. 对于每条出边，将邻居的入度减 1
   c. 如果邻居的入度变为 0，将其入队
4. 如果所有顶点都被处理，结果就是一个有效的拓扑顺序

时间复杂度：O(V + E)
空间复杂度：O(V)

应用场景：
  - 有依赖关系的任务调度
  - 构建系统（Make, Gradle）
  - 课程先修规划
  - 包依赖解析

拓扑排序仅适用于 DAG（有向无环图）。如果图中存在环，则不存在有效的排序。`,

      'fibonacci-dp': `斐波那契（动态规划）

斐波那契数列是动态规划的经典示例。每个数都是前两个数之和：F(n) = F(n-1) + F(n-2)。

工作原理（自底向上制表）：
1. 创建表存储计算值
2. 设置基本情况：F(0) = 0, F(1) = 1
3. 迭代填充表：F(i) = F(i-1) + F(i-2)
4. 返回 F(n)

时间复杂度：O(n)
空间复杂度：O(n) —— 可优化为 O(1)

对比：
  - 朴素递归：O(2^n) — 指数级
  - 记忆化（自顶向下）：O(n)
  - 制表（自底向上）：O(n)

动态规划通过存储先前计算的结果避免冗余计算。斐波那契是此技术最简单的说明。`,

      knapsack: `0/1 背包问题

0/1 背包问题：给定带有重量和价值的物品以及最大容量，求在不超出容量前提下能携带的最大价值。每个物品最多选取一次。

工作原理（自底向上 DP）：
1. 创建二维表：dp[i][w] = 使用前 i 个物品在容量 w 下的最大价值
2. 对于每个物品 i 和容量 w：
   - 如果物品装不下：dp[i][w] = dp[i-1][w]
   - 如果装得下：dp[i][w] = max(dp[i-1][w], dp[i-1][w-weight[i]] + value[i])
3. dp[n][W] 包含最优值

时间复杂度：O(n × W) — 伪多项式
空间复杂度：O(n × W) — 可优化为 O(W)

应用场景：
  - 资源分配
  - 预算规划
  - 货物装载
  - 密码学

背包问题是组合优化中的基本问题，一般情况下是 NP-难的。`,

      lcs: `最长公共子序列（LCS）

LCS 寻找两个序列的最长公共子序列。子序列不必连续，但需保持相同的相对顺序。

工作原理（自底向上 DP）：
1. 创建二维表：dp[i][j] = X 前 i 个字符和 Y 前 j 个字符的 LCS 长度
2. 如果字符匹配：dp[i][j] = dp[i-1][j-1] + 1
3. 如果不匹配：dp[i][j] = max(dp[i-1][j], dp[i][j-1])
4. dp[m][n] 包含 LCS 长度

时间复杂度：O(m × n)
空间复杂度：O(m × n) — 可优化为 O(min(m, n))

应用场景：
  - Diff 工具（文件比较）
  - DNA 序列比对
  - 版本控制系统
  - 拼写检查

LCS 是生物信息学和文本处理中的基本问题。它可推广为编辑距离问题。`,

      'sudoku-solver': `数独求解器

该求解器使用回溯法填充数独网格，使每行、每列和每宫都恰好包含所有数字一次。此可视化使用 4×4 变体，数字 1-4。

工作原理（回溯）：
1. 找到一个空格
2. 尝试每个有效数字（1 到 N）
3. 检查数字是否安全（不在同一行、列或宫中）
4. 如果安全，放置它并递归尝试填充下一个空格
5. 如果没有有效数字可行，回溯（移除数字并尝试下一个）

时间复杂度：O(N^(N×N)) — 最坏情况
空间复杂度：O(N×N) — 用于棋盘

属性：
  - 如果有解则总能找到
  - 回溯及早剪除无效分支
  - 可通过约束传播进行优化

数独是一个经典的约束满足问题，可通过回溯高效求解。`,

      'maze-pathfinding': `迷宫寻路（BFS）

该算法使用广度优先搜索在迷宫中找到从起点到终点的最短路径，绕开墙壁。

工作原理：
1. 从起点单元格开始 BFS
2. 探索所有 4 个邻居（上、下、左、右）
3. 跳过墙壁和已访问的单元格
4. 标记每个探索过的单元格并记录其父节点
5. 当到达终点时，通过父节点回溯找到路径

时间复杂度：O(行数 × 列数)
空间复杂度：O(行数 × 列数)

属性：
  - 保证找到最短路径
  - 逐层探索（最近的单元格优先）
  - 适用于无权网格

基于 BFS 的寻路是游戏开发、机器人技术和导航系统的基础。对于带权网格，将改用迪杰斯特拉或 A*。`,

      'tower-of-hanoi': `汉诺塔

汉诺塔是一个经典的递归谜题。将所有圆盘从源柱移动到目标柱，一次一个，并且永远不要把较大的圆盘放在较小的上面。

工作原理（递归）：
1. 将上面 n-1 个圆盘从源柱移到辅助柱
2. 将最大的圆盘从源柱移到目标柱
3. 将 n-1 个圆盘从辅助柱移到目标柱

时间复杂度：O(2^n - 1) — 恰好 2^n - 1 次移动
空间复杂度：O(n) — 递归调用栈

属性：
  - 所需最小移动次数：2^n - 1
  - 分治法的经典示例
  - 展示了递归的力量

这个谜题由数学家爱德华·卢卡斯于 1883 年发明。传说寺庙里的僧侣正在移动 64 个金盘 — 完成这个谜题将标志着世界末日（需要 18,446,744,073,709,551,615 次移动）。`,

      'sieve-of-eratosthenes': `埃拉托斯特尼筛法

埃拉托斯特尼筛法是一个经典的找出所有不超过 n 的素数的算法。它通过从 2 开始，迭代地标记每个素数的倍数来工作。

工作原理：
1. 创建一个布尔数组，将 2..n 标记为潜在素数
2. 对于每个从 2 到 √n 的 i，如果 i 仍被标记为素数，则将 i 的每个倍数（从 i² 开始）标记为合数
3. 循环结束后仍保持标记的数即为 ≤ n 的素数

为什么要从 i² 开始划掉？
  i 的所有更小的倍数（2i, 3i, …, (i−1)i）已经被更小的素数划掉了。

时间复杂度：
  最好：O(n log log n)
  平均：O(n log log n)
  最差：O(n log log n)

空间复杂度：O(n)

属性：
  - 确定性算法，无随机性
  - 当 n 适合内存时对缓存友好
  - 是数论和密码学预处理的基础

以古希腊数学家埃拉托斯特尼（~公元前276-194年）命名，该筛法仍然是寻找所有小素数的最有效方法之一，也是许多因式分解预处理步骤的基础。`,
    },
  },
}

// 根据语言和键获取翻译字符串
export function t(locale: Locale, key: keyof Translations): string {
  return translations[locale][key] as string
}

// 获取指定算法ID的描述文本，不存在时返回 undefined
export function getAlgorithmDescription(locale: Locale, algorithmId: string): string | undefined {
  return translations[locale].algorithmDescriptions[algorithmId]
}

// 获取分类名称的本地化版本
export function getCategoryName(locale: Locale, categoryKey: string): string {
  return translations[locale].categories[categoryKey] || categoryKey
}

// 构建算法页面的 <title>：首行标题 + 站点名
export function getAlgorithmMetaTitle(
  locale: Locale,
  algorithmId: string,
  fallbackName: string,
): string {
  const desc = translations[locale].algorithmDescriptions[algorithmId]
  if (!desc) return `${fallbackName} | alg0.dev`
  const firstLine = desc.split('\n')[0].trim()
  return `${firstLine || fallbackName} | alg0.dev`
}

// 构建算法页面的 meta description：取描述的第二段（或首段），截断至 160 字符
export function getAlgorithmMetaDescription(locale: Locale, algorithmId: string): string {
  const desc = translations[locale].algorithmDescriptions[algorithmId]
  if (!desc) return translations[locale].siteDescription
  const paragraphs = desc.split('\n\n')
  const content = paragraphs.length > 1 ? paragraphs[1] : paragraphs[0]
  const cleaned = content.replace(/\n/g, ' ').trim()
  if (cleaned.length <= 160) return cleaned
  return cleaned.slice(0, 157) + '...'
}
