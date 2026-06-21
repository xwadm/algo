import type { Algorithm, Step, BigOCurve, MemoTableState } from '@lib/types'

// 注意：由于不再依赖多语言选择，以下步骤描述均直接使用中文字符串。
// 原 d 辅助函数已移除，所有描述字段改为直接赋值中文。

// ============================================================
// 大 O 表示法
// ============================================================

const BIG_O_CURVES: Omit<BigOCurve, 'visible' | 'highlighted'>[] = [
  { name: 'O(1)', color: '#34d399' },
  { name: 'O(log n)', color: '#22d3ee' },
  { name: 'O(n)', color: '#fb923c' },
  { name: 'O(n log n)', color: '#c084fc' },
  { name: 'O(n²)', color: '#f87171' },
]

function makeCurves(visibleNames: string[], highlightedName?: string): BigOCurve[] {
  return BIG_O_CURVES.map((c) => ({
    ...c,
    visible: visibleNames.includes(c.name),
    highlighted: c.name === highlightedName,
  }))
}

export const bigONotation: Algorithm = {
  id: 'big-o-notation',
  name: '大 O 表示法',
  category: 'Concepts',
  difficulty: 'easy',
  visualization: 'concept',
  code: `// O(1) — 常数时间
function getFirst(arr) {
  return arr[0];
}

// O(n) — 线性时间
function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}

// O(n²) — 平方时间
function hasDuplicate(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) return true;
    }
  }
  return false;
}

// O(log n) — 对数时间
function binarySearch(arr, target) {
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}
  

// O(n log n) — 线性对数时间
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  while (left.length && right.length) {
    if (left[0] < right[0]) result.push(left.shift());
    else result.push(right.shift());
  }
  return [...result, ...left, ...right];
}`,
  description: `大 O 表示法

大 O 表示法描述算法执行时间或空间需求相对于输入规模的增长情况。它关注最坏情况并忽略常数和低阶项。

常见复杂度（从快到慢）：
  O(1)      — 常数：与输入规模无关
  O(log n)  — 对数：每一步将问题规模减半
  O(n)      — 线性：访问每个元素一次
  O(n log n)— 线性对数：高效排序的典型复杂度
  O(n²)     — 平方：对输入的嵌套循环
  O(2^n)    — 指数：每增加一个元素就翻倍
  O(n!)     — 阶乘：所有排列

图表显示了每个复杂度曲线随输入规模增长的变化。`,

  generateSteps() {
    const steps: Step[] = []
    const all = BIG_O_CURVES.map((c) => c.name)

    // 辅助函数：获取直到指定名称的可见曲线
    const upTo = (name: string) => all.slice(0, all.indexOf(name) + 1)

    // 步骤 1：简介 — 尚未显示曲线
    steps.push({
      concept: { type: 'bigO', curves: makeCurves([]), maxN: 10 },
      description: '大 O 衡量算法的扩展性。观察每条曲线随输入规模（n）的增长情况。',
      codeLine: 1,
      variables: { complexity: '—' },
    })

    // ── O(1) — 一步就够（它是平的） ──
    steps.push({
      concept: { type: 'bigO', curves: makeCurves(['O(1)'], 'O(1)'), maxN: 10 },
      description: 'O(1) — 常数时间。无论 n 多大，操作次数始终为 1。一条完美的水平线。',
      codeLine: 3,
      variables: { complexity: 'O(1)', 'ops(1)': 1, 'ops(5)': 1, 'ops(10)': 1 },
    })

    // ── O(log n) — 从较小的 n 增长到较大的 n ──
    steps.push({
      concept: { type: 'bigO', curves: makeCurves(upTo('O(log n)'), 'O(log n)'), maxN: 4 },
      description: 'O(log n) — 对数时间。在输入较小时（n≤4）几乎不增长。看看 n 增加时会怎样...',
      codeLine: 26,
      variables: { complexity: 'O(log n)', 'ops(2)': 1, 'ops(4)': 2 },
    })

    steps.push({
      concept: { type: 'bigO', curves: makeCurves(upTo('O(log n)'), 'O(log n)'), maxN: 10 },
      description:
        'n=10 时的 O(log n)：仅约 3.3 次操作。每一步将问题减半使得增长极慢 — 非常适合二分查找。',
      codeLine: 28,
      variables: { complexity: 'O(log n)', 'ops(4)': 2, 'ops(10)': '3.3' },
    })

    // ── O(n) — 从较小到较大 ──
    steps.push({
      concept: { type: 'bigO', curves: makeCurves(upTo('O(n)'), 'O(n)'), maxN: 4 },
      description: 'O(n) — 线性时间。n=4 时，4 次操作。按比例增长。观察对角线延伸...',
      codeLine: 7,
      variables: { complexity: 'O(n)', 'ops(2)': 2, 'ops(4)': 4 },
    })

    steps.push({
      concept: { type: 'bigO', curves: makeCurves(upTo('O(n)'), 'O(n)'), maxN: 10 },
      description:
        'n=10 时的 O(n)：恰好 10 次操作。每个元素一次操作 — 注意它如何拉开与 O(log n) 的距离。',
      codeLine: 9,
      variables: { complexity: 'O(n)', 'ops(4)': 4, 'ops(10)': 10 },
    })

    // ── O(n log n) — 从较小到较大 ──
    steps.push({
      concept: { type: 'bigO', curves: makeCurves(upTo('O(n log n)'), 'O(n log n)'), maxN: 4 },
      description: 'O(n log n) — 线性对数。n 较小时看起来接近 O(n)。让我们看它如何分叉...',
      codeLine: 41,
      variables: { complexity: 'O(n log n)', 'ops(2)': 2, 'ops(4)': 8 },
    })

    steps.push({
      concept: { type: 'bigO', curves: makeCurves(upTo('O(n log n)'), 'O(n log n)'), maxN: 10 },
      description:
        'n=10 时的 O(n log n)：约 33 次操作。归并排序和快速排序的典型复杂度。它随着 n 增长逐渐弯曲远离 O(n)。',
      codeLine: 43,
      variables: { complexity: 'O(n log n)', 'ops(5)': '11.6', 'ops(10)': '33.2' },
    })

    // ── O(n²) — 从较小到较大（最剧烈） ──
    steps.push({
      concept: { type: 'bigO', curves: makeCurves(all, 'O(n²)'), maxN: 4 },
      description: 'O(n²) — 平方时间。n=4 时已是 16 次操作。嵌套循环。观察它暴涨...',
      codeLine: 16,
      variables: { complexity: 'O(n²)', 'ops(2)': 4, 'ops(4)': 16 },
    })

    steps.push({
      concept: { type: 'bigO', curves: makeCurves(all, 'O(n²)'), maxN: 7 },
      description: 'n=7 时的 O(n²)：49 次操作 — 已是 O(n log n) 的两倍。曲线快速拉开...',
      codeLine: 17,
      variables: { complexity: 'O(n²)', 'ops(5)': 25, 'ops(7)': 49 },
    })

    steps.push({
      concept: { type: 'bigO', curves: makeCurves(all, 'O(n²)'), maxN: 10 },
      description: 'n=10 时的 O(n²)：100 次操作！是 O(n log n) 的三倍多。冒泡排序就属此类。',
      codeLine: 18,
      variables: { complexity: 'O(n²)', 'ops(10)': 100, 'vs O(n log n)': '33 → 100' },
    })

    // ── 全部比较 — 逐步放大 ──
    steps.push({
      concept: { type: 'bigO', curves: makeCurves(all), maxN: 25 },
      description: '放大到 n=25。差距变得显著：O(n²)=625 而 O(n)=25。平方复杂度差 25 倍！',
      codeLine: 1,
      variables: { n: 25, 'O(1)': 1, 'O(n)': 25, 'O(n²)': 625 },
    })

    steps.push({
      concept: { type: 'bigO', curves: makeCurves(all), maxN: 50 },
      description: 'n=50 时：O(1)=1，O(n)=50，O(n²)=2500。随着数据增长，选择正确的算法至关重要！',
      codeLine: 1,
      variables: { n: 50, 'O(1)': 1, 'O(n)': 50, 'O(n²)': 2500 },
    })

    return steps
  },
}

