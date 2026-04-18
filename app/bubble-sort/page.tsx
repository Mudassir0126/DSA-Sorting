import type { Metadata } from "next";
import { SortPageShell } from "@/components/sort-page-shell";
import { sortingLessonMap } from "@/lib/sorting-lessons";

const lesson = sortingLessonMap["bubble-sort"];

export const metadata: Metadata = {
  title: "Bubble Sort | SortScape",
  description: "Learn bubble sort through a step-by-step animated visualization."
};

export default function BubbleSortPage() {
  return <SortPageShell lesson={lesson} />;
}
