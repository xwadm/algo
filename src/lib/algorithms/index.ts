import type { Algorithm, Category } from '@lib/types'

// 从各算法模块导入具体实现
import {
  bigONotation,
  recursion,
  twoPointers,
  slidingWindow,
  spaceComplexity,
  memoization,
  greedyVsDp,
} from '@lib/algorithms/concepts'

import {
  stack,
  queue,
  linkedList,
  hashTable,
  binarySearchTree,
  heap,
} from '@lib/algorithms/data-structures'

import {
  bubbleSort,
  selectionSort,
  insertionSort,
  quickSort,
  mergeSort,
  heapSort,
  countingSort,
  radixSort,
  shellSort,
  bucketSort,
} from '@lib/algorithms/sorting'

import {
  binarySearch,
  linearSearch,
  jumpSearch,
  interpolationSearch,
} from '@lib/algorithms/searching'

import { bfs, dfs, dijkstra, prim, topologicalSort } from '@lib/algorithms/graphs'

import { fibonacciDp, knapsack, lcs } from '@lib/algorithms/dynamic-programming'

import { nQueens, sudokuSolver, mazePathfinding } from '@lib/algorithms/backtracking'

import { towerOfHanoi } from '@lib/algorithms/divide-and-conquer'

import { sieveOfEratosthenes } from '@lib/algorithms/math'

// 所有可用算法的统一列表，按照类别组织顺序
export const algorithms: Algorithm[] = [
  // 概念
  bigONotation,
  recursion,
  twoPointers,
  slidingWindow,
  spaceComplexity,
  memoization,
  greedyVsDp,
  // 数据结构
  stack,
  queue,
  linkedList,
  hashTable,
  binarySearchTree,
  heap,
  // 排序
  bubbleSort,
  selectionSort,
  insertionSort,
  quickSort,
  mergeSort,
  heapSort,
  countingSort,
  radixSort,
  shellSort,
  bucketSort,
  // 搜索
  binarySearch,
  linearSearch,
  jumpSearch,
  interpolationSearch,
  // 图算法
  bfs,
  dfs,
  dijkstra,
  prim,
  topologicalSort,
  // 动态规划
  fibonacciDp,
  knapsack,
  lcs,
  // 回溯
  nQueens,
  sudokuSolver,
  mazePathfinding,
  // 分治法
  towerOfHanoi,
  // 数学
  sieveOfEratosthenes,
]

// 按类别名称对算法进行分组，用于侧边栏展示
export const categories: Category[] = [
  { name: 'Concepts', algorithms: algorithms.filter((a) => a.category === 'Concepts') },
  {
    name: 'Data Structures',
    algorithms: algorithms.filter((a) => a.category === 'Data Structures'),
  },
  { name: 'Sorting', algorithms: algorithms.filter((a) => a.category === 'Sorting') },
  { name: 'Searching', algorithms: algorithms.filter((a) => a.category === 'Searching') },
  { name: 'Graphs', algorithms: algorithms.filter((a) => a.category === 'Graphs') },
  {
    name: 'Dynamic Programming',
    algorithms: algorithms.filter((a) => a.category === 'Dynamic Programming'),
  },
  { name: 'Backtracking', algorithms: algorithms.filter((a) => a.category === 'Backtracking') },
  {
    name: 'Divide and Conquer',
    algorithms: algorithms.filter((a) => a.category === 'Divide and Conquer'),
  },
  { name: 'Math', algorithms: algorithms.filter((a) => a.category === 'Math') },
]
