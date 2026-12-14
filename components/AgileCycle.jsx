"use client";

import { useEffect, useState } from "react";
import {
  FiClipboard,
  FiPenTool,
  FiCode,
  FiCheckSquare,
  FiMessageSquare,
  FiUploadCloud,
  FiPause,
  FiPlay,
} from "react-icons/fi";

const steps = [
  { name: "Plan", Icon: FiClipboard, text: "Gather requirements, define goals, and break the work into small, prioritized tasks." },
  { name: "Design", Icon: FiPenTool, text: "Sketch wireframes and interfaces, and plan the structure of the system and its database." },
  { name: "Develop", Icon: FiCode, text: "Build features in short iterations, delivering small working pieces often." },
  { name: "Test", Icon: FiCheckSquare, text: "Test every feature, fix bugs early, and make sure everything works together." },
  { name: "Review", Icon: FiMessageSquare, text: "Share the result, collect feedback, and decide what to improve next." },
  { name: "Deploy", Icon: FiUploadCloud, text: "Release working versions, then repeat the cycle to keep improving the product." },
];

const principles = ["Iterative delivery", "Continuous feedback", "Collaboration", "Adaptability"];

export default function AgileCycle() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!auto || paused) return;
    const id = setInterval(() => setActive((i) => (i + 1) % steps.length), 3500);
    return () => clearInterval(id);
  }, [auto, paused]);

  const pick = (i) => {
    setActive(i);
    setAuto(false);
  };

  const current = steps[active];

  return (
    <div
      className="mt-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div role="tablist" aria-label="Agile development cycle" className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {steps.map((s, i) => (
          <button
            key={s.name}
            type="button"
            role="tab"
            aria-selected={active === i}
            onClick={() => pick(i)}
            className={`flex flex-col items-center gap-1.5 rounded-xl border px-3 py-3 text-xs font-semibold transition duration-300 hover:-translate-y-0.5 ${
              active === i
                ? "border-orange-600 bg-orange-600 text-white shadow-lg shadow-orange-600/25 dark:border-orange-500 dark:bg-orange-500"
                : "border-stone-200 bg-white/60 hover:border-orange-500 dark:border-white/10 dark:bg-white/5"
            }`}
          >
            <s.Icon className="h-5 w-5" aria-hidden="true" />
            <span>
              {i + 1}. {s.name}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-4 h-1.5 w-full rounded bg-orange-600/15 dark:bg-orange-500/15">
        <div
          className="h-full rounded-r bg-orange-600 transition-all duration-500 dark:bg-orange-500"
          style={{ width: `${((active + 1) / steps.length) * 100}%` }}
        />
      </div>

      <div
        key={active}
        role="tabpanel"
        className="animate-fade-up mt-4 min-h-[6.5rem] rounded-2xl border border-stone-200 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5"
      >
        <p className="flex items-center gap-2 font-semibold">
          <current.Icon className="h-5 w-5 text-orange-600 dark:text-orange-400" aria-hidden="true" />
          {active + 1}. {current.name}
        </p>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{current.text}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <ul className="flex flex-wrap gap-2">
          {principles.map((p) => (
            <li
              key={p}
              className="rounded-full border border-stone-200 bg-white/70 px-3 py-1 text-xs font-medium transition hover:border-orange-500 hover:text-orange-500 dark:border-white/10 dark:bg-white/5"
            >
              {p}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setAuto(!auto)}
          className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 px-3 py-1 text-xs font-semibold transition hover:border-orange-500 hover:text-orange-500 dark:border-white/15"
        >
          {auto ? <FiPause className="h-3.5 w-3.5" /> : <FiPlay className="h-3.5 w-3.5" />}
          {auto ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}