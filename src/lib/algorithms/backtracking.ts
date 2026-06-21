import type { Algorithm, Step, HighlightType } from '@lib/types'
import { d } from '@lib/algorithms/shared'

const nQueens: Algorithm = {
  id: 'n-queens',
  name: 'N 皇后问题',
  category: 'Backtracking',
  difficulty: 'advanced',
  visualization: 'matrix',
  code: `function solveNQueens(n) {
  const board = Array(n).fill(null)
    .map(() => Array(n).fill('.'));

  function isSafe(row, col) {
    for (let i = 0; i < row; i++)
      if (board[i][col] === 'Q') return false;

    for (let i = row-1, j = col-1; i >= 0 && j >= 0; i--, j--)
      if (board[i][j] === 'Q') return false;

    for (let i = row-1, j = col+1; i >= 0 && j < n; i--, j++)
      if (board[i][j] === 'Q') return false;

    return true;
  }

  function solve(row) {
    if (row === n) return true;

    for (let col = 0; col < n; col++) {
      if (isSafe(row, col)) {
        board[row][col] = 'Q';
        if (solve(row + 1)) return true;
        board[row][col] = '.'; // 回溯
      }
    }

    return false;
  }

  solve(0);
  return board;
}`,
  description: `N 皇后问题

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

  generateSteps(locale = 'en') {
    const N = 5
    const board: (number | string)[][] = Array.from({ length: N }, () =>
      Array.from({ length: N }, () => 0),
    )
    const steps: Step[] = []

    let currentVars: Record<string, string | number | boolean | null> = {}

    function makeStep(
      highlights: Record<string, HighlightType>,
      desc: string,
      line: number,
      vars?: Record<string, string | number | boolean | null>,
    ) {
      if (vars) currentVars = vars
      steps.push({
        matrix: {
          rows: N,
          cols: N,
          values: board.map((r) => [...r]),
          highlights: { ...highlights },
        },
        description: desc,
        codeLine: line,
        variables: { ...currentVars },
      })
    }

    function getQueenHighlights(): Record<string, HighlightType> {
      const h: Record<string, HighlightType> = {}
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          if (board[r][c] === 'Q') h[`${r},${c}`] = 'placed'
        }
      }
      return h
    }

    makeStep(
      {},
      d(
        locale,
        `${N}×${N} 棋盘为空。放置 ${N} 个皇后，彼此不冲突。`,
        `Tablero ${N}x${N} vacío. Colocar ${N} reinas sin conflictos.`,
      ),
      1,
      { n: N },
    )

    function isSafe(row: number, col: number): boolean {
      for (let i = 0; i < row; i++) {
        if (board[i][col] === 'Q') return false
      }
      for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
        if (board[i][j] === 'Q') return false
      }
      for (let i = row - 1, j = col + 1; i >= 0 && j < N; i--, j++) {
        if (board[i][j] === 'Q') return false
      }
      return true
    }

    function solve(row: number): boolean {
      if (row === N) return true

      for (let col = 0; col < N; col++) {
        const qh = getQueenHighlights()
        qh[`${row},${col}`] = 'checking'
        makeStep(qh, `第 ${row} 行：尝试第 ${col} 列`, 20, { row, col, isSafe: '?' })

        if (isSafe(row, col)) {
          board[row][col] = 'Q'
          const ph = getQueenHighlights()
          makeStep(
            ph,
            d(locale, `皇后已放置在 (${row}, ${col})`, `Reina colocada en (${row}, ${col})`),
            22,
            { row, col, isSafe: true },
          )

          if (solve(row + 1)) return true

          board[row][col] = 0
          const rh = getQueenHighlights()
          rh[`${row},${col}`] = 'conflict'
          makeStep(
            rh,
            d(
              locale,
              `回溯：移除 (${row}, ${col}) 处的皇后`,
              `Backtracking: reina removida de (${row}, ${col})`,
            ),
            24,
            {
              row,
              col,
              action: 'backtrack',
            },
          )
        } else {
          const ch = getQueenHighlights()
          ch[`${row},${col}`] = 'conflict'
          makeStep(
            ch,
            d(
              locale,
              `(${row}, ${col}) 不安全 — 与已有皇后冲突`,
              `(${row}, ${col}) no es seguro — conflicto con reina existente`,
            ),
            21,
            {
              row,
              col,
              isSafe: false,
            },
          )
        }
      }

      return false
    }

    solve(0)

    const fh: Record<string, HighlightType> = {}
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (board[r][c] === 'Q') fh[`${r},${c}`] = 'found'
      }
    }
    makeStep(
      fh,
      d(
        locale,
        `找到解！${N} 个皇后已无冲突放置。`,
        `¡Solución encontrada! Las ${N} reinas colocadas sin conflictos.`,
      ),
      29,
      {
        n: N,
        solved: true,
      },
    )

    return steps
  },
}

// ============================================================
// 数独求解器（4x4）
// ============================================================
const sudokuSolver: Algorithm = {
  id: 'sudoku-solver',
  name: '数独求解器',
  category: 'Backtracking',
  difficulty: 'advanced',
  visualization: 'matrix',
  code: `function solveSudoku(board) {
  function isValid(row, col, num) {
    for (let c = 0; c < 4; c++)
      if (board[row][c] === num) return false;

    for (let r = 0; r < 4; r++)
      if (board[r][col] === num) return false;

    const boxR = Math.floor(row / 2) * 2;
    const boxC = Math.floor(col / 2) * 2;
    for (let r = boxR; r < boxR + 2; r++)
      for (let c = boxC; c < boxC + 2; c++)
        if (board[r][c] === num) return false;

    return true;
  }

  function solve() {
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (board[r][c] === 0) {
          for (let num = 1; num <= 4; num++) {
            if (isValid(r, c, num)) {
              board[r][c] = num;
              if (solve()) return true;
              board[r][c] = 0; // 回溯
            }
          }
          return false;
        }
      }
    }
    return true;
  }

  solve();
  return board;
}`,
  description: `数独求解器（4×4）

