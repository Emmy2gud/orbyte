import { Server, Zap, Shield, Activity, ArrowRight } from "lucide-react";

const pillars = [
  {
    icon: Server,
    title: "Zero-Downtime Releases",
    description:
      "Automated canary deployments and blue/green rollouts managed via Kubernetes and GitHub Actions with instantaneous rollback safeguards.",
    badge: "99.99% Availability",
  },
  {
    icon: Zap,
    title: "Edge-Optimized Latency",
    description:
      "Multi-region CDN distribution and smart edge routing ensure sub-50ms API response times for global users regardless of geographic location.",
    badge: "<50ms Global P99",
  },
  {
    icon: Shield,
    title: "Strict Data Governance",
    description:
      "End-to-end data encryption (AES-256 & TLS 1.3), continuous automated dependency vulnerability audits, and zero-trust IAM boundaries.",
    badge: "SOC2 & HIPAA Ready",
  },
  {
    icon: Activity,
    title: "24/7 SRE Observability",
    description:
      "Full-stack telemetry via Datadog, Grafana, and OpenTelemetry with intelligent anomaly detection and guaranteed under-15-minute incident SLA.",
    badge: "Real-time Telemetry",
  },
];

export function Reliability() {
  return (
    <section className="py-20 md:py-28 bg-[#f8faff] border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/70 px-3.5 py-1 text-xs font-semibold tracking-wider text-blue-700 uppercase">
            Architecture & SRE
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Engineered for Reliability, Built for Scale.
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg leading-relaxed">
            Our systems are built on cloud-native foundations designed to gracefully handle unpredictable traffic spikes without performance degradation.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <pillar.icon size={20} />
                  </div>
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">
                    {pillar.badge}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  <span>Review Architecture</span>
                  <ArrowRight size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
