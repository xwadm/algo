import type { Algorithm, Step, GraphNode, GraphEdge, GraphState } from '@lib/types'
import { d, graphNodes, graphEdges, graphAdj } from '@lib/algorithms/shared'

const bfs: Algorithm = {
  id: 'bfs',
  name: '广度优先搜索',
  category: 'Graphs',
  difficulty: 'intermediate',
  visualization: 'graph',
  code: `function bfs(graph, start) {
  const visited = new Set();
  const queue = [start];
  const result = [];

  visited.add(start);

  while (queue.length > 0) {
    const node = queue.shift();
    result.push(node);

    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return result;
}`,
  description: `广度优先搜索（BFS）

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

  generateSteps(locale = 'en') {
    const steps: Step[] = []
    const visited = new Set<number>()
    const visitedNodes: number[] = []
    const visitedEdges: [number, number][] = []
    const queue: number[] = [0]
    visited.add(0)

    steps.push({
      graph: {
        nodes: graphNodes,
        edges: graphEdges,
        visitedNodes: [],
        currentNode: 0,
        visitedEdges: [],
        currentEdge: null,
        queue: [0],
      },
      description: d(
        locale,
        '从节点 0 开始广度优先搜索。已加入队列。',
        'Iniciando BFS desde el nodo 0. Agregado a la cola.',
      ),
      codeLine: 3,
      variables: { start: 0, queue: '[0]', visited: '{0}', result: '[]' },
    })

    while (queue.length > 0) {
      const node = queue.shift()!
      visitedNodes.push(node)

      steps.push({
        graph: {
          nodes: graphNodes,
          edges: graphEdges,
          visitedNodes: [...visitedNodes],
          currentNode: node,
          visitedEdges: [...visitedEdges],
          currentEdge: null,
          queue: [...queue],
        },
        description: d(
          locale,
          `节点 ${node} 已出队。正在处理邻居节点...`,
          `Nodo ${node} desencolado. Procesando vecinos...`,
        ),
        codeLine: 8,
        variables: { node, queue: `[${queue.join(', ')}]`, result: `[${visitedNodes.join(', ')}]` },
      })

      for (const neighbor of graphAdj[node]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor)
          queue.push(neighbor)
          visitedEdges.push([node, neighbor])

          steps.push({
            graph: {
              nodes: graphNodes,
              edges: graphEdges,
              visitedNodes: [...visitedNodes],
              currentNode: node,
              visitedEdges: [...visitedEdges],
              currentEdge: [node, neighbor],
              queue: [...queue],
            },
            description: d(
              locale,
              `发现节点 ${neighbor}，通过边 ${node}→${neighbor}。已加入队列。`,
              `Nodo ${neighbor} descubierto por arista ${node}→${neighbor}. Agregado a la cola.`,
            ),
            codeLine: 13,
            variables: {
              node,
              neighbor,
              queue: `[${queue.join(', ')}]`,
              visited: `{${[...visited].join(', ')}}`,
            },
          })
        }
      }
    }

    steps.push({
      graph: {
        nodes: graphNodes,
        edges: graphEdges,
        visitedNodes: [...visitedNodes],
        currentNode: null,
        visitedEdges: [...visitedEdges],
        currentEdge: null,
        queue: [],
      },
      description: d(
        locale,
        `广度优先搜索完成！访问顺序：${visitedNodes.join(' → ')}`,
        `¡BFS completado! Orden de visita: ${visitedNodes.join(' → ')}`,
      ),
      codeLine: 19,
      variables: { result: `[${visitedNodes.join(', ')}]` },
    })

    return steps
  },
}

// ============================================================
// 深度优先搜索（DFS）
// ============================================================
const dfs: Algorithm = {
  id: 'dfs',
  name: '深度优先搜索',
  category: 'Graphs',
  difficulty: 'intermediate',
  visualization: 'graph',
  code: `function dfs(graph, start) {
  const visited = new Set();
  const result = [];

  function explore(node) {
    visited.add(node);
    result.push(node);

    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        explore(neighbor);
      }
    }
  }

  explore(start);
  return result;
}`,
  description: `深度优先搜索（DFS）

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

  generateSteps(locale = 'en') {
    const steps: Step[] = []
    const visited = new Set<number>()
    const visitedNodes: number[] = []
    const visitedEdges: [number, number][] = []
    const stack: number[] = []

    steps.push({
      graph: {
        nodes: graphNodes,
        edges: graphEdges,
        visitedNodes: [],
        currentNode: 0,
        visitedEdges: [],
        currentEdge: null,
        stack: [],
      },
      description: d(locale, '从节点 0 开始深度优先搜索。', 'Iniciando DFS desde el nodo 0.'),
      codeLine: 16,
      variables: { start: 0, visited: '{}', result: '[]' },
    })

    function dfsHelper(node: number) {
      visited.add(node)
      visitedNodes.push(node)
      stack.push(node)

      steps.push({
        graph: {
          nodes: graphNodes,
          edges: graphEdges,
          visitedNodes: [...visitedNodes],
          currentNode: node,
          visitedEdges: [...visitedEdges],
          currentEdge: null,
          stack: [...stack],
        },
        description: d(
          locale,
          `访问节点 ${node}。正在探索其邻居...`,
          `Visitando nodo ${node}. Explorando sus vecinos...`,
        ),
        codeLine: 6,
        variables: {
          node,
          stack: `[${stack.join(', ')}]`,
          visited: `{${[...visited].join(', ')}}`,
          result: `[${visitedNodes.join(', ')}]`,
        },
      })

      for (const neighbor of graphAdj[node]) {
        if (!visited.has(neighbor)) {
          visitedEdges.push([node, neighbor])

          steps.push({
            graph: {
              nodes: graphNodes,
              edges: graphEdges,
              visitedNodes: [...visitedNodes],
              currentNode: node,
              visitedEdges: [...visitedEdges],
              currentEdge: [node, neighbor],
              stack: [...stack],
            },
            description: d(
              locale,
              `探索边 ${node} → ${neighbor}`,
              `Explorando arista ${node} → ${neighbor}`,
            ),
            codeLine: 9,
            variables: {
              node,
              neighbor,
              stack: `[${stack.join(', ')}]`,
              visited: `{${[...visited].join(', ')}}`,
            },
          })

          dfsHelper(neighbor)
        }
      }

      stack.pop()

      if (stack.length > 0) {
        steps.push({
          graph: {
            nodes: graphNodes,
            edges: graphEdges,
            visitedNodes: [...visitedNodes],
            currentNode: stack[stack.length - 1],
            visitedEdges: [...visitedEdges],
            currentEdge: null,
            stack: [...stack],
          },
          description: d(
            locale,
            `从节点 ${node} 回溯到节点 ${stack[stack.length - 1]}`,
            `Retrocediendo del nodo ${node} al nodo ${stack[stack.length - 1]}`,
          ),
          codeLine: 12,
          variables: {
            node,
            stack: `[${stack.join(', ')}]`,
            result: `[${visitedNodes.join(', ')}]`,
          },
        })
      }
    }

    dfsHelper(0)

    steps.push({
      graph: {
        nodes: graphNodes,
        edges: graphEdges,
        visitedNodes: [...visitedNodes],
        currentNode: null,
        visitedEdges: [...visitedEdges],
        currentEdge: null,
        stack: [],
      },
      description: d(
        locale,
        `深度优先搜索完成！访问顺序：${visitedNodes.join(' → ')}`,
        `¡DFS completado! Orden de visita: ${visitedNodes.join(' → ')}`,
      ),
      codeLine: 17,
      variables: { result: `[${visitedNodes.join(', ')}]` },
    })

    return steps
  },
}

