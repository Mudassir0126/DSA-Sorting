import Link from "next/link";
import { SortingVisualizer } from "@/components/sorting-visualizer";
import { SiteHeader } from "@/components/site-header";
import { SortingLesson, sortingLessons } from "@/lib/sorting-lessons";

type SortPageShellProps = {
  lesson: SortingLesson;
};

export function SortPageShell({ lesson }: SortPageShellProps) {
  const relatedLessons = sortingLessons.filter((entry) => entry.slug !== lesson.slug);

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-10">
      <SiteHeader />

      <section className="grain relative overflow-hidden rounded-[2.5rem] border border-slate-900/10 bg-white/70 px-6 py-8 shadow-soft backdrop-blur sm:px-10 sm:py-12">
        <div className="absolute -right-16 top-8 h-40 w-40 rounded-full bg-coral/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-52 w-52 rounded-full bg-sky/20 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <span className="inline-flex rounded-full border border-slate-900/10 bg-slate-900 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-paper">
              {lesson.badge}
            </span>
            <h1 className="mt-6 text-5xl font-black tracking-[-0.05em] text-ink sm:text-6xl">{lesson.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">{lesson.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {lesson.traits.map((trait) => (
                <span
                  key={trait}
                  className="rounded-full border border-slate-900/10 bg-white px-4 py-2 text-sm font-medium text-slate-700"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-soft">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Lesson Focus</p>
              <p className="mt-4 text-3xl font-black">One algorithm, one clear mental model, one interactive walkthrough.</p>
            </div>
            <Link
              href="/"
              className="inline-flex rounded-full border border-slate-900/10 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50"
            >
              Back to all algorithms
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <SortingVisualizer
          algorithm={lesson.algorithm}
          title={lesson.title}
          accentClassName={lesson.accentClassName}
          initialArray={lesson.initialArray}
          overview={lesson.overview}
          complexity={lesson.complexity}
          pseudocode={lesson.pseudocode}
        />
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        <article className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
          <h2 className="text-2xl font-black tracking-tight text-ink">What To Notice</h2>
          <p className="mt-4 text-sm leading-7 text-slate-700">
            Watch how the highlighted bars tell the story of the algorithm. Blue bars are being compared, amber marks the current minimum in selection sort, coral bars show swaps, and teal bars indicate values that are already locked into place.
          </p>
        </article>

        <article className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/75 p-6 shadow-soft backdrop-blur">
          <h2 className="text-2xl font-black tracking-tight text-ink">Keep Learning</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {relatedLessons.map((entry) => (
              <Link
                key={entry.slug}
                href={`/${entry.slug}`}
                className="rounded-full border border-slate-900/10 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50"
              >
                Explore {entry.title}
              </Link>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