// ============================================================
// 递归
// ============================================================
export const recursion: Algorithm = {
  id: 'recursion',
  name: '递归',
  category: 'Concepts',
  difficulty: 'easy',
  visualization: 'concept',
  code: `function factorial(n) {
  // 基准条件：0 或 1 的阶乘为 1
  if (n <= 1) return 1;

  // 递归条件：n * factorial(n - 1)
  return n * factorial(n - 1);
}

// factorial(5) 展开过程：
// 5 * factorial(4)
//   4 * factorial(3)
//     3 * factorial(2)
//       2 * factorial(1)
//         → 1 (基准条件)
//       → 2 * 1 = 2
//     → 3 * 2 = 6
//   → 4 * 6 = 24
// → 5 * 24 = 120`,
  description: `递归

递归是一种函数调用自身以解决同一问题更小实例的技术。每个递归函数需要两部分：

1. 基准条件：停止递归的条件
2. 递归条件：函数使用更小的输入调用自身

工作原理（阶乘示例）：
1. factorial(5) 调用 factorial(4)
2. factorial(4) 调用 factorial(3)
3. ... 直到 factorial(1) 返回 1（基准条件）
4. 结果向上传播：1 → 2 → 6 → 24 → 120

关键概念：
  - 调用栈：每次递归调用都被压入栈中
  - 栈溢出：过多的递归调用会耗尽内存
  - 尾递归：递归调用是最后一个操作的优化

常见递归算法：
  - 阶乘、斐波那契
  - 树的遍历
  - 归并排序、快速排序
  - 回溯法（N皇后、数独）`,

  generateSteps() {
    const steps: Step[] = []

    // 步骤 1：简介
    steps.push({
      concept: { type: 'callStack', frames: [] },
      description: '我们来计算 factorial(5)。递归将问题分解为堆叠在调用栈上的较小调用。',
      codeLine: 1,
      variables: { n: 5 },
    })

    // 深入调用栈
    steps.push({
      concept: {
        type: 'callStack',
        frames: [{ label: 'factorial(5)', detail: '5 × factorial(4)', state: 'active' }],
      },
      description: 'factorial(5)：n=5，不是基准条件。它需要 factorial(4)，因此将新调用压入栈。',
      codeLine: 6,
      variables: { n: 5, returns: '5 × factorial(4)' },
    })

    steps.push({
      concept: {
        type: 'callStack',
        frames: [
          { label: 'factorial(5)', detail: '5 × factorial(4)', state: 'waiting' },
          { label: 'factorial(4)', detail: '4 × factorial(3)', state: 'active' },
        ],
      },
      description: 'factorial(4)：n=4，不是基准条件。调用 factorial(3)。栈更深了。',
      codeLine: 6,
      variables: { n: 4, returns: '4 × factorial(3)', stackDepth: 2 },
    })

    steps.push({
      concept: {
        type: 'callStack',
        frames: [
          { label: 'factorial(5)', detail: '5 × factorial(4)', state: 'waiting' },
          { label: 'factorial(4)', detail: '4 × factorial(3)', state: 'waiting' },
          { label: 'factorial(3)', detail: '3 × factorial(2)', state: 'active' },
        ],
      },
      description: 'factorial(3)：n=3，不是基准条件。调用 factorial(2)。栈继续增长。',
      codeLine: 6,
      variables: { n: 3, returns: '3 × factorial(2)', stackDepth: 3 },
    })

    steps.push({
      concept: {
        type: 'callStack',
        frames: [
          { label: 'factorial(5)', detail: '5 × factorial(4)', state: 'waiting' },
          { label: 'factorial(4)', detail: '4 × factorial(3)', state: 'waiting' },
          { label: 'factorial(3)', detail: '3 × factorial(2)', state: 'waiting' },
          { label: 'factorial(2)', detail: '2 × factorial(1)', state: 'active' },
        ],
      },
      description: 'factorial(2)：n=2，不是基准条件。调用 factorial(1)。快接近基准了！',
      codeLine: 6,
      variables: { n: 2, returns: '2 × factorial(1)', stackDepth: 4 },
    })

    steps.push({
      concept: {
        type: 'callStack',
        frames: [
          { label: 'factorial(5)', detail: '5 × factorial(4)', state: 'waiting' },
          { label: 'factorial(4)', detail: '4 × factorial(3)', state: 'waiting' },
          { label: 'factorial(3)', detail: '3 × factorial(2)', state: 'waiting' },
          { label: 'factorial(2)', detail: '2 × factorial(1)', state: 'waiting' },
          { label: 'factorial(1)', detail: 'return 1', state: 'base' },
        ],
      },
      description: 'factorial(1)：达到基准条件！n ≤ 1，返回 1。现在结果将沿栈向上传播。',
      codeLine: 3,
      variables: { n: 1, returns: 1, stackDepth: 5 },
    })

    // 返回调用栈
    steps.push({
      concept: {
        type: 'callStack',
        frames: [
          { label: 'factorial(5)', detail: '5 × factorial(4)', state: 'waiting' },
          { label: 'factorial(4)', detail: '4 × factorial(3)', state: 'waiting' },
          { label: 'factorial(3)', detail: '3 × factorial(2)', state: 'waiting' },
          { label: 'factorial(2)', detail: '2 × 1 = 2', state: 'active' },
        ],
      },
      description: '回到 factorial(2)：从 factorial(1) 收到 1。返回 2 × 1 = 2。栈帧被弹出。',
      codeLine: 6,
      variables: { n: 2, 'factorial(1)': 1, returns: '2 × 1 = 2', stackDepth: 4 },
    })

    steps.push({
      concept: {
        type: 'callStack',
        frames: [
          { label: 'factorial(5)', detail: '5 × factorial(4)', state: 'waiting' },
          { label: 'factorial(4)', detail: '4 × factorial(3)', state: 'waiting' },
          { label: 'factorial(3)', detail: '3 × 2 = 6', state: 'active' },
        ],
      },
      description: '回到 factorial(3)：从 factorial(2) 收到 2。返回 3 × 2 = 6。栈正在展开。',
      codeLine: 6,
      variables: { n: 3, 'factorial(2)': 2, returns: '3 × 2 = 6', stackDepth: 3 },
    })

    steps.push({
      concept: {
        type: 'callStack',
        frames: [
          { label: 'factorial(5)', detail: '5 × factorial(4)', state: 'waiting' },
          { label: 'factorial(4)', detail: '4 × 6 = 24', state: 'active' },
        ],
      },
      description: '回到 factorial(4)：从 factorial(3) 收到 6。返回 4 × 6 = 24。快完成了！',
      codeLine: 6,
      variables: { n: 4, 'factorial(3)': 6, returns: '4 × 6 = 24', stackDepth: 2 },
    })

    steps.push({
      concept: {
        type: 'callStack',
        frames: [{ label: 'factorial(5)', detail: '5 × 24 = 120', state: 'resolved' }],
      },
      description:
        '回到 factorial(5)：从 factorial(4) 收到 24。返回 5 × 24 = 120。完成！调用栈为空。',
      codeLine: 6,
      variables: { n: 5, 'factorial(4)': 24, result: 120, stackDepth: 0 },
    })

    return steps
  },
}

