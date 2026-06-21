import type { Algorithm, Step, HighlightType } from '@lib/types'
import { d } from '@lib/algorithms/shared'

const binarySearch: Algorithm = {
  id: 'binary-search',
  name: '二分查找',
  category: 'Searching',
  difficulty: 'easy',
  visualization: 'array',
  code: `function binarySearch(array, target) {
  let low = 0;
  let high = array.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    if (array[mid] === target) {
      return mid; // 找到了！
    } else if (array[mid] < target) {
      low = mid + 1; // 搜索右半部分
    } else {
      high = mid - 1; // 搜索左半部分
    }
  }

  return -1; // 未找到
}`,
  description: `二分查找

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

  generateSteps(locale = 'en') {
    const arr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
    const target = 23
    const steps: Step[] = []

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: Array.from({ length: arr.length }, (_, i) => i),
      description: d(
        locale,
        `有序数组。正在搜索目标：${target}`,
        `Arreglo ordenado. Buscando objetivo: ${target}`,
      ),
      codeLine: 1,
      variables: { target, low: 0, high: arr.length - 1 },
    })

    let low = 0
    let high = arr.length - 1

    while (low <= high) {
      const mid = Math.floor((low + high) / 2)
      const rangeH: Record<number, HighlightType> = {}

      for (let i = low; i <= high; i++) rangeH[i] = 'searching'
      rangeH[mid] = 'current'

      steps.push({
        array: [...arr],
        highlights: rangeH,
        sorted: [],
        description: d(
          locale,
          `搜索范围 [${low}..${high}]，检查中间索引 ${mid}：值 ${arr[mid]}`,
          `Rango de búsqueda [${low}..${high}], verificando índice medio ${mid}: valor ${arr[mid]}`,
        ),
        codeLine: 6,
        variables: { low, high, mid, target, 'array[mid]': arr[mid] },
      })

      if (arr[mid] === target) {
        steps.push({
          array: [...arr],
          highlights: { [mid]: 'found' },
          sorted: [],
          description: d(
            locale,
            `在索引 ${mid} 找到 ${target}！`,
            `¡${target} encontrado en índice ${mid}!`,
          ),
          codeLine: 8,
          variables: { low, high, mid, target, 'array[mid]': arr[mid], result: mid },
        })
        return steps
      } else if (arr[mid] < target) {
        steps.push({
          array: [...arr],
          highlights: { [mid]: 'comparing' },
          sorted: [],
          description: d(
            locale,
            `${arr[mid]} < ${target}，搜索右半部分`,
            `${arr[mid]} < ${target}, buscando en mitad derecha`,
          ),
          codeLine: 10,
          variables: { low: mid + 1, high, mid, target, 'array[mid]': arr[mid] },
        })
        low = mid + 1
      } else {
        steps.push({
          array: [...arr],
          highlights: { [mid]: 'comparing' },
          sorted: [],
          description: d(
            locale,
            `${arr[mid]} > ${target}，搜索左半部分`,
            `${arr[mid]} > ${target}, buscando en mitad izquierda`,
          ),
          codeLine: 12,
          variables: { low, high: mid - 1, mid, target, 'array[mid]': arr[mid] },
        })
        high = mid - 1
      }
    }

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(
        locale,
        `目标 ${target} 不在数组中。`,
        `Objetivo ${target} no encontrado en el arreglo.`,
      ),
      codeLine: 16,
      variables: { low, high, target, result: -1 },
    })

    return steps
  },
}

// ============================================================
// 线性搜索
// ============================================================
const linearSearch: Algorithm = {
  id: 'linear-search',
  name: '线性搜索',
  category: 'Searching',
  difficulty: 'easy',
  visualization: 'array',
  code: `function linearSearch(array, target) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === target) {
      return i; // 找到了！
    }
  }

  return -1; // 未找到
}`,
  description: `线性搜索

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

  generateSteps(locale = 'en') {
    const arr = [14, 33, 27, 10, 35, 19, 42, 44]
    const target = 35
    const steps: Step[] = []

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(
        locale,
        `未排序数组。正在搜索目标：${target}`,
        `Arreglo sin ordenar. Buscando objetivo: ${target}`,
      ),
      codeLine: 1,
      variables: { target, 'array.length': arr.length },
    })

    for (let i = 0; i < arr.length; i++) {
      steps.push({
        array: [...arr],
        highlights: { [i]: 'current' },
        sorted: [],
        description: d(
          locale,
          `检查索引 ${i}：${arr[i]} ${arr[i] === target ? '=' : '≠'} ${target}`,
          `Verificando índice ${i}: ${arr[i]} ${arr[i] === target ? '=' : '≠'} ${target}`,
        ),
        codeLine: 2,
        variables: { i, target, 'array[i]': arr[i] },
      })

      if (arr[i] === target) {
        steps.push({
          array: [...arr],
          highlights: { [i]: 'found' },
          sorted: [],
          description: d(
            locale,
            `在索引 ${i} 找到 ${target}！`,
            `¡${target} encontrado en índice ${i}!`,
          ),
          codeLine: 3,
          variables: { i, target, 'array[i]': arr[i], result: i },
        })
        return steps
      }
    }

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(locale, `目标 ${target} 未找到。`, `Objetivo ${target} no encontrado.`),
      codeLine: 7,
      variables: { target, result: -1 },
    })

    return steps
  },
}

