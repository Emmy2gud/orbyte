import { ArrowRight, Sparkles, MessageSquare } from "lucide-react";

export function CTA() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#090e38] via-[#0f1754] to-[#1a2b88] p-10 sm:p-14 md:p-20 shadow-2xl shadow-blue-950/25">
          {/* Subtle background ambient circles */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-300 backdrop-blur-sm">
              <Sparkles size={13} />
              <span>Get Started Today</span>
            </div>

            <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1]">
              Have an Idea? <br className="hidden sm:inline" />
              Let&apos;s Build It.
            </h2>

            <p className="mt-5 max-w-xl text-base text-slate-300 sm:text-lg leading-relaxed">
              Whether you need a dedicated full-stack squad or a specialized architecture team to ship a mission-critical release, we&apos;re ready to execute.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#090e38] shadow-lg transition-all hover:bg-cyan-50 hover:shadow-xl hover:shadow-white/10 active:scale-95"
              >
                <span>Schedule a Call</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="mailto:hello@orbyte.dev"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10 active:scale-95"
              >
                <MessageSquare size={16} />
                <span>hello@orbyte.dev</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
