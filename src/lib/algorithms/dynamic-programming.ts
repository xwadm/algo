import type { Algorithm, Step, HighlightType } from '@lib/types'
import { d } from '@lib/algorithms/shared'

// ============================================================
// 斐波那契 DP
// ============================================================
const fibonacciDp: Algorithm = {
  id: 'fibonacci-dp',
  name: '斐波那契 DP',
  category: 'Dynamic Programming',
  difficulty: 'intermediate',
  visualization: 'array',
  code: `function fibonacci(n) {
  const dp = new Array(n + 1).fill(0);
  dp[1] = 1;

  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }

  return dp;
}`,
  description: `斐波那契 DP（自底向上制表法）

斐波那契数列是动态规划最经典的例子之一。每个数都是前两个数之和：F(0)=0, F(1)=1, F(n) = F(n-1) + F(n-2)。

工作原理（自底向上制表法）：
1. 创建一个大小为 n+1 的数组 dp，初始化 dp[0]=0, dp[1]=1
2. 对每个 i 从 2 到 n，计算 dp[i] = dp[i-1] + dp[i-2]
3. 每个子问题只解决一次并存储

时间复杂度：O(n)
空间复杂度：O(n)

这种方法通过存储之前计算的值，避免了朴素递归的指数级时间，展示了 DP 的核心原则：先解决较小的子问题，再逐步构建出最终答案。`,

  generateSteps(locale = 'en') {
    const n = 10
    const arr = [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    const steps: Step[] = []
    const sorted: number[] = [0, 1]

    steps.push({
      array: [...arr],
      highlights: { 0: 'sorted', 1: 'sorted' },
      sorted: [0, 1],
      description: d(
        locale,
        '初始数组：dp[0]=0, dp[1]=1。使用 dp[i] = dp[i-1] + dp[i-2] 填充剩余项。',
        'Arreglo inicial: dp[0]=0, dp[1]=1. Rellenar usando dp[i] = dp[i-1] + dp[i-2].',
      ),
      codeLine: 1,
      variables: { n, 'dp[0]': 0, 'dp[1]': 1 },
    })

    for (let i = 2; i <= n; i++) {
      steps.push({
        array: [...arr],
        highlights: { [i - 1]: 'comparing', [i - 2]: 'comparing', [i]: 'current' },
        sorted: [...sorted],
        description: d(
          locale,
          `计算 dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${arr[i - 1]} + ${arr[i - 2]}`,
          `Calculando dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${arr[i - 1]} + ${arr[i - 2]}`,
        ),
        codeLine: 5,
        variables: { i, 'dp[i-1]': arr[i - 1], 'dp[i-2]': arr[i - 2] },
      })

      arr[i] = arr[i - 1] + arr[i - 2]
      sorted.push(i)

      steps.push({
        array: [...arr],
        highlights: { [i]: 'sorted' },
        sorted: [...sorted],
        description: d(locale, `dp[${i}] = ${arr[i]}`, `dp[${i}] = ${arr[i]}`),
        codeLine: 5,
        variables: { i, 'dp[i]': arr[i] },
      })
    }

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: Array.from({ length: n + 1 }, (_, i) => i),
      description: d(
        locale,
        `斐波那契序列完成！F(${n}) = ${arr[n]}`,
        `¡Secuencia de Fibonacci completa! F(${n}) = ${arr[n]}`,
      ),
      codeLine: 8,
      variables: { n, 'F(n)': arr[n], dp: `[${arr.join(', ')}]` },
    })

    return steps
  },
}

