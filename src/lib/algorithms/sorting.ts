import type { Algorithm, Step, HighlightType } from '@lib/types'
import { d } from '@lib/algorithms/shared'

// ============================================================
// 冒泡排序
// ============================================================
const bubbleSort: Algorithm = {
  id: 'bubble-sort',
  name: '冒泡排序',
  category: 'Sorting',
  difficulty: 'easy',
  visualization: 'array',
  code: `function bubbleSort(array) {
  const n = array.length;

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (array[j] > array[j + 1]) {
        // 交换相邻元素
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
      }
    }
  }

  return array;
}`,
  description: `冒泡排序

冒泡排序是一种简单的基于比较的排序算法。它反复遍历列表，比较相邻元素，如果顺序错误则交换它们。

算法得名于较小的元素会像气泡一样慢慢"浮"到列表顶部。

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

  generateSteps(locale = 'en') {
    const arr = [38, 27, 43, 3, 9, 82, 10]
    const steps: Step[] = []
    const sorted: number[] = []
    const n = arr.length

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(
        locale,
        '初始数组。冒泡排序将比较相邻元素，并在需要时交换它们。',
        'Arreglo inicial. Bubble Sort comparará elementos adyacentes y los intercambiará si es necesario.',
      ),
      codeLine: 1,
      variables: { n, array: `[${arr.join(', ')}]` },
    })

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        steps.push({
          array: [...arr],
          highlights: { [j]: 'comparing', [j + 1]: 'comparing' },
          sorted: [...sorted],
          description: d(
            locale,
            `比较 ${arr[j]} 和 ${arr[j + 1]}`,
            `Comparando ${arr[j]} y ${arr[j + 1]}`,
          ),
          codeLine: 5,
          variables: { i, j, n, 'array[j]': arr[j], 'array[j+1]': arr[j + 1] },
        })

        if (arr[j] > arr[j + 1]) {
          ;[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
          steps.push({
            array: [...arr],
            highlights: { [j]: 'swapped', [j + 1]: 'swapped' },
            sorted: [...sorted],
            description: d(
              locale,
              `已交换！${arr[j]} 和 ${arr[j + 1]}`,
              `¡Intercambiados! ${arr[j]} y ${arr[j + 1]}`,
            ),
            codeLine: 7,
            variables: { i, j, n, 'array[j]': arr[j], 'array[j+1]': arr[j + 1] },
          })
        }
      }
      sorted.push(n - i - 1)
    }

    sorted.push(0)
    steps.push({
      array: [...arr],
      highlights: {},
      sorted: Array.from({ length: n }, (_, i) => i),
      description: d(
        locale,
        '数组已排序！冒泡排序完成。',
        '¡Arreglo ordenado! Bubble Sort completado.',
      ),
      codeLine: 12,
      variables: { array: `[${arr.join(', ')}]` },
    })

    return steps
  },
}

// ============================================================
// 选择排序
// ============================================================
const selectionSort: Algorithm = {
  id: 'selection-sort',
  name: '选择排序',
  category: 'Sorting',
  difficulty: 'easy',
  visualization: 'array',
  code: `function selectionSort(array) {
  const n = array.length;

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;

    for (let j = i + 1; j < n; j++) {
      if (array[j] < array[minIndex]) {
        minIndex = j;
      }
    }

    if (minIndex !== i) {
      [array[i], array[minIndex]] = [array[minIndex], array[i]];
    }
  }

  return array;
}`,
  description: `选择排序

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

  generateSteps(locale = 'en') {
    const arr = [64, 25, 12, 22, 11, 90, 45]
    const steps: Step[] = []
    const sorted: number[] = []
    const n = arr.length

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: '初始数组。选择排序将找到最小值并将其放到开头。',
      codeLine: 1,
      variables: { n, array: `[${arr.join(', ')}]` },
    })

    for (let i = 0; i < n - 1; i++) {
      let minIndex = i

      steps.push({
        array: [...arr],
        highlights: { [i]: 'current', [minIndex]: 'minimum' },
        sorted: [...sorted],
        description: d(
          locale,
          `开始第 ${i + 1} 轮遍历。当前最小值：${arr[minIndex]} 位于索引 ${minIndex}`,
          `Iniciando pasada ${i + 1}. Mínimo actual: ${arr[minIndex]} en índice ${minIndex}`,
        ),
        codeLine: 4,
        variables: { i, minIndex, n, 'array[minIndex]': arr[minIndex] },
      })

      for (let j = i + 1; j < n; j++) {
        steps.push({
          array: [...arr],
          highlights: { [i]: 'current', [minIndex]: 'minimum', [j]: 'comparing' },
          sorted: [...sorted],
          description: d(
            locale,
            `比较 ${arr[j]} 与当前最小值 ${arr[minIndex]}`,
            `Comparando ${arr[j]} con el mínimo actual ${arr[minIndex]}`,
          ),
          codeLine: 7,
          variables: { i, j, minIndex, 'array[j]': arr[j], 'array[minIndex]': arr[minIndex] },
        })

        if (arr[j] < arr[minIndex]) {
          minIndex = j
          steps.push({
            array: [...arr],
            highlights: { [i]: 'current', [minIndex]: 'minimum' },
            sorted: [...sorted],
            description: d(
              locale,
              `找到新的最小值：${arr[minIndex]} 位于索引 ${minIndex}`,
              `Nuevo mínimo encontrado: ${arr[minIndex]} en índice ${minIndex}`,
            ),
            codeLine: 8,
            variables: { i, j, minIndex, 'array[j]': arr[j], 'array[minIndex]': arr[minIndex] },
          })
        }
      }

      if (minIndex !== i) {
        ;[arr[i], arr[minIndex]] = [arr[minIndex], arr[i]]
        steps.push({
          array: [...arr],
          highlights: { [i]: 'swapped', [minIndex]: 'swapped' },
          sorted: [...sorted],
          description: d(
            locale,
            `交换了 ${arr[i]} 和 ${arr[minIndex]}`,
            `Intercambiados ${arr[i]} y ${arr[minIndex]}`,
          ),
          codeLine: 13,
          variables: { i, minIndex, 'array[i]': arr[i], 'array[minIndex]': arr[minIndex] },
        })
      }

      sorted.push(i)
    }

    sorted.push(n - 1)
    steps.push({
      array: [...arr],
      highlights: {},
      sorted: Array.from({ length: n }, (_, i) => i),
      description: d(
        locale,
        '数组已排序！选择排序完成。',
        '¡Arreglo ordenado! Selection Sort completado.',
      ),
      codeLine: 17,
      variables: { array: `[${arr.join(', ')}]` },
    })

    return steps
  },
}