// ============================================================
// 迪杰斯特拉算法
// ============================================================
const dijkstra: Algorithm = {
  id: 'dijkstra',
  name: '迪杰斯特拉算法',
  category: 'Graphs',
  difficulty: 'advanced',
  visualization: 'graph',
  code: `function dijkstra(graph, start) {
  const n = graph.length;
  const dist = new Array(n).fill(Infinity);
  const visited = new Array(n).fill(false);
  dist[start] = 0;

  for (let i = 0; i < n; i++) {
    // 选取距离最小且未访问的节点
    let u = -1;
    for (let v = 0; v < n; v++) {
      if (!visited[v] && (u === -1 || dist[v] < dist[u])) {
        u = v;
      }
    }

    visited[u] = true;

    // 松弛邻居节点
    for (const { node: v, weight: w } of graph[u]) {
      if (!visited[v] && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
      }
    }
  }

  return dist;
}`,
  description: `迪杰斯特拉算法

迪杰斯特拉算法用于在具有非负边权的带权图中，查找从源节点到所有其他节点的最短路径。

工作原理：
1. 初始化距离：源节点为 0，其他节点为 ∞
2. 选择距离最小且未访问的节点
3. 对于该节点的每个未访问邻居，计算经过当前节点的距离
4. 如果新距离更短，则更新
5. 标记当前节点为已访问
6. 重复直到所有节点都被访问

时间复杂度：
  O(V²) —— 使用简单数组
  O((V + E) log V) —— 使用最小堆/优先队列

空间复杂度：O(V)

应用场景：
  - GPS 导航系统
  - 网络路由协议
  - 地图中的最短路径查找
  - 机器人路径规划

迪杰斯特拉算法是最重要的图算法之一，能保证在非负权重下找到最优最短路径。`,

  generateSteps(locale = 'en') {
    const djNodes: GraphNode[] = [
      { id: 0, label: 'A', x: 150, y: 50 },
      { id: 1, label: 'B', x: 350, y: 50 },
      { id: 2, label: 'C', x: 100, y: 170 },
      { id: 3, label: 'D', x: 250, y: 170 },
      { id: 4, label: 'E', x: 400, y: 170 },
      { id: 5, label: 'F', x: 250, y: 290 },
    ]
    const djEdges: GraphEdge[] = [
      { from: 0, to: 1, weight: 4 },
      { from: 0, to: 2, weight: 2 },
      { from: 1, to: 3, weight: 5 },
      { from: 1, to: 4, weight: 10 },
      { from: 2, to: 3, weight: 3 },
      { from: 2, to: 5, weight: 8 },
      { from: 3, to: 4, weight: 2 },
      { from: 3, to: 5, weight: 4 },
      { from: 4, to: 5, weight: 1 },
    ]

    // 构建邻接表（双向）
    const adj: Record<number, { node: number; weight: number }[]> = {}
    for (const { id } of djNodes) adj[id] = []
    for (const e of djEdges) {
      adj[e.from].push({ node: e.to, weight: e.weight! })
      adj[e.to].push({ node: e.from, weight: e.weight! })
    }

    const steps: Step[] = []
    const dist: Record<number, number | string> = {}
    const visited = new Set<number>()
    const visitedNodes: number[] = []
    const visitedEdges: [number, number][] = []

    // 初始化距离
    for (const { id } of djNodes) dist[id] = id === 0 ? 0 : '∞'

    function distStr() {
      return djNodes.map((nd) => `${nd.label}=${dist[nd.id]}`).join(', ')
    }

    steps.push({
      graph: {
        nodes: djNodes,
        edges: djEdges,
        visitedNodes: [],
        currentNode: 0,
        visitedEdges: [],
        currentEdge: null,
        distances: { ...dist },
      },
      description: d(
        locale,
        '从节点 A 开始运行迪杰斯特拉算法。除源节点（0）外，所有距离设为 ∞。',
        'Iniciando Dijkstra desde el nodo A. Todas las distancias en ∞ excepto el origen (0).',
      ),
      codeLine: 1,
      variables: { start: 'A', distances: distStr() },
    })

    for (let step = 0; step < djNodes.length; step++) {
      // 选取距离最小且未访问的节点
      let minNode = -1
      let minDist = Infinity
      for (const { id } of djNodes) {
        if (!visited.has(id) && typeof dist[id] === 'number' && (dist[id] as number) < minDist) {
          minDist = dist[id] as number
          minNode = id
        }
      }
      if (minNode === -1) break

      visited.add(minNode)
      visitedNodes.push(minNode)

      steps.push({
        graph: {
          nodes: djNodes,
          edges: djEdges,
          visitedNodes: [...visitedNodes],
          currentNode: minNode,
          visitedEdges: [...visitedEdges],
          currentEdge: null,
          distances: { ...dist },
        },
        description: d(
          locale,
          `选取节点 ${djNodes[minNode].label}（距离 ${dist[minNode]}）。正在松弛其邻居...`,
          `Seleccionado nodo ${djNodes[minNode].label} (distancia ${dist[minNode]}). Relajando sus vecinos...`,
        ),
        codeLine: 8,
        variables: {
          node: djNodes[minNode].label,
          dist: dist[minNode] as number,
          distances: distStr(),
        },
      })

      // 松弛邻居
      for (const { node: neighbor, weight } of adj[minNode]) {
        if (visited.has(neighbor)) continue
        const newDist = (dist[minNode] as number) + weight
        const oldDist = dist[neighbor]
        const improved = oldDist === '∞' || newDist < (oldDist as number)

        if (improved) {
          dist[neighbor] = newDist
          visitedEdges.push([minNode, neighbor])

          steps.push({
            graph: {
              nodes: djNodes,
              edges: djEdges,
              visitedNodes: [...visitedNodes],
              currentNode: minNode,
              visitedEdges: [...visitedEdges],
              currentEdge: [minNode, neighbor],
              distances: { ...dist },
            },
            description: d(
              locale,
              `已松弛 ${djNodes[minNode].label}→${djNodes[neighbor].label}（权重 ${weight}）。到 ${djNodes[neighbor].label} 的距离：${oldDist} → ${newDist}`,
              `Relajado ${djNodes[minNode].label}→${djNodes[neighbor].label} (peso ${weight}). Distancia a ${djNodes[neighbor].label}: ${oldDist} → ${newDist}`,
            ),
            codeLine: 20,
            variables: {
              from: djNodes[minNode].label,
              to: djNodes[neighbor].label,
              weight,
              newDist,
              oldDist: String(oldDist),
            },
          })
        } else {
          steps.push({
            graph: {
              nodes: djNodes,
              edges: djEdges,
              visitedNodes: [...visitedNodes],
              currentNode: minNode,
              visitedEdges: [...visitedEdges],
              currentEdge: [minNode, neighbor],
              distances: { ...dist },
            },
            description: d(
              locale,
              `边 ${djNodes[minNode].label}→${djNodes[neighbor].label}（权重 ${weight}）：${newDist} ≥ ${oldDist}。无改进。`,
              `Arista ${djNodes[minNode].label}→${djNodes[neighbor].label} (peso ${weight}): ${newDist} ≥ ${oldDist}. Sin mejora.`,
            ),
            codeLine: 20,
            variables: {
              from: djNodes[minNode].label,
              to: djNodes[neighbor].label,
              weight,
              newDist,
              currentDist: String(oldDist),
            },
          })
        }
      }
    }

    steps.push({
      graph: {
        nodes: djNodes,
        edges: djEdges,
        visitedNodes: [...visitedNodes],
        currentNode: null,
        visitedEdges: [...visitedEdges],
        currentEdge: null,
        distances: { ...dist },
      },
      description: d(
        locale,
        `迪杰斯特拉算法完成！从 A 出发的最短距离：${distStr()}`,
        `¡Dijkstra completado! Distancias más cortas desde A: ${distStr()}`,
      ),
      codeLine: 26,
      variables: { distances: distStr() },
    })

    return steps
  },
}

