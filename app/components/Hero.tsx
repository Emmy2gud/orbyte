import { ArrowRight, CheckCircle2, Sparkles, Activity, Clock } from "lucide-react";
import { OrbyteLogo } from "./OrbyteLogo";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f8faff] via-white to-white pt-10 pb-16 md:pt-16 md:pb-24">
      {/* Background ambient glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-1/4 h-[550px] w-[550px] rounded-full bg-blue-100/50 blur-[120px]" />
        <div className="absolute top-1/3 -left-20 h-[450px] w-[450px] rounded-full bg-cyan-100/40 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Headlines & Actions */}
          <div className="flex flex-col items-start lg:col-span-7">
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 shadow-sm backdrop-blur-sm">
              <Sparkles size={13} className="text-blue-600 animate-pulse" />
              <span>Engineering Tomorrow&apos;s Tech Today</span>
            </div>

            {/* Main Headline */}
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl md:text-6xl xl:text-7xl leading-[1.08]">
              Building Ideas.
              <br />
              <span className="bg-gradient-to-r from-blue-700 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                Creating Impact.
              </span>
            </h1>

            {/* Subheading */}
            <p className="mt-6 max-w-2xl text-base text-slate-600 sm:text-lg leading-relaxed">
              A high-velocity digital product engineering studio. We partner with ambitious founders and enterprise leaders to architect, build, and scale resilient software systems.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#0f1754] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/20 transition-all hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 active:scale-95"
              >
                <span>Schedule a Call</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:border-slate-300 active:scale-95"
              >
                <span>See Our Work</span>
              </a>
            </div>

            {/* Trust bullet points */}
            <div className="mt-10 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm font-medium text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-blue-600 shrink-0" />
                <span>Production-ready code</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-blue-600 shrink-0" />
                <span>Fixed-price sprints</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-blue-600 shrink-0" />
                <span>Rapid turnaround</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Orbit Illustration with Floating Metric Cards */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <div className="relative h-[380px] w-[380px] sm:h-[460px] sm:w-[460px] flex items-center justify-center">
              {/* Concentric Orbit Rings */}
              <div className="absolute inset-0 rounded-full border border-blue-100 animate-[spin_60s_linear_infinite]" />
              <div className="absolute inset-6 rounded-full border border-blue-200/60 border-dashed" />
              <div className="absolute inset-16 rounded-full border border-slate-200/80" />
              <div className="absolute inset-28 rounded-full border border-blue-300/40" />

              {/* Glowing center sphere with Orbyte logo */}
              <div className="relative z-10 flex h-28 w-28 sm:h-32 sm:w-32 items-center justify-center rounded-full bg-gradient-to-tr from-[#0a0f3c] via-[#101968] to-[#2563eb] shadow-2xl shadow-blue-900/50 ring-4 ring-blue-400/20">
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.3),transparent)]" />
                <OrbyteLogo size={58} className="brightness-125" />
              </div>

              {/* Floating Orbiting Satellite Card 1 (Top-Right) */}
              <div className="absolute -top-2 right-0 sm:right-2 z-20 w-52 rounded-2xl border border-slate-100 bg-white/95 p-3.5 shadow-xl shadow-slate-200/70 backdrop-blur-md transition-transform hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                      <Activity size={15} />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Delivery SLA</span>
                  </div>
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-black text-slate-900">99.4%</span>
                  <span className="text-[11px] font-medium text-emerald-600">On-time</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-500 leading-tight">
                  Sprint commitments delivered without delays
                </p>
              </div>

              {/* Floating Orbiting Satellite Card 2 (Bottom-Left) */}
              <div className="absolute -bottom-2 left-0 sm:left-2 z-20 w-52 rounded-2xl border border-slate-100 bg-white/95 p-3.5 shadow-xl shadow-slate-200/70 backdrop-blur-md transition-transform hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Clock size={15} />
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Performance</span>
                  </div>
                  <span className="text-[10px] font-bold text-cyan-600 bg-cyan-50 px-1.5 py-0.5 rounded">P99</span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-black text-slate-900">1.0s</span>
                  <span className="text-[11px] font-medium text-blue-600">Global Load</span>
                </div>
                <p className="mt-1 text-[11px] text-slate-500 leading-tight">
                  Edge-cached sub-second response times
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Client / Partner Logo Bar */}
        <div className="mt-16 sm:mt-24 border-t border-slate-100 pt-10">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
            Trusted by fast-moving teams and enterprise innovators
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-70 grayscale transition-all hover:grayscale-0">
            <span className="font-extrabold text-base tracking-tighter text-slate-700">FINCORE</span>
            <span className="font-bold text-base tracking-widest text-slate-700">LUMINA</span>
            <span className="font-semibold text-base tracking-tight text-slate-700">CloudPulse</span>
            <span className="font-black text-base tracking-normal text-slate-700">NEXUS<span className="text-blue-600 font-normal">HEALTH</span></span>
            <span className="font-bold text-base tracking-wider text-slate-700">AUTOSHIELD</span>
            <span className="font-mono text-sm font-bold text-slate-700">QUANTIS.IO</span>
          </div>
        </div>
      </div>
    </section>
  );
}