// ============================================================
// 插入排序
// ============================================================
const insertionSort: Algorithm = {
  id: 'insertion-sort',
  name: '插入排序',
  category: 'Sorting',
  difficulty: 'easy',
  visualization: 'array',
  code: `function insertionSort(array) {
  const n = array.length;

  for (let i = 1; i < n; i++) {
    const key = array[i];
    let j = i - 1;

    while (j >= 0 && array[j] > key) {
      array[j + 1] = array[j];
      j--;
    }

    array[j + 1] = key;
  }

  return array;
}`,
  description: `插入排序

插入排序一次构建一个已排序元素。它选取每个元素并将其插入到数组已排序部分的正确位置。

工作原理：
1. 从第二个元素开始（第一个元素已排序）
2. 选择当前元素作为"key"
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

  generateSteps(locale = 'en') {
    const arr = [12, 11, 13, 5, 6, 7, 42]
    const steps: Step[] = []
    const sorted: number[] = [0]
    const n = arr.length

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [0],
      description: d(
        locale,
        '初始数组。第一个元素被视为已排序。',
        'Arreglo inicial. El primer elemento se considera ordenado.',
      ),
      codeLine: 1,
      variables: { n, array: `[${arr.join(', ')}]` },
    })

    for (let i = 1; i < n; i++) {
      const key = arr[i]

      steps.push({
        array: [...arr],
        highlights: { [i]: 'selected' },
        sorted: [...sorted],
        description: d(
          locale,
          `选取元素 ${key}（索引 ${i}）插入到已排序部分`,
          `Seleccionando elemento ${key} en índice ${i} para insertar en la porción ordenada`,
        ),
        codeLine: 4,
        variables: { i, key, j: i - 1, n },
      })

      let j = i - 1
      while (j >= 0 && arr[j] > key) {
        steps.push({
          array: [...arr],
          highlights: { [j]: 'comparing', [j + 1]: 'selected' },
          sorted: [...sorted],
          description: d(
            locale,
            `${arr[j]} > ${key}，将 ${arr[j]} 向右移动`,
            `${arr[j]} > ${key}, desplazando ${arr[j]} a la derecha`,
          ),
          codeLine: 7,
          variables: { i, j, key, 'array[j]': arr[j] },
        })

        arr[j + 1] = arr[j]
        j--

        steps.push({
          array: [...arr],
          highlights: j >= 0 ? { [j]: 'comparing', [j + 1]: 'swapped' } : { [j + 1]: 'swapped' },
          sorted: [...sorted],
          description: d(
            locale,
            `已移动。正在检查下一个位置...`,
            'Desplazado. Verificando siguiente posición...',
          ),
          codeLine: 8,
          variables: { i, j, key, 'array[j+1]': arr[j + 1] },
        })
      }

      arr[j + 1] = key
      sorted.push(i)

      steps.push({
        array: [...arr],
        highlights: { [j + 1]: 'found' },
        sorted: [...sorted],
        description: d(
          locale,
          `已将 ${key} 插入到索引 ${j + 1}`,
          `Insertado ${key} en índice ${j + 1}`,
        ),
        codeLine: 11,
        variables: { i, j: j + 1, key },
      })
    }

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: Array.from({ length: n }, (_, i) => i),
      description: d(
        locale,
        '数组已排序！插入排序完成。',
        '¡Arreglo ordenado! Insertion Sort completado.',
      ),
      codeLine: 15,
      variables: { array: `[${arr.join(', ')}]` },
    })

    return steps
  },
}

// ============================================================
// 快速排序
// ============================================================
const quickSort: Algorithm = {
  id: 'quick-sort',
  name: '快速排序',
  category: 'Sorting',
  difficulty: 'intermediate',
  visualization: 'array',
  code: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pivotIdx = partition(arr, low, high);
    quickSort(arr, low, pivotIdx - 1);
    quickSort(arr, pivotIdx + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}`,
  description: `快速排序

快速排序是一种高效的分治排序算法。它通过选择一个"基准"元素并将数组围绕其进行分区来工作。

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

  generateSteps(locale = 'en') {
    const arr = [38, 27, 43, 3, 9, 82, 10]
    const steps: Step[] = []
    const sorted: number[] = []
    const n = arr.length

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(
        locale,
        '初始数组。快速排序将选择一个基准并围绕它对数组进行分区。',
        'Arreglo inicial. Quick Sort elegirá un pivote y particionará el arreglo alrededor de él.',
      ),
      codeLine: 1,
      variables: { low: 0, high: n - 1, array: `[${arr.join(', ')}]` },
    })

    function qs(low: number, high: number) {
      if (low > high) return
      if (low === high) {
        sorted.push(low)
        steps.push({
          array: [...arr],
          highlights: { [low]: 'sorted' },
          sorted: [...sorted],
          description: d(
            locale,
            `元素 ${arr[low]} 已在其最终位置（单个元素）`,
            `El elemento ${arr[low]} está en su posición final (elemento único)`,
          ),
          codeLine: 2,
          variables: { low, high, 'arr[low]': arr[low] },
        })
        return
      }

      const pivot = arr[high]
      let i = low - 1

      // 显示基准选择
      steps.push({
        array: [...arr],
        highlights: { [high]: 'pivot' },
        sorted: [...sorted],
        description: d(
          locale,
          `正在分区 [${low}..${high}]。基准：${arr[high]}`,
          `Particionando [${low}..${high}]. Pivote: ${arr[high]}`,
        ),
        codeLine: 10,
        variables: { low, high, pivot, i },
      })

      for (let j = low; j < high; j++) {
        steps.push({
          array: [...arr],
          highlights: { [j]: 'comparing', [high]: 'pivot' },
          sorted: [...sorted],
          description: d(
            locale,
            `比较 ${arr[j]} 与基准 ${pivot}`,
            `Comparando ${arr[j]} con pivote ${pivot}`,
          ),
          codeLine: 14,
          variables: { j, i, pivot, 'arr[j]': arr[j] },
        })

        if (arr[j] <= pivot) {
          i++
          if (i !== j) {
            ;[arr[i], arr[j]] = [arr[j], arr[i]]
            steps.push({
              array: [...arr],
              highlights: { [i]: 'swapped', [j]: 'swapped', [high]: 'pivot' },
              sorted: [...sorted],
              description: d(
                locale,
                `${arr[i]} <= 基准，交换位置 ${i} 和 ${j}`,
                `${arr[i]} <= pivote, intercambiadas posiciones ${i} y ${j}`,
              ),
              codeLine: 16,
              variables: { j, i, pivot, 'arr[i]': arr[i], 'arr[j]': arr[j] },
            })
          }
        }
      }

      ;[arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
      const pivotIdx = i + 1
      sorted.push(pivotIdx)

      steps.push({
        array: [...arr],
        highlights: { [pivotIdx]: 'found' },
        sorted: [...sorted],
        description: d(
          locale,
          `基准 ${arr[pivotIdx]} 已放置在最终位置 ${pivotIdx}`,
          `Pivote ${arr[pivotIdx]} colocado en posición final ${pivotIdx}`,
        ),
        codeLine: 20,
        variables: { pivotIdx, 'arr[pivotIdx]': arr[pivotIdx] },
      })

      qs(low, pivotIdx - 1)
      qs(pivotIdx + 1, high)
    }

    qs(0, n - 1)

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: Array.from({ length: n }, (_, i) => i),
      description: d(
        locale,
        '数组已排序！快速排序完成。',
        '¡Arreglo ordenado! Quick Sort completado.',
      ),
      codeLine: 6,
      variables: { array: `[${arr.join(', ')}]` },
    })

    return steps
  },
}

// ============================================================
// 归并排序
// ============================================================
const mergeSort: Algorithm = {
  id: 'merge-sort',
  name: '归并排序',
  category: 'Sorting',
  difficulty: 'intermediate',
  visualization: 'array',
  code: `function mergeSort(arr, start = 0, end = arr.length - 1) {
  if (start >= end) return;

  const mid = Math.floor((start + end) / 2);
  mergeSort(arr, start, mid);
  mergeSort(arr, mid + 1, end);
  merge(arr, start, mid, end);
}

function merge(arr, start, mid, end) {
  const temp = [];
  let i = start, j = mid + 1;

  while (i <= mid && j <= end) {
    if (arr[i] <= arr[j]) {
      temp.push(arr[i++]);
    } else {
      temp.push(arr[j++]);
    }
  }

  while (i <= mid) temp.push(arr[i++]);
  while (j <= end) temp.push(arr[j++]);

  for (let k = 0; k < temp.length; k++) {
    arr[start + k] = temp[k];
  }
}`,
  description: `归并排序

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

  generateSteps(locale = 'en') {
    const arr = [38, 27, 43, 3, 9, 82, 10]
    const steps: Step[] = []
    const n = arr.length

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(
        locale,
        '初始数组。归并排序将分割并合并已排序的子数组。',
        'Arreglo inicial. Merge Sort dividirá y mezclará mitades ordenadas.',
      ),
      codeLine: 1,
      variables: { array: `[${arr.join(', ')}]` },
    })

    function ms(start: number, end: number) {
      if (start >= end) return

      const mid = Math.floor((start + end) / 2)

      const leftH: Record<number, HighlightType> = {}
      const rightH: Record<number, HighlightType> = {}
      for (let i = start; i <= mid; i++) leftH[i] = 'left'
      for (let i = mid + 1; i <= end; i++) rightH[i] = 'right'

      steps.push({
        array: [...arr],
        highlights: { ...leftH, ...rightH },
        sorted: [],
        description: d(
          locale,
          `将 [${start}..${end}] 分为 [${start}..${mid}] 和 [${mid + 1}..${end}]`,
          `Dividiendo [${start}..${end}] en [${start}..${mid}] y [${mid + 1}..${end}]`,
        ),
        codeLine: 4,
        variables: { start, end, mid },
      })

      ms(start, mid)
      ms(mid + 1, end)

      // 合并
      const temp: number[] = []
      let i = start,
        j = mid + 1

      while (i <= mid && j <= end) {
        steps.push({
          array: [...arr],
          highlights: { [i]: 'left', [j]: 'right' },
          sorted: [],
          description: d(
            locale,
            `合并中：比较 ${arr[i]}（左）和 ${arr[j]}（右）`,
            `Mezclando: comparando ${arr[i]} (izquierda) y ${arr[j]} (derecha)`,
          ),
          codeLine: 14,
          variables: {
            i,
            j,
            start,
            mid,
            end,
            'arr[i]': arr[i],
            'arr[j]': arr[j],
            temp: `[${temp.join(', ')}]`,
          },
        })

        if (arr[i] <= arr[j]) {
          temp.push(arr[i++])
        } else {
          temp.push(arr[j++])
        }
      }

      while (i <= mid) temp.push(arr[i++])
      while (j <= end) temp.push(arr[j++])

      for (let k = 0; k < temp.length; k++) {
        arr[start + k] = temp[k]
      }

      const mergedH: Record<number, HighlightType> = {}
      for (let k = start; k <= end; k++) mergedH[k] = 'merged'

      steps.push({
        array: [...arr],
        highlights: mergedH,
        sorted: [],
        description: d(
          locale,
          `已合并 [${start}..${end}]：[${arr.slice(start, end + 1).join(', ')}]`,
          `Mezclado [${start}..${end}]: [${arr.slice(start, end + 1).join(', ')}]`,
        ),
        codeLine: 25,
        variables: { start, end, result: `[${arr.slice(start, end + 1).join(', ')}]` },
      })
    }

    ms(0, n - 1)

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: Array.from({ length: n }, (_, i) => i),
      description: d(
        locale,
        '数组已排序！归并排序完成。',
        '¡Arreglo ordenado! Merge Sort completado.',
      ),
      codeLine: 1,
      variables: { array: `[${arr.join(', ')}]` },
    })

    return steps
  },
}

