import type { Metadata } from "next";
import { SortPageShell } from "@/components/sort-page-shell";
import { sortingLessonMap } from "@/lib/sorting-lessons";

const lesson = sortingLessonMap["selection-sort"];

export const metadata: Metadata = {
  title: "Selection Sort | SortScape",
  description: "Learn selection sort through a step-by-step animated visualization."
};

export default function SelectionSortPage() {
  return <SortPageShell lesson={lesson} />;
}
