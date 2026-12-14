import Link from "next/link";
import { card, CardTitle } from "@/components/ui";
import Gallery from "@/components/Gallery";
import { tools, skills, education, hamitourShots } from "@/lib/data";
import { toolIcons } from "@/lib/toolIcons";
import SkillsChart from "@/components/SkillsChart";
import Reveal from "@/components/Reveal";
import { FiStar, FiBookOpen, FiBarChart2 } from "react-icons/fi";

const siteUrl = "https://keanujamesgrecia.vercel.app";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Keanu James Grecia",
    jobTitle: "Junior Full-Stack Web Developer",
    url: siteUrl,
    // Add your real email here: email: "mailto:you@yourmail.com",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Davao Oriental State University",
    },
    sameAs: [
      "https://github.com/keanu1234567",
      // Add your real LinkedIn address here
      "https://ph.jobstreet.com/profiles/keanujames-grecia-6yspd7gplb",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <Reveal>
        <section>
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Turning Ideas into Reality
            </h1>
            <Link
              href="/contact"
              className="hidden shrink-0 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-[#F4F4ED] transition hover:-translate-y-0.5 hover:bg-stone-700 sm:inline-block dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-300"
            >
              Get in touch
            </Link>
          </div>
        </section>
      </Reveal>

      {/* TOOLS STRIP */}
      <Reveal delay={100} className="mt-8">
        <div className={`${card} flex items-center gap-4 p-4 sm:gap-6`}>
          <div className="shrink-0 pl-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-orange-500">Tech Stack</p>
            <p className="font-bold leading-tight">Tools I use</p>
          </div>
          <div className="marquee min-w-0 flex-1 overflow-hidden rounded-full border border-stone-200 bg-white/60 dark:border-white/10 dark:bg-white/5">
            <div className="animate-marquee flex w-max gap-8 py-2.5 pr-8">
              {[...tools, ...tools].map((t, i) => {
                const entry = toolIcons[t];
                return (
                  <span key={i} className="flex items-center gap-2 whitespace-nowrap text-sm font-medium">
                    {entry && (
                      <entry.Icon
                        className="h-5 w-5"
                        style={entry.color ? { color: entry.color } : undefined}
                        aria-hidden="true"
                      />
                    )}
                    {t}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>

      {/* INTRODUCTION */}
      <Reveal delay={150} className="mt-6">
        <section className={`${card} p-6 sm:p-8`}>
          <p className="text-sm font-bold uppercase tracking-widest text-orange-500">Introduction</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Hi, I&apos;m Keanu James Grecia.
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-stone-600 dark:text-stone-400">
            Junior Full-Stack Developer | IT Graduate
          </p>
          <p className="mt-3 text-stone-600 dark:text-stone-400">
            I&apos;m an aspiring developer passionate about building functional, user-friendly, and innovative digital solutions. I have experience working with web development, database management, system development, and UI/UX design. I enjoy learning new technologies, exploring creative ideas, and turning concepts into practical applications.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="rounded-full border-2 border-orange-500 bg-orange-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:-translate-y-0.5 hover:border-orange-600 hover:bg-orange-600"
            >
              View my work
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-stone-900 px-7 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-stone-900/5 dark:border-stone-100 dark:hover:bg-white/10"
            >
              Resume
            </a>
          </div>
        </section>
      </Reveal>

      {/* FEATURED PROJECT, EDUCATION, SKILLS */}
      <Reveal delay={200} className="mt-6">
        <div className="rounded-[2rem] bg-gradient-to-br from-white/40 to-indigo-200/40 p-3 sm:p-4 dark:from-white/5 dark:to-indigo-500/10">
          <div className="grid gap-4 md:grid-cols-3">
            <section className={`${card} p-6 md:col-span-2`}>
              <CardTitle icon={<FiStar />}>Featured Project</CardTitle>

              {/* VIDEO FRAME */}
              <div className="mt-4 overflow-hidden rounded-2xl border border-stone-300 bg-stone-900 shadow-lg dark:border-white/10">
                <div className="flex items-center gap-1.5 bg-stone-200 px-4 py-2.5 dark:bg-stone-800">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                </div>
                <video
                  className="aspect-video w-full object-cover"
                  src="/hamitour.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="HamiTour project preview"
                />
              </div>

              <h3 className="mt-5 text-2xl font-bold">HamiTour</h3>
              <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
                HamiTour is an interactive virtual tour system designed to bring the wonders of Mt. Hamiguitan to anyone, anywhere. Through immersive 360° panoramas and educational content, HamiTour allows students, tourists, and researchers to explore the protected mountain virtually while learning about its biodiversity and conservation efforts.
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {["React.js", "JavaScript", "Firebase/Firestore", "Three.js", "PANOLENS.js", "Vercel"].map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-stone-200 bg-white/70 px-3 py-1 text-xs font-medium dark:border-white/10 dark:bg-white/5"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <a
                  href="https://hamitour.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  View live
                </a>

                <Gallery images={hamitourShots} />

                <Link href="/projects" className="text-sm font-semibold text-orange-500 hover:underline">
                  See all projects →
                </Link>
              </div>
            </section>

            <div className="flex flex-col gap-4">
              <section className={`${card} p-6`}>
                <CardTitle icon={<FiBookOpen />}>Education</CardTitle>
                {education.map((e) => (
                  <div key={e.course} className="mt-4">
                    <p className="font-semibold">{e.course}</p>
                    <p className="text-sm text-stone-600 dark:text-stone-400">{e.school}</p>
                    <p className="text-sm font-semibold text-orange-500">{e.year}</p>
                  </div>
                ))}
              </section>

              <section className={`${card} p-6`}>
                <CardTitle icon={<FiBarChart2 />}>Skills</CardTitle>
                <SkillsChart skills={skills} />
              </section>
            </div>
          </div>
        </div>
      </Reveal>
    </>
  );
}