import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SortLessonCard } from "@/components/sort-lesson-card";
import { sortingLessons } from "@/lib/sorting-lessons";

export default function Home() {
  return (
    <main className="px-4 py-6 sm:px-6 lg:px-10">
      <SiteHeader />

      <section className="grain relative overflow-hidden rounded-[2.5rem] border border-slate-900/10 bg-white/70 px-6 py-8 shadow-soft backdrop-blur sm:px-10 sm:py-12">
        <div className="absolute -right-14 top-10 h-40 w-40 rounded-full bg-coral/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-52 w-52 rounded-full bg-sky/20 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="animate-fade-up">
            <span className="inline-flex rounded-full border border-slate-900/10 bg-slate-900 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-paper">
              DSA Through Motion
            </span>
            <h1 className="mt-6 max-w-3xl text-5xl font-black tracking-[-0.05em] text-ink sm:text-6xl">
              Learn sorting algorithms by watching every decision unfold.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
              This starter experience uses animation, color cues, and guided explanations to make each compare, swap, and sorted position feel tangible instead of abstract.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/arrays"
                className="rounded-full border border-slate-900/10 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50"
              >
                Learn Arrays
              </Link>
              <Link
                href="/selection-sort"
                className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-paper transition hover:-translate-y-0.5"
              >
                Explore Selection Sort
              </Link>
              <Link
                href="/bubble-sort"
                className="rounded-full border border-slate-900/10 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5"
              >
                Explore Bubble Sort
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">What you can see</p>
              <p className="mt-4 text-3xl font-black">Comparisons, swaps, minimum picks, and sorted zones</p>
            </div>
            <div className="animate-float rounded-[2rem] border border-slate-900/10 bg-amber/80 p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-700">Why this helps</p>
              <p className="mt-4 text-2xl font-black text-ink">Visual repetition builds intuition faster than static notes.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <article className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/70 p-6 shadow-soft backdrop-blur">
          <div className="mb-4 inline-flex rounded-full border border-slate-900/10 bg-slate-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-paper">
            Foundation 00
          </div>
          <h3 className="text-2xl font-black tracking-tight text-ink">Arrays</h3>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-700">
            Build the mental model behind indexing, element access, updates, and why some insertions or deletions take longer than others.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Indexed access", "Ordered values", "Foundation for sorting"].map((trait) => (
              <span
                key={trait}
                className="rounded-full border border-slate-900/10 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
              >
                {trait}
              </span>
            ))}
          </div>
          <Link
            href="/arrays"
            className="mt-6 inline-flex rounded-full border border-slate-900/10 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50"
          >
            Open lesson
          </Link>
        </article>

        {sortingLessons.map((lesson) => (
          <SortLessonCard key={lesson.title} {...lesson} />
        ))}
      </section>
    </main>
  );
}
