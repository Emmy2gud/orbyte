import {
  Zap,
  Users2,
  MessageSquareCode,
  Layers,
  ShieldCheck,
  Headphones,
} from "lucide-react";

const advantages = [
  {
    icon: Zap,
    title: "Velocity First",
    description:
      "Rapid two-week sprint cycles with live demo environments and deployable production code delivered at every milestone.",
  },
  {
    icon: Users2,
    title: "Senior Engineers Only",
    description:
      "No juniors learning on your dime. Every project is steered by senior systems architects with proven track records at scale.",
  },
  {
    icon: MessageSquareCode,
    title: "Transparent Collaboration",
    description:
      "Direct Slack/Discord access, shared GitHub repositories, daily async summaries, and zero hidden technical debt.",
  },
  {
    icon: Layers,
    title: "Scalable Foundations",
    description:
      "Modular, cleanly documented codebases engineered to effortlessly support 10x traffic expansion without major rewrites.",
  },
  {
    icon: ShieldCheck,
    title: "Rigorous Security & Compliance",
    description:
      "SOC2, HIPAA, and GDPR compliance baked into your codebase from day one with automated dependency scanning.",
  },
  {
    icon: Headphones,
    title: "Dedicated Post-Launch Support",
    description:
      "24/7 continuous observability, automated uptime alerts, guaranteed response times, and ongoing optimization.",
  },
];

export function WhyOrbyte() {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold tracking-wider text-blue-700 uppercase">
            The Orbyte Advantage
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            Why Build With Orbyte?
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg leading-relaxed">
            Enterprise-grade engineering speed without the enterprise overhead, red tape, or bureaucracy.
          </p>
        </div>

        {/* 6 Grid items */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item) => (
            <div
              key={item.title}
              className="flex flex-col rounded-3xl border border-slate-100 bg-[#fbfcfd] p-7 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-lg hover:shadow-blue-500/5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
                <item.icon size={20} />
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