// ============================================================
// 0/1 背包问题
// ============================================================
const knapsack: Algorithm = {
  id: 'knapsack',
  name: '0/1 背包问题',
  category: 'Dynamic Programming',
  difficulty: 'advanced',
  visualization: 'matrix',
  code: `function knapsack(weights, values, capacity) {
  const n = weights.length;
  const dp = Array(n + 1).fill(null)
    .map(() => Array(capacity + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= capacity; w++) {
      if (weights[i - 1] <= w) {
        dp[i][w] = Math.max(
          dp[i - 1][w],
          dp[i - 1][w - weights[i - 1]] + values[i - 1]
        );
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  return dp[n][capacity];
}`,
  description: `0/1 背包问题

0/1 背包问题：给定带有重量和价值的物品，以及一个具有重量容量的背包，求能携带的最大价值。每个物品要么被选（1）要么不选（0）。

工作原理：
1. 创建一张 DP 表，大小为 (n+1) 行 × (capacity+1) 列
2. dp[i][w] 表示使用前 i 件物品在容量为 w 时能获得的最大价值
3. 对于每件物品，要么跳过它 (dp[i-1][w])，要么选取它 (dp[i-1][w-weight] + value)
4. 选择两者中的最大值

物品：weights=[2, 3, 4, 5], values=[3, 4, 5, 6], 容量=8

时间复杂度：O(n × W)，其中 n = 物品数量, W = 容量
空间复杂度：O(n × W)

经典的动态规划优化问题，用于资源分配、预算规划和货物装载等场景。`,

  generateSteps(locale = 'en') {
    const weights = [2, 3, 4, 5]
    const values = [3, 4, 5, 6]
    const capacity = 8
    const n = weights.length
    const dp: number[][] = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0))
    const steps: Step[] = []

    steps.push({
      matrix: {
        rows: n + 1,
        cols: capacity + 1,
        values: dp.map((r) => [...r]),
        highlights: {},
      },
      description: d(
        locale,
        'DP 表已初始化为 0。行 = 物品 (0..4)，列 = 容量 (0..8)。',
        'Tabla DP inicializada en 0. Filas = artículos (0..4), Columnas = capacidad (0..8).',
      ),
      codeLine: 1,
      variables: { weights: '[2,3,4,5]', values: '[3,4,5,6]', capacity },
    })

    for (let i = 1; i <= n; i++) {
      for (let w = 0; w <= capacity; w++) {
        const h: Record<string, HighlightType> = {}
        h[`${i},${w}`] = 'current'

        if (weights[i - 1] <= w) {
          const skip = dp[i - 1][w]
          const take = dp[i - 1][w - weights[i - 1]] + values[i - 1]
          h[`${i - 1},${w}`] = 'comparing'
          h[`${i - 1},${w - weights[i - 1]}`] = 'comparing'
          dp[i][w] = Math.max(skip, take)

          steps.push({
            matrix: {
              rows: n + 1,
              cols: capacity + 1,
              values: dp.map((r) => [...r]),
              highlights: h,
            },
            description: d(
              locale,
              `物品 ${i} (重量=${weights[i - 1]}, 价值=${values[i - 1]}), 容量=${w}: 最大值(跳过=${skip}, 选取=${take}) = ${dp[i][w]}`,
              `Artículo ${i} (p=${weights[i - 1]}, v=${values[i - 1]}), cap=${w}: max(omitir=${skip}, tomar=${take}) = ${dp[i][w]}`,
            ),
            codeLine: 9,
            variables: { i, w, skip, take, 'dp[i][w]': dp[i][w] },
          })
        } else {
          dp[i][w] = dp[i - 1][w]
          h[`${i - 1},${w}`] = 'comparing'

          steps.push({
            matrix: {
              rows: n + 1,
              cols: capacity + 1,
              values: dp.map((r) => [...r]),
              highlights: h,
            },
            description: d(
              locale,
              `物品 ${i} (重量=${weights[i - 1]}) 对于容量 ${w} 太重。dp[${i}][${w}] = ${dp[i][w]}`,
              `Artículo ${i} (p=${weights[i - 1]}) muy pesado para cap=${w}. dp[${i}][${w}] = ${dp[i][w]}`,
            ),
            codeLine: 14,
            variables: { i, w, weight: weights[i - 1], 'dp[i][w]': dp[i][w] },
          })
        }
      }
    }

    const finalH: Record<string, HighlightType> = {}
    finalH[`${n},${capacity}`] = 'found'
    steps.push({
      matrix: {
        rows: n + 1,
        cols: capacity + 1,
        values: dp.map((r) => [...r]),
        highlights: finalH,
      },
      description: d(
        locale,
        `背包问题完成！最大价值：${dp[n][capacity]}`,
        `¡Mochila completada! Valor máximo: ${dp[n][capacity]}`,
      ),
      codeLine: 20,
      variables: { max_value: dp[n][capacity] },
    })

    return steps
  },
}