// ============================================================
// 栈
// ============================================================

type SQItem = { value: number; state: 'normal' | 'entering' | 'leaving' }

function sq(items: SQItem[]): SQItem[] {
  return items
}

export const stack: Algorithm = {
  id: 'stack',
  name: '栈',
  category: 'Data Structures',
  difficulty: 'easy',
  visualization: 'concept',
  code: `class Stack {
  constructor() { this.items = []; }

  push(item) {
    this.items.push(item);
  }

  pop() {
    return this.items.pop();
  }

  peek() {
    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  get size() {
    return this.items.length;
  }
}`,
  description: `栈

栈是一种遵循 LIFO 原则的线性数据结构 — 后进先出。就像一摞盘子：只能在顶部添加和移除。

操作：
  - push：将元素添加到顶部 — O(1)
  - pop：从顶部移除元素 — O(1)
  - peek：查看顶部元素而不移除 — O(1)
  - isEmpty：检查栈是否为空 — O(1)

应用：
  - 撤销/重做功能
  - 浏览器历史（后退/前进）
  - 函数调用栈
  - 深度优先搜索（DFS）
  - 表达式求值和解析
  - 平衡括号检查

空间复杂度：n 个元素为 O(n)`,

  generateSteps() {
    const steps: Step[] = []

    steps.push({
      concept: { type: 'stackQueue', structure: 'stack', items: [] },
      description: '一个空栈。LIFO：后进先出 — 就像一摞盘子。',
      codeLine: 1,
      variables: { size: 0 },
    })

    steps.push({
      concept: {
        type: 'stackQueue',
        structure: 'stack',
        items: sq([{ value: 10, state: 'entering' }]),
        operation: 'push(10)',
      },
      description: 'push(10)：10 被放在顶部。它是唯一元素。',
      codeLine: 4,
      variables: { operation: 'push(10)', top: 10, size: 1 },
    })

    steps.push({
      concept: {
        type: 'stackQueue',
        structure: 'stack',
        items: sq([
          { value: 10, state: 'normal' },
          { value: 20, state: 'entering' },
        ]),
        operation: 'push(20)',
      },
      description: 'push(20)：20 放在 10 的上面。',
      codeLine: 4,
      variables: { operation: 'push(20)', top: 20, size: 2 },
    })

    steps.push({
      concept: {
        type: 'stackQueue',
        structure: 'stack',
        items: sq([
          { value: 10, state: 'normal' },
          { value: 20, state: 'normal' },
          { value: 30, state: 'entering' },
        ]),
        operation: 'push(30)',
      },
      description: 'push(30)：栈现在是 [10, 20, 30]，30 在顶部。',
      codeLine: 4,
      variables: { operation: 'push(30)', top: 30, size: 3 },
    })

    steps.push({
      concept: {
        type: 'stackQueue',
        structure: 'stack',
        items: sq([
          { value: 10, state: 'normal' },
          { value: 20, state: 'normal' },
          { value: 30, state: 'normal' },
          { value: 42, state: 'entering' },
        ]),
        operation: 'push(42)',
      },
      description: 'push(42)：最新的元素始终在顶部。',
      codeLine: 4,
      variables: { operation: 'push(42)', top: 42, size: 4 },
    })

    steps.push({
      concept: {
        type: 'stackQueue',
        structure: 'stack',
        items: sq([
          { value: 10, state: 'normal' },
          { value: 20, state: 'normal' },
          { value: 30, state: 'normal' },
        ]),
        operation: 'pop() → 42',
        removedValue: 42,
      },
      description: 'pop() → 42。LIFO：最后压入的元素最先被移除！',
      codeLine: 8,
      variables: { operation: 'pop()', removed: 42, top: 30, size: 3 },
    })

    steps.push({
      concept: {
        type: 'stackQueue',
        structure: 'stack',
        items: sq([
          { value: 10, state: 'normal' },
          { value: 20, state: 'normal' },
        ]),
        operation: 'pop() → 30',
        removedValue: 30,
      },
      description: 'pop() → 30。现在 20 在顶部。元素按插入的逆序出来。',
      codeLine: 8,
      variables: { operation: 'pop()', removed: 30, top: 20, size: 2 },
    })

    steps.push({
      concept: {
        type: 'stackQueue',
        structure: 'stack',
        items: sq([
          { value: 10, state: 'normal' },
          { value: 20, state: 'normal' },
        ]),
        operation: 'peek() → 20',
      },
      description: 'peek() → 20。查看顶部而不移除。所有操作都是 O(1)！',
      codeLine: 11,
      variables: { operation: 'peek()', top: 20, size: 2, complexity: 'O(1)' },
    })

    return steps
  },
}

