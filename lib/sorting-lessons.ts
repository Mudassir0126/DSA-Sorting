import { getBubbleSortSteps, getSelectionSortSteps } from "@/lib/sorting";

export type SortingAlgorithm = "bubble" | "selection";

export type SortingLesson = {
  slug: string;
  algorithm: SortingAlgorithm;
  badge: string;
  title: string;
  description: string;
  traits: string[];
  accentClassName: string;
  initialArray: number[];
  overview: string;
  complexity: {
    best: string;
    average: string;
    worst: string;
    space: string;
  };
  pseudocode: string[];
};

export const sortingLessons: SortingLesson[] = [
  {
    slug: "selection-sort",
    algorithm: "selection",
    badge: "Foundation 01",
    title: "Selection Sort",
    description:
      "Selection sort grows a sorted section from left to right. In each round, it searches the remaining unsorted values, finds the minimum, and swaps it into place.",
    traits: ["In-place", "Unstable", "Good for teaching scans + swaps"],
    accentClassName: "bg-amber text-ink",
    initialArray: [64, 25, 12, 22, 11, 45, 36, 18, 90, 54],
    overview:
      "Selection sort keeps moving the smallest remaining element into the next open slot on the left. It does fewer swaps than bubble sort, but it still scans the remaining unsorted section every round.",
    complexity: {
      best: "O(n^2)",
      average: "O(n^2)",
      worst: "O(n^2)",
      space: "O(1)"
    },
    pseudocode: [
      "for i from 0 to n - 1",
      "  minIndex = i",
      "  for j from i + 1 to n - 1",
      "    if arr[j] < arr[minIndex]",
      "      minIndex = j",
      "  swap arr[i] and arr[minIndex]"
    ]
  },
  {
    slug: "bubble-sort",
    algorithm: "bubble",
    badge: "Foundation 02",
    title: "Bubble Sort",
    description:
      "Bubble sort repeatedly compares neighboring values. Larger numbers bubble rightward until the biggest unsorted element reaches its final position.",
    traits: ["In-place", "Stable", "Great for learning adjacent swaps"],
    accentClassName: "bg-coral",
    initialArray: [42, 17, 8, 99, 23, 61, 5, 73, 30, 14],
    overview:
      "Bubble sort walks through the list multiple times, comparing neighbors and swapping them when they are out of order. After each full pass, the largest unsorted value settles at the end.",
    complexity: {
      best: "O(n)",
      average: "O(n^2)",
      worst: "O(n^2)",
      space: "O(1)"
    },
    pseudocode: [
      "repeat until no swaps happen",
      "  for i from 0 to n - 2",
      "    if arr[i] > arr[i + 1]",
      "      swap arr[i] and arr[i + 1]",
      "  last unsorted position becomes sorted"
    ]
  }
];

export const sortingLessonMap = Object.fromEntries(
  sortingLessons.map((lesson) => [lesson.slug, lesson])
) as Record<string, SortingLesson>;

export const sortingStepGenerators = {
  bubble: getBubbleSortSteps,
  selection: getSelectionSortSteps
};
