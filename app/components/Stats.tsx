import { ShieldCheck, Cpu, ArrowRight, Zap, Layers, TrendingUp } from "lucide-react";

export function Stats() {
  return (
    <section id="about" className="py-20 md:py-28 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold tracking-wider text-emerald-700 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Our Philosophy
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl leading-tight">
              Technology Built Around Your Vision.
            </h2>

            <p className="mt-5 text-base text-slate-600 leading-relaxed sm:text-lg">
              We don&apos;t just build features; we build scalable digital infrastructure that drives long-term valuation. From early-stage MVP velocity to enterprise modernization, our cross-functional teams engineer resilient, high-performance software.
            </p>

            {/* Feature Highlights */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 w-full">
              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all hover:bg-white hover:shadow-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100/80 text-blue-700">
                  <Cpu size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Full-Stack Craft</h4>
                  <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                    End-to-end web, mobile, and cloud-native backends.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all hover:bg-white hover:shadow-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100/80 text-indigo-700">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">99.9% Uptime</h4>
                  <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                    Zero-single-point-of-failure cloud architectures.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bento Stats Cards */}
          <div className="lg:col-span-6 grid gap-5 sm:grid-cols-2">
            {/* Card 1: Delivery Success */}
            <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50/60 to-indigo-50/30 p-7 shadow-sm transition-all hover:shadow-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
                <Zap size={20} />
              </div>
              <div className="mt-6">
                <span className="text-4xl font-extrabold text-slate-950 sm:text-5xl">99.4%</span>
                <h3 className="mt-2 text-base font-bold text-slate-900">Delivery Success</h3>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                  Consistently shipping on-time sprints without scope degradation.
                </p>
              </div>
            </div>

            {/* Card 2: Products Shipped */}
            <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50/60 to-purple-50/30 p-7 shadow-sm transition-all hover:shadow-md">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20">
                <Layers size={20} />
              </div>
              <div className="mt-6">
                <span className="text-4xl font-extrabold text-slate-950 sm:text-5xl">40+</span>
                <h3 className="mt-2 text-base font-bold text-slate-900">Products Shipped</h3>
                <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                  Proven track record across FinTech, HealthTech, and AI platforms.
                </p>
              </div>
            </div>

            {/* Card 3: Velocity Banner spanning 2 cols */}
            <div className="sm:col-span-2 rounded-3xl bg-gradient-to-r from-[#0d1656] via-[#101968] to-[#1e2ea8] p-7 sm:p-9 text-white shadow-xl shadow-blue-950/20 relative overflow-hidden">
              <div className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-cyan-400/20 blur-3xl" />
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 relative z-10">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-0.5 text-xs font-semibold text-cyan-300">
                    <TrendingUp size={13} />
                    <span>Proven Benchmark</span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-3">
                    <span className="text-4xl font-black sm:text-5xl tracking-tight text-white">4.2x</span>
                    <span className="text-lg font-bold text-cyan-200">Average Velocity Gain</span>
                  </div>
                  <p className="mt-1.5 max-w-md text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Accelerated development cycles, modern CI/CD automation, and reduced engineering overhead.
                  </p>
                </div>

                <a
                  href="#contact"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0d1656] shadow-md transition-all hover:bg-cyan-50 hover:shadow-lg active:scale-95"
                >
                  <span>Book Consultation</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