// ============================================================
// 队列
// ============================================================

export const queue: Algorithm = {
  id: 'queue',
  name: '队列',
  category: 'Data Structures',
  difficulty: 'easy',
  visualization: 'concept',
  code: `class Queue {
  constructor() { this.items = []; }

  enqueue(item) {
    this.items.push(item);
  }

  dequeue() {
    return this.items.shift();
  }

  front() {
    return this.items[0];
  }

  isEmpty() {
    return this.items.length === 0;
  }

  get size() {
    return this.items.length;
  }
}`,
  description: `队列

队列是一种遵循 FIFO 原则的线性数据结构 — 先进先出。就像商店里排队：排在最前面的人先被服务。

操作：
  - enqueue：将元素添加到后端 — O(1)
  - dequeue：从前端移除元素 — O(1)*
  - front：查看前端元素而不移除 — O(1)
  - isEmpty：检查队列是否为空 — O(1)

*注意：使用数组时 shift() 是 O(n)；使用链表或环形缓冲区可实现真正的 O(1)。

应用：
  - 任务调度（CPU、打印机）
  - 广度优先搜索（BFS）
  - 消息缓冲区和事件队列
  - 速率限制
  - 订单处理系统

空间复杂度：n 个元素为 O(n)`,

  generateSteps() {
    const steps: Step[] = []

    steps.push({
      concept: { type: 'stackQueue', structure: 'queue', items: [] },
      description: '一个空队列。FIFO：先进先出 — 就像在商店排队。',
      codeLine: 1,
      variables: { size: 0 },
    })

    steps.push({
      concept: {
        type: 'stackQueue',
        structure: 'queue',
        items: sq([{ value: 10, state: 'entering' }]),
        operation: 'enqueue(10)',
      },
      description: 'enqueue(10)：10 从队尾进入队列。',
      codeLine: 4,
      variables: { operation: 'enqueue(10)', front: 10, size: 1 },
    })

    steps.push({
      concept: {
        type: 'stackQueue',
        structure: 'queue',
        items: sq([
          { value: 10, state: 'normal' },
          { value: 20, state: 'entering' },
        ]),
        operation: 'enqueue(20)',
      },
      description: 'enqueue(20)：20 加入队尾。10 仍在队首。',
      codeLine: 4,
      variables: { operation: 'enqueue(20)', front: 10, size: 2 },
    })

    steps.push({
      concept: {
        type: 'stackQueue',
        structure: 'queue',
        items: sq([
          { value: 10, state: 'normal' },
          { value: 20, state: 'normal' },
          { value: 30, state: 'entering' },
        ]),
        operation: 'enqueue(30)',
      },
      description: 'enqueue(30)：队列是 [10, 20, 30]。10 先到，所以先被服务。',
      codeLine: 4,
      variables: { operation: 'enqueue(30)', front: 10, size: 3 },
    })

    steps.push({
      concept: {
        type: 'stackQueue',
        structure: 'queue',
        items: sq([
          { value: 10, state: 'normal' },
          { value: 20, state: 'normal' },
          { value: 30, state: 'normal' },
          { value: 42, state: 'entering' },
        ]),
        operation: 'enqueue(42)',
      },
      description: 'enqueue(42)：42 走到队尾。处理顺序：10 → 20 → 30 → 42。',
      codeLine: 4,
      variables: { operation: 'enqueue(42)', front: 10, size: 4 },
    })

    steps.push({
      concept: {
        type: 'stackQueue',
        structure: 'queue',
        items: sq([
          { value: 20, state: 'normal' },
          { value: 30, state: 'normal' },
          { value: 42, state: 'normal' },
        ]),
        operation: 'dequeue() → 10',
        removedValue: 10,
      },
      description: 'dequeue() → 10。FIFO：最先添加的元素最先被移除！与栈不同。',
      codeLine: 8,
      variables: { operation: 'dequeue()', removed: 10, front: 20, size: 3 },
    })

    steps.push({
      concept: {
        type: 'stackQueue',
        structure: 'queue',
        items: sq([
          { value: 30, state: 'normal' },
          { value: 42, state: 'normal' },
        ]),
        operation: 'dequeue() → 20',
        removedValue: 20,
      },
      description: 'dequeue() → 20。现在 30 在队首。元素总是按到达顺序处理。',
      codeLine: 8,
      variables: { operation: 'dequeue()', removed: 20, front: 30, size: 2 },
    })

    steps.push({
      concept: {
        type: 'stackQueue',
        structure: 'queue',
        items: sq([
          { value: 30, state: 'normal' },
          { value: 42, state: 'normal' },
        ]),
        operation: 'front() → 30',
      },
      description: 'front() → 30。查看队首而不移除。所有操作都是 O(1)！',
      codeLine: 12,
      variables: { operation: 'front()', front: 30, size: 2, complexity: 'O(1)' },
    })

    return steps
  },
}

// ============================================================
// 双指针
// ============================================================

