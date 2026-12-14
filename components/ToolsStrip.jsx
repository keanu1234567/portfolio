import { card } from "@/components/ui";
import { tools } from "@/lib/data";
import { toolIcons } from "@/lib/toolIcons";

export default function ToolsStrip({ className = "" }) {
  return (
    <div className={`${card} flex items-center gap-4 p-4 sm:gap-6 ${className}`}>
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
  );
}