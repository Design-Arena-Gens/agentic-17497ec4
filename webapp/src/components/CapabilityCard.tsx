import type { Capability } from "@/data/capabilities";

const difficultyLabels: Record<Capability["difficulty"], string> = {
  rapid: "Rapid Delivery",
  standard: "Production Ready",
  deep: "Deep Dive",
};

const difficultyColors: Record<Capability["difficulty"], string> = {
  rapid: "from-emerald-400/70 to-emerald-600/60 text-emerald-900",
  standard: "from-sky-400/70 to-sky-600/60 text-sky-900",
  deep: "from-purple-400/70 to-purple-600/60 text-purple-900",
};

type CapabilityCardProps = {
  capability: Capability;
  isActive: boolean;
};

export function CapabilityCard({ capability, isActive }: CapabilityCardProps) {
  return (
    <article
      className={`group flex flex-col rounded-3xl border border-white/10 bg-white/70 p-6 shadow-lg backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/5 dark:bg-zinc-900/70 ${
        isActive
          ? "ring-4 ring-offset-4 ring-offset-white/60 ring-slate-800/70 dark:ring-offset-zinc-900/80"
          : ""
      }`}
    >
      <div className="flex items-center justify-between gap-3 pb-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-3 py-1 text-xs font-semibold uppercase tracking-wide shadow-sm dark:text-zinc-950">
          <span className="h-2 w-2 rounded-full bg-current" />
          {capability.category}
        </span>
        <span
          className={`inline-flex items-center rounded-full bg-gradient-to-r px-3 py-1 text-xs font-semibold uppercase tracking-wide text-opacity-95 shadow-sm ${difficultyColors[capability.difficulty]}`}
        >
          {difficultyLabels[capability.difficulty]}
        </span>
      </div>
      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
        {capability.title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-zinc-300">
        {capability.summary}
      </p>
      <ul className="mt-6 space-y-3 text-sm text-slate-600 dark:text-zinc-300">
        {capability.outcomes.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 rounded-xl bg-slate-100/70 p-3 text-left leading-5 dark:bg-zinc-800/60"
          >
            <span className="mt-[2px] inline-block h-1.5 w-1.5 flex-none rounded-full bg-slate-700 dark:bg-zinc-200" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