export const twoPointers: Algorithm = {
  id: 'two-pointers',
  name: '双指针',
  category: 'Concepts',
  difficulty: 'intermediate',
  visualization: 'concept',
  code: `function twoSumSorted(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === target) {
      return [left, right];
    } else if (sum < target) {
      left++;   // 需要更大的和
    } else {
      right--;  // 需要更小的和
    }
  }
  return null; // 未找到匹配对
}`,
  description: `双指针

双指针是一种技术，其中两个索引遍历数据结构（通常是数组）以高效解决问题。

常见模式：
  - 左右指针：从两端开始，向中间移动
  - 快慢指针：都从开头以不同速度开始

本示例在有序数组中查找两个和为目标的数。

时间复杂度：O(n) — 每个指针最多移动 n 次
空间复杂度：O(1) — 仅两个变量

经典问题：
  - 两数之和（有序数组）
  - 盛最多水的容器
  - 原地删除重复项
  - 回文检查
  - 链表环路检测（慢/快）`,

  generateSteps() {
    const steps: Step[] = []
    const arr = [1, 3, 5, 7, 9, 12, 15]
    const target = 14

    const hl = (l: number, r: number, extra: Record<number, string> = {}) => {
      const h: Record<number, string> = {}
      for (let i = 0; i < arr.length; i++) h[i] = 'default'
      h[l] = 'left'
      h[r] = 'right'
      Object.assign(h, extra)
      return h as any
    }

    steps.push({
      concept: { type: 'twoPointers', array: arr, left: 0, right: 6, highlights: hl(0, 6), target },
      description: `在有序数组中查找两个和为 ${target} 的数。左指针从索引 0 开始，右指针从末尾开始。`,
      codeLine: 2,
      variables: { target, left: 0, right: 6 },
    })

    steps.push({
      concept: {
        type: 'twoPointers',
        array: arr,
        left: 0,
        right: 6,
        highlights: hl(0, 6),
        sum: 16,
        target,
      },
      description: '1 + 15 = 16 > 14。和太大 → 右指针左移以尝试更小的值。',
      codeLine: 11,
      variables: { 'arr[L]': 1, 'arr[R]': 15, sum: 16, vs: '> 14' },
    })

    steps.push({
      concept: {
        type: 'twoPointers',
        array: arr,
        left: 0,
        right: 5,
        highlights: hl(0, 5, { 6: 'checked' }),
        sum: 13,
        target,
      },
      description: '1 + 12 = 13 < 14。和太小 → 左指针右移以尝试更大的值。',
      codeLine: 9,
      variables: { 'arr[L]': 1, 'arr[R]': 12, sum: 13, vs: '< 14' },
    })

    steps.push({
      concept: {
        type: 'twoPointers',
        array: arr,
        left: 1,
        right: 5,
        highlights: hl(1, 5, { 0: 'checked', 6: 'checked' }),
        sum: 15,
        target,
      },
      description: '3 + 12 = 15 > 14。仍然太大 → 右指针左移。',
      codeLine: 11,
      variables: { 'arr[L]': 3, 'arr[R]': 12, sum: 15, vs: '> 14' },
    })

    steps.push({
      concept: {
        type: 'twoPointers',
        array: arr,
        left: 1,
        right: 4,
        highlights: hl(1, 4, { 0: 'checked', 5: 'checked', 6: 'checked' }),
        sum: 12,
        target,
      },
      description: '3 + 9 = 12 < 14。太小 → 左指针右移。',
      codeLine: 9,
      variables: { 'arr[L]': 3, 'arr[R]': 9, sum: 12, vs: '< 14' },
    })

    steps.push({
      concept: {
        type: 'twoPointers',
        array: arr,
        left: 2,
        right: 4,
        highlights: {
          ...hl(2, 4, { 0: 'checked', 1: 'checked', 5: 'checked', 6: 'checked' }),
          2: 'found',
          4: 'found',
        } as any,
        sum: 14,
        target,
      },
      description: '5 + 9 = 14 ✓ 找到了！仅 5 次检查而非暴力法的 21 对。O(n) vs O(n²)。',
      codeLine: 7,
      variables: { 'arr[L]': 5, 'arr[R]': 9, sum: 14, result: '[2, 4]' },
    })

    return steps
  },
}

// ============================================================
// 滑动窗口
// ============================================================

