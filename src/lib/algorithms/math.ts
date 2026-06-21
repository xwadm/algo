import type { Algorithm, Step, HighlightType } from '@lib/types'
import { d } from '@lib/algorithms/shared'

const sieveOfEratosthenes: Algorithm = {
  id: 'sieve-of-eratosthenes',
  name: '埃拉托斯特尼筛法',
  category: 'Math',
  difficulty: 'intermediate',
  visualization: 'matrix',
  code: `function sieveOfEratosthenes(n) {
  const isPrime = new Array(n + 1).fill(true);
  isPrime[0] = isPrime[1] = false;

  for (let i = 2; i * i <= n; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= n; j += i) {
        isPrime[j] = false;
      }
    }
  }

  return isPrime
    .map((p, i) => p ? i : null)
    .filter(x => x !== null);
}

sieveOfEratosthenes(30);`,
  description: `埃拉托斯特尼筛法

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

特性：
  - 确定性算法，无随机性
  - 当 n 适合内存时对缓存友好
  - 是数论和密码学预处理的基础`,

  generateSteps(locale = 'en') {
    const N = 30
    const COLS = 6
    const ROWS = Math.ceil(N / COLS)

    const values: (number | string)[][] = Array.from({ length: ROWS }, (_, r) =>
      Array.from({ length: COLS }, (_, c) => r * COLS + c + 1),
    )

    const cellOf = (v: number): [number, number] => [Math.floor((v - 1) / COLS), (v - 1) % COLS]

    const steps: Step[] = []
    const composite = new Set<number>()

    const buildHighlights = (
      currentPrime: number | null,
      currentMultiple: number | null,
    ): Record<string, HighlightType> => {
      const h: Record<string, HighlightType> = {}
      h['0,0'] = 'sorted'
      for (const c of composite) {
        const [r, col] = cellOf(c)
        h[`${r},${col}`] = 'placed'
      }
      if (currentPrime != null) {
        const [r, col] = cellOf(currentPrime)
        h[`${r},${col}`] = 'current'
      }
      if (currentMultiple != null) {
        const [r, col] = cellOf(currentMultiple)
        h[`${r},${col}`] = 'checking'
      }
      return h
    }

    steps.push({
      matrix: {
        rows: ROWS,
        cols: COLS,
        values,
        highlights: buildHighlights(null, null),
      },
      description: d(
        locale,
        `初始化：假设从 2 到 ${N} 的每个数都是素数。1 根据定义被排除。`,
        `Inicializar: asumimos que todo número de 2 a ${N} es primo. 1 se excluye por definición.`,
      ),
      codeLine: 2,
      variables: { n: N, primes: 0 },
    })

    const limit = Math.floor(Math.sqrt(N))
    for (let i = 2; i <= limit; i++) {
      if (composite.has(i)) continue

      steps.push({
        matrix: {
          rows: ROWS,
          cols: COLS,
          values,
          highlights: buildHighlights(i, null),
        },
        description: d(
          locale,
          `${i} 仍标记为素数。从 ${i}² = ${i * i} 开始划掉它的倍数。`,
          `${i} sigue marcado como primo. Tachar sus múltiplos empezando en ${i}² = ${i * i}.`,
        ),
        codeLine: 5,
        variables: { i, 'i*i': i * i },
      })

      for (let j = i * i; j <= N; j += i) {
        steps.push({
          matrix: {
            rows: ROWS,
            cols: COLS,
            values,
            highlights: buildHighlights(i, j),
          },
          description: d(
            locale,
            `将 ${j} 标记为合数（${i} 的倍数）。`,
            `Marcar ${j} como compuesto (múltiplo de ${i}).`,
          ),
          codeLine: 7,
          variables: { i, j },
        })
        composite.add(j)
      }
    }

    const primes: number[] = []
    for (let k = 2; k <= N; k++) if (!composite.has(k)) primes.push(k)

    const finalHighlights: Record<string, HighlightType> = { '0,0': 'sorted' }
    for (let k = 2; k <= N; k++) {
      const [r, col] = cellOf(k)
      finalHighlights[`${r},${col}`] = composite.has(k) ? 'placed' : 'pivot'
    }

    steps.push({
      matrix: {
        rows: ROWS,
        cols: COLS,
        values,
        highlights: finalHighlights,
      },
      description: d(
        locale,
        `完成。≤ ${N} 的素数：${primes.join(', ')}（${primes.length} 个素数）。`,
        `Listo. Primos ≤ ${N}: ${primes.join(', ')} (${primes.length} primos).`,
      ),
      codeLine: 12,
      variables: { count: primes.length, primes: primes.join(',') },
      consoleOutput: [`[${primes.join(', ')}]`],
    })

    return steps
  },
}

export { sieveOfEratosthenes }