// ============================================================
// 堆排序
// ============================================================
const heapSort: Algorithm = {
  id: 'heap-sort',
  name: '堆排序',
  category: 'Sorting',
  difficulty: 'intermediate',
  visualization: 'array',
  code: `function heapSort(array) {
  const n = array.length;

  // 构建最大堆
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(array, n, i);
  }

  // 从堆中提取元素
  for (let i = n - 1; i > 0; i--) {
    [array[0], array[i]] = [array[i], array[0]];
    heapify(array, i, 0);
  }

  return array;
}

function heapify(array, size, root) {
  let largest = root;
  const left = 2 * root + 1;
  const right = 2 * root + 2;

  if (left < size && array[left] > array[largest]) {
    largest = left;
  }

  if (right < size && array[right] > array[largest]) {
    largest = right;
  }

  if (largest !== root) {
    [array[root], array[largest]] = [array[largest], array[root]];
    heapify(array, size, largest);
  }
}`,
  description: `堆排序

堆排序是一种基于比较的排序算法，使用二叉堆数据结构。它首先从数组构建一个最大堆，然后重复提取最大元素并将其放到末尾。

工作原理：
1. 从输入数组构建最大堆
2. 将根节点（最大值）与最后一个元素交换
3. 将堆大小减一并堆化根节点
4. 重复直到堆为空

时间复杂度：
  最好：O(n log n)
  平均：O(n log n)
  最差：O(n log n)

空间复杂度：O(1) —— 原地排序

属性：
  - 不稳定
  - 非自适应
  - 原地排序
  - 无论输入如何都保证 O(n log n)

当最坏情况下的性能很重要且不需要稳定性时非常有用。`,

  generateSteps(locale = 'en') {
    const arr = [38, 27, 43, 3, 9, 82, 10]
    const steps: Step[] = []
    const n = arr.length
    const sortedIndices: number[] = []

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: '初始数组。堆排序将构建最大堆，然后反复提取最大值。',
      codeLine: 1,
      variables: { n, array: `[${arr.join(', ')}]` },
    })

    function heapify(size: number, root: number) {
      let largest = root
      const left = 2 * root + 1
      const right = 2 * root + 2

      if (left < size) {
        steps.push({
          array: [...arr],
          highlights: { [root]: 'comparing', [left]: 'comparing' },
          sorted: [...sortedIndices],
          description: d(
            locale,
            `堆化：比较父节点 ${arr[root]}（索引 ${root}）与左子节点 ${arr[left]}（索引 ${left}）`,
            `Heapify: comparando padre ${arr[root]} (índice ${root}) con hijo izquierdo ${arr[left]} (índice ${left})`,
          ),
          codeLine: 23,
          variables: { root, left, right, largest, size },
        })
        if (arr[left] > arr[largest]) {
          largest = left
        }
      }

      if (right < size) {
        steps.push({
          array: [...arr],
          highlights: { [root]: 'comparing', [right]: 'comparing' },
          sorted: [...sortedIndices],
          description: d(
            locale,
            `堆化：比较 ${arr[root]}（索引 ${root}）与右子节点 ${arr[right]}（索引 ${right}）`,
            `Heapify: comparando ${arr[root]} (índice ${root}) con hijo derecho ${arr[right]} (índice ${right})`,
          ),
          codeLine: 27,
          variables: { root, left, right, largest, size },
        })
        if (arr[right] > arr[largest]) {
          largest = right
        }
      }

      if (largest !== root) {
        ;[arr[root], arr[largest]] = [arr[largest], arr[root]]
        steps.push({
          array: [...arr],
          highlights: { [root]: 'swapped', [largest]: 'swapped' },
          sorted: [...sortedIndices],
          description: d(
            locale,
            `交换了 ${arr[root]} 和 ${arr[largest]}`,
            `Intercambiados ${arr[root]} y ${arr[largest]}`,
          ),
          codeLine: 33,
          variables: { root, largest },
        })
        heapify(size, largest)
      }
    }

    // 构建最大堆
    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(
        locale,
        '阶段 1：从数组构建最大堆。',
        'Fase 1: Construyendo max-heap a partir del arreglo.',
      ),
      codeLine: 5,
      variables: { n },
    })

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      steps.push({
        array: [...arr],
        highlights: { [i]: 'current' },
        sorted: [],
        description: d(
          locale,
          `堆化以索引 ${i}（值为 ${arr[i]}）为根的子树`,
          `Heapificando subárbol con raíz en índice ${i} (valor ${arr[i]})`,
        ),
        codeLine: 6,
        variables: { i },
      })
      heapify(n, i)
    }

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(
        locale,
        `最大堆已构建：[${arr.join(', ')}]。阶段 2：提取元素。`,
        `Max-heap construido: [${arr.join(', ')}]. Fase 2: Extraer elementos.`,
      ),
      codeLine: 10,
      variables: { heap: `[${arr.join(', ')}]` },
    })

    // 提取元素
    for (let i = n - 1; i > 0; i--) {
      steps.push({
        array: [...arr],
        highlights: { [0]: 'selected', [i]: 'selected' },
        sorted: [...sortedIndices],
        description: d(
          locale,
          `交换最大元素 ${arr[0]} 与索引 ${i} 处的元素 ${arr[i]}`,
          `Intercambiar elemento máximo ${arr[0]} con elemento ${arr[i]} en índice ${i}`,
        ),
        codeLine: 11,
        variables: { i, max: arr[0] },
      })
      ;[arr[0], arr[i]] = [arr[i], arr[0]]
      sortedIndices.push(i)

      steps.push({
        array: [...arr],
        highlights: { [i]: 'sorted' },
        sorted: [...sortedIndices],
        description: d(
          locale,
          `${arr[i]} 已放置到最终位置。对剩余大小为 ${i} 的堆进行堆化。`,
          `${arr[i]} colocado en posición final. Heapificar heap restante de tamaño ${i}.`,
        ),
        codeLine: 12,
        variables: { i, sorted: arr[i] },
      })

      heapify(i, 0)
    }

    sortedIndices.push(0)
    steps.push({
      array: [...arr],
      highlights: {},
      sorted: Array.from({ length: n }, (_, i) => i),
      description: d(
        locale,
        '数组已排序！堆排序完成。',
        '¡Arreglo ordenado! Heap Sort completado.',
      ),
      codeLine: 15,
      variables: { array: `[${arr.join(', ')}]` },
    })

    return steps
  },
}