export const slidingWindow: Algorithm = {
  id: 'sliding-window',
  name: '滑动窗口',
  category: 'Concepts',
  difficulty: 'intermediate',
  visualization: 'concept',
  code: `function longestUniqueSubstring(s) {
  const seen = new Set();
  let start = 0, best = 0, bestStart = 0;

  for (let end = 0; end < s.length; end++) {
    while (seen.has(s[end])) {
      seen.delete(s[start]);
      start++;
    }
    seen.add(s[end]);
    if (end - start + 1 > best) {
      best = end - start + 1;
      bestStart = start;
    }
  }
  return s.slice(bestStart, bestStart + best);
}`,
  description: `滑动窗口

滑动窗口在序列上维护一个动态范围（窗口），通过扩展和收缩来高效解决子串/子数组问题。

工作原理：
1. 通过移动右指针扩展窗口
2. 如果违反条件，从左侧收缩
3. 跟踪迄今找到的最佳结果

本示例寻找不含重复字符的最长子串。

时间复杂度：O(n) — 每个字符最多被访问两次
空间复杂度：O(min(n, 字母表大小))

经典问题：
  - 无重复字符的最长子串
  - 最小覆盖子串
  - 大小为 k 的最大子数组和
  - 最长重复字符替换`,

  generateSteps() {
    const steps: Step[] = []
    const str = 'abcbad'
    const chars = str.split('')

    type CS = Record<number, 'outside' | 'inWindow' | 'current' | 'duplicate'>

    const mkStates = (start: number, end: number, extra: Record<number, string> = {}): CS => {
      const s: CS = {}
      for (let i = 0; i < chars.length; i++) {
        if (i >= start && i <= end) s[i] = 'inWindow'
        else s[i] = 'outside'
      }
      if (end >= 0 && end < chars.length) s[end] = 'current'
      Object.assign(s, extra)
      return s
    }

    steps.push({
      concept: {
        type: 'slidingWindow',
        chars,
        windowStart: 0,
        windowEnd: -1,
        charStates: mkStates(0, -1),
      },
      description: `在 "${str}" 中查找无重复字符的最长子串。`,
      codeLine: 1,
      variables: { string: str, best: 0 },
    })

    steps.push({
      concept: {
        type: 'slidingWindow',
        chars,
        windowStart: 0,
        windowEnd: 0,
        charStates: mkStates(0, 0),
        best: { start: 0, end: 0 },
        operation: '扩展 → "a"',
      },
      description: '"a" — 唯一。窗口 = "a", best = 1。',
      codeLine: 5,
      variables: { window: 'a', best: 1 },
    })

    steps.push({
      concept: {
        type: 'slidingWindow',
        chars,
        windowStart: 0,
        windowEnd: 1,
        charStates: mkStates(0, 1),
        best: { start: 0, end: 1 },
        operation: '扩展 → "ab"',
      },
      description: '"b" 是新字符。窗口 = "ab", best = 2。',
      codeLine: 9,
      variables: { window: 'ab', best: 2 },
    })

    steps.push({
      concept: {
        type: 'slidingWindow',
        chars,
        windowStart: 0,
        windowEnd: 2,
        charStates: mkStates(0, 2),
        best: { start: 0, end: 2 },
        operation: '扩展 → "abc"',
      },
      description: '"c" 是新字符。窗口 = "abc", best = 3！',
      codeLine: 10,
      variables: { window: 'abc', best: 3 },
    })

    steps.push({
      concept: {
        type: 'slidingWindow',
        chars,
        windowStart: 0,
        windowEnd: 3,
        charStates: { ...mkStates(0, 3), 1: 'duplicate', 3: 'duplicate' } as CS,
        best: { start: 0, end: 2 },
        operation: '"b" 重复了！',
      },
      description: '索引 3 的 "b" 已在窗口中（索引 1）！必须从左侧收缩直到移除 "b"。',
      codeLine: 6,
      variables: { duplicate: 'b', 'first at': 1, 'new at': 3 },
    })

    steps.push({
      concept: {
        type: 'slidingWindow',
        chars,
        windowStart: 2,
        windowEnd: 3,
        charStates: mkStates(2, 3),
        best: { start: 0, end: 2 },
        operation: '收缩 → "cb"',
      },
      description: '收缩：从左侧移除 "a" 和 "b"。窗口 = "cb"。best 仍为 3。',
      codeLine: 8,
      variables: { window: 'cb', best: 3 },
    })

    steps.push({
      concept: {
        type: 'slidingWindow',
        chars,
        windowStart: 2,
        windowEnd: 4,
        charStates: mkStates(2, 4),
        best: { start: 0, end: 2 },
        operation: '扩展 → "cba"',
      },
      description: '"a" 是新字符。窗口 = "cba"，长度 3 = best。',
      codeLine: 9,
      variables: { window: 'cba', best: 3 },
    })

    steps.push({
      concept: {
        type: 'slidingWindow',
        chars,
        windowStart: 2,
        windowEnd: 5,
        charStates: mkStates(2, 5),
        best: { start: 2, end: 5 },
        operation: '扩展 → "cbad" ★ 新最佳！',
      },
      description: '"d" 是新字符。窗口 = "cbad"，长度 4 — 新最佳！完成。O(n) 时间，仅一次遍历。',
      codeLine: 10,
      variables: { window: 'cbad', best: 4, complexity: 'O(n)' },
    })

    return steps
  },
}

// ============================================================
// 空间复杂度（复用大 O 图表）
// ============================================================

const SPACE_CURVES: Omit<BigOCurve, 'visible' | 'highlighted'>[] = [
  { name: 'O(1)', color: '#34d399' },
  { name: 'O(log n)', color: '#22d3ee' },
  { name: 'O(n)', color: '#fb923c' },
  { name: 'O(n²)', color: '#f87171' },
]

function makeSpaceCurves(visible: string[], highlighted?: string): BigOCurve[] {
  return SPACE_CURVES.map((c) => ({
    ...c,
    visible: visible.includes(c.name),
    highlighted: c.name === highlighted,
  }))
}

export const spaceComplexity: Algorithm = {
  id: 'space-complexity',
  name: '空间复杂度',
  category: 'Concepts',
  difficulty: 'easy',
  visualization: 'concept',
  code: `// O(1) 空间 — 固定变量
function swap(arr, i, j) {
  const temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
}

// O(log n) 空间 — 递归调用栈
function binarySearch(arr, target, lo, hi) {
  if (lo > hi) return -1;
  const mid = Math.floor((lo + hi) / 2);
  if (arr[mid] === target) return mid;
  if (arr[mid] < target)
    return binarySearch(arr, target, mid + 1, hi);
  return binarySearch(arr, target, lo, mid - 1);
}

// O(n) 空间 — 输入的副本
function reversed(arr) {
  const copy = [...arr]; // 分配 n 个元素
  return copy.reverse();
}

// O(n²) 空间 — 二维矩阵
function createMatrix(n) {
  return Array.from({ length: n },
    () => new Array(n).fill(0));
}`,
  description: `空间复杂度

空间复杂度衡量算法相对于输入规模使用的内存量。与时间复杂度一样，我们使用大 O 表示法。

常见空间复杂度：
  O(1)     — 常数：固定数量的变量
  O(log n) — 对数：递归调用栈深度
  O(n)     — 线性：输入的一份副本
  O(n²)    — 平方：输入规模的二维矩阵

重要区别：
  - 辅助空间：输入之外的额外内存
  - 总空间：输入 + 辅助空间

示例：
  O(1)：原地排序（冒泡排序）、变量交换
  O(log n)：递归二分查找（调用栈）
  O(n)：归并排序（临时数组）、哈希表
  O(n²)：DP 表、邻接矩阵`,

  generateSteps() {
    const steps: Step[] = []
    const all = SPACE_CURVES.map((c) => c.name)

    steps.push({
      concept: { type: 'bigO', curves: makeSpaceCurves([]), maxN: 10, yLabel: '内存' },
      description: '空间复杂度衡量随输入增长的内存使用。图表显示每种复杂度的扩展情况。',
      codeLine: 1,
      variables: { metric: '内存' },
    })

    steps.push({
      concept: {
        type: 'bigO',
        curves: makeSpaceCurves(['O(1)'], 'O(1)'),
        maxN: 10,
        yLabel: '内存',
      },
      description: 'O(1) 空间：恒定内存。无论输入大小，仅需少数变量。示例：交换两个元素。',
      codeLine: 2,
      variables: { complexity: 'O(1)', example: 'swap, 原地排序' },
    })

    steps.push({
      concept: {
        type: 'bigO',
        curves: makeSpaceCurves(['O(1)', 'O(log n)'], 'O(log n)'),
        maxN: 10,
        yLabel: '内存',
      },
      description: 'O(log n) 空间：递归调用栈。每层增加一个栈帧；二分查找每次减半 → log n 深度。',
      codeLine: 9,
      variables: { complexity: 'O(log n)', example: '递归二分查找' },
    })

    steps.push({
      concept: {
        type: 'bigO',
        curves: makeSpaceCurves(['O(1)', 'O(log n)', 'O(n)'], 'O(n)'),
        maxN: 10,
        yLabel: '内存',
      },
      description: 'O(n) 空间：输入的副本。数组、哈希映射或归并排序的临时数组都使用线性空间。',
      codeLine: 19,
      variables: { complexity: 'O(n)', example: '数组副本, 哈希映射' },
    })

    steps.push({
      concept: { type: 'bigO', curves: makeSpaceCurves(all, 'O(n²)'), maxN: 10, yLabel: '内存' },
      description: 'O(n²) 空间：二维矩阵。DP 表和邻接矩阵使用平方内存。',
      codeLine: 26,
      variables: { complexity: 'O(n²)', example: 'DP 表, 邻接矩阵' },
    })

    steps.push({
      concept: { type: 'bigO', curves: makeSpaceCurves(all), maxN: 50, yLabel: '内存' },
      description: 'n=50 时：O(1)=1，O(n)=50，O(n²)=2500 内存单位。选择空间效率高的算法很重要！',
      codeLine: 1,
      variables: { n: 50, 'O(1)': 1, 'O(n)': 50, 'O(n²)': 2500 },
    })

    return steps
  },
}

