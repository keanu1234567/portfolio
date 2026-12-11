import { card } from "@/components/ui";
import { projects } from "@/lib/data";
import Gallery from "@/components/Gallery";

export const metadata = {
  title: "Projects",
  description: "Projects built by Keanu James Grecia.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <section>
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Projects</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className={`${card} flex flex-col p-6`}>
            <h2 className="text-xl font-bold">{p.title}</h2>
            <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">{p.text}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {(p.tags ?? []).map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-stone-200 bg-white/70 px-3 py-1 text-xs font-medium dark:border-white/10 dark:bg-white/5"
                >
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  View live
                </a>
              )}
              {p.shots && <Gallery images={p.shots} />}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}