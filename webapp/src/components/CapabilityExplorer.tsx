"use client";

import { useMemo, useState } from "react";
import { CapabilityCard } from "@/components/CapabilityCard";
import type { Capability, CapabilityCategory } from "@/data/capabilities";
import { capabilities as allCapabilities } from "@/data/capabilities";

const categories: CapabilityCategory[] = [
  "Design",
  "Engineering",
  "AI & Data",
  "Operations",
];

const difficultyOrder: Capability["difficulty"][] = ["rapid", "standard", "deep"];

export function CapabilityExplorer() {
  const [categoryFilter, setCategoryFilter] = useState<CapabilityCategory | "All">(
    "All",
  );
  const [focus, setFocus] = useState(difficultyOrder[0]);

  const filtered = useMemo(() => {
    const base =
      categoryFilter === "All"
        ? allCapabilities
        : allCapabilities.filter((cap) => cap.category === categoryFilter);
    return base
      .slice()
      .sort(
        (a, b) =>
          difficultyOrder.indexOf(a.difficulty) -
          difficultyOrder.indexOf(b.difficulty),
      );
  }, [categoryFilter]);

  const focusIndex = difficultyOrder.indexOf(focus);

  return (
    <section className="relative isolate -mx-4 mt-16 rounded-4xl border border-white/10 bg-gradient-to-br from-violet-500/10 via-white/30 to-sky-300/20 px-4 py-14 shadow-inner backdrop-blur dark:via-zinc-900/50 dark:to-zinc-900/80 sm:mx-0 sm:px-10 lg:py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-40 h-64 w-64 rounded-full bg-violet-400/30 blur-3xl" />
        <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-sky-300/40 blur-3xl" />
      </div>
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10">
        <header className="flex flex-col gap-6 text-center sm:text-left">
          <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-slate-400/30 bg-white/50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-700 shadow-md dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-200 sm:mx-0">
            Capability Explorer
          </span>
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
              Choose a lane to see what gets delivered
            </h2>
            <p className="text-base leading-7 text-slate-600 dark:text-zinc-300">
              Filter by craft and focus depth to preview real deliverables you
              can ask for today. This explorer mirrors how the agent plans and
              executes work end-to-end.
            </p>
          </div>
        </header>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
          <FilterButton
            label="All"
            current={categoryFilter}
            onSelect={() => setCategoryFilter("All")}
          />
          {categories.map((category) => (
            <FilterButton
              key={category}
              label={category}
              current={categoryFilter}
              onSelect={() => setCategoryFilter(category)}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
          {difficultyOrder.map((level, index) => (
            <button
              key={level}
              onClick={() => setFocus(level)}
              className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium tracking-wide transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                focus === level
                  ? "border-violet-500 bg-violet-500/90 text-white shadow-lg"
                  : "border-white/40 bg-white/70 text-slate-700 hover:border-violet-400/80 hover:text-violet-600 dark:border-white/10 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:text-white"
              }`}
            >
              <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                <span
                  className={`absolute h-full w-full rounded-full transition-transform duration-200 ${
                    index <= focusIndex ? "scale-100 bg-white" : "scale-75 bg-white/50"
                  }`}
                />
              </span>
              {level === "rapid" && "Rapid Launch"}
              {level === "standard" && "Full Production"}
              {level === "deep" && "Advanced Systems"}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((capability) => (
            <CapabilityCard
              key={capability.id}
              capability={capability}
              isActive={capability.difficulty === focus}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type FilterButtonProps = {
  label: CapabilityCategory | "All";
  current: CapabilityCategory | "All";
  onSelect: () => void;
};

function FilterButton({ label, current, onSelect }: FilterButtonProps) {
  const isActive = current === label;
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-medium tracking-wide transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
        isActive
          ? "border-slate-900 bg-slate-900 text-white shadow-md dark:border-white dark:bg-white dark:text-zinc-900"
          : "border-white/50 bg-white/70 text-slate-700 hover:border-slate-400/70 hover:text-slate-900 dark:border-white/10 dark:bg-zinc-900/60 dark:text-zinc-200 dark:hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}
