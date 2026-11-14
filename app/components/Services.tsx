import {
  Code2,
  Cloud,
  Database,
  Smartphone,
  Cpu,
  Palette,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    badge: "Full-Stack",
    title: "Custom Software Dev",
    description:
      "Modern web platforms, microservices architecture, and enterprise portals engineered for high throughput, type safety, and maintainability.",
    tags: ["React / Next.js", "Node / Go", "TypeScript"],
  },
  {
    icon: Cloud,
    badge: "Cloud & SRE",
    title: "Scalable Cloud Architecture",
    description:
      "Automated infrastructure with Terraform, Kubernetes, and serverless compute across AWS, GCP, and Azure with continuous zero-downtime CI/CD.",
    tags: ["AWS / GCP", "Docker / K8s", "Terraform"],
  },
  {
    icon: Smartphone,
    badge: "Mobile",
    title: "Mobile App Development",
    description:
      "Native and cross-platform iOS and Android apps built with React Native and Flutter, optimized for fluid 120Hz UX and offline synchronization.",
    tags: ["React Native", "Flutter", "iOS & Android"],
  },
  {
    icon: Cpu,
    badge: "APIs & Core",
    title: "High-Performance APIs",
    description:
      "Ultra low-latency REST and GraphQL APIs with Redis distributed caching, event queues, and sub-10ms response times under heavy concurrent loads.",
    tags: ["GraphQL", "gRPC", "Redis / Kafka"],
  },
  {
    icon: Database,
    badge: "Data & ML",
    title: "Data & AI Engineering",
    description:
      "Modern data pipelines, analytics warehouses, LLM integrations, and automated decision systems that turn unstructured data into business impact.",
    tags: ["Python", "Vector DBs", "OpenAI / Claude"],
  },
  {
    icon: Palette,
    badge: "Design",
    title: "UI/UX & Design Systems",
    description:
      "High-fidelity design systems, clickable prototypes, and conversion-optimized user flows built in Figma and implemented directly in clean code.",
    tags: ["Figma Systems", "Tailwind CSS", "WCAG 2.1"],
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-[#f8faff] border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        {/* Centered Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/70 px-3.5 py-1 text-xs font-semibold tracking-wider text-blue-700 uppercase">
            Capabilities
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Comprehensive Digital Engineering
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg leading-relaxed">
            We deliver full-lifecycle engineering services designed to take you from concept to market leader with battle-tested architectures.
          </p>
        </div>

        {/* 6-Card Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5"
            >
              <div>
                {/* Header with icon and badge */}
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <service.icon size={22} />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-700 transition-colors">
                    {service.badge}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Footer Tech Tags */}
              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="text-slate-300 group-hover:text-blue-600 transition-colors">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
