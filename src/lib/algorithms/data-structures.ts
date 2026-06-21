import type { Algorithm, Step, LinkedListNodeData, HashEntry, TreeNodeData } from '@lib/types'
import { d } from '@lib/algorithms/shared'

// 重新导出栈与队列（已从概念模块迁移）
export { stack, queue } from '@lib/algorithms/concepts'

// ════════════════════════════════════════════════════════════════
//  链表
// ════════════════════════════════════════════════════════════════

type LLNode = LinkedListNodeData

function ll(nodes: LLNode[]): LLNode[] {
  return nodes
}

export const linkedList: Algorithm = {
  id: 'linked-list',
  name: '链表',
  category: 'Data Structures',
  difficulty: 'easy',
  visualization: 'concept',
  code: `class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  append(value) {
    const node = new Node(value);
    if (!this.head) {
      this.head = this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
  }

  prepend(value) {
    const node = new Node(value);
    node.next = this.head;
    this.head = node;
    if (!this.tail) this.tail = node;
  }

  search(value) {
    let current = this.head;
    while (current) {
      if (current.value === value) return current;
      current = current.next;
    }
    return null;
  }

  delete(value) {
    if (!this.head) return;
    if (this.head.value === value) {
      this.head = this.head.next;
      if (!this.head) this.tail = null;
      return;
    }
    let current = this.head;
    while (current.next) {
      if (current.next.value === value) {
        if (current.next === this.tail) {
          this.tail = current;
        }
        current.next = current.next.next;
        return;
      }
      current = current.next;
    }
  }
}`,
  description: `链表

链表是一种线性数据结构，每个元素（节点）包含一个值和一个指向下一个节点的指针（引用）。

与数组不同，链表的元素不存储在连续内存中——每个节点可位于内存任意位置，通过指针相互连接。

主要操作：
  - append：尾部添加节点 — 带尾指针时时间复杂度 O(1)
  - prepend：头部添加节点 — O(1)
  - search：遍历查找目标值 — O(n)
  - delete：按值删除节点 — O(n)
  - 按索引访问：从头节点开始遍历 — O(n)

优点：
  - 已知位置插入/删除操作时间复杂度为 O(1)
  - 大小动态可变，无内存浪费
  - 头部插入效率高

缺点：
  - 按索引访问时间复杂度 O(n)（不支持随机访问）
  - 需要额外内存存储指针
  - 对缓存不友好`,

  generateSteps(locale = 'en') {
    const steps: Step[] = []

    steps.push({
      concept: { type: 'linkedList', nodes: [] },
      description: d(
        locale,
        '空链表，头节点和尾节点均为 null。',
        'Una lista enlazada vacía. Head y tail son null.',
      ),
      codeLine: 8,
      variables: { head: null, tail: null, size: 0 },
    })

    steps.push({
      concept: {
        type: 'linkedList',
        nodes: ll([{ value: 10, state: 'new' }]),
        operation: 'append(10)',
      },
      description: d(
        locale,
        'append(10)：第一个节点，头节点和尾节点都指向它。',
        'append(10): Primer nodo. Tanto head como tail apuntan a él.',
      ),
      codeLine: 17,
      variables: { operation: 'append(10)', head: 10, tail: 10, size: 1 },
    })

    steps.push({
      concept: {
        type: 'linkedList',
        nodes: ll([
          { value: 10, state: 'normal' },
          { value: 20, state: 'new' },
        ]),
        operation: 'append(20)',
      },
      description: d(
        locale,
        'append(20)：新节点追加到尾节点之后，尾指针更新为指向 20。',
        'append(20): Nuevo nodo añadido después de tail. Tail ahora apunta a 20.',
      ),
      codeLine: 19,
      variables: { operation: 'append(20)', head: 10, tail: 20, size: 2 },
    })

    steps.push({
      concept: {
        type: 'linkedList',
        nodes: ll([
          { value: 10, state: 'normal' },
          { value: 20, state: 'normal' },
          { value: 30, state: 'new' },
        ]),
        operation: 'append(30)',
      },
      description: d(
        locale,
        'append(30)：链表继续延伸，每个节点通过 .next 指针指向下一个节点。',
        'append(30): La cadena crece. Cada nodo apunta al siguiente via el puntero .next.',
      ),
      codeLine: 19,
      variables: { operation: 'append(30)', head: 10, tail: 30, size: 3 },
    })

    steps.push({
      concept: {
        type: 'linkedList',
        nodes: ll([
          { value: 5, state: 'new' },
          { value: 10, state: 'normal' },
          { value: 20, state: 'normal' },
          { value: 30, state: 'normal' },
        ]),
        operation: 'prepend(5)',
      },
      description: d(
        locale,
        'prepend(5)：新节点成为新的头节点。时间复杂度 O(1)，无需移动元素！',
        'prepend(5): El nuevo nodo se convierte en head. ¡O(1) — no se necesita desplazar!',
      ),
      codeLine: 24,
      variables: { operation: 'prepend(5)', head: 5, tail: 30, size: 4 },
    })

    // 查找值为 20 的节点
    steps.push({
      concept: {
        type: 'linkedList',
        nodes: ll([
          { value: 5, state: 'current' },
          { value: 10, state: 'normal' },
          { value: 20, state: 'normal' },
          { value: 30, state: 'normal' },
        ]),
        operation: 'search(20)',
      },
      description: d(
        locale,
        'search(20)：从头节点 5 开始遍历，不是目标值，沿 .next 指针继续...',
        'search(20): Empezar en head (5). No es 20, seguir el puntero .next...',
      ),
      codeLine: 31,
      variables: { operation: 'search(20)', current: 5, target: 20 },
    })

    steps.push({
      concept: {
        type: 'linkedList',
        nodes: ll([
          { value: 5, state: 'normal' },
          { value: 10, state: 'current' },
          { value: 20, state: 'normal' },
          { value: 30, state: 'normal' },
        ]),
        operation: 'search(20)',
      },
      description: d(
        locale,
        'search(20)：当前节点为 10，不是目标值，继续遍历...',
        'search(20): En nodo 10. No es 20, seguir recorriendo...',
      ),
      codeLine: 33,
      variables: { operation: 'search(20)', current: 10, target: 20 },
    })

    steps.push({
      concept: {
        type: 'linkedList',
        nodes: ll([
          { value: 5, state: 'normal' },
          { value: 10, state: 'normal' },
          { value: 20, state: 'found' },
          { value: 30, state: 'normal' },
        ]),
        operation: 'search(20) → 已找到！',
      },
      description: d(
        locale,
        'search(20)：找到目标节点！最坏情况时间复杂度 O(n)，必须从头节点开始遍历。',
        'search(20): ¡Encontrado! O(n) en el peor caso — se debe recorrer desde head.',
      ),
      codeLine: 32,
      variables: { operation: 'search(20)', found: true, steps: 3 },
    })

    // 删除值为 20 的节点
    steps.push({
      concept: {
        type: 'linkedList',
        nodes: ll([
          { value: 5, state: 'normal' },
          { value: 10, state: 'current' },
          { value: 20, state: 'removing' },
          { value: 30, state: 'normal' },
        ]),
        operation: 'delete(20)',
      },
      description: d(
        locale,
        'delete(20)：找到节点 20，修改前一个节点的 .next 指针跳过该节点（10.next = 30）。',
        'delete(20): Nodo 20 encontrado. Actualizar .next del anterior para saltarlo (10.next = 30).',
      ),
      codeLine: 42,
      variables: { operation: 'delete(20)', removing: 20 },
    })

    steps.push({
      concept: {
        type: 'linkedList',
        nodes: ll([
          { value: 5, state: 'normal' },
          { value: 10, state: 'normal' },
          { value: 30, state: 'normal' },
        ]),
        operation: 'delete(20) → 完成',
      },
      description: d(
        locale,
        '节点 20 已移除，当前链表为 [5 → 10 → 30]。查找节点耗时 O(n)。',
        'Nodo 20 eliminado. La lista ahora es [5 → 10 → 30]. O(n) para encontrar el nodo.',
      ),
      codeLine: 43,
      variables: { head: 5, tail: 30, size: 3 },
    })

    return steps
  },
}