// ============================================================
// 跳跃搜索
// ============================================================
const jumpSearch: Algorithm = {
  id: 'jump-search',
  name: '跳跃搜索',
  category: 'Searching',
  difficulty: 'intermediate',
  visualization: 'array',
  code: `function jumpSearch(array, target) {
  const n = array.length;
  const jump = Math.floor(Math.sqrt(n));
  let prev = 0;
  let curr = jump;

  // 以 √n 大小的块进行跳跃
  while (curr < n && array[curr] <= target) {
    prev = curr;
    curr += jump;
  }

  // 在目标块中进行线性搜索
  for (let i = prev; i < Math.min(curr, n); i++) {
    if (array[i] === target) {
      return i; // 找到了！
    }
  }

  return -1; // 未找到
}`,
  description: `跳跃搜索

跳跃搜索是一种用于已排序数组的搜索算法。它以固定大小的块（√n）向前跳跃，然后在确定的块内执行线性搜索。

前提条件：数组必须已排序。

工作原理：
1. 将块大小计算为 √n
2. 按块在数组中跳跃，直到找到可能包含目标的块
3. 确定正确的块后，在其中执行线性搜索
4. 如果找到则返回索引，否则返回 -1

时间复杂度：
  最好：O(1) —— 目标在第一个位置
  平均：O(√n)
  最差：O(√n)

空间复杂度：O(1)

属性：
  - 仅适用于已排序数组
  - 优于线性搜索，但不如二分查找
  - 最优块大小为 √n

跳跃搜索适用于回退成本高昂的情况（例如磁带驱动器）。它在线性搜索和二分查找之间提供了一个良好的折衷方案。`,

  generateSteps(locale = 'en') {
    const arr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
    const target = 38
    const steps: Step[] = []
    const n = arr.length
    const jump = Math.floor(Math.sqrt(n))

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: Array.from({ length: n }, (_, i) => i),
      description: d(
        locale,
        `已排序数组。正在搜索目标：${target}。跳跃步长：√${n} = ${jump}`,
        `Arreglo ordenado. Buscando objetivo: ${target}. Tamaño de salto: √${n} = ${jump}`,
      ),
      codeLine: 1,
      variables: { target, n, jump },
    })

    let prev = 0
    let curr = jump

    // 跳跃阶段
    while (curr < n && arr[curr] <= target) {
      const blockH: Record<number, HighlightType> = {}
      for (let i = prev; i <= curr; i++) blockH[i] = 'searching'
      blockH[curr] = 'current'

      steps.push({
        array: [...arr],
        highlights: blockH,
        sorted: [],
        description: d(
          locale,
          `跳跃：arr[${curr}] = ${arr[curr]} ≤ ${target}。跳至下一块。`,
          `Saltando: arr[${curr}] = ${arr[curr]} ≤ ${target}. Saltar al siguiente bloque.`,
        ),
        codeLine: 8,
        variables: { prev, curr, jump, 'arr[curr]': arr[curr], target },
      })

      prev = curr
      curr += jump
    }

    // 显示将要搜索的块
    const endIdx = Math.min(curr, n) - 1
    const searchBlockH: Record<number, HighlightType> = {}
    for (let i = prev; i <= endIdx; i++) searchBlockH[i] = 'searching'

    steps.push({
      array: [...arr],
      highlights: searchBlockH,
      sorted: [],
      description: d(
        locale,
        `目标必然在块 [${prev}..${endIdx}] 中。开始线性搜索。`,
        `El objetivo debe estar en el bloque [${prev}..${endIdx}]. Iniciando búsqueda lineal.`,
      ),
      codeLine: 12,
      variables: { prev, end: Math.min(curr, n), target },
    })

    // 线性搜索阶段
    for (let i = prev; i < Math.min(curr, n); i++) {
      steps.push({
        array: [...arr],
        highlights: { [i]: 'current' },
        sorted: [],
        description: d(
          locale,
          `检查索引 ${i}：${arr[i]} ${arr[i] === target ? '=' : '≠'} ${target}`,
          `Verificando índice ${i}: ${arr[i]} ${arr[i] === target ? '=' : '≠'} ${target}`,
        ),
        codeLine: 13,
        variables: { i, 'arr[i]': arr[i], target },
      })

      if (arr[i] === target) {
        steps.push({
          array: [...arr],
          highlights: { [i]: 'found' },
          sorted: [],
          description: d(
            locale,
            `在索引 ${i} 找到 ${target}！`,
            `¡${target} encontrado en índice ${i}!`,
          ),
          codeLine: 14,
          variables: { i, target, result: i },
        })
        return steps
      }
    }

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(locale, `目标 ${target} 未找到。`, `Objetivo ${target} no encontrado.`),
      codeLine: 19,
      variables: { target, result: -1 },
    })

    return steps
  },
}

