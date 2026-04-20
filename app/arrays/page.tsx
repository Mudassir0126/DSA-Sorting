import type { Metadata } from "next";
import Link from "next/link";
import { ArrayVisualizer } from "@/components/array-visualizer";
import { SiteHeader } from "@/components/site-header";

const arrayOperations = [
  {
    name: "Access by index",
    example: "arr[i]",
    cost: "O(1)",
    explanation: "Arrays store values in order, so we can jump directly to any position when we know the index."
  },
  {
    name: "Update by index",
    example: "arr[i] = value",
    cost: "O(1)",
    explanation: "Replacing a value at a known position is fast because the slot already exists."
  },
  {
    name: "Append at end",
    example: "arr.push(value)",
    cost: "O(1) amortized",
    explanation: "Adding to the end is usually cheap, though resizing can occasionally make it slower."
  },
  {
    name: "Insert at front",
    example: "arr.unshift(value)",
    cost: "O(n)",
    explanation: "Every existing element may need to shift right to make room."
  },
  {
    name: "Delete from middle",
    example: "arr.splice(i, 1)",
    cost: "O(n)",
    explanation: "Elements after the removed value shift left to keep the array continuous."
  },
  {
    name: "Linear search",
    example: "arr.includes(value)",
    cost: "O(n)",
    explanation: "If the array is unsorted, we may need to scan many or all values."
  }
] as const;

const learningGoals = [
  "Understand that arrays store values in a fixed order and use zero-based indexing.",
  "See why reading by index is fast but inserting near the front is expensive.",
  "Connect arrays to later topics like sorting, searching, stacks, queues, and matrices."
] as const;

const codeSamples = [
  "const numbers = [12, 7, 19, 4, 25];",
  "const first = numbers[0];      // 12",
  "numbers[2] = 20;               // update index 2",
  "numbers.push(31);              // add at end",
  "numbers.splice(1, 1);          // remove one item at index 1"
] as const;

const practicePrompts = [
  "If you insert a value at index 0, which existing values have to move?",
  "Why is reading arr[5] faster than searching for the value 5?",
  "Which array operations get slower as the array grows, and why?"
] as const;

export const metadata: Metadata = {
  title: "Arrays | SortScape",
  description: "Learn array fundamentals before diving deeper into DSA algorithms."
};

export default function ArraysPage() {
  return (
    <main className="px-4 py-6 sm:px-6 lg:px-10">
      <SiteHeader />

      <section className="grain relative overflow-hidden rounded-[2.5rem] border border-slate-900/10 bg-white/70 px-6 py-8 shadow-soft backdrop-blur sm:px-10 sm:py-12">
        <div className="absolute -right-16 top-8 h-40 w-40 rounded-full bg-sky/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-52 w-52 rounded-full bg-amber/20 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <span className="inline-flex rounded-full border border-slate-900/10 bg-slate-900 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-paper">
              DSA Foundation
            </span>
            <h1 className="mt-6 text-5xl font-black tracking-[-0.05em] text-ink sm:text-6xl">Learn Arrays First</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              Arrays are one of the first data structures you should feel comfortable with. Sorting makes much more sense once you understand indexing, element access, updates, and why some operations cause lots of shifting.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {learningGoals.map((goal) => (
                <span
                  key={goal}
                  className="rounded-full border border-slate-900/10 bg-white px-4 py-2 text-sm font-medium text-slate-700"
                >
                  {goal}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Mental Model</p>
              <p className="mt-4 text-3xl font-black">Think of an array as numbered boxes placed side by side.</p>
            </div>
            <Link
              href="/selection-sort"
              className="inline-flex rounded-full border border-slate-900/10 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50"
            >
              Continue to sorting lessons
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <ArrayVisualizer />
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
          <h2 className="text-2xl font-black tracking-tight text-ink">What Is an Array?</h2>
          <p className="mt-4 text-sm leading-7 text-slate-700">
            An array is an ordered collection of values. Each value sits at a numbered position called an index, starting from 0. That index is what makes arrays powerful: once you know the position, you can read or update the value directly.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-700">
            In DSA, arrays are often the base structure behind problems involving traversal, searching, sorting, prefix sums, sliding windows, and matrices.
          </p>

          <div className="mt-6 rounded-[1.5rem] bg-slate-950 p-5 font-mono text-sm leading-7 text-slate-200">
            {codeSamples.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </article>

        <aside className="space-y-6">
          <div className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
            <h3 className="text-xl font-black tracking-tight text-ink">Key Ideas</h3>
            <div className="mt-5 space-y-3 text-sm leading-7 text-slate-700">
              <p>Indexing starts at 0, so the first element is `arr[0]`.</p>
              <p>Values stay in order, which is why arrays are great for scans and sequential processing.</p>
              <p>Shifting elements is the main reason some array operations become costly.</p>
            </div>
          </div>

          <div className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
            <h3 className="text-xl font-black tracking-tight text-ink">Why Arrays Matter</h3>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              Bubble sort and selection sort both work by repeatedly walking through an array and comparing values at specific indices. If arrays feel natural, most early DSA topics become easier to reason about.
            </p>
          </div>
        </aside>
      </section>

      <section className="mt-10 algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
        <h2 className="text-2xl font-black tracking-tight text-ink">Common Operations</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3 text-left text-sm text-slate-700">
            <thead>
              <tr className="text-xs uppercase tracking-[0.2em] text-slate-500">
                <th className="px-4">Operation</th>
                <th className="px-4">Example</th>
                <th className="px-4">Cost</th>
                <th className="px-4">Why</th>
              </tr>
            </thead>
            <tbody>
              {arrayOperations.map((operation) => (
                <tr key={operation.name} className="rounded-2xl bg-slate-50">
                  <td className="rounded-l-2xl px-4 py-4 font-semibold text-ink">{operation.name}</td>
                  <td className="px-4 py-4 font-mono text-xs text-slate-600">{operation.example}</td>
                  <td className="px-4 py-4 font-bold text-ink">{operation.cost}</td>
                  <td className="rounded-r-2xl px-4 py-4">{operation.explanation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        <article className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
          <h2 className="text-2xl font-black tracking-tight text-ink">Practice Questions</h2>
          <div className="mt-5 space-y-3 text-sm leading-7 text-slate-700">
            {practicePrompts.map((prompt) => (
              <p key={prompt}>{prompt}</p>
            ))}
          </div>
        </article>

        <article className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
          <h2 className="text-2xl font-black tracking-tight text-ink">Next Step</h2>
          <p className="mt-4 text-sm leading-7 text-slate-700">
            Once arrays feel clear, the best next move is watching how algorithms manipulate them. Start with selection sort to understand scanning for a minimum, then bubble sort to see repeated adjacent swaps.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/selection-sort"
              className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-paper transition hover:-translate-y-0.5"
            >
              Explore Selection Sort
            </Link>
            <Link
              href="/bubble-sort"
              className="rounded-full border border-slate-900/10 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50"
            >
              Explore Bubble Sort
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}