// ============================================================
// 计数排序
// ============================================================
const countingSort: Algorithm = {
  id: 'counting-sort',
  name: '计数排序',
  category: 'Sorting',
  difficulty: 'intermediate',
  visualization: 'array',
  code: `function countingSort(array) {
  const max = Math.max(...array);
  const count = new Array(max + 1).fill(0);
  const output = new Array(array.length);

  // 统计出现次数
  for (let i = 0; i < array.length; i++) {
    count[array[i]]++;
  }

  // 累加计数
  for (let i = 1; i <= max; i++) {
    count[i] += count[i - 1];
  }

  // 构建输出数组（反向遍历以保持稳定性）
  for (let i = array.length - 1; i >= 0; i--) {
    output[count[array[i]] - 1] = array[i];
    count[array[i]]--;
  }

  return output;
}`,
  description: `计数排序

计数排序是一种非比较型整数排序算法。它统计每个值的出现次数，并使用算术计算每个元素在输出中的正确位置。

工作原理：
1. 找到数组中的最大值
2. 创建计数数组并统计每个元素出现的次数
3. 计算累加计数以确定位置
4. 通过将元素放到正确位置来构建输出数组

时间复杂度：
  最好：O(n + k)
  平均：O(n + k)
  最差：O(n + k)
  其中 k 是输入值的范围

空间复杂度：O(n + k) —— 需要额外的数组

属性：
  - 稳定排序
  - 非比较型
  - 非原地排序
  - 当 k = O(n) 时非常高效

非常适合于在已知有限范围内对整数进行排序。`,

  generateSteps(locale = 'en') {
    const arr = [4, 2, 2, 8, 3, 3, 1]
    const steps: Step[] = []
    const n = arr.length
    const max = Math.max(...arr)
    const count = new Array(max + 1).fill(0)
    const output: number[] = new Array(n).fill(0)

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(
        locale,
        '初始数组。计数排序将统计每个值的出现次数以确定排序位置。',
        'Arreglo inicial. Counting Sort contará las ocurrencias de cada valor para determinar posiciones ordenadas.',
      ),
      codeLine: 1,
      variables: { n, max, array: `[${arr.join(', ')}]` },
    })

    // 计数阶段
    for (let i = 0; i < n; i++) {
      count[arr[i]]++
      steps.push({
        array: [...arr],
        highlights: { [i]: 'current' },
        sorted: [],
        description: d(
          locale,
          `统计元素 ${arr[i]}（索引 ${i}）。count[${arr[i]}] = ${count[arr[i]]}`,
          `Contando elemento ${arr[i]} en índice ${i}. count[${arr[i]}] = ${count[arr[i]]}`,
        ),
        codeLine: 8,
        variables: { i, 'array[i]': arr[i], count: `[${count.join(', ')}]` },
      })
    }

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(
        locale,
        `统计完成：[${count.join(', ')}]。正在计算累加计数。`,
        `Conteo completo: [${count.join(', ')}]. Calculando conteos acumulados.`,
      ),
      codeLine: 12,
      variables: { count: `[${count.join(', ')}]` },
    })

    // 累加计数
    for (let i = 1; i <= max; i++) {
      count[i] += count[i - 1]
    }

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(
        locale,
        `累加计数：[${count.join(', ')}]。现在将元素放置到排序位置。`,
        `Conteos acumulados: [${count.join(', ')}]. Colocando elementos en posiciones ordenadas.`,
      ),
      codeLine: 14,
      variables: { count: `[${count.join(', ')}]` },
    })

    // 构建输出数组
    const placed: boolean[] = new Array(n).fill(false)
    for (let i = n - 1; i >= 0; i--) {
      const pos = count[arr[i]] - 1
      output[pos] = arr[i]
      count[arr[i]]--
      placed[pos] = true

      const h: Record<number, HighlightType> = {}
      for (let k = 0; k < n; k++) {
        if (placed[k]) h[k] = 'sorted'
      }
      h[pos] = 'active'

      steps.push({
        array: [...output],
        highlights: h,
        sorted: [],
        description: d(
          locale,
          `将 ${arr[i]} 放置到输出位置 ${pos}`,
          `Colocando ${arr[i]} en posición de salida ${pos}`,
        ),
        codeLine: 18,
        variables: { i, 'array[i]': arr[i], pos, output: `[${output.join(', ')}]` },
      })
    }

    steps.push({
      array: [...output],
      highlights: {},
      sorted: Array.from({ length: n }, (_, i) => i),
      description: d(
        locale,
        '数组已排序！计数排序完成。',
        '¡Arreglo ordenado! Counting Sort completado.',
      ),
      codeLine: 22,
      variables: { output: `[${output.join(', ')}]` },
    })

    return steps
  },
}