// ============================================================
// 普里姆算法
// ============================================================
const prim: Algorithm = {
  id: 'prim',
  name: '普里姆算法',
  category: 'Graphs',
  difficulty: 'advanced',
  visualization: 'graph',
  code: `function prim(graph, start) {
  const n = graph.length;
  const key = new Array(n).fill(Infinity);
  const inMST = new Array(n).fill(false);
  const parent = new Array(n).fill(-1);
  key[start] = 0;

  for (let i = 0; i < n; i++) {
    // 选取不在 MST 中且 key 最小的节点
    let u = -1;
    for (let v = 0; v < n; v++) {
      if (!inMST[v] && (u === -1 || key[v] < key[u])) {
        u = v;
      }
    }

    inMST[u] = true;

    // 更新邻居的 key 值
    for (const { node: v, weight: w } of graph[u]) {
      if (!inMST[v] && w < key[v]) {
        key[v] = w;
        parent[v] = u;
      }
    }
  }

  return parent;
}`,
  description: `普里姆算法

普里姆算法用于寻找连通、加权、无向图的最小生成树（MST）。MST 用最小的边权总和连接所有节点。

工作原理：
1. 从任意节点开始，将其加入 MST 集合
2. 在所有连接 MST 节点与非 MST 节点的边中，选取权重最小的一条
3. 将所选边及其新节点加入 MST
4. 重复直到所有节点都在 MST 中

时间复杂度：
  O(V²) —— 使用简单数组
  O(E log V) —— 使用最小堆/优先队列

空间复杂度：O(V)

应用场景：
  - 网络设计（最小成本布线）
  - 聚类分析
  - NP-hard 问题的近似算法
  - 图像分割

普里姆算法是一种贪心算法，总是选择局部最优边，从而得到全局最优的 MST。`,

  generateSteps(locale = 'en') {
    const prNodes: GraphNode[] = [
      { id: 0, label: 'A', x: 100, y: 50 },
      { id: 1, label: 'B', x: 300, y: 50 },
      { id: 2, label: 'C', x: 50, y: 170 },
      { id: 3, label: 'D', x: 200, y: 170 },
      { id: 4, label: 'E', x: 350, y: 170 },
      { id: 5, label: 'F', x: 200, y: 290 },
    ]
    const prEdges: GraphEdge[] = [
      { from: 0, to: 1, weight: 4 },
      { from: 0, to: 2, weight: 2 },
      { from: 1, to: 3, weight: 5 },
      { from: 1, to: 4, weight: 10 },
      { from: 2, to: 3, weight: 3 },
      { from: 2, to: 5, weight: 8 },
      { from: 3, to: 4, weight: 2 },
      { from: 3, to: 5, weight: 4 },
      { from: 4, to: 5, weight: 1 },
    ]

    // 构建邻接表（双向）
    const adj: Record<number, { node: number; weight: number }[]> = {}
    for (const { id } of prNodes) adj[id] = []
    for (const e of prEdges) {
      adj[e.from].push({ node: e.to, weight: e.weight! })
      adj[e.to].push({ node: e.from, weight: e.weight! })
    }

    const steps: Step[] = []
    const key: Record<number, number | string> = {}
    const parent: Record<number, number | null> = {}
    const inMST = new Set<number>()
    const visitedNodes: number[] = []
    const visitedEdges: [number, number][] = []

    // 初始化键值
    for (const { id } of prNodes) {
      key[id] = id === 0 ? 0 : '∞'
      parent[id] = null
    }

    function keyStr() {
      return prNodes.map((nd) => `${nd.label}=${key[nd.id]}`).join(', ')
    }

    steps.push({
      graph: {
        nodes: prNodes,
        edges: prEdges,
        visitedNodes: [],
        currentNode: 0,
        visitedEdges: [],
        currentEdge: null,
        distances: { ...key },
      },
      description: d(
        locale,
        '从节点 A 开始普里姆 MST。除源节点（0）外，所有键值设为 ∞。',
        'Iniciando MST de Prim desde el nodo A. Todos los valores clave en ∞ excepto el origen (0).',
      ),
      codeLine: 1,
      variables: { start: 'A', keys: keyStr() },
    })

    for (let step = 0; step < prNodes.length; step++) {
      // 选取不在 MST 中且 key 最小的节点
      let minNode = -1
      let minKey = Infinity
      for (const { id } of prNodes) {
        if (!inMST.has(id) && typeof key[id] === 'number' && (key[id] as number) < minKey) {
          minKey = key[id] as number
          minNode = id
        }
      }
      if (minNode === -1) break

      inMST.add(minNode)
      visitedNodes.push(minNode)

      // 添加 MST 边（起始节点除外）
      if (parent[minNode] !== null) {
        visitedEdges.push([parent[minNode]!, minNode])
      }

      steps.push({
        graph: {
          nodes: prNodes,
          edges: prEdges,
          visitedNodes: [...visitedNodes],
          currentNode: minNode,
          visitedEdges: [...visitedEdges],
          currentEdge: parent[minNode] !== null ? [parent[minNode]!, minNode] : null,
          distances: { ...key },
        },
        description:
          parent[minNode] !== null
            ? d(
                locale,
                `已将 ${prNodes[minNode].label} 通过边 ${prNodes[parent[minNode]!].label}→${prNodes[minNode].label}（权重 ${key[minNode]}）加入 MST`,
                `${prNodes[minNode].label} agregado al MST por arista ${prNodes[parent[minNode]!].label}→${prNodes[minNode].label} (peso ${key[minNode]})`,
              )
            : d(
                locale,
                `从节点 ${prNodes[minNode].label} 开始 MST`,
                `Iniciando MST desde el nodo ${prNodes[minNode].label}`,
              ),
        codeLine: 8,
        variables: { node: prNodes[minNode].label, key: key[minNode] as number, keys: keyStr() },
      })

      // 更新邻居的 key 值
      for (const { node: neighbor, weight } of adj[minNode]) {
        if (inMST.has(neighbor)) continue

        if (key[neighbor] === '∞' || weight < (key[neighbor] as number)) {
          const oldKey = key[neighbor]
          key[neighbor] = weight
          parent[neighbor] = minNode

          steps.push({
            graph: {
              nodes: prNodes,
              edges: prEdges,
              visitedNodes: [...visitedNodes],
              currentNode: minNode,
              visitedEdges: [...visitedEdges],
              currentEdge: [minNode, neighbor],
              distances: { ...key },
            },
            description: d(
              locale,
              `已更新 ${prNodes[neighbor].label} 的键值：${oldKey} → ${weight}（经由 ${prNodes[minNode].label}）`,
              `Clave de ${prNodes[neighbor].label} actualizada: ${oldKey} → ${weight} (vía ${prNodes[minNode].label})`,
            ),
            codeLine: 21,
            variables: {
              from: prNodes[minNode].label,
              to: prNodes[neighbor].label,
              weight,
              oldKey: String(oldKey),
              keys: keyStr(),
            },
          })
        }
      }
    }

    const totalWeight = visitedEdges.reduce((sum, [from, to]) => {
      const edge = prEdges.find(
        (e) => (e.from === from && e.to === to) || (e.from === to && e.to === from),
      )
      return sum + (edge?.weight || 0)
    }, 0)

    steps.push({
      graph: {
        nodes: prNodes,
        edges: prEdges,
        visitedNodes: [...visitedNodes],
        currentNode: null,
        visitedEdges: [...visitedEdges],
        currentEdge: null,
        distances: { ...key },
      },
      description: d(
        locale,
        `普里姆算法完成！MST 总权重：${totalWeight}。边：${visitedEdges.map(([f, t]) => `${prNodes[f].label}-${prNodes[t].label}`).join(', ')}`,
        `¡Prim completado! Peso total del MST: ${totalWeight}. Aristas: ${visitedEdges.map(([f, t]) => `${prNodes[f].label}-${prNodes[t].label}`).join(', ')}`,
      ),
      codeLine: 28,
      variables: { totalWeight, mstEdges: visitedEdges.length },
    })

    return steps
  },
}

