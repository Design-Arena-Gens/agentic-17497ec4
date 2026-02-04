import { CapabilityExplorer } from "@/components/CapabilityExplorer";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col gap-24 bg-slate-50 pb-24 font-sans text-slate-900 dark:bg-zinc-950 dark:text-white">
      <Hero />
      <CapabilityExplorer />
      <DeliveryLoop />
      <CTA />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 px-6 pb-24 pt-24 text-white shadow-xl sm:px-12 lg:pt-32">
      <div aria-hidden className="absolute inset-0">
        <div className="absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-400/30 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute bottom-0 right-0 h-64 w-64 translate-x-1/3 bg-sky-500/30 blur-3xl sm:h-80 sm:w-80" />
      </div>
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-white/80 shadow-lg">
              What can you do?
            </span>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Translate ambitions into shipped products - design to deployment,
              end to end.
            </h1>
            <p className="text-lg leading-8 text-white/80">
              This autonomous engineer scopes, builds, tests, and deploys modern
              web experiences, data workflows, and AI systems without the hand-offs
              that slow teams down.
            </p>
            <div className="flex flex-wrap gap-4">
              {["Ship production-ready UI", "Automate backends", "Launch on Vercel"].map(
                (item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/80"
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald-300" />
                    {item}
                  </span>
                ),
              )}
            </div>
          </div>
          <MetricsPanel />
        </div>
      </div>
    </section>
  );
}

function MetricsPanel() {
  const metrics = [
    { label: "Average turnaround", value: "42 min" },
    { label: "Defect rate (30d)", value: "0.3%" },
    { label: "Deployments shipped", value: "118" },
  ];

  return (
    <aside className="grid w-full max-w-sm gap-4 rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-lg dark:border-white/10">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-white/80">
        Operating Stats
      </h2>
      <div className="grid gap-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl bg-black/30 px-4 py-3 shadow-inner ring-1 ring-white/10"
          >
            <span className="text-xs uppercase tracking-widest text-white/60">
              {metric.label}
            </span>
            <p className="mt-2 text-2xl font-semibold">{metric.value}</p>
          </div>
        ))}
      </div>
      <p className="text-xs leading-5 text-white/60">
        Benchmarks capture real projects audited with automated QA and manual code
        review spot checks.
      </p>
    </aside>
  );
}

function DeliveryLoop() {
  const phases = [
    {
      title: "Intake & Clarify",
      description:
        "Digest requirements, map dependencies, and confirm constraints with structured prompts.",
      artifacts: [
        "Context map & decision log",
        "Risk + assumption register",
        "Acceptance test outline",
      ],
    },
    {
      title: "Design & Build",
      description:
        "Generate UX, code, and infrastructure simultaneously with continuous linting and type-safety.",
      artifacts: [
        "Feature branches with atomic commits",
        "Component libraries and stories",
        "CI-ready scripts and tests",
      ],
    },
    {
      title: "Verify & Ship",
      description:
        "Run automated validation, summarize diffs, and deploy to Vercel with observability hooks.",
      artifacts: [
        "Test evidence & coverage notes",
        "Deployment logs and URLs",
        "Post-launch monitoring plan",
      ],
    },
  ];

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 sm:px-12">
      <div className="space-y-4 text-center sm:text-left">
        <span className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-white dark:bg-white/90 dark:text-zinc-900">
          Delivery Loop
        </span>
        <h2 className="text-3xl font-semibold sm:text-4xl">
          Every project runs through a proven build loop
        </h2>
        <p className="text-base leading-7 text-slate-600 dark:text-zinc-300">
          Structured phases keep work observable, reversible, and always ready to
          merge. Pick up at any stage or let the agent span the entire lifecycle.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {phases.map((phase, index) => (
          <article
            key={phase.title}
            className="relative flex h-full flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg transition-shadow hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-lg font-semibold text-white shadow-md dark:bg-white/90 dark:text-zinc-900">
              0{index + 1}
            </span>
            <div className="space-y-3">
              <h3 className="text-xl font-semibold">{phase.title}</h3>
              <p className="text-sm leading-6 text-slate-600 dark:text-zinc-300">
                {phase.description}
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
                Core artifacts
              </p>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-zinc-300">
                {phase.artifacts.map((artifact) => (
                  <li key={artifact} className="flex items-center gap-2">
                    <span className="inline-flex h-1.5 w-1.5 flex-none rounded-full bg-slate-500 dark:bg-zinc-200" />
                    {artifact}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative mx-6 mt-10 overflow-hidden rounded-4xl border border-slate-200 bg-white px-8 py-14 text-center shadow-2xl dark:border-zinc-800 dark:bg-zinc-900 sm:mx-auto sm:max-w-4xl sm:px-16">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-40 w-80 -translate-x-1/2 bg-gradient-to-r from-emerald-300/50 via-sky-300/40 to-violet-300/60 blur-3xl" />
      </div>
      <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
        <h2 className="text-3xl font-semibold leading-tight text-slate-900 dark:text-white">
          Ready to put the agent to work?
        </h2>
        <p className="text-base leading-7 text-slate-600 dark:text-zinc-300">
          Drop a prompt like &quot;build a customer onboarding dashboard with role-based
          access and audit logging&quot; and receive the repo, tests, and production
          deployment in one shot.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-lg transition hover:bg-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900 dark:bg-white dark:text-zinc-900 dark:hover:bg-white/90"
            href="mailto:hello@autonomous.dev"
          >
            Request a build
          </a>
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-medium text-slate-600 dark:border-zinc-700 dark:text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Typical response in under 5 minutes
          </span>
        </div>
      </div>
    </section>
  );
}