// ============================================================
// 基数排序
// ============================================================
const radixSort: Algorithm = {
  id: 'radix-sort',
  name: '基数排序',
  category: 'Sorting',
  difficulty: 'intermediate',
  visualization: 'array',
  code: `function radixSort(array) {
  const max = Math.max(...array);

  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    countingSortByDigit(array, exp);
  }

  return array;
}

function countingSortByDigit(array, exp) {
  const n = array.length;
  const output = new Array(n);
  const count = new Array(10).fill(0);

  for (let i = 0; i < n; i++) {
    const digit = Math.floor(array[i] / exp) % 10;
    count[digit]++;
  }

  for (let i = 1; i < 10; i++) {
    count[i] += count[i - 1];
  }

  for (let i = n - 1; i >= 0; i--) {
    const digit = Math.floor(array[i] / exp) % 10;
    output[count[digit] - 1] = array[i];
    count[digit]--;
  }

  for (let i = 0; i < n; i++) {
    array[i] = output[i];
  }
}`,
  description: `基数排序

基数排序是一种非比较型排序算法，通过处理整数的各个数位进行排序。它使用计数排序作为子程序，按每个数位（从最低有效位到最高有效位）进行排序。

工作原理：
1. 找到最大值以确定数字的位数
2. 对每个数位（个位、十位、百位...）：
   a. 使用计数排序按该数位对元素排序
   b. 保留前一次遍历的相对顺序（稳定性）
3. 处理完所有数位后，数组有序

时间复杂度：
  最好：O(d × (n + k))
  平均：O(d × (n + k))
  最差：O(d × (n + k))
  其中 d 是位数，k 是基数（十进制为 10）

空间复杂度：O(n + k) —— 需要额外的数组

属性：
  - 稳定排序
  - 非比较型
  - 非原地排序
  - 对于具有固定位数的整数非常高效

非常适合于对大量整数或固定长度的字符串进行排序。`,

  generateSteps(locale = 'en') {
    const arr = [170, 45, 75, 90, 802, 24, 2, 66]
    const steps: Step[] = []
    const n = arr.length
    const max = Math.max(...arr)

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(
        locale,
        '初始数组。基数排序将按数位从最低有效位到最高有效位排序。',
        'Arreglo inicial. Radix Sort ordenará dígito a dígito, del menos significativo al más significativo.',
      ),
      codeLine: 1,
      variables: { n, max, array: `[${arr.join(', ')}]` },
    })

    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
      const digitName = exp === 1 ? 'ones' : exp === 10 ? 'tens' : 'hundreds'
      const digitNameEs = exp === 1 ? 'unidades' : exp === 10 ? 'decenas' : 'centenas'
      const digits = arr.map((x) => Math.floor(x / exp) % 10)

      const allCurrentH: Record<number, HighlightType> = {}
      for (let j = 0; j < n; j++) allCurrentH[j] = 'current'

      steps.push({
        array: [...arr],
        highlights: allCurrentH,
        sorted: [],
        description: d(
          locale,
          `按${digitName === 'ones' ? '个' : digitName === 'tens' ? '十' : '百'}位排序。各位数字：[${digits.join(', ')}]`,
          `Ordenando por dígito de ${digitNameEs}. Dígitos: [${digits.join(', ')}]`,
        ),
        codeLine: 4,
        variables: { exp, digits: `[${digits.join(', ')}]` },
      })

      // 按数位进行计数排序
      const output = new Array(n)
      const count = new Array(10).fill(0)

      for (let i = 0; i < n; i++) {
        const digit = Math.floor(arr[i] / exp) % 10
        count[digit]++
      }

      for (let i = 1; i < 10; i++) {
        count[i] += count[i - 1]
      }

      for (let i = n - 1; i >= 0; i--) {
        const digit = Math.floor(arr[i] / exp) % 10
        output[count[digit] - 1] = arr[i]
        count[digit]--
      }

      for (let i = 0; i < n; i++) {
        arr[i] = output[i]
      }

      const allActiveH: Record<number, HighlightType> = {}
      for (let j = 0; j < n; j++) allActiveH[j] = 'active'

      steps.push({
        array: [...arr],
        highlights: allActiveH,
        sorted: [],
        description: d(
          locale,
          `按${digitName === 'ones' ? '个' : digitName === 'tens' ? '十' : '百'}位排序后：[${arr.join(', ')}]`,
          `Después de ordenar por dígito de ${digitNameEs}: [${arr.join(', ')}]`,
        ),
        codeLine: 5,
        variables: { exp, array: `[${arr.join(', ')}]` },
      })
    }

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: Array.from({ length: n }, (_, i) => i),
      description: d(
        locale,
        '数组已排序！基数排序完成。',
        '¡Arreglo ordenado! Radix Sort completado.',
      ),
      codeLine: 8,
      variables: { array: `[${arr.join(', ')}]` },
    })

    return steps
  },
}