// ============================================================
// 拓扑排序
// ============================================================
const topologicalSort: Algorithm = {
  id: 'topological-sort',
  name: '拓扑排序',
  category: 'Graphs',
  difficulty: 'advanced',
  visualization: 'graph',
  code: `function topologicalSort(graph, numNodes) {
  const inDegree = new Array(numNodes).fill(0);

  // 计算入度
  for (let u = 0; u < numNodes; u++) {
    for (const v of graph[u]) {
      inDegree[v]++;
    }
  }

  // 从入度为 0 的节点开始
  const queue = [];
  for (let i = 0; i < numNodes; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }

  const order = [];
  while (queue.length > 0) {
    const node = queue.shift();
    order.push(node);

    for (const neighbor of graph[node]) {
      inDegree[neighbor]--;
      if (inDegree[neighbor] === 0) {
        queue.push(neighbor);
      }
    }
  }

  return order;
}`,
  description: `拓扑排序（卡恩算法）

拓扑排序为有向无环图（DAG）的顶点生成一个线性顺序，使得对于每条有向边 u→v，顶点 u 在排序中都出现在顶点 v 之前。

此实现使用卡恩算法（基于 BFS 的方法）。

工作原理：
1. 计算每个节点的入度
2. 将所有入度为 0 的节点加入队列
3. 将节点出队，加入排序序列
4. 将其所有邻居的入度减 1
5. 如果某个邻居的入度变为 0，则加入队列
6. 重复直到队列为空

时间复杂度：O(V + E)
  V = 顶点数，E = 边数

空间复杂度：O(V)

应用场景：
  - 有依赖关系的任务调度
  - 构建系统（确定编译顺序）
  - 课程先修规划
  - 包依赖解析

如果图中存在环，则无法生成拓扑排序（结果中将不会包含所有节点）。`,

  generateSteps(locale = 'en') {
    const tsNodes: GraphNode[] = [
      { id: 0, label: 'A', x: 50, y: 50 },
      { id: 1, label: 'B', x: 200, y: 50 },
      { id: 2, label: 'C', x: 350, y: 50 },
      { id: 3, label: 'D', x: 125, y: 170 },
      { id: 4, label: 'E', x: 275, y: 170 },
      { id: 5, label: 'F', x: 200, y: 290 },
    ]
    const tsEdges: GraphEdge[] = [
      { from: 0, to: 3 },
      { from: 1, to: 3 },
      { from: 1, to: 4 },
      { from: 2, to: 4 },
      { from: 3, to: 5 },
      { from: 4, to: 5 },
    ]

    // 构建邻接表（有向）
    const adj: Record<number, number[]> = {}
    const inDegree: Record<number, number> = {}
    for (const { id } of tsNodes) {
      adj[id] = []
      inDegree[id] = 0
    }
    for (const e of tsEdges) {
      adj[e.from].push(e.to)
      inDegree[e.to]++
    }

    const steps: Step[] = []
    const visitedNodes: number[] = []
    const visitedEdges: [number, number][] = []
    const order: number[] = []
    const queue: number[] = []

    function inDegStr() {
      return tsNodes.map((nd) => `${nd.label}=${inDegree[nd.id]}`).join(', ')
    }

    steps.push({
      graph: {
        nodes: tsNodes,
        edges: tsEdges,
        visitedNodes: [],
        currentNode: null,
        visitedEdges: [],
        currentEdge: null,
        queue: [],
      },
      description: d(
        locale,
        `包含 ${tsNodes.length} 个节点的 DAG。正在为卡恩算法计算入度。`,
        `DAG con ${tsNodes.length} nodos. Calculando grados de entrada para el algoritmo de Kahn.`,
      ),
      codeLine: 1,
      variables: { inDegrees: inDegStr() },
    })

    // 找到入度为 0 的节点
    for (const { id } of tsNodes) {
      if (inDegree[id] === 0) queue.push(id)
    }

    steps.push({
      graph: {
        nodes: tsNodes,
        edges: tsEdges,
        visitedNodes: [],
        currentNode: null,
        visitedEdges: [],
        currentEdge: null,
        queue: [...queue],
      },
      description: d(
        locale,
        `入度为 0 的节点：[${queue.map((id) => tsNodes[id].label).join(', ')}]。已加入队列。`,
        `Nodos con grado de entrada 0: [${queue.map((id) => tsNodes[id].label).join(', ')}]. Agregados a la cola.`,
      ),
      codeLine: 12,
      variables: {
        queue: `[${queue.map((id) => tsNodes[id].label).join(', ')}]`,
        inDegrees: inDegStr(),
      },
    })

    while (queue.length > 0) {
      const node = queue.shift()!
      order.push(node)
      visitedNodes.push(node)

      steps.push({
        graph: {
          nodes: tsNodes,
          edges: tsEdges,
          visitedNodes: [...visitedNodes],
          currentNode: node,
          visitedEdges: [...visitedEdges],
          currentEdge: null,
          queue: [...queue],
        },
        description: d(
          locale,
          `${tsNodes[node].label} 已出队。顺序：[${order.map((id) => tsNodes[id].label).join(', ')}]`,
          `${tsNodes[node].label} desencolado. Orden: [${order.map((id) => tsNodes[id].label).join(', ')}]`,
        ),
        codeLine: 18,
        variables: {
          node: tsNodes[node].label,
          order: `[${order.map((id) => tsNodes[id].label).join(', ')}]`,
          queue: `[${queue.map((id) => tsNodes[id].label).join(', ')}]`,
        },
      })

      for (const neighbor of adj[node]) {
        inDegree[neighbor]--
        visitedEdges.push([node, neighbor])

        if (inDegree[neighbor] === 0) {
          queue.push(neighbor)
        }

        steps.push({
          graph: {
            nodes: tsNodes,
            edges: tsEdges,
            visitedNodes: [...visitedNodes],
            currentNode: node,
            visitedEdges: [...visitedEdges],
            currentEdge: [node, neighbor],
            queue: [...queue],
          },
          description: d(
            locale,
            `已将 ${tsNodes[neighbor].label} 的入度减少至 ${inDegree[neighbor]}${inDegree[neighbor] === 0 ? ' → 已加入队列' : ''}`,
            `Grado de entrada de ${tsNodes[neighbor].label} reducido a ${inDegree[neighbor]}${inDegree[neighbor] === 0 ? ' → agregado a la cola' : ''}`,
          ),
          codeLine: 22,
          variables: {
            from: tsNodes[node].label,
            to: tsNodes[neighbor].label,
            inDeg: inDegree[neighbor],
            inDegrees: inDegStr(),
          },
        })
      }
    }

    steps.push({
      graph: {
        nodes: tsNodes,
        edges: tsEdges,
        visitedNodes: [...visitedNodes],
        currentNode: null,
        visitedEdges: [...visitedEdges],
        currentEdge: null,
        queue: [],
      },
      description: d(
        locale,
        `拓扑排序完成！顺序：${order.map((id) => tsNodes[id].label).join(' → ')}`,
        `¡Ordenamiento topológico completado! Orden: ${order.map((id) => tsNodes[id].label).join(' → ')}`,
      ),
      codeLine: 30,
      variables: { order: `[${order.map((id) => tsNodes[id].label).join(', ')}]` },
    })

    return steps
  },
}

export { bfs, dfs, dijkstra, prim, topologicalSort }