使用回溯算法求解 4×4 数独。棋盘分为四个 2×2 小宫，每行、每列和每个小宫都必须恰好包含数字 1 至 4 各一次。

工作原理（回溯）：
1. 找到下一个空格
2. 尝试填入数字 1 至 4
3. 检查约束条件：在行、列或 2×2 小宫中不得重复
4. 若有效，填入数字并递归
5. 若无有效数字，回溯（撤销）并尝试下一个选项

时间复杂度：O(k^(n×n)) 最坏情况，其中 k=4，n=4
空间复杂度：O(n×n) 用于棋盘

数独求解是通过回溯实现约束满足的经典示例。4×4 变体提供了清晰、紧凑的算法可视化。`,

  generateSteps(locale = 'en') {
    const board: (number | string)[][] = [
      [0, 0, 3, 0],
      [3, 0, 0, 2],
      [0, 3, 0, 0],
      [0, 0, 2, 0],
    ]
    const initial = board.map((r) => [...r])
    const steps: Step[] = []

    function getHighlights(): Record<string, HighlightType> {
      const h: Record<string, HighlightType> = {}
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (initial[r][c] !== 0) {
            h[`${r},${c}`] = 'given'
          } else if (board[r][c] !== 0) {
            h[`${r},${c}`] = 'placed'
          }
        }
      }
      return h
    }

    function displayBoard(): (number | string)[][] {
      return board.map((r) => r.map((v) => (v === 0 ? '' : v)))
    }

    steps.push({
      matrix: {
        rows: 4,
        cols: 4,
        values: displayBoard(),
        highlights: getHighlights(),
      },
      description: d(
        locale,
        '4×4 数独谜题。用数字 1-4 填充，行、列和 2×2 小宫中不得重复。',
        'Sudoku 4×4. Rellenar con números 1-4, sin repetir en filas, columnas o cajas 2×2.',
      ),
      codeLine: 1,
      variables: { size: 4, boxSize: 2 },
    })

    function isValid(row: number, col: number, num: number): boolean {
      for (let c = 0; c < 4; c++) {
        if (board[row][c] === num) return false
      }
      for (let r = 0; r < 4; r++) {
        if (board[r][col] === num) return false
      }
      const boxR = Math.floor(row / 2) * 2
      const boxC = Math.floor(col / 2) * 2
      for (let r = boxR; r < boxR + 2; r++) {
        for (let c = boxC; c < boxC + 2; c++) {
          if (board[r][c] === num) return false
        }
      }
      return true
    }

    function solve(): boolean {
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (board[r][c] === 0) {
            for (let num = 1; num <= 4; num++) {
              const tryH = getHighlights()
              tryH[`${r},${c}`] = 'checking'
              const tryValues = displayBoard()
              ;(tryValues[r] as (number | string)[])[c] = num

              steps.push({
                matrix: {
                  rows: 4,
                  cols: 4,
                  values: tryValues,
                  highlights: tryH,
                },
                description: d(
                  locale,
                  `尝试在 (${r}, ${c}) 填入 ${num}`,
                  `Probando ${num} en (${r}, ${c})`,
                ),
                codeLine: 22,
                variables: { row: r, col: c, num },
              })

              if (isValid(r, c, num)) {
                board[r][c] = num
                const ph = getHighlights()

                steps.push({
                  matrix: {
                    rows: 4,
                    cols: 4,
                    values: displayBoard(),
                    highlights: ph,
                  },
                  description: d(
                    locale,
                    `已在 (${r}, ${c}) 放置 ${num} — 有效！`,
                    `${num} colocado en (${r}, ${c}) — ¡válido!`,
                  ),
                  codeLine: 24,
                  variables: { row: r, col: c, num, valid: true },
                })

                if (solve()) return true

                board[r][c] = 0
                const bh = getHighlights()
                bh[`${r},${c}`] = 'conflict'

                steps.push({
                  matrix: {
                    rows: 4,
                    cols: 4,
                    values: displayBoard(),
                    highlights: bh,
                  },
                  description: d(
                    locale,
                    `回溯：从 (${r}, ${c}) 移除 ${num}`,
                    `Backtrack: ${num} removido de (${r}, ${c})`,
                  ),
                  codeLine: 26,
                  variables: { row: r, col: c, num, action: 'backtrack' },
                })
              } else {
                const ch = getHighlights()
                ch[`${r},${c}`] = 'conflict'

                steps.push({
                  matrix: {
                    rows: 4,
                    cols: 4,
                    values: displayBoard(),
                    highlights: ch,
                  },
                  description: d(
                    locale,
                    `${num} 在 (${r}, ${c}) — 冲突！`,
                    `${num} en (${r}, ${c}) — ¡conflicto!`,
                  ),
                  codeLine: 23,
                  variables: { row: r, col: c, num, valid: false },
                })
              }
            }
            return false
          }
        }
      }
      return true
    }

    solve()

    const finalH: Record<string, HighlightType> = {}
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        finalH[`${r},${c}`] = 'found'
      }
    }
    steps.push({
      matrix: {
        rows: 4,
        cols: 4,
        values: displayBoard(),
        highlights: finalH,
      },
      description: d(
        locale,
        '数独已解决！所有单元格均已填入有效数字。',
        '¡Sudoku resuelto! Todas las celdas llenas con números válidos.',
      ),
      codeLine: 33,
      variables: { solved: true },
    })

    return steps
  },
}

// ============================================================
// 迷宫寻路（BFS）
// ============================================================
const mazePathfinding: Algorithm = {
  id: 'maze-pathfinding',
  name: '迷宫寻路',
  category: 'Backtracking',
  difficulty: 'intermediate',
  visualization: 'matrix',
  code: `function mazeBFS(maze, start, end) {
  const rows = maze.length;
  const cols = maze[0].length;
  const visited = Array(rows).fill(null)
    .map(() => Array(cols).fill(false));
  const parent = Array(rows).fill(null)
    .map(() => Array(cols).fill(null));

  const queue = [start];
  visited[start[0]][start[1]] = true;
  const dirs = [[0,1],[1,0],[0,-1],[-1,0]];

  while (queue.length > 0) {
    const [r, c] = queue.shift();

    if (r === end[0] && c === end[1]) {
      // 重构路径
      const path = [];
      let curr = end;
      while (curr) {
        path.unshift(curr);
        curr = parent[curr[0]][curr[1]];
      }
      return path;
    }

    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 &&
          nc < cols && !visited[nr][nc] &&
          maze[nr][nc] === 0) {
        visited[nr][nc] = true;
        parent[nr][nc] = [r, c];
        queue.push([nr, nc]);
      }
    }
  }

  return null; // 未找到路径
}`,
  description: `迷宫寻路（广度优先搜索）