// ════════════════════════════════════════════════════════════════
//  哈希表
// ════════════════════════════════════════════════════════════════

// 哈希函数：根据字符串字符编码计算桶索引
function hashCode(key: string, size: number): number {
  let h = 0
  for (const ch of key) h = (h + ch.charCodeAt(0)) % size
  return h
}

// 根据传入的键值对条目构建桶数组，采用链地址法处理哈希冲突
function makeBuckets(size: number, entries: [string, number, string][]): HashEntry[][] {
  const buckets: HashEntry[][] = Array.from({ length: size }, () => [])
  for (const [key, value, state] of entries) {
    const idx = hashCode(key, size)
    buckets[idx].push({ key, value, state: state as HashEntry['state'] })
  }
  return buckets
}

export const hashTable: Algorithm = {
  id: 'hash-table',
  name: '哈希表',
  category: 'Data Structures',
  difficulty: 'intermediate',
  visualization: 'concept',
  code: `class HashTable {
  constructor(size = 7) {
    this.buckets = new Array(size)
      .fill(null).map(() => []);
  }

  hash(key) {
    let h = 0;
    for (const ch of key)
      h = (h + ch.charCodeAt(0)) % this.buckets.length;
    return h;
  }

  set(key, value) {
    const idx = this.hash(key);
    const bucket = this.buckets[idx];
    const existing = bucket.find(e => e.key === key);
    if (existing) existing.value = value;
    else bucket.push({ key, value });
  }

  get(key) {
    const idx = this.hash(key);
    const entry = this.buckets[idx]
      .find(e => e.key === key);
    return entry?.value;
  }

  delete(key) {
    const idx = this.hash(key);
    const bucket = this.buckets[idx];
    const i = bucket.findIndex(e => e.key === key);
    if (i !== -1) bucket.splice(i, 1);
  }
}`,
  description: `哈希表

哈希表（也叫哈希映射）通过哈希函数将键映射到对应的值，插入、查找、删除操作平均时间复杂度接近常数 O(1)。

工作原理：
1. 哈希函数将键转换为数组索引
2. 值存储在对应索引的桶（bucket）中
3. 若两个键计算得到相同索引 → 发生哈希冲突

冲突处理（链地址法）：
  - 每个桶存储一个条目列表
  - 多个键可共享同一个桶

时间复杂度：
  - 平均情况：插入、查询、删除均为 O(1)
  - 最坏情况：所有键发生冲突时为 O(n)

空间复杂度：O(n)

应用场景：
  - 缓存、数据库、符号表
  - 频率统计
  - 数据去重`,

  generateSteps(locale = 'en') {
    const steps: Step[] = []
    const SIZE = 7

    steps.push({
      concept: { type: 'hashTable', buckets: makeBuckets(SIZE, []), size: SIZE },
      description: d(
        locale,
        '包含 7 个桶的空哈希表。哈希函数负责将键映射到对应的桶索引。',
        'Una tabla hash vacía con 7 buckets. La función hash mapea claves a índices de bucket.',
      ),
      codeLine: 1,
      variables: { size: SIZE, entries: 0 },
    })

    // 插入 "cat"
    const catH = hashCode('cat', SIZE)
    steps.push({
      concept: {
        type: 'hashTable',
        buckets: makeBuckets(SIZE, [['cat', 3, 'new']]),
        size: SIZE,
        hashingKey: 'cat',
        hashResult: catH,
        operation: 'set("cat", 3)',
      },
      description: d(
        locale,
        `set("cat", 3)：hash("cat") = ${catH}，存入第 ${catH} 号桶。`,
        `set("cat", 3): hash("cat") = ${catH}. Almacenar en bucket ${catH}.`,
      ),
      codeLine: 15,
      variables: { key: 'cat', hash: catH, bucket: catH },
    })

    // 插入 "dog"
    const dogH = hashCode('dog', SIZE)
    steps.push({
      concept: {
        type: 'hashTable',
        buckets: makeBuckets(SIZE, [
          ['cat', 3, 'normal'],
          ['dog', 5, 'new'],
        ]),
        size: SIZE,
        hashingKey: 'dog',
        hashResult: dogH,
        operation: 'set("dog", 5)',
      },
      description: d(
        locale,
        `set("dog", 5)：hash("dog") = ${dogH}，对应不同的桶，无冲突。`,
        `set("dog", 5): hash("dog") = ${dogH}. Diferente bucket, sin colisión.`,
      ),
      codeLine: 15,
      variables: { key: 'dog', hash: dogH, bucket: dogH },
    })

    // 插入 "ant"
    const antH = hashCode('ant', SIZE)
    steps.push({
      concept: {
        type: 'hashTable',
        buckets: makeBuckets(SIZE, [
          ['cat', 3, 'normal'],
          ['dog', 5, 'normal'],
          ['ant', 1, 'new'],
        ]),
        size: SIZE,
        hashingKey: 'ant',
        hashResult: antH,
        operation: 'set("ant", 1)',
      },
      description: d(
        locale,
        `set("ant", 1)：hash("ant") = ${antH}，存入第 ${antH} 号桶。`,
        `set("ant", 1): hash("ant") = ${antH}. Colocado en bucket ${antH}.`,
      ),
      codeLine: 15,
      variables: { key: 'ant', hash: antH, bucket: antH },
    })

    // 插入 "fish" — 与 "dog" 发生哈希冲突！
    const fishH = hashCode('fish', SIZE)
    steps.push({
      concept: {
        type: 'hashTable',
        buckets: makeBuckets(SIZE, [
          ['cat', 3, 'normal'],
          ['dog', 5, 'collision'],
          ['ant', 1, 'normal'],
          ['fish', 8, 'new'],
        ]),
        size: SIZE,
        hashingKey: 'fish',
        hashResult: fishH,
        operation: 'set("fish", 8) — 发生冲突！',
      },
      description: d(
        locale,
        `set("fish", 8)：hash("fish") = ${fishH}，与 "dog" 发生冲突！通过链地址法将两者放入同一个桶。`,
        `set("fish", 8): hash("fish") = ${fishH}. ¡Colisión con "dog"! Ambos van al mismo bucket usando encadenamiento.`,
      ),
      codeLine: 20,
      variables: { key: 'fish', hash: fishH, collision: true },
    })

    // 插入 "bee" — 再次发生冲突
    const beeH = hashCode('bee', SIZE)
    steps.push({
      concept: {
        type: 'hashTable',
        buckets: makeBuckets(SIZE, [
          ['cat', 3, 'normal'],
          ['dog', 5, 'normal'],
          ['ant', 1, 'normal'],
          ['fish', 8, 'collision'],
          ['bee', 2, 'new'],
        ]),
        size: SIZE,
        hashingKey: 'bee',
        hashResult: beeH,
        operation: 'set("bee", 2) — 发生冲突！',
      },
      description: d(
        locale,
        `set("bee", 2)：hash("bee") = ${beeH}，再次发生冲突！第 ${beeH} 号桶的链表现在有 3 个条目。`,
        `set("bee", 2): hash("bee") = ${beeH}. ¡Otra colisión! Bucket ${beeH} ahora tiene una cadena de 3 entradas.`,
      ),
      codeLine: 20,
      variables: { key: 'bee', hash: beeH, chainLength: 3 },
    })

    // 查找 "cat"
    steps.push({
      concept: {
        type: 'hashTable',
        buckets: makeBuckets(SIZE, [
          ['cat', 3, 'found'],
          ['dog', 5, 'normal'],
          ['ant', 1, 'normal'],
          ['fish', 8, 'normal'],
          ['bee', 2, 'normal'],
        ]),
        size: SIZE,
        hashingKey: 'cat',
        hashResult: catH,
        operation: 'get("cat") → 3',
      },
      description: d(
        locale,
        `get("cat")：哈希计算 → 定位第 ${catH} 号桶，桶内只有一个条目，直接命中。时间复杂度 O(1)！`,
        `get("cat"): hash → bucket ${catH}. Solo una entrada, encontrada de inmediato. ¡O(1)!`,
      ),
      codeLine: 23,
      variables: { key: 'cat', hash: catH, result: 3 },
    })

    // 查找 "fish" — 需要遍历链表
    steps.push({
      concept: {
        type: 'hashTable',
        buckets: makeBuckets(SIZE, [
          ['cat', 3, 'normal'],
          ['dog', 5, 'normal'],
          ['ant', 1, 'normal'],
          ['fish', 8, 'found'],
          ['bee', 2, 'normal'],
        ]),
        size: SIZE,
        hashingKey: 'fish',
        hashResult: fishH,
        operation: 'get("fish") → 8',
      },
      description: d(
        locale,
        `get("fish")：哈希计算 → 定位第 ${fishH} 号桶，需遍历链表："dog" → "fish" 后找到。链表较短时依然很快。`,
        `get("fish"): hash → bucket ${fishH}. Recorrer la cadena: "dog" → "fish". ¡Encontrado! Sigue siendo rápido con cadenas cortas.`,
      ),
      codeLine: 25,
      variables: { key: 'fish', hash: fishH, result: 8, chainSteps: 2 },
    })

    return steps
  },
}

