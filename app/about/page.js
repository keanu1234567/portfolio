import { card } from "@/components/ui";

export const metadata = {
  title: "About",
  description: "About Keanu James Grecia.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section>
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">About</h1>
      <div className={`${card} mt-8 p-6 sm:p-8`}>
        <p className="max-w-2xl text-stone-600 dark:text-stone-400">
          Your background, strengths, interests and career goal. Two or three
          short paragraphs work best.
        </p>
      </div>
    </section>
  );
}