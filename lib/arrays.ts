export type ArrayLessonType = "access" | "update" | "insert" | "delete" | "traverse";

export type ArrayStepAction =
  | "idle"
  | "focus"
  | "read"
  | "write"
  | "shift"
  | "insert"
  | "remove"
  | "traverse"
  | "complete";

export type ArrayVisualizerStep = {
  array: Array<number | null>;
  activeIndices?: number[];
  targetIndex?: number | null;
  shiftingIndices?: number[];
  insertedIndex?: number | null;
  removedIndex?: number | null;
  action: ArrayStepAction;
  message: string;
};

export type ArrayLessonDefinition = {
  title: string;
  accentClassName: string;
  summary: string;
  complexity: string;
  codeExample: string[];
};

const BASE_ARRAY = [12, 7, 19, 4, 25, null] as const;

export const arrayLessonOrder: ArrayLessonType[] = ["access", "update", "insert", "delete", "traverse"];

export const arrayLessonDefinitions: Record<ArrayLessonType, ArrayLessonDefinition> = {
  access: {
    title: "Access by Index",
    accentClassName: "bg-sky text-slate-950",
    summary:
      "Access is fast because the array already knows where each index lives. If we want index 3, we can jump there directly.",
    complexity: "O(1)",
    codeExample: ["const numbers = [12, 7, 19, 4, 25];", "const value = numbers[3];", "// value is 4"]
  },
  update: {
    title: "Update by Index",
    accentClassName: "bg-amber text-slate-950",
    summary:
      "Updating is also fast when the index is known. We replace the value already stored in that slot without moving neighbors.",
    complexity: "O(1)",
    codeExample: ["const numbers = [12, 7, 19, 4, 25];", "numbers[2] = 20;", "// [12, 7, 20, 4, 25]"]
  },
  insert: {
    title: "Insert at Index",
    accentClassName: "bg-coral",
    summary:
      "Insertion in the middle is slower because values to the right must shift one step to create an empty slot.",
    complexity: "O(n)",
    codeExample: ["const numbers = [12, 7, 19, 4, 25];", "numbers.splice(2, 0, 15);", "// [12, 7, 15, 19, 4, 25]"]
  },
  delete: {
    title: "Delete at Index",
    accentClassName: "bg-teal",
    summary:
      "Deleting from the middle also costs O(n) because values after the removed item shift left to close the gap.",
    complexity: "O(n)",
    codeExample: ["const numbers = [12, 7, 19, 4, 25];", "numbers.splice(1, 1);", "// [12, 19, 4, 25]"]
  },
  traverse: {
    title: "Traverse the Array",
    accentClassName: "bg-slate-900",
    summary:
      "Traversal means visiting elements one by one. This is the pattern behind loops, searches, comparisons, and most early DSA problems.",
    complexity: "O(n)",
    codeExample: [
      "const numbers = [12, 7, 19, 4, 25];",
      "for (let i = 0; i < numbers.length; i += 1) {",
      "  console.log(numbers[i]);",
      "}"
    ]
  }
};

export function getArrayLessonSteps(lesson: ArrayLessonType): ArrayVisualizerStep[] {
  switch (lesson) {
    case "access":
      return [
        {
          array: [...BASE_ARRAY],
          targetIndex: 3,
          action: "idle",
          message: "We want the value at index 3."
        },
        {
          array: [...BASE_ARRAY],
          activeIndices: [3],
          targetIndex: 3,
          action: "focus",
          message: "Jump straight to index 3. No scanning is required."
        },
        {
          array: [...BASE_ARRAY],
          activeIndices: [3],
          targetIndex: 3,
          action: "read",
          message: "Read the value: numbers[3] is 4."
        }
      ];

    case "update":
      return [
        {
          array: [...BASE_ARRAY],
          targetIndex: 2,
          action: "idle",
          message: "We want to replace the value at index 2."
        },
        {
          array: [...BASE_ARRAY],
          activeIndices: [2],
          targetIndex: 2,
          action: "focus",
          message: "Focus on index 2. The current value is 19."
        },
        {
          array: [12, 7, 20, 4, 25, null],
          activeIndices: [2],
          targetIndex: 2,
          insertedIndex: 2,
          action: "write",
          message: "Write the new value into the same slot. Now index 2 stores 20."
        }
      ];

    case "insert":
      return [
        {
          array: [...BASE_ARRAY],
          targetIndex: 2,
          action: "idle",
          message: "Insert 15 at index 2."
        },
        {
          array: [...BASE_ARRAY],
          targetIndex: 2,
          shiftingIndices: [2, 3, 4],
          action: "shift",
          message: "Values from index 2 onward must shift right to make room."
        },
        {
          array: [12, 7, null, 19, 4, 25],
          targetIndex: 2,
          shiftingIndices: [3, 4, 5],
          action: "shift",
          message: "A gap opens at index 2 after the shift."
        },
        {
          array: [12, 7, 15, 19, 4, 25],
          targetIndex: 2,
          insertedIndex: 2,
          action: "insert",
          message: "Place 15 into the new slot. The array stays in order, but the shift made this O(n)."
        }
      ];

    case "delete":
      return [
        {
          array: [...BASE_ARRAY],
          targetIndex: 1,
          removedIndex: 1,
          action: "idle",
          message: "Delete the value at index 1."
        },
        {
          array: [12, null, 19, 4, 25, null],
          targetIndex: 1,
          removedIndex: 1,
          action: "remove",
          message: "Remove 7, leaving a gap behind."
        },
        {
          array: [12, 19, 4, 25, null, null],
          targetIndex: 1,
          shiftingIndices: [1, 2, 3],
          action: "shift",
          message: "Shift the remaining values left to close the gap."
        },
        {
          array: [12, 19, 4, 25, null, null],
          activeIndices: [1, 2, 3],
          action: "complete",
          message: "Deletion is complete. This shifting work is why middle deletion costs O(n)."
        }
      ];

    case "traverse":
      return [
        {
          array: [...BASE_ARRAY],
          action: "idle",
          message: "Traversal means visiting each filled slot from left to right."
        },
        {
          array: [...BASE_ARRAY],
          activeIndices: [0],
          action: "traverse",
          message: "Visit index 0 and read 12."
        },
        {
          array: [...BASE_ARRAY],
          activeIndices: [1],
          action: "traverse",
          message: "Move to index 1 and read 7."
        },
        {
          array: [...BASE_ARRAY],
          activeIndices: [2],
          action: "traverse",
          message: "Move to index 2 and read 19."
        },
        {
          array: [...BASE_ARRAY],
          activeIndices: [3],
          action: "traverse",
          message: "Move to index 3 and read 4."
        },
        {
          array: [...BASE_ARRAY],
          activeIndices: [4],
          action: "traverse",
          message: "Move to index 4 and read 25."
        },
        {
          array: [...BASE_ARRAY],
          activeIndices: [0, 1, 2, 3, 4],
          action: "complete",
          message: "Traversal is complete. We touched every filled element once, so the work is O(n)."
        }
      ];

    default:
      return [];
  }
}
