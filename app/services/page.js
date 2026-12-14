import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { card } from "@/components/ui";
import Reveal from "@/components/Reveal";
import ServicesExplorer from "@/components/ServicesExplorer";
import { approach } from "@/lib/servicesData";

export const metadata = {
  title: "Services",
  description:
    "Web development, full-stack development, system development, database management, UI/UX design, 3D web experiences and deployment services by Keanu James Grecia.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <section>
      <Reveal>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Services</h1>
        <h2 className="mt-3 text-xl font-semibold text-stone-700 dark:text-stone-300">
          Turning Ideas Into Functional Digital Solutions
        </h2>
        <div className="mt-4 max-w-3xl space-y-3 text-stone-600 dark:text-stone-400">
          <p>
            I offer a range of development and design services focused on creating
            practical, reliable, and user-friendly digital experiences. From building
            responsive websites to developing database-driven systems, I combine
            technical knowledge and creative problem-solving to help transform ideas
            into meaningful solutions.
          </p>
          <p>
            My approach focuses on understanding project requirements, creating clean
            and functional designs, and developing solutions that prioritize
            usability, performance, and maintainability.
          </p>
        </div>
      </Reveal>

      <Reveal delay={100} className="mt-8">
        <ServicesExplorer />
      </Reveal>

      {/* DEVELOPMENT APPROACH */}
      <Reveal className="mt-12">
        <h2 className="text-3xl font-bold tracking-tight">My Development Approach</h2>
        <p className="mt-3 max-w-3xl text-stone-600 dark:text-stone-400">
          Every project starts with understanding the problem and identifying the right
          solution. I follow a structured approach to ensure that the final output is
          functional, organized, and aligned with the project&apos;s goals.
        </p>
      </Reveal>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {approach.map((a, i) => (
          <Reveal key={a.title} delay={i * 100} className="h-full">
            <div className={`${card} group h-full p-5`}>
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-xl text-orange-600 transition duration-300 group-hover:bg-orange-600 group-hover:text-white dark:text-orange-400 dark:group-hover:bg-orange-500">
                  <a.Icon aria-hidden="true" />
                </span>
                <span className="text-sm font-bold text-stone-400">0{i + 1}</span>
              </div>
              <h3 className="mt-4 font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">{a.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

           {/* CALL TO ACTION */}
      <Reveal className="mt-12">
        <section className={`${card} p-6 sm:p-8`}>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s Build Something Meaningful
          </h2>
          <p className="mt-3 max-w-2xl text-stone-600 dark:text-stone-400">
            Have an idea, a project, or a problem that needs a digital solution?
            I&apos;d be glad to discuss how my development and design skills can help
            bring it to life.
          </p>
          <p className="mt-3 font-bold text-orange-500">Let&apos;s turn your ideas into reality.</p>
          <Link
            href="/contact"
            className="group mt-6 inline-flex items-center gap-2 rounded-full border-2 border-orange-500 bg-orange-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:-translate-y-0.5 hover:border-orange-600 hover:bg-orange-600"
          >
            Get in touch
            <FiArrowRight className="transition group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </section>
      </Reveal>
    </section>
  );
}