// ============================================================
// 希尔排序
// ============================================================
const shellSort: Algorithm = {
  id: 'shell-sort',
  name: '希尔排序',
  category: 'Sorting',
  difficulty: 'intermediate',
  visualization: 'array',
  code: `function shellSort(array) {
  const n = array.length;

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < n; i++) {
      const temp = array[i];
      let j = i;

      while (j >= gap && array[j - gap] > temp) {
        array[j] = array[j - gap];
        j -= gap;
      }

      array[j] = temp;
    }
  }

  return array;
}`,
  description: `希尔排序

希尔排序是插入排序的一种优化，允许交换相距较远的元素。它使用递减的间隔序列逐步对元素进行排序，最后在接近有序的数组上执行一次标准插入排序（间隔为 1）。

工作原理：
1. 从一个较大的间隔开始（通常为 n/2）
2. 对每个间隔值执行间隔插入排序
3. 减小间隔（通常减半）
4. 当间隔为 1 时，对接近有序的数组执行最终插入排序

时间复杂度：
  最好：O(n log n)
  平均：O(n^1.25) —— 取决于间隔序列
  最差：O(n²) —— 使用 n/2 间隔序列时

空间复杂度：O(1) —— 原地排序

属性：
  - 不稳定
  - 自适应
  - 原地排序
  - 性能很大程度上取决于间隔序列的选择

一个良好的通用算法；对于中等大小的数组比插入排序快得多。`,

  generateSteps(locale = 'en') {
    const arr = [38, 27, 43, 3, 9, 82, 10]
    const steps: Step[] = []
    const n = arr.length

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: [],
      description: d(
        locale,
        '初始数组。希尔排序使用递减的间隔序列先对距离较远的元素进行排序。',
        'Arreglo inicial. Shell Sort usa secuencias de brechas decrecientes para ordenar primero elementos lejanos.',
      ),
      codeLine: 1,
      variables: { n, array: `[${arr.join(', ')}]` },
    })

    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      steps.push({
        array: [...arr],
        highlights: {},
        sorted: [],
        description: d(locale, `开始间隔为 ${gap} 的遍历`, `Iniciando pasada con brecha = ${gap}`),
        codeLine: 4,
        variables: { gap },
      })

      for (let i = gap; i < n; i++) {
        const temp = arr[i]
        let j = i

        steps.push({
          array: [...arr],
          highlights: { [i]: 'current' },
          sorted: [],
          description: d(
            locale,
            `间隔 ${gap}：插入元素 ${arr[i]}（索引 ${i}）`,
            `Brecha ${gap}: Insertando elemento ${arr[i]} en índice ${i}`,
          ),
          codeLine: 6,
          variables: { gap, i, temp, j },
        })

        while (j >= gap && arr[j - gap] > temp) {
          steps.push({
            array: [...arr],
            highlights: { [j]: 'comparing', [j - gap]: 'comparing' },
            sorted: [],
            description: d(
              locale,
              `比较：${arr[j - gap]}（索引 ${j - gap}） > ${temp} —— 向右移动`,
              `Comparando: ${arr[j - gap]} (índice ${j - gap}) > ${temp} — desplazar a la derecha`,
            ),
            codeLine: 9,
            variables: { gap, i, j, temp, 'array[j-gap]': arr[j - gap] },
          })

          arr[j] = arr[j - gap]
          j -= gap

          steps.push({
            array: [...arr],
            highlights: { [j + gap]: 'swapped' },
            sorted: [],
            description: d(
              locale,
              `已将 ${arr[j + gap]} 移动到索引 ${j + gap}`,
              `Desplazado ${arr[j + gap]} al índice ${j + gap}`,
            ),
            codeLine: 10,
            variables: { gap, i, j, temp },
          })
        }

        if (j !== i) {
          arr[j] = temp
          steps.push({
            array: [...arr],
            highlights: { [j]: 'selected' },
            sorted: [],
            description: d(
              locale,
              `已将 ${temp} 放置到索引 ${j}`,
              `Colocado ${temp} en índice ${j}`,
            ),
            codeLine: 14,
            variables: { gap, i, j, temp },
          })
        }
      }

      steps.push({
        array: [...arr],
        highlights: {},
        sorted: [],
        description: d(
          locale,
          `间隔 ${gap} 遍历完成：[${arr.join(', ')}]`,
          `Pasada con brecha ${gap} completa: [${arr.join(', ')}]`,
        ),
        codeLine: 16,
        variables: { gap, array: `[${arr.join(', ')}]` },
      })
    }

    steps.push({
      array: [...arr],
      highlights: {},
      sorted: Array.from({ length: n }, (_, i) => i),
      description: d(
        locale,
        '数组已排序！希尔排序完成。',
        '¡Arreglo ordenado! Shell Sort completado.',
      ),
      codeLine: 18,
      variables: { array: `[${arr.join(', ')}]` },
    })

    return steps
  },
}