// ============================================================
// 插值搜索
// ============================================================
const interpolationSearch: Algorithm = {
  id: 'interpolation-search',
  name: '插值搜索',
  category: 'Searching',
  difficulty: 'intermediate',
  visualization: 'array',
  code: `function interpolationSearch(array, target) {
  let low = 0;
  let high = array.length - 1;

  while (low <= high && target >= array[low] && target <= array[high]) {
    // 使用插值公式估算位置
    const pos = low + Math.floor(
      ((target - array[low]) * (high - low)) /
      (array[high] - array[low])
    );

    if (array[pos] === target) {
      return pos; // 找到了！
    } else if (array[pos] < target) {
      low = pos + 1;
    } else {
      high = pos - 1;
    }
  }

  return -1; // 未找到
}`,
  description: `插值搜索

插值搜索是二分查找的一种改进变体，适用于均匀分布的有序数组。它不是始终检查中间位置，而是根据目标值相对于范围的大小来估算目标的位置。

前提条件：数组必须已排序。在均匀分布的数据上性能最佳。

工作原理：
1. 使用插值公式估算位置：
   pos = low + ((target - arr[low]) × (high - low)) / (arr[high] - arr[low])
2. 如果 pos 处的元素匹配目标，则返回
3. 如果元素小于目标，搜索右部分
4. 如果大于，搜索左部分
5. 重复直到找到或搜索空间耗尽

时间复杂度：
  最好：O(1)
  平均：O(log log n) —— 适用于均匀分布的数据
  最差：O(n) —— 非均匀分布时

空间复杂度：O(1)

插值搜索在大型、均匀分布的数据集上表现出色。对于非均匀数据，二分查找可能更可靠。`,

  generateSteps(locale = 'en') {
    const arr = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
    const target = 70
    const steps: Step[] = []
    const n = arr.length

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: Array.from({ length: n }, (_, i) => i),
      description: d(
        locale,
        `均匀分布的有序数组。正在搜索目标：${target}`,
        `Arreglo ordenado uniformemente distribuido. Buscando objetivo: ${target}`,
      ),
      codeLine: 1,
      variables: { target, low: 0, high: n - 1 },
    })

    let low = 0
    let high = n - 1

    while (low <= high && target >= arr[low] && target <= arr[high]) {
      const pos = low + Math.floor(((target - arr[low]) * (high - low)) / (arr[high] - arr[low]))

      const rangeH: Record<number, HighlightType> = {}
      for (let i = low; i <= high; i++) rangeH[i] = 'searching'
      rangeH[pos] = 'current'

      steps.push({
        array: [...arr],
        highlights: rangeH,
        sorted: [],
        description: d(
          locale,
          `范围 [${low}..${high}]。估算位置：${pos}（值 ${arr[pos]}）`,
          `Rango [${low}..${high}]. Posición estimada: ${pos} (valor ${arr[pos]})`,
        ),
        codeLine: 7,
        variables: { low, high, pos, target, 'arr[pos]': arr[pos] },
      })

      if (arr[pos] === target) {
        steps.push({
          array: [...arr],
          highlights: { [pos]: 'found' },
          sorted: [],
          description: d(
            locale,
            `在索引 ${pos} 找到 ${target}！`,
            `¡${target} encontrado en índice ${pos}!`,
          ),
          codeLine: 12,
          variables: { low, high, pos, target, result: pos },
        })
        return steps
      } else if (arr[pos] < target) {
        steps.push({
          array: [...arr],
          highlights: { [pos]: 'comparing' },
          sorted: [],
          description: d(
            locale,
            `${arr[pos]} < ${target}，缩小至右侧部分`,
            `${arr[pos]} < ${target}, acotando a la porción derecha`,
          ),
          codeLine: 14,
          variables: { low: pos + 1, high, pos, target },
        })
        low = pos + 1
      } else {
        steps.push({
          array: [...arr],
          highlights: { [pos]: 'comparing' },
          sorted: [],
          description: d(
            locale,
            `${arr[pos]} > ${target}，缩小至左侧部分`,
            `${arr[pos]} > ${target}, acotando a la porción izquierda`,
          ),
          codeLine: 16,
          variables: { low, high: pos - 1, pos, target },
        })
        high = pos - 1
      }
    }

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(locale, `目标 ${target} 未找到。`, `Objetivo ${target} no encontrado.`),
      codeLine: 21,
      variables: { target, result: -1 },
    })

    return steps
  },
}

export { binarySearch, linearSearch, jumpSearch, interpolationSearch }