// ════════════════════════════════════════════════════════════════
//  二叉搜索树
// ════════════════════════════════════════════════════════════════

// 根据值和状态构建二叉搜索树节点数组
function makeTree(values: [number, string][]): (TreeNodeData | null)[] {
  const arr: (TreeNodeData | null)[] = []
  for (const [val, state] of values) {
    insertIntoTreeArray(arr, val, state as TreeNodeData['state'])
  }
  return arr
}

// 按二叉搜索树规则向数组中插入节点
function insertIntoTreeArray(
  arr: (TreeNodeData | null)[],
  value: number,
  state: TreeNodeData['state'],
) {
  let idx = 0
  while (idx < arr.length && arr[idx]) {
    if (value < arr[idx]!.value) idx = 2 * idx + 1
    else idx = 2 * idx + 2
  }
  while (arr.length <= idx) arr.push(null)
  arr[idx] = { value, state }
}

export const binarySearchTree: Algorithm = {
  id: 'binary-search-tree',
  name: '二叉搜索树',
  category: 'Data Structures',
  difficulty: 'intermediate',
  visualization: 'concept',
  code: `class BSTNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() { this.root = null; }

  insert(value) {
    const node = new BSTNode(value);
    if (!this.root) { this.root = node; return; }
    let current = this.root;
    while (true) {
      if (value < current.value) {
        if (!current.left) {
          current.left = node; return;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = node; return;
        }
        current = current.right;
      }
    }
  }

  search(value) {
    let current = this.root;
    while (current) {
      if (value === current.value) return current;
      current = value < current.value
        ? current.left : current.right;
    }
    return null;
  }
}`,
  description: `二叉搜索树（BST）

二叉搜索树是一种树形结构，每个节点最多有两个子节点，且对任意节点满足：
  - 左子树中所有节点的值均小于该节点
  - 右子树中所有节点的值均大于该节点

该有序特性让每一步都能将搜索范围减半，实现高效查找。

主要操作：
  - insert：比较后向左/右子树移动 — O(h)
  - search：比较后向左/右子树移动 — O(h)
  - delete：查找节点后重构树结构 — O(h)

其中 h 为树的高度：
  - 平衡树：h = O(log n) → 效率极高
  - 退化树（全部偏向一侧）：h = O(n) → 等同于链表

应用场景：
  - 有序数据存储
  - 范围查询
  - 优先队列（配合平衡机制）`,

  generateSteps(locale = 'en') {
    const steps: Step[] = []

    steps.push({
      concept: { type: 'binaryTree', nodes: [], treeType: 'bst' },
      description: d(
        locale,
        '空二叉搜索树，第一个插入的值会成为根节点。',
        'Un BST vacío. El primer valor insertado se convierte en la raíz.',
      ),
      codeLine: 9,
      variables: { root: null },
    })

    // 插入 8（根节点）
    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: makeTree([[8, 'new']]),
        treeType: 'bst',
        operation: 'insert(8)',
      },
      description: d(
        locale,
        'insert(8)：树为空，8 成为根节点。',
        'insert(8): El árbol está vacío, 8 se convierte en la raíz.',
      ),
      codeLine: 14,
      variables: { operation: 'insert(8)', root: 8 },
    })

    // 插入 3
    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: makeTree([
          [8, 'comparing'],
          [3, 'new'],
        ]),
        treeType: 'bst',
        operation: 'insert(3)',
      },
      description: d(
        locale,
        'insert(3)：3 < 8，向左子树移动，左节点为空 → 插入此处。',
        'insert(3): 3 < 8, ir a la izquierda. Izquierda vacía → colocar aquí.',
      ),
      codeLine: 17,
      variables: { operation: 'insert(3)', compare: '3 < 8', direction: 'left' },
    })

    // 插入 10
    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: makeTree([
          [8, 'comparing'],
          [3, 'normal'],
          [10, 'new'],
        ]),
        treeType: 'bst',
        operation: 'insert(10)',
      },
      description: d(
        locale,
        'insert(10)：10 ≥ 8，向右子树移动，右节点为空 → 插入此处。',
        'insert(10): 10 ≥ 8, ir a la derecha. Derecha vacía → colocar aquí.',
      ),
      codeLine: 22,
      variables: { operation: 'insert(10)', compare: '10 ≥ 8', direction: 'right' },
    })

    // 插入 1
    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: makeTree([
          [8, 'normal'],
          [3, 'comparing'],
          [10, 'normal'],
          [1, 'new'],
        ]),
        treeType: 'bst',
        operation: 'insert(1)',
      },
      description: d(
        locale,
        'insert(1)：1 < 8 → 左移到节点 3，1 < 3 → 继续左移，空位 → 插入此处。',
        'insert(1): 1 < 8 → izquierda a 3. 1 < 3 → izquierda de nuevo. Vacío → colocar aquí.',
      ),
      codeLine: 17,
      variables: { operation: 'insert(1)', path: '8 → 3 → left' },
    })

    // 插入 6
    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: makeTree([
          [8, 'normal'],
          [3, 'comparing'],
          [10, 'normal'],
          [1, 'normal'],
          [6, 'new'],
        ]),
        treeType: 'bst',
        operation: 'insert(6)',
      },
      description: d(
        locale,
        'insert(6)：6 < 8 → 左移到节点 3，6 ≥ 3 → 右移，空位 → 插入此处。',
        'insert(6): 6 < 8 → izquierda a 3. 6 ≥ 3 → derecha. Vacío → colocar aquí.',
      ),
      codeLine: 22,
      variables: { operation: 'insert(6)', path: '8 → 3 → right' },
    })

    // 插入 14
    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: makeTree([
          [8, 'normal'],
          [3, 'normal'],
          [10, 'comparing'],
          [1, 'normal'],
          [6, 'normal'],
          [14, 'new'],
        ]),
        treeType: 'bst',
        operation: 'insert(14)',
      },
      description: d(
        locale,
        'insert(14)：14 ≥ 8 → 右移到节点 10，14 ≥ 10 → 继续右移，空位 → 插入此处。',
        'insert(14): 14 ≥ 8 → derecha a 10. 14 ≥ 10 → derecha. Vacío → colocar aquí.',
      ),
      codeLine: 22,
      variables: { operation: 'insert(14)', path: '8 → 10 → right' },
    })

    // 查找值 6
    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: makeTree([
          [8, 'current'],
          [3, 'normal'],
          [10, 'normal'],
          [1, 'normal'],
          [6, 'normal'],
          [14, 'normal'],
        ]),
        treeType: 'bst',
        operation: 'search(6): 从根节点 8 开始',
      },
      description: d(
        locale,
        'search(6)：从根节点 8 开始，6 < 8，向左子树查找...',
        'search(6): Empezar en la raíz (8). 6 < 8, ir a la izquierda...',
      ),
      codeLine: 33,
      variables: { operation: 'search(6)', current: 8, compare: '6 < 8' },
    })

    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: makeTree([
          [8, 'normal'],
          [3, 'current'],
          [10, 'normal'],
          [1, 'normal'],
          [6, 'normal'],
          [14, 'normal'],
        ]),
        treeType: 'bst',
        operation: 'search(6): 到达节点 3',
      },
      description: d(
        locale,
        'search(6)：到达节点 3，6 ≥ 3，向右子树查找...',
        'search(6): En nodo 3. 6 ≥ 3, ir a la derecha...',
      ),
      codeLine: 35,
      variables: { operation: 'search(6)', current: 3, compare: '6 ≥ 3' },
    })

    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: makeTree([
          [8, 'normal'],
          [3, 'normal'],
          [10, 'normal'],
          [1, 'normal'],
          [6, 'found'],
          [14, 'normal'],
        ]),
        treeType: 'bst',
        operation: 'search(6) → 已找到！',
      },
      description: d(
        locale,
        'search(6)：找到目标！仅需 3 次比较（根 → 3 → 6）。平衡树中时间复杂度为 O(log n)。',
        'search(6): ¡Encontrado! Solo 3 comparaciones (raíz → 3 → 6). O(log n) en un árbol balanceado.',
      ),
      codeLine: 34,
      variables: { operation: 'search(6)', found: true, comparisons: 3 },
    })

    return steps
  },
}