// ============================================================
// 桶排序
// ============================================================
const bucketSort: Algorithm = {
  id: 'bucket-sort',
  name: '桶排序',
  category: 'Sorting',
  difficulty: 'intermediate',
  visualization: 'concept',
  code: `function bucketSort(array, bucketSize = 5) {
  if (array.length === 0) return array;

  // 1. 查找最小值和最大值
  let min = array[0];
  let max = array[0];
  for (let i = 1; i < array.length; i++) {
    if (array[i] < min) min = array[i];
    else if (array[i] > max) max = array[i];
  }

  // 2. 初始化桶
  const bucketCount = Math.floor((max - min) / bucketSize) + 1;
  const buckets = new Array(bucketCount);
  for (let i = 0; i < buckets.length; i++) {
    buckets[i] = [];
  }

  // 3. 将元素分配到桶中
  for (let i = 0; i < array.length; i++) {
    const bucketIndex = Math.floor((array[i] - min) / bucketSize);
    buckets[bucketIndex].push(array[i]);
  }

  // 4. 对每个桶排序并连接
  array.length = 0;
  for (let i = 0; i < buckets.length; i++) {
    insertionSort(buckets[i]);
    for (let j = 0; j < buckets[i].length; j++) {
      array.push(buckets[i][j]);
    }
  }

  return array;
}`,
  description: `桶排序

桶排序是一种基于分布的排序算法，通过将数组划分为若干个桶来工作。然后分别对每个桶进行排序，可以使用不同的排序算法或递归地应用桶排序。

工作原理：
1. 查找数组中的最大值和最小值
2. 确定桶的数量并初始化它们
3. 根据元素的值将其分配到对应的桶中
4. 对每个非空桶进行排序（通常使用插入排序）
5. 将所有已排序的桶连接回原数组

时间复杂度：
  最好：O(n + k) —— 当元素均匀分布时
  平均：O(n + k)
  最差：O(n²) —— 当元素集中在一个桶中时

空间复杂度：O(n + k) —— 其中 k 是桶的数量

属性：
  - 稳定排序（如果底层排序是稳定的）
  - 非原地排序
  - 效率取决于输入数据的分布

非常适合于对浮点数或在某个范围内均匀分布的数据进行排序。`,

  generateSteps(locale = 'en') {
    const arr = [22, 45, 12, 8, 10, 6, 72, 81, 33, 18, 50, 14]
    const steps: Step[] = []
    const n = arr.length
    const bucketSize = 20

    // 阶段 1：查找范围（最小/最大循环）
    let min = arr[0]
    let max = arr[0]

    // 初始最小/最大步骤
    steps.push({
      array: [...arr],
      highlights: { 0: 'comparing' },
      concept: {
        type: 'buckets',
        array: [...arr],
        buckets: [],
        phase: 'initializing',
        currentElementIndex: 0,
        min,
        max,
        operation: d(
          locale,
          '步骤 1：查找范围（最小值和最大值）',
          'Paso 1: Buscando el rango (mín y máx)',
        ),
      },
      description: d(
        locale,
        `从第一个元素开始：将初始最小值和最大值设为 ${arr[0]}。`,
        `Empezando con el primer elemento: estableciendo mín y máx inicial en ${arr[0]}.`,
      ),
      codeLine: 5,
      variables: { min, max },
    })

    for (let i = 1; i < n; i++) {
      const isNewMin = arr[i] < min
      const isNewMax = arr[i] > max

      if (isNewMin) min = arr[i]
      if (isNewMax) max = arr[i]

      steps.push({
        array: [...arr],
        highlights: { [i]: 'comparing' },
        concept: {
          type: 'buckets',
          array: [...arr],
          buckets: [],
          phase: 'initializing',
          currentElementIndex: i,
          min,
          max,
          operation: d(locale, `检查元素 ${i}：${arr[i]}`, `Verificando elemento ${i}: ${arr[i]}`),
        },
        description: d(
          locale,
          `检查 ${arr[i]}。${isNewMin ? '发现新的最小值！' : isNewMax ? '发现新的最大值！' : '范围保持不变。'} 当前最小值：${min}，最大值：${max}。`,
          `Verificando ${arr[i]}. ${isNewMin ? '¡Nuevo mín!' : isNewMax ? '¡Nuevo máx!' : 'El rango se mantiene.'} Mín actual: ${min}, máx: ${max}.`,
        ),
        codeLine: 5,
        variables: { i, min, max, 'array[i]': arr[i] },
      })
    }

    // 阶段 2：创建桶
    const bucketCount = Math.floor((max - min) / bucketSize) + 1
    const finalBuckets: number[][] = Array.from({ length: bucketCount }, () => [])

    // 显示出现的空桶
    steps.push({
      array: [...arr],
      concept: {
        type: 'buckets',
        array: [...arr],
        buckets: Array.from({ length: bucketCount }, () => []),
        phase: 'initializing',
        min,
        max,
        bucketSize,
        operation: d(
          locale,
          `步骤 2：创建 ${bucketCount} 个桶`,
          `Paso 2: Creando ${bucketCount} cubetas`,
        ),
      },
      description: d(
        locale,
        `范围为 [${min}..${max}]，桶大小为 ${bucketSize}，我们创建 ${bucketCount} 个空桶。`,
        `Con el rango [${min}..${max}] y tamaño ${bucketSize}, creamos ${bucketCount} cubetas vacías.`,
      ),
      codeLine: 13,
      variables: { min, max, bucketCount, bucketSize },
    })

    // 阶段 3：分配
    const buckets: number[][] = Array.from({ length: bucketCount }, () => [])
    for (let i = 0; i < n; i++) {
      const bucketIndex = Math.floor((arr[i] - min) / bucketSize)
      buckets[bucketIndex].push(arr[i])

      steps.push({
        array: [...arr],
        highlights: { [i]: 'active' },
        concept: {
          type: 'buckets',
          array: [...arr],
          buckets: buckets.map((b) => [...b]),
          range: { min, max },
          min,
          max,
          bucketSize,
          currentElementIndex: i,
          activeBucketIndex: bucketIndex,
          phase: 'distributing',
          operation: d(
            locale,
            `分配 ${arr[i]} → 桶 ${bucketIndex}`,
            `Distribuyendo ${arr[i]} → Cubeta ${bucketIndex}`,
          ),
        },
        description: d(
          locale,
          `元素 ${arr[i]} 属于桶 ${bucketIndex}（范围 ${min + bucketIndex * bucketSize}-${min + (bucketIndex + 1) * bucketSize - 1}）。`,
          `El elemento ${arr[i]} pertenece a la cubeta ${bucketIndex} (rango ${min + bucketIndex * bucketSize}-${min + (bucketIndex + 1) * bucketSize - 1}).`,
        ),
        codeLine: 20,
        variables: { i, 'array[i]': arr[i], bucketIndex },
      })
    }

    // 阶段 4：选择与排序
    const collected: number[] = []

    for (let i = 0; i < bucketCount; i++) {
      if (buckets[i].length > 0) {
        // 桶内逐步插入排序
        const bucketArr = [...buckets[i]]
        for (let k = 1; k < bucketArr.length; k++) {
          let key = bucketArr[k]
          let l = k - 1

          steps.push({
            array: [...arr],
            concept: {
              type: 'buckets',
              array: [...arr],
              buckets: buckets.map((b, idx) => (idx === i ? [...bucketArr] : [...b])),
              range: { min, max },
              min,
              max,
              bucketSize,
              activeBucketIndex: i,
              innerHighlights: { [k]: 'current', [l]: 'comparing' },
              phase: 'sorting',
              operation: d(
                locale,
                `桶 ${i}：比较 ${bucketArr[k]} 和 ${bucketArr[l]}`,
                `Cubeta ${i}: Comparando ${bucketArr[k]} y ${bucketArr[l]}`,
              ),
            },
            description: d(
              locale,
              `桶 ${i}：检查 ${bucketArr[k]} 是否应放在 ${bucketArr[l]} 之前。`,
              `Cubeta ${i}: Verificando si ${bucketArr[k]} debe ir antes de ${bucketArr[l]}.`,
            ),
            codeLine: 27,
            variables: { bucketIndex: i, comparing: `${bucketArr[k]} < ${bucketArr[l]}` },
          })

          while (l >= 0 && bucketArr[l] > key) {
            bucketArr[l + 1] = bucketArr[l]
            l = l - 1

            steps.push({
              array: [...arr],
              concept: {
                type: 'buckets',
                array: [...arr],
                buckets: buckets.map((b, idx) => (idx === i ? [...bucketArr] : [...b])),
                range: { min, max },
                min,
                max,
                bucketSize,
                activeBucketIndex: i,
                innerHighlights: { [l + 1]: 'active', [l + 2]: 'active' },
                phase: 'sorting',
                operation: d(locale, `桶 ${i}：移动元素`, `Cubeta ${i}: Desplazando elementos`),
              },
              description: d(
                locale,
                `桶 ${i}：将 ${bucketArr[l + 1]} 向右移动。`,
                `Cubeta ${i}: Desplazando ${bucketArr[l + 1]} a la derecha.`,
              ),
              codeLine: 27,
              variables: { bucketIndex: i, key },
            })
          }
          bucketArr[l + 1] = key

          steps.push({
            array: [...arr],
            concept: {
              type: 'buckets',
              array: [...arr],
              buckets: buckets.map((b, idx) => (idx === i ? [...bucketArr] : [...b])),
              range: { min, max },
              min,
              max,
              bucketSize,
              activeBucketIndex: i,
              innerHighlights: { [l + 1]: 'found' },
              phase: 'sorting',
              operation: d(locale, `桶 ${i}：已放置 ${key}`, `Cubeta ${i}: Ubicado ${key}`),
            },
            description: d(
              locale,
              `桶 ${i}：已将 ${key} 放在其排序位置。`,
              `Cubeta ${i}: Ubicado ${key} en su posición ordenada.`,
            ),
            codeLine: 27,
            variables: { bucketIndex: i, position: l + 1 },
          })
        }

        // 该桶的最终更新
        buckets[i] = [...bucketArr]

        steps.push({
          array: [...arr],
          concept: {
            type: 'buckets',
            array: [...arr],
            buckets: buckets.map((b) => [...b]),
            range: { min, max },
            min,
            max,
            bucketSize,
            activeBucketIndex: i,
            phase: 'sorting',
            operation: d(locale, `桶 ${i} 已排序`, `Cubeta ${i} ordenada`),
          },
          description: d(
            locale,
            `桶 ${i} 现在已排序：[${buckets[i].join(', ')}]`,
            `La cubeta ${i} ahora está ordenada: [${buckets[i].join(', ')}]`,
          ),
          codeLine: 27,
          variables: { bucketIndex: i },
        })

        // 收集
        for (let j = 0; j < buckets[i].length; j++) {
          collected.push(buckets[i][j])
          steps.push({
            array: [...collected, ...arr.slice(collected.length)],
            highlights: { [collected.length - 1]: 'found' },
            concept: {
              type: 'buckets',
              array: [...collected, ...arr.slice(collected.length)],
              buckets: buckets.map((b) => [...b]),
              range: { min, max },
              min,
              max,
              bucketSize,
              activeBucketIndex: i,
              currentElementIndex: collected.length - 1,
              innerHighlights: { [j]: 'found' },
              phase: 'collecting',
              operation: d(
                locale,
                `步骤 4：收集 ${buckets[i][j]}`,
                `Paso 4: Recolectando ${buckets[i][j]}`,
              ),
            },
            description: d(
              locale,
              `从桶 ${i} 收集 ${buckets[i][j]} 到最终数组。`,
              `Recolectando ${buckets[i][j]} de la cubeta ${i} al arreglo final.`,
            ),
            codeLine: 29,
            variables: { bucketIndex: i, element: buckets[i][j] },
          })
        }
      }
    }

    steps.push({
      array: [...collected],
      highlights: {},
      sorted: Array.from({ length: n }, (_, i) => i),
      concept: {
        type: 'buckets',
        array: [...collected],
        buckets: buckets.map((b) => [...b]),
        min,
        max,
        phase: 'collecting',
        operation: d(locale, '桶排序完成', 'Bucket Sort completado'),
      },
      description: d(
        locale,
        '所有桶已收集。数组现在已完全排序！',
        'Todas las cubetas han sido recolectadas. ¡El arreglo ahora está completamente ordenado!',
      ),
      codeLine: 1,
      variables: { totalElements: collected.length },
    })

    return steps
  },
}

export {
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
}
