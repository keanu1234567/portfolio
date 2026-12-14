import { card } from "@/components/ui";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Contact",
  description: "Contact Keanu James Grecia.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Reveal className="mt-6">
      <section className={`${card} p-6 sm:p-8`}>
        <p className="text-sm font-bold uppercase tracking-widest text-orange-500">Contact</p>

        <div className="mt-2 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          {/* Left: text + buttons */}
          <Reveal delay={150} className="min-w-0">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Let&apos;s work together
            </h2>
            <p className="mt-3 text-stone-600 dark:text-stone-400">
              I&apos;m open to job opportunities and projects. Send me a message and I&apos;ll get
              back to you as soon as I can.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="mailto:keanugrecia@gmail.com"
                className="rounded-full border-2 border-orange-500 bg-orange-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:-translate-y-0.5 hover:border-orange-600 hover:bg-orange-600"
              >
                keanugrecia@gmail.com
              </a>
              <a
                href="https://github.com/keanu1234567"
                className="rounded-full border-2 border-stone-900 px-7 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-stone-900/5 dark:border-stone-100 dark:hover:bg-white/10"
              >
                GitHub
              </a>
            </div>
          </Reveal>

          {/* Right: proposal gimmick */}
          <Reveal delay={300} className="shrink-0">
            <div className="flex flex-col items-center gap-3">
              {/* Ring in a box (pure CSS) */}
              <div className="relative h-24 w-24 shrink-0">
                {/* Box base */}
                <div className="absolute bottom-0 left-0 h-12 w-24 rounded-b-xl bg-stone-800" />
                {/* Box lid (open, tilted back) */}
                <div className="absolute bottom-12 left-0 h-5 w-24 origin-bottom -rotate-12 rounded-t-xl bg-stone-700" />
                {/* Ring */}
                <div className="absolute bottom-12 left-1/2 h-11 w-11 -translate-x-1/2 rounded-full border-4 border-yellow-200 shadow-[0_0_12px_rgba(253,230,138,0.9)]" />
                {/* Diamond */}
                <div className="absolute bottom-[5.1rem] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
              </div>

              <p className="text-center text-xl font-bold italic text-orange-500 sm:text-2xl">
                Will you be my client? 💍
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </Reveal>
  );
}