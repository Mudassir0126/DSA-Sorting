export type StepAction =
  | "idle"
  | "compare"
  | "swap"
  | "mark-min"
  | "sorted"
  | "complete";

export type SortStep = {
  array: number[];
  comparedIndices?: number[];
  swappedIndices?: number[];
  sortedIndices?: number[];
  minIndex?: number | null;
  action: StepAction;
  message: string;
};

const sortedIndicesFrom = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, index) => start + index);

export const createRandomArray = (size = 10) =>
  Array.from({ length: size }, () => Math.floor(Math.random() * 85) + 15);

export function getBubbleSortSteps(source: number[]): SortStep[] {
  const array = [...source];
  const steps: SortStep[] = [
    {
      array: [...array],
      action: "idle",
      message: "Bubble sort repeatedly compares neighbors and pushes larger values to the end."
    }
  ];

  for (let pass = 0; pass < array.length; pass += 1) {
    let swapped = false;

    for (let index = 0; index < array.length - pass - 1; index += 1) {
      steps.push({
        array: [...array],
        comparedIndices: [index, index + 1],
        sortedIndices: pass > 0 ? sortedIndicesFrom(array.length - pass, array.length - 1) : [],
        action: "compare",
        message: `Compare ${array[index]} and ${array[index + 1]}.`
      });

      if (array[index] > array[index + 1]) {
        [array[index], array[index + 1]] = [array[index + 1], array[index]];
        swapped = true;

        steps.push({
          array: [...array],
          swappedIndices: [index, index + 1],
          sortedIndices: pass > 0 ? sortedIndicesFrom(array.length - pass, array.length - 1) : [],
          action: "swap",
          message: `Swap them so the larger value moves right.`
        });
      }
    }

    steps.push({
      array: [...array],
      sortedIndices: sortedIndicesFrom(array.length - pass - 1, array.length - 1),
      action: "sorted",
      message: `Pass ${pass + 1} complete. Position ${array.length - pass} is now fixed.`
    });

    if (!swapped) {
      break;
    }
  }

  steps.push({
    array: [...array],
    sortedIndices: sortedIndicesFrom(0, array.length - 1),
    action: "complete",
    message: "Bubble sort is complete. The list is fully sorted."
  });

  return steps;
}

export function getSelectionSortSteps(source: number[]): SortStep[] {
  const array = [...source];
  const steps: SortStep[] = [
    {
      array: [...array],
      action: "idle",
      message: "Selection sort scans the unsorted part, finds the minimum, and places it next."
    }
  ];

  for (let start = 0; start < array.length; start += 1) {
    let minIndex = start;

    steps.push({
      array: [...array],
      minIndex,
      sortedIndices: start > 0 ? sortedIndicesFrom(0, start - 1) : [],
      action: "mark-min",
      message: `Start at index ${start}. Assume ${array[minIndex]} is the smallest unseen value.`
    });

    for (let scan = start + 1; scan < array.length; scan += 1) {
      steps.push({
        array: [...array],
        comparedIndices: [minIndex, scan],
        minIndex,
        sortedIndices: start > 0 ? sortedIndicesFrom(0, start - 1) : [],
        action: "compare",
        message: `Compare current minimum ${array[minIndex]} with ${array[scan]}.`
      });

      if (array[scan] < array[minIndex]) {
        minIndex = scan;

        steps.push({
          array: [...array],
          minIndex,
          sortedIndices: start > 0 ? sortedIndicesFrom(0, start - 1) : [],
          action: "mark-min",
          message: `${array[minIndex]} becomes the new minimum candidate.`
        });
      }
    }

    if (minIndex !== start) {
      [array[start], array[minIndex]] = [array[minIndex], array[start]];

      steps.push({
        array: [...array],
        swappedIndices: [start, minIndex],
        sortedIndices: start > 0 ? sortedIndicesFrom(0, start - 1) : [],
        action: "swap",
        message: `Swap the minimum into position ${start + 1}.`
      });
    }

    steps.push({
      array: [...array],
      sortedIndices: sortedIndicesFrom(0, start),
      action: "sorted",
      message: `Index ${start} is now locked in the sorted section.`
    });
  }

  steps.push({
    array: [...array],
    sortedIndices: sortedIndicesFrom(0, array.length - 1),
    action: "complete",
    message: "Selection sort is complete. Every position has been fixed in order."
  });

  return steps;
}