// ============================================================
// 最长公共子序列（LCS）
// ============================================================
const lcs: Algorithm = {
  id: 'lcs',
  name: '最长公共子序列',
  category: 'Dynamic Programming',
  difficulty: 'advanced',
  visualization: 'matrix',
  code: `function lcs(str1, str2) {
  const m = str1.length;
  const n = str2.length;
  const dp = Array(m + 1).fill(null)
    .map(() => Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  return dp[m][n];
}`,
  description: `最长公共子序列（LCS）

LCS 问题寻找两个序列的最长公共子序列。子序列不必连续，但需保持相同的相对顺序。

工作原理：
1. 创建 DP 表 (m+1) × (n+1)，其中 m, n 为字符串长度
2. 若字符匹配：dp[i][j] = dp[i-1][j-1] + 1
3. 若不匹配：dp[i][j] = max(dp[i-1][j], dp[i][j-1])
4. 答案在 dp[m][n] 中

字符串："ABCB" 和 "BDCB"

时间复杂度：O(m × n)
空间复杂度：O(m × n)

用于差异比较工具、DNA 序列比对、版本控制系统和拼写检查等。`,

  generateSteps(locale = 'en') {
    const str1 = 'ABCB'
    const str2 = 'BDCB'
    const m = str1.length
    const n = str2.length
    const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
    const steps: Step[] = []

    steps.push({
      matrix: {
        rows: m + 1,
        cols: n + 1,
        values: dp.map((r) => [...r]),
        highlights: {},
      },
      description: d(
        locale,
        `DP 表已初始化。比较 "${str1}"（行）与 "${str2}"（列）。`,
        `Tabla DP inicializada. Comparando "${str1}" (filas) con "${str2}" (columnas).`,
      ),
      codeLine: 1,
      variables: { str1, str2, m, n },
    })

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const h: Record<string, HighlightType> = {}
        h[`${i},${j}`] = 'current'

        if (str1[i - 1] === str2[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1] + 1
          h[`${i - 1},${j - 1}`] = 'comparing'

          steps.push({
            matrix: {
              rows: m + 1,
              cols: n + 1,
              values: dp.map((r) => [...r]),
              highlights: { ...h, [`${i},${j}`]: 'found' },
            },
            description: d(
              locale,
              `'${str1[i - 1]}' = '${str2[j - 1]}' — 匹配！dp[${i}][${j}] = dp[${i - 1}][${j - 1}] + 1 = ${dp[i][j]}`,
              `'${str1[i - 1]}' = '${str2[j - 1]}' — ¡Coincidencia! dp[${i}][${j}] = dp[${i - 1}][${j - 1}] + 1 = ${dp[i][j]}`,
            ),
            codeLine: 10,
            variables: { i, j, char1: str1[i - 1], char2: str2[j - 1], 'dp[i][j]': dp[i][j] },
          })
        } else {
          dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
          h[`${i - 1},${j}`] = 'comparing'
          h[`${i},${j - 1}`] = 'comparing'

          steps.push({
            matrix: {
              rows: m + 1,
              cols: n + 1,
              values: dp.map((r) => [...r]),
              highlights: h,
            },
            description: d(
              locale,
              `'${str1[i - 1]}' ≠ '${str2[j - 1]}' — dp[${i}][${j}] = max(${dp[i - 1][j]}, ${dp[i][j - 1]}) = ${dp[i][j]}`,
              `'${str1[i - 1]}' ≠ '${str2[j - 1]}' — dp[${i}][${j}] = max(${dp[i - 1][j]}, ${dp[i][j - 1]}) = ${dp[i][j]}`,
            ),
            codeLine: 12,
            variables: { i, j, char1: str1[i - 1], char2: str2[j - 1], 'dp[i][j]': dp[i][j] },
          })
        }
      }
    }

    const finalH: Record<string, HighlightType> = {}
    finalH[`${m},${n}`] = 'found'
    steps.push({
      matrix: {
        rows: m + 1,
        cols: n + 1,
        values: dp.map((r) => [...r]),
        highlights: finalH,
      },
      description: d(
        locale,
        `LCS 完成！最长公共子序列长度：${dp[m][n]}`,
        `¡LCS completado! Longitud de la subsecuencia común más larga: ${dp[m][n]}`,
      ),
      codeLine: 18,
      variables: { LCS_length: dp[m][n] },
    })

    return steps
  },
}

export { fibonacciDp, knapsack, lcs }