// ============================================================
// 记忆化
// ============================================================

export const memoization: Algorithm = {
  id: 'memoization',
  name: '记忆化',
  category: 'Concepts',
  difficulty: 'intermediate',
  visualization: 'concept',
  code: `// 无记忆化 — O(2^n) 时间！
function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

// 有记忆化 — O(n) 时间！
function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n]; // 缓存命中！
  if (n <= 1) return n;
  memo[n] = fibMemo(n - 1, memo)
           + fibMemo(n - 2, memo);
  return memo[n];
}

// fibMemo(7)：
// 每个值只计算一次
// 然后复用缓存的结果`,
  description: `记忆化

记忆化是一种优化技术，它存储昂贵函数调用的结果，并在相同输入再次出现时返回缓存的结果。

无记忆化（斐波那契）：
  fib(5) 调用 fib(4) + fib(3)
  fib(4) 调用 fib(3) + fib(2)  ← fib(3) 被重复计算！
  指数级：O(2^n) 时间

有记忆化：
  每个值只计算一次并缓存
  相同输入的后续调用立即返回
  线性：O(n) 时间，O(n) 空间

关键洞察：以空间换时间
  - 将结果存储在字典/数组中
  - 计算前检查结果是否已存在
  - 对重叠子问题有显著的加速效果

这是动态规划（自底向上）的基础。`,

  generateSteps() {
    const steps: Step[] = []

    const mkEntries = (
      upTo: number,
      computing?: number,
      hits?: number[],
    ): MemoTableState['entries'] => {
      const fibs = [0, 1, 1, 2, 3, 5, 8, 13]
      return Array.from({ length: 8 }, (_, i) => ({
        key: i,
        value: i <= upTo ? fibs[i] : null,
        state: (computing === i
          ? 'computing'
          : hits?.includes(i)
            ? 'hit'
            : i <= upTo
              ? 'cached'
              : 'empty') as any,
      }))
    }

    steps.push({
      concept: { type: 'memoTable', entries: mkEntries(-1), operation: '使用记忆化计算斐波那契' },
      description: '使用记忆化计算 fib(7)。表格存储结果。无记忆化：41 次调用。有记忆化：仅 8 次！',
      codeLine: 8,
      variables: { 无记忆化: '41 次调用 (2^n)', 有记忆化: '8 次调用 (n)' },
    })

    steps.push({
      concept: {
        type: 'memoTable',
        entries: mkEntries(0, 0),
        currentCall: 'fib(0) = 0 (基准条件)',
        operation: '基准条件',
      },
      description: 'fib(0) = 0。基准条件，存入缓存。',
      codeLine: 10,
      variables: { n: 0, result: 0 },
    })

    steps.push({
      concept: {
        type: 'memoTable',
        entries: mkEntries(1, 1),
        currentCall: 'fib(1) = 1 (基准条件)',
        operation: '基准条件',
      },
      description: 'fib(1) = 1。基准条件，存入缓存。',
      codeLine: 10,
      variables: { n: 1, result: 1 },
    })

    steps.push({
      concept: {
        type: 'memoTable',
        entries: mkEntries(2, 2, [0, 1]),
        currentCall: 'fib(2) = fib(1) + fib(0) = 1 + 0 = 1',
      },
      description: 'fib(2)：需要 fib(1) 和 fib(0)。两者都在缓存中 → 命中！无需重复计算。',
      codeLine: 11,
      variables: { n: 2, 'fib(1)': '1 ✓ 命中', 'fib(0)': '0 ✓ 命中', result: 1 },
    })

    steps.push({
      concept: {
        type: 'memoTable',
        entries: mkEntries(3, 3, [2, 1]),
        currentCall: 'fib(3) = fib(2) + fib(1) = 1 + 1 = 2',
      },
      description: 'fib(3)：fib(2)=1 ✓ 已缓存，fib(1)=1 ✓ 已缓存。结果：2。',
      codeLine: 11,
      variables: { n: 3, result: 2 },
    })

    steps.push({
      concept: {
        type: 'memoTable',
        entries: mkEntries(5, 5, [4, 3]),
        currentCall: 'fib(5) = fib(4) + fib(3) = 3 + 2 = 5',
      },
      description: 'fib(4)=3 和 fib(5)=5。每个值精确计算一次然后永久缓存。',
      codeLine: 12,
      variables: { n: 5, result: 5 },
    })

    steps.push({
      concept: {
        type: 'memoTable',
        entries: mkEntries(6, 6, [5, 4]),
        currentCall: 'fib(6) = fib(5) + fib(4) = 5 + 3 = 8',
      },
      description: 'fib(6) = 8。两个子结果都是即时缓存命中。',
      codeLine: 11,
      variables: { n: 6, result: 8 },
    })

    steps.push({
      concept: {
        type: 'memoTable',
        entries: mkEntries(7, 7, [6, 5]),
        currentCall: 'fib(7) = fib(6) + fib(5) = 8 + 5 = 13',
      },
      description: 'fib(7) = 13。完成！有记忆化 O(n) vs 无记忆化 O(2^n)。8 次调用 vs 41 次！',
      codeLine: 11,
      variables: { result: 13, 有记忆化: 'O(n)', 无记忆化: 'O(2^n)' },
    })

    return steps
  },
}

