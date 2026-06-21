import type { Algorithm, Step, HighlightType } from '@lib/types'
import { d } from '@lib/algorithms/shared'

// ============================================================
// 汉诺塔
// ============================================================
const towerOfHanoi: Algorithm = {
  id: 'tower-of-hanoi',
  name: '汉诺塔',
  category: 'Divide and Conquer',
  difficulty: 'intermediate',
  visualization: 'matrix',
  code: `function hanoi(n, source, target, auxiliary) {
  if (n === 0) return;

  // 将 n-1 个盘子从源柱移动到辅助柱
  hanoi(n - 1, source, auxiliary, target);

  // 将最大的盘子移动到目标柱
  console.log(\`将盘子 \${n} 从 \${source} 移动到 \${target}\`);

  // 将 n-1 个盘子从辅助柱移动到目标柱
  hanoi(n - 1, auxiliary, target, source);
}

hanoi(3, 'A', 'C', 'B');`,
  description: `汉诺塔

汉诺塔是一个经典的分治问题。借助一个辅助柱，将一叠盘子从源柱移动到目标柱，遵循以下规则：
1. 一次只能移动一个盘子
2. 只能移动一叠盘子最上面的那个
3. 大盘子不能放在小盘子上面

工作原理（递归）：
1. 将 n-1 个盘子从源柱移动到辅助柱（以目标柱作为辅助）
2. 将最大的盘子从源柱移动到目标柱
3. 将 n-1 个盘子从辅助柱移动到目标柱（以源柱作为辅助）

此可视化使用 3 个盘子和 3 根柱子。

时间复杂度：O(2^n) —— 需要 2^n - 1 步
空间复杂度：O(n) —— 递归调用栈

n 个盘子所需的最少步数是 2^n - 1。对于 3 个盘子，就是 7 步。`,

  generateSteps(locale = 'en') {
    const numDisks = 3
    const pegs: number[][] = [[3, 2, 1], [], []]
    const steps: Step[] = []

    function pegsToMatrix(): (number | string)[][] {
      const matrix: (number | string)[][] = Array.from({ length: numDisks }, () => Array(3).fill(0))
      for (let p = 0; p < 3; p++) {
        for (let d = 0; d < pegs[p].length; d++) {
          matrix[numDisks - 1 - d][p] = pegs[p][d]
        }
      }
      return matrix
    }

    function getAllHighlights(): Record<string, HighlightType> {
      const h: Record<string, HighlightType> = {}
      for (let p = 0; p < 3; p++) {
        for (let d = 0; d < pegs[p].length; d++) {
          h[`${numDisks - 1 - d},${p}`] = 'sorted'
        }
      }
      return h
    }

    steps.push({
      matrix: {
        rows: numDisks,
        cols: 3,
        values: pegsToMatrix(),
        highlights: getAllHighlights(),
      },
      description: d(
        locale,
        `汉诺塔：将 ${numDisks} 个盘子从柱 0 移动到柱 2。盘子：3（大），2（中），1（小）。`,
        `Torre de Hanoi: Mover ${numDisks} discos de la torre 0 a la torre 2. Discos: 3 (grande), 2 (mediano), 1 (pequeño).`,
      ),
      codeLine: 1,
      variables: { n: numDisks, source: 0, target: 2, auxiliary: 1 },
    })

    let moveCount = 0

    function hanoi(n: number, source: number, target: number, auxiliary: number) {
      if (n === 0) return

      hanoi(n - 1, source, auxiliary, target)

      const disk = pegs[source].pop()!
      pegs[target].push(disk)
      moveCount++

      const h: Record<string, HighlightType> = {}
      for (let p = 0; p < 3; p++) {
        for (let d = 0; d < pegs[p].length; d++) {
          const row = numDisks - 1 - d
          if (p === source) {
            h[`${row},${p}`] = 'current'
          } else if (p === target) {
            h[`${row},${p}`] = 'found'
          } else {
            h[`${row},${p}`] = 'sorted'
          }
        }
      }

      steps.push({
        matrix: {
          rows: numDisks,
          cols: 3,
          values: pegsToMatrix(),
          highlights: h,
        },
        description: d(
          locale,
          `第 ${moveCount} 步：将盘子 ${disk} 从柱 ${source} → 柱 ${target}`,
          `Movimiento ${moveCount}: disco ${disk} de torre ${source} → torre ${target}`,
        ),
        codeLine: 8,
        variables: { move: moveCount, disk, from: source, to: target },
      })

      hanoi(n - 1, auxiliary, target, source)
    }

    hanoi(numDisks, 0, 2, 1)

    const finalH: Record<string, HighlightType> = {}
    for (let d = 0; d < pegs[2].length; d++) {
      finalH[`${numDisks - 1 - d},2`] = 'found'
    }
    steps.push({
      matrix: {
        rows: numDisks,
        cols: 3,
        values: pegsToMatrix(),
        highlights: finalH,
      },
      description: d(
        locale,
        `汉诺塔完成！所有 ${numDisks} 个盘子已在 ${moveCount} 步内移动到柱 2。`,
        `¡Torre de Hanoi completada! Los ${numDisks} discos movidos a la torre 2 en ${moveCount} movimientos.`,
      ),
      codeLine: 14,
      variables: { totalMoves: moveCount, n: numDisks },
    })

    return steps
  },
}

export { towerOfHanoi }
