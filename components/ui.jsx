export const card =
  "rounded-3xl border border-white/70 bg-white/70 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/5";

export function CardTitle({ icon, children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-lg text-orange-600 dark:text-orange-400">
        {icon}
      </span>
      <h2 className="text-sm font-bold uppercase tracking-wider">{children}</h2>
    </div>
  );
}