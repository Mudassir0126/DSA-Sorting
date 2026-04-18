import Link from "next/link";

type SortLessonCardProps = {
  slug: string;
  badge: string;
  title: string;
  description: string;
  traits: string[];
};

export function SortLessonCard({
  slug,
  badge,
  title,
  description,
  traits
}: SortLessonCardProps) {
  return (
    <article className="algorithm-panel grain rounded-[2rem] border border-slate-900/10 bg-white/70 p-6 shadow-soft backdrop-blur">
      <div className="mb-4 inline-flex rounded-full border border-slate-900/10 bg-slate-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-paper">
        {badge}
      </div>
      <h3 className="text-2xl font-black tracking-tight text-ink">{title}</h3>
      <p className="mt-3 max-w-xl text-sm leading-7 text-slate-700">{description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {traits.map((trait) => (
          <span
            key={trait}
            className="rounded-full border border-slate-900/10 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
          >
            {trait}
          </span>
        ))}
      </div>
      <Link
        href={`/${slug}`}
        className="mt-6 inline-flex rounded-full border border-slate-900/10 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50"
      >
        Open lesson
      </Link>
    </article>
  );
}
