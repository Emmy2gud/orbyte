const steps = [
  {
    step: "01",
    title: "Discover",
    summary: "Architecture Scoping",
    description:
      "Deep-dive technical workshop to define core requirements, technology stack, data schemas, and sprint roadmaps.",
  },
  {
    step: "02",
    title: "Architect",
    summary: "System Blueprint",
    description:
      "Detailed cloud diagrams, high-fidelity UI/UX wireframes, database modeling, and interface specifications.",
  },
  {
    step: "03",
    title: "Build",
    summary: "Two-Week Sprints",
    description:
      "Rapid agile execution with automated tests, rigorous code reviews, and live preview staging environments.",
  },
  {
    step: "04",
    title: "QA & Harden",
    summary: "Security & Load Test",
    description:
      "Automated regression testing, SOC2/HIPAA security verification, and high-concurrency load stress tests.",
  },
  {
    step: "05",
    title: "Scale & Deploy",
    summary: "Zero-Downtime Rollout",
    description:
      "Blue-green production deployment, 24/7 observability setup, and full documentation handoff with ongoing SLAs.",
  },
];

export function Process() {
  return (
    <section id="process" className="py-20 md:py-28 bg-[#f8faff] border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/70 px-3.5 py-1 text-xs font-semibold tracking-wider text-blue-700 uppercase">
            Our Methodology
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            From Idea to Impact.
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg leading-relaxed">
            A disciplined 5-stage engineering lifecycle engineered for predictable delivery, zero technical debt, and maximum market velocity.
          </p>
        </div>

        {/* 5-Step Process Timeline */}
        <div className="mt-16 relative">
          {/* Connecting track line on desktop */}
          <div className="hidden lg:block absolute top-9 left-12 right-12 h-0.5 bg-gradient-to-r from-blue-300 via-indigo-400 to-cyan-400 -z-0 opacity-40" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 relative z-10">
            {steps.map((item) => (
              <div
                key={item.step}
                className="flex flex-col items-center text-center group"
              >
                {/* Step number badge */}
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-blue-100 bg-white shadow-md shadow-slate-200/50 transition-all duration-300 group-hover:border-blue-500 group-hover:bg-blue-600 group-hover:shadow-blue-500/25">
                  <span className="text-xl font-black text-blue-600 group-hover:text-white transition-colors">
                    {item.step}
                  </span>
                </div>

                <div className="mt-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                    {item.summary}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed max-w-xs">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