// ============================================================
// 贪心 vs 动态规划
// ============================================================

export const greedyVsDp: Algorithm = {
  id: 'greedy-vs-dp',
  name: '贪心 vs 动态规划',
  category: 'Concepts',
  difficulty: 'advanced',
  visualization: 'concept',
  code: `// 贪心：总是先选最大的硬币
function greedyCoinChange(coins, amount) {
  coins.sort((a, b) => b - a); // 从大到小
  const result = [];
  for (const coin of coins) {
    while (amount >= coin) {
      result.push(coin);
      amount -= coin;
    }
  }
  return amount === 0 ? result : null;
}

// 动态规划：寻找最优解
function dpCoinChange(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  const used = Array(amount + 1).fill(-1);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++) {
    for (const coin of coins) {
      if (coin <= i && dp[i - coin] + 1 < dp[i]) {
        dp[i] = dp[i - coin] + 1;
        used[i] = coin;
      }
    }
  }
  // 重建解
  const result = [];
  let rem = amount;
  while (rem > 0) { result.push(used[rem]); rem -= used[rem]; }
  return result;
}`,
  description: `贪心 vs 动态规划

贪心和 DP 都解决最优化问题，但它们有根本区别：

贪心：
  - 在每一步做出局部最优选择
  - 速度快：通常 O(n log n) 或 O(n)
  - 不一定总是找到全局最优解
  - 当“贪心选择性质”成立时有效

动态规划：
  - 考虑所有可能的选择
  - 总能找到全局最优解
  - 较慢：通常 O(n × m) 时间和空间
  - 适用于有重叠子问题的场景

本示例使用硬币找零问题：
  给定硬币 [1, 4, 6]，凑出金额 8。
  贪心选出 6+1+1 = 3 枚硬币（次优！）
  DP 找到 4+4 = 2 枚硬币（最优！）

贪心在此失败是因为先选最大硬币并不保证硬币数最少。`,

  generateSteps() {
    const steps: Step[] = []
    const coins = [1, 4, 6]
    const target = 8

    steps.push({
      concept: {
        type: 'coinChange',
        coins,
        target,
        selected: [],
        remaining: target,
        approach: 'greedy',
      },
      description: `硬币找零：用 [${coins.join(', ')}] 凑出 ${target}，使用最少硬币。先试贪心。`,
      codeLine: 2,
      variables: { target, coins: '[1, 4, 6]', approach: '贪心' },
    })

    steps.push({
      concept: {
        type: 'coinChange',
        coins,
        target,
        selected: [6],
        remaining: 2,
        approach: 'greedy',
        operation: '贪心：选最大的 (6)',
      },
      description: '贪心选取最大的适用硬币：6。剩余：8 - 6 = 2。',
      codeLine: 7,
      variables: { picked: 6, remaining: 2 },
    })

    steps.push({
      concept: {
        type: 'coinChange',
        coins,
        target,
        selected: [6, 1],
        remaining: 1,
        approach: 'greedy',
        operation: '贪心：6,4 太大 → 选 1',
      },
      description: '剩余 2：6 太大，4 太大。选 1。剩余：1。',
      codeLine: 7,
      variables: { picked: 1, remaining: 1 },
    })

    steps.push({
      concept: {
        type: 'coinChange',
        coins,
        target,
        selected: [6, 1, 1],
        remaining: 0,
        approach: 'greedy',
        operation: '贪心完成：6+1+1 = 3 枚硬币',
      },
      description: '贪心结果：[6, 1, 1] = 3 枚硬币。但这是最优的吗？试试 DP...',
      codeLine: 10,
      variables: { result: '[6, 1, 1]', totalCoins: 3 },
    })

    steps.push({
      concept: {
        type: 'coinChange',
        coins,
        target,
        selected: [],
        remaining: target,
        approach: 'dp',
        operation: 'DP：探索所有组合',
      },
      description: 'DP 探索所有可能性。对于金额 8，它检查每种组合以找到最小值。',
      codeLine: 16,
      variables: { approach: 'DP', target: 8 },
    })

    steps.push({
      concept: {
        type: 'coinChange',
        coins,
        target,
        selected: [4],
        remaining: 4,
        approach: 'dp',
        operation: 'DP：尝试硬币 4',
      },
      description: 'DP 考虑硬币 4：剩余 4。可以再次使用硬币 4！',
      codeLine: 21,
      variables: { picked: 4, remaining: 4 },
    })

    steps.push({
      concept: {
        type: 'coinChange',
        coins,
        target,
        selected: [4, 4],
        remaining: 0,
        approach: 'dp',
        operation: 'DP 最优：4+4 = 2 枚硬币 ✓',
      },
      description: 'DP 找到 [4, 4] = 2 枚硬币。最优！贪心错过了它，因为它先贪心地选了 6。',
      codeLine: 22,
      variables: { result: '[4, 4]', totalCoins: 2, optimal: true },
    })

    steps.push({
      concept: {
        type: 'coinChange',
        coins,
        target,
        selected: [],
        remaining: 0,
        approach: 'compare',
        greedyResult: [6, 1, 1],
        dpResult: [4, 4],
        operation: '贪心：3 枚 vs DP：2 枚',
      },
      description: '贪心（3 枚） vs DP（2 枚）。贪心快但不总最优。DP 保证最佳答案。',
      codeLine: 1,
      variables: { greedy: '3 枚硬币', dp: '2 枚硬币 ✓', lesson: '贪心 ≠ 最优' },
    })

    return steps
  },
}
