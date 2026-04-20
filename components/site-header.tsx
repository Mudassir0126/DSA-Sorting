import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-slate-900/10 bg-white/70 px-6 py-4 shadow-soft backdrop-blur">
      <Link href="/" className="text-xl font-black tracking-tight text-ink">
        SortScape
      </Link>
      <nav className="flex flex-wrap gap-2 text-sm font-semibold text-slate-700">
        <Link
          href="/"
          className="rounded-full border border-slate-900/10 bg-white px-4 py-2 transition hover:-translate-y-0.5 hover:bg-slate-50"
        >
          Home
        </Link>
        <Link
          href="/selection-sort"
          className="rounded-full border border-slate-900/10 bg-white px-4 py-2 transition hover:-translate-y-0.5 hover:bg-slate-50"
        >
          Selection Sort
        </Link>
        <Link
          href="/arrays"
          className="rounded-full border border-slate-900/10 bg-white px-4 py-2 transition hover:-translate-y-0.5 hover:bg-slate-50"
        >
          Arrays
        </Link>
        <Link
          href="/bubble-sort"
          className="rounded-full border border-slate-900/10 bg-white px-4 py-2 transition hover:-translate-y-0.5 hover:bg-slate-50"
        >
          Bubble Sort
        </Link>
      </nav>
    </header>
  );
}
