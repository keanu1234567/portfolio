"use client";

import { useEffect, useState } from "react";

export default function SkillsChart({ skills }) {
  const [hovered, setHovered] = useState(null);
  const [pinned, setPinned] = useState(null);
  const [ready, setReady] = useState(false);

  // Bars grow from 0 after the page loads
  useEffect(() => {
    const id = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(id);
  }, []);

  const active = hovered ?? pinned;
  const shown = active !== null ? skills[active] : null;

  return (
    <div className="mt-4">
      <ul className="space-y-1">
        {skills.map((s, i) => {
          const dim = active !== null && active !== i;
          return (
            <li key={s.name}>
              <button
                type="button"
                aria-pressed={pinned === i}
                aria-label={`${s.name}: ${s.level} percent`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                onClick={() => setPinned(pinned === i ? null : i)}
                className={`block w-full rounded-xl px-2 py-2 text-left transition duration-200 hover:bg-stone-900/5 dark:hover:bg-white/5 ${
                  dim ? "opacity-40" : "opacity-100"
                }`}
              >
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold">{s.name}</span>
                  <span className="tabular-nums text-stone-600 dark:text-stone-400">
                    {s.level}%
                  </span>
                </div>
                <div className="mt-1.5 h-3 w-full rounded bg-orange-600/15 dark:bg-orange-500/15">
                  <div
                    className="h-full rounded-r bg-orange-600 transition-all duration-1000 ease-out motion-reduce:transition-none dark:bg-orange-500"
                    style={{ width: ready ? `${s.level}%` : "0%" }}
                  />
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      {/* DETAILS PANEL */}
      <div
        aria-live="polite"
        className="mt-4 min-h-[8rem] rounded-2xl border border-stone-200 bg-white/60 p-4 text-sm dark:border-white/10 dark:bg-white/5"
      >
        {shown ? (
          <>
            <p className="font-semibold">
              {shown.name} <span className="font-normal text-stone-500">· {shown.level}%</span>
            </p>
            <p className="mt-1 text-stone-600 dark:text-stone-400">{shown.detail}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
                {[...new Set(shown.tools ?? [])].map((t) => (
                    <li
                    key={t}
                    className="rounded-full border border-stone-200 bg-white/70 px-3 py-1 text-xs font-medium dark:border-white/10 dark:bg-white/5"
                    >
                    {t}
                    </li>
                ))}
                </ul>
          </>
        ) : (
          <p className="text-stone-500">Hover over or tap a skill to see the details.</p>
        )}
      </div>
    </div>
  );
}