// ════════════════════════════════════════════════════════════════
//  堆（最小堆）
// ════════════════════════════════════════════════════════════════

// 根据值和高亮状态生成堆节点数组
function heapNodes(
  values: number[],
  highlights: Record<number, TreeNodeData['state']> = {},
): (TreeNodeData | null)[] {
  return values.map((v, i) => ({
    value: v,
    state: highlights[i] ?? 'normal',
  }))
}

export const heap: Algorithm = {
  id: 'heap',
  name: '堆',
  category: 'Data Structures',
  difficulty: 'intermediate',
  visualization: 'concept',
  code: `class MinHeap {
  constructor() { this.heap = []; }

  insert(value) {
    this.heap.push(value);
    this.bubbleUp(this.heap.length - 1);
  }

  bubbleUp(i) {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (this.heap[parent] <= this.heap[i]) break;
      [this.heap[parent], this.heap[i]] =
        [this.heap[i], this.heap[parent]];
      i = parent;
    }
  }

  extractMin() {
    const min = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.bubbleDown(0);
    }
    return min;
  }

  bubbleDown(i) {
    while (2 * i + 1 < this.heap.length) {
      let smallest = 2 * i + 1;
      const right = smallest + 1;
      if (right < this.heap.length &&
          this.heap[right] < this.heap[smallest])
        smallest = right;
      if (this.heap[i] <= this.heap[smallest]) break;
      [this.heap[i], this.heap[smallest]] =
        [this.heap[smallest], this.heap[i]];
      i = smallest;
    }
  }
}`,
  description: `堆（最小堆）

堆是一种完全二叉树，最小堆中每个父节点的值都小于等于其子节点的值。堆结构通常以数组形式存储。

数组与树的映射关系（0 起始索引）：
  - 节点 i 的父节点索引：Math.floor((i - 1) / 2)
  - 节点 i 的左子节点索引：2 * i + 1
  - 节点 i 的右子节点索引：2 * i + 2

主要操作：
  - insert：末尾插入后上浮调整 — O(log n)
  - extractMin：移除根节点后下沉调整 — O(log n)
  - peek：查看根节点 — O(1)

堆性质通过两个操作维持：
  - bubbleUp（上浮）：节点比父节点小时，与父节点交换
  - bubbleDown（下沉）：节点比子节点大时，与最小的子节点交换

应用场景：
  - 优先队列
  - 堆排序
  - Dijkstra 最短路径算法
  - 查找第 k 大/小的元素`,

  generateSteps(locale = 'en') {
    const steps: Step[] = []

    steps.push({
      concept: { type: 'binaryTree', nodes: [], treeType: 'heap', heapType: 'min' },
      description: d(
        locale,
        '空最小堆，最小元素始终位于堆顶（根节点）。',
        'Un min-heap vacío. El elemento más pequeño siempre está en la raíz.',
      ),
      codeLine: 1,
      variables: { heapType: 'min', size: 0 },
    })

    // 插入 8
    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: heapNodes([8], { 0: 'new' }),
        treeType: 'heap',
        heapType: 'min',
        operation: 'insert(8)',
      },
      description: d(
        locale,
        'insert(8)：第一个元素，成为堆的根节点。',
        'insert(8): Primer elemento, se convierte en la raíz.',
      ),
      codeLine: 4,
      variables: { operation: 'insert(8)', heap: '[8]' },
    })

    // 插入 5
    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: heapNodes([8, 5], { 1: 'new', 0: 'comparing' }),
        treeType: 'heap',
        heapType: 'min',
        operation: 'insert(5): 是否需要上浮？',
      },
      description: d(
        locale,
        'insert(5)：添加到末尾，5 < 父节点 8 → 需要上浮调整！',
        'insert(5): Añadido al final. 5 < 8 (padre) → ¡debe subir!',
      ),
      codeLine: 11,
      variables: { operation: 'insert(5)', child: 5, parent: 8, swap: true },
    })

    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: heapNodes([5, 8], { 0: 'placed', 1: 'normal' }),
        treeType: 'heap',
        heapType: 'min',
        operation: 'insert(5): 交换完成',
      },
      description: d(
        locale,
        '交换完成！5 成为新的根节点，堆性质恢复。',
        '¡Intercambiado! 5 es ahora la raíz. Propiedad del heap restaurada.',
      ),
      codeLine: 13,
      variables: { heap: '[5, 8]' },
    })

    // 插入 10
    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: heapNodes([5, 8, 10], { 2: 'new' }),
        treeType: 'heap',
        heapType: 'min',
        operation: 'insert(10)',
      },
      description: d(
        locale,
        'insert(10)：添加到末尾，10 ≥ 父节点 5 → 无需上浮。',
        'insert(10): Añadido al final. 10 ≥ 5 (padre) → no necesita subir.',
      ),
      codeLine: 5,
      variables: { operation: 'insert(10)', heap: '[5, 8, 10]' },
    })

    // 插入 1 — 一直上浮到根节点
    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: heapNodes([5, 8, 10, 1], { 3: 'new', 1: 'comparing' }),
        treeType: 'heap',
        heapType: 'min',
        operation: 'insert(1): 开始上浮...',
      },
      description: d(
        locale,
        'insert(1)：添加到末尾，1 < 父节点 8 → 执行上浮！',
        'insert(1): Añadido al final. 1 < 8 (padre) → ¡subir!',
      ),
      codeLine: 11,
      variables: { operation: 'insert(1)', child: 1, parent: 8, swap: true },
    })

    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: heapNodes([5, 1, 10, 8], { 1: 'current', 0: 'comparing' }),
        treeType: 'heap',
        heapType: 'min',
        operation: 'insert(1): 继续上浮...',
      },
      description: d(
        locale,
        '1 与 8 交换完成，现在 1 < 父节点 5 → 继续向上浮动！',
        'Intercambiados 1 y 8. Ahora 1 < 5 (padre) → ¡seguir subiendo!',
      ),
      codeLine: 13,
      variables: { child: 1, parent: 5, swap: true },
    })

    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: heapNodes([1, 5, 10, 8], { 0: 'placed' }),
        treeType: 'heap',
        heapType: 'min',
        operation: 'insert(1): 完成',
      },
      description: d(
        locale,
        '1 与 5 交换完成，1 成为根节点——也就是当前最小值，堆性质恢复。',
        'Intercambiados 1 y 5. Ahora 1 es la raíz — ¡el mínimo! Propiedad del heap restaurada.',
      ),
      codeLine: 13,
      variables: { heap: '[1, 5, 10, 8]' },
    })

    // 插入 7
    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: heapNodes([1, 5, 10, 8, 7], { 4: 'new' }),
        treeType: 'heap',
        heapType: 'min',
        operation: 'insert(7)',
      },
      description: d(
        locale,
        'insert(7)：添加到末尾，7 ≥ 父节点 5 → 保持原位即可。',
        'insert(7): Añadido al final. 7 ≥ 5 (padre) → se queda en su sitio.',
      ),
      codeLine: 5,
      variables: { heap: '[1, 5, 10, 8, 7]' },
    })

    // 取出最小值
    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: heapNodes([7, 5, 10, 8], { 0: 'current', 1: 'comparing', 2: 'comparing' }),
        treeType: 'heap',
        heapType: 'min',
        operation: 'extractMin(): 移除 1，开始下沉...',
      },
      description: d(
        locale,
        'extractMin()：移除根节点 1，将最后一个元素 7 移到根节点位置，开始下沉调整，与子节点比较。',
        'extractMin(): Eliminar raíz (1), mover último (7) a la raíz. Ahora descender — comparar con hijos.',
      ),
      codeLine: 29,
      variables: { extracted: 1, 'root now': 7, leftChild: 5, rightChild: 10 },
    })

    steps.push({
      concept: {
        type: 'binaryTree',
        nodes: heapNodes([5, 7, 10, 8], { 0: 'placed', 1: 'placed' }),
        treeType: 'heap',
        heapType: 'min',
        operation: 'extractMin(): 完成',
      },
      description: d(
        locale,
        '7 与最小的子节点 5 交换，堆性质恢复！新的最小值为 5。',
        'Intercambiados 7 y 5 (hijo más pequeño). ¡Propiedad del heap restaurada! Nuevo mínimo es 5.',
      ),
      codeLine: 37,
      variables: { heap: '[5, 7, 10, 8]', min: 5 },
    })

    return steps
  },
}