使用广度优先搜索（BFS）寻找穿过迷宫的最短路径。迷宫是一个网格，其中 0 = 通路，1 = 墙壁。该算法逐层探索单元格，保证找到最短路径。

工作原理：
1. 从起始单元格开始 BFS
2. 探索所有 4 个邻居（上、下、左、右）
3. 跳过墙壁和已访问的单元格
4. 记录每个单元格的父节点以重构路径
5. 当到达终点单元格时，回溯最短路径

迷宫：6×6 网格，起点：(0,0)，终点：(5,5)

时间复杂度：O(行数 × 列数)
空间复杂度：O(行数 × 列数)

BFS 保证在无权重网格中找到最短路径。用于机器人导航、游戏 AI 和导航系统。`,

  generateSteps(locale = 'en') {
    const maze = [
      [0, 0, 1, 0, 0, 0],
      [0, 1, 0, 0, 1, 0],
      [0, 0, 0, 1, 0, 0],
      [1, 1, 0, 0, 0, 1],
      [0, 0, 0, 1, 0, 0],
      [0, 1, 0, 0, 1, 0],
    ]
    const rows = 6,
      cols = 6
    const startR = 0,
      startC = 0
    const endR = 5,
      endC = 5
    const steps: Step[] = []

    function toDisplayValues(): (number | string)[][] {
      return maze.map((row, r) =>
        row.map((cell, c) => {
          if (r === startR && c === startC) return 'S'
          if (r === endR && c === endC) return 'E'
          if (cell === 1) return 'W'
          return ''
        }),
      )
    }

    // 初始状态
    const initH: Record<string, HighlightType> = {}
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (maze[r][c] === 1) initH[`${r},${c}`] = 'wall'
      }
    }
    initH[`${startR},${startC}`] = 'start'
    initH[`${endR},${endC}`] = 'end'

    steps.push({
      matrix: {
        rows,
        cols,
        values: toDisplayValues(),
        highlights: initH,
      },
      description: d(
        locale,
        '迷宫已初始化。使用 BFS 寻找从 S(0,0) 到 E(5,5) 的最短路径。',
        'Laberinto inicializado. Buscando el camino más corto de S(0,0) a E(5,5) usando BFS.',
      ),
      codeLine: 1,
      variables: { start: '(0,0)', end: '(5,5)', rows, cols },
    })

    // BFS
    const visited: boolean[][] = Array.from({ length: rows }, () => Array(cols).fill(false))
    const parent: ([number, number] | null)[][] = Array.from({ length: rows }, () =>
      Array(cols).fill(null),
    )
    const queue: [number, number][] = [[startR, startC]]
    visited[startR][startC] = true
    const directions = [
      [0, 1],
      [1, 0],
      [0, -1],
      [-1, 0],
    ]
    let found = false

    while (queue.length > 0) {
      const [cr, cc] = queue.shift()!

      const h: Record<string, HighlightType> = {}
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (maze[r][c] === 1) h[`${r},${c}`] = 'wall'
          else if (visited[r][c] && !(r === cr && c === cc)) h[`${r},${c}`] = 'visited'
        }
      }
      h[`${startR},${startC}`] = 'start'
      h[`${endR},${endC}`] = 'end'
      h[`${cr},${cc}`] = 'current'

      steps.push({
        matrix: {
          rows,
          cols,
          values: toDisplayValues(),
          highlights: h,
        },
        description: d(locale, `探索单元格 (${cr}, ${cc})`, `Explorando celda (${cr}, ${cc})`),
        codeLine: 14,
        variables: { row: cr, col: cc, queueSize: queue.length },
      })

      if (cr === endR && cc === endC) {
        found = true
        break
      }

      for (const [dr, dc] of directions) {
        const nr = cr + dr
        const nc = cc + dc
        if (
          nr >= 0 &&
          nr < rows &&
          nc >= 0 &&
          nc < cols &&
          !visited[nr][nc] &&
          maze[nr][nc] === 0
        ) {
          visited[nr][nc] = true
          parent[nr][nc] = [cr, cc]
          queue.push([nr, nc])
        }
      }
    }

    if (found) {
      const path: [number, number][] = []
      let curr: [number, number] | null = [endR, endC]
      while (curr) {
        path.unshift(curr)
        curr = parent[curr[0]][curr[1]]
      }

      const pathH: Record<string, HighlightType> = {}
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (maze[r][c] === 1) pathH[`${r},${c}`] = 'wall'
          else if (visited[r][c]) pathH[`${r},${c}`] = 'visited'
        }
      }
      for (const [pr, pc] of path) {
        pathH[`${pr},${pc}`] = 'path'
      }
      pathH[`${startR},${startC}`] = 'start'
      pathH[`${endR},${endC}`] = 'end'

      steps.push({
        matrix: {
          rows,
          cols,
          values: toDisplayValues(),
          highlights: pathH,
        },
        description: d(
          locale,
          `找到路径！长度：${path.length}。路线：${path.map(([r, c]) => `(${r},${c})`).join(' → ')}`,
          `¡Camino encontrado! Longitud: ${path.length}. Ruta: ${path.map(([r, c]) => `(${r},${c})`).join(' → ')}`,
        ),
        codeLine: 22,
        variables: { pathLength: path.length },
      })
    }

    return steps
  },
}

export { nQueens, sudokuSolver, mazePathfinding }
