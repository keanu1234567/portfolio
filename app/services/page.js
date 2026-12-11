import { card } from "@/components/ui";
import { services } from "@/lib/data";

export const metadata = {
  title: "Services",
  description: "Web development services by Keanu James Grecia.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <section>
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Services</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {services.map((s, i) => (
          <div key={s} className={`${card} p-6`}>
            <span className="text-sm font-bold text-orange-500">0{i + 1}</span>
            <h2 className="mt-1 text-lg font-semibold">{s}</h2>
          </div>
        ))}
      </div>
    </section>
  );
}