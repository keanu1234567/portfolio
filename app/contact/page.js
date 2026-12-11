export const metadata = {
  title: "Contact",
  description: "Contact Keanu James Grecia.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section>
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Contact</h1>
      <div className="mt-8 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 p-8 text-white sm:p-12">
        <h2 className="text-3xl font-bold">Let&apos;s work together</h2>
        <p className="mt-2 max-w-md text-white/90">
          I&apos;m open to job opportunities and projects. Send me a message.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="mailto:you@example.com"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-orange-600 transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            you@example.com
          </a>
          <a
            href="https://github.com/keanu1234567"
            className="rounded-full border border-white/70 px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-white/10"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}