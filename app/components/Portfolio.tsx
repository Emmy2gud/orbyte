"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

type Category = "All" | "HealthTech" | "FinTech" | "Enterprise SaaS" | "IoT & Cloud";

const projects = [
  {
    title: "Nexus Health Cloud",
    category: "HealthTech" as Category,
    subtitle: "Telemedicine & EHR Synchronization Platform",
    description:
      "A HIPAA-compliant distributed healthcare platform connecting 250,000+ patients with real-time video consultations, electronic health record synchronization, and AI-assisted clinical triage.",
    metrics: [
      { label: "Active Patients", value: "250K+" },
      { label: "SLA Uptime", value: "99.99%" },
    ],
    tags: ["Next.js", "Python", "AWS HealthLake", "WebRTC"],
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
  },
  {
    title: "Pulse Global CRM Tracker",
    category: "Enterprise SaaS" as Category,
    subtitle: "Real-Time Sales Telemetry & Intelligence",
    description:
      "Global sales analytics platform processing high-velocity transaction streams with instant query responses, custom pipeline forecasting, and automated revenue risk triggers.",
    metrics: [
      { label: "Pipeline Tracked", value: "$1.2B" },
      { label: "Query Latency", value: "<45ms" },
    ],
    tags: ["React", "Go", "ClickHouse", "Tailwind CSS"],
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  {
    title: "Lumina FinTech Hub",
    category: "FinTech" as Category,
    subtitle: "High-Frequency Transaction & Settlement Engine",
    description:
      "Next-generation payment routing infrastructure with instant ledger reconciliations, real-time fraud mitigation algorithms, and automated multi-currency cross-border settlement.",
    metrics: [
      { label: "Monthly Volume", value: "$450M+" },
      { label: "Dispute Rate", value: "0.001%" },
    ],
    tags: ["TypeScript", "Rust", "PostgreSQL", "Kafka"],
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    title: "AutoShield Telematics",
    category: "IoT & Cloud" as Category,
    subtitle: "Connected Vehicle Fleet Telemetry System",
    description:
      "Real-time sensor ingest system collecting 10M+ daily events from connected vehicles. Features instant crash notification, predictive maintenance alerts, and driver safety analytics.",
    metrics: [
      { label: "Connected Fleets", value: "15,000+" },
      { label: "Edge Ingest Speed", value: "12ms" },
    ],
    tags: ["Flutter", "GCP IoT Core", "TimescaleDB", "Docker"],
    badgeColor: "bg-cyan-50 text-cyan-700 border-cyan-200",
  },
];

const categories: Category[] = ["All", "HealthTech", "FinTech", "Enterprise SaaS", "IoT & Cloud"];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold tracking-wider text-blue-700 uppercase">
            Selected Work
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Ideas We&apos;ve Brought to Life.
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg leading-relaxed">
            A showcase of production software systems engineered for reliability, security, and measurable enterprise business outcomes.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-[#0f1754] text-white shadow-md shadow-blue-900/20"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#fbfcfd] p-7 sm:p-9 transition-all duration-300 hover:border-blue-300 hover:bg-white hover:shadow-xl hover:shadow-blue-500/5"
            >
              <div>
                {/* Header row */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className={`inline-block rounded-full border px-3 py-0.5 text-xs font-semibold ${project.badgeColor}`}
                    >
                      {project.category}
                    </span>
                    <h3 className="mt-3 text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      {project.subtitle}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <ArrowUpRight size={18} />
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {project.description}
                </p>

                {/* Key Metrics */}
                <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-white border border-slate-100 p-4">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-xl font-black text-slate-900">{m.value}</div>
                      <div className="text-xs text-slate-500 font-medium">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags at bottom */}
              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center gap-1 rounded-md bg-slate-100/80 px-2.5 py-1 text-xs font-medium text-slate-600"
                  >
                    <CheckCircle2 size={11} className="text-blue-600" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
