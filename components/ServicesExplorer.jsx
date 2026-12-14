"use client";

import { useState } from "react";
import { FiCheck } from "react-icons/fi";
import { card } from "@/components/ui";
import { services } from "@/lib/servicesData";

export default function ServicesExplorer() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-4 lg:grid-cols-[18rem_1fr]">
      {/* SERVICE LIST (a swipeable row on phones) */}
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
        {services.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-current={active === i ? "true" : undefined}
            onClick={() => setActive(i)}
            className={`flex shrink-0 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition duration-300 lg:w-full ${
              active === i
                ? "border-orange-600 bg-orange-600 text-white shadow-lg shadow-orange-600/25 dark:border-orange-500 dark:bg-orange-500"
                : "border-stone-200 bg-white/60 hover:-translate-y-0.5 hover:border-orange-500 dark:border-white/10 dark:bg-white/5"
            }`}
          >
            <s.Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-widest opacity-70">
                0{i + 1}
              </span>
              <span className="block whitespace-nowrap text-sm font-semibold lg:whitespace-normal">
                {s.title}
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* DETAILS (all panels stay in the page for search engines; only one shows) */}
      <div className={`${card} p-6 sm:p-8`}>
        {services.map((s, i) => (
          <div key={s.title} hidden={active !== i} className="animate-fade-up">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10 text-2xl text-orange-600 dark:text-orange-400">
                <s.Icon aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-stone-500">
                  Service 0{i + 1}
                </p>
                <h3 className="text-2xl font-bold">{s.title}</h3>
              </div>
            </div>

            <p className="mt-4 font-semibold">{s.tagline}</p>
            <p className="mt-2 text-stone-600 dark:text-stone-400">{s.description}</p>

            <p className="mt-6 text-xs font-bold uppercase tracking-widest text-stone-500">
              What I offer
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {s.offers.map((o) => (
                <li
                  key={o}
                  className="flex items-start gap-2 rounded-xl border border-stone-200 bg-white/60 px-3 py-2 text-sm transition duration-300 hover:-translate-y-0.5 hover:border-orange-500 dark:border-white/10 dark:bg-white/5"
                >
                  <FiCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-orange-600 dark:text-orange-400"
                    aria-hidden="true"
                  />
                  {o}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-xs font-bold uppercase tracking-widest text-stone-500">
              {s.metaLabel}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {s.meta.map((m) => (
                <li
                  key={m}
                  className="rounded-full border border-stone-200 bg-white/70 px-3 py-1 text-xs font-medium transition hover:border-orange-500 hover:text-orange-500 dark:border-white/10 dark:bg-white/5"
                >
                  {m}
                </li>
              ))}
            </ul>
            {s.note && <p className="mt-2 text-xs text-stone-500">{s.note}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}