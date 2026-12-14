import { card, CardTitle } from "@/components/ui";
import Gallery from "@/components/Gallery";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/data";
import { FiStar, FiClock, FiFolder } from "react-icons/fi";

export const metadata = {
  title: "Projects",
  description: "Projects built by Keanu James Grecia.",
  alternates: { canonical: "/projects" },
};

function Frame({ p }) {
  // 1) Looping video in a browser-style frame
  if (p.video) {
    return (
      <div className="overflow-hidden rounded-2xl border border-stone-300 bg-stone-900 shadow-lg dark:border-white/10">
        <div className="flex items-center gap-1.5 bg-stone-200 px-4 py-2.5 dark:bg-stone-800">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
        </div>
        <video
          className="aspect-video w-full object-cover"
          src={p.video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`${p.title} project preview`}
        />
      </div>
    );
  }

  // 2) No video, but screenshots: show the first one in the same frame
  if (p.shots?.length > 0) {
    return (
      <div className="overflow-hidden rounded-2xl border border-stone-300 bg-stone-900 shadow-lg dark:border-white/10">
        <div className="flex items-center gap-1.5 bg-stone-200 px-4 py-2.5 dark:bg-stone-800">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="aspect-video w-full object-cover"
          src={p.shots[0].src}
          alt={p.shots[0].alt}
        />
      </div>
    );
  }

  // 3) Nothing yet: "Coming soon" placeholder
  return (
    <div className="flex aspect-video items-center justify-center rounded-2xl border-2 border-dashed border-stone-300 bg-gradient-to-br from-white/50 to-orange-100/50 text-center dark:border-white/15 dark:from-white/5 dark:to-orange-500/10">
      <div>
        <FiClock className="mx-auto h-10 w-10 text-stone-400" aria-hidden="true" />
        <p className="mt-2 text-sm font-semibold">Coming soon</p>
        <p className="text-xs text-stone-500">Preview and screenshots will appear here</p>
      </div>
    </div>
  );
}

function Meta({ label, value }) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white/60 px-3 py-2 dark:border-white/10 dark:bg-white/5">
      <p className="text-[10px] font-bold uppercase tracking-widest text-stone-500">{label}</p>
      <p className="text-sm font-semibold">{value}</p>
    </div>
  );
}

function ProjectCard({ p }) {
  const isLive = p.status === "Live";
  const isSoon = p.status === "Coming soon";

  const title = p.featured ? "Featured Project" : isSoon ? "Upcoming Project" : "Project";
  const icon = p.featured ? <FiStar /> : isSoon ? <FiClock /> : <FiFolder />;
  const dot = isLive ? "bg-green-500" : isSoon ? "bg-amber-500" : "bg-sky-500";

  return (
    <article className={`${card} h-full p-6`}>
      <CardTitle icon={icon}>{title}</CardTitle>

      <div className={`mt-4 ${p.featured ? "grid gap-6 lg:grid-cols-2 lg:items-start" : ""}`}>
        <Frame p={p} />

        <div className={p.featured ? "" : "mt-5"}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-bold">{p.title}</h2>
            <span className="flex items-center gap-2 rounded-full border border-stone-200 bg-white/70 px-3 py-1 text-xs font-semibold dark:border-white/10 dark:bg-white/5">
              <span className={`h-2 w-2 rounded-full ${dot}`} />
              {p.status}
            </span>
          </div>

          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">{p.text}</p>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {p.category && <Meta label="Category" value={p.category} />}
            {p.role && <Meta label="Role" value={p.role} />}
            {p.year && <Meta label="Year" value={p.year} />}
          </div>

          <ul className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-stone-200 bg-white/70 px-3 py-1 text-xs font-medium dark:border-white/10 dark:bg-white/5"
              >
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {p.live ? (
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-orange-600"
              >
                View live
              </a>
            ) : isSoon ? (
              <span className="cursor-not-allowed rounded-full border-2 border-stone-300 px-5 py-2 text-sm font-semibold text-stone-500 dark:border-white/15">
                Coming soon
              </span>
            ) : null}
            {p.shots?.length > 0 && <Gallery images={p.shots} />}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  return (
    <section>
      <Reveal>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Projects</h1>
        <p className="mt-3 max-w-2xl text-stone-600 dark:text-stone-400">
          Systems and websites I&apos;ve built, and what I&apos;m working on next.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal
            key={p.title}
            delay={i * 120}
            className={`h-full ${p.featured ? "lg:col-span-2" : ""}`}
          >
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}