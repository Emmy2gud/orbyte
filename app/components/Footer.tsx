import { OrbyteLogoFull } from "./OrbyteLogo";
import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#090e28] text-white">
      <div className="mx-auto max-w-7xl px-6 pt-16 pb-12">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <OrbyteLogoFull size={40} theme="light-text" />
            <p className="mt-4 max-w-sm text-sm text-slate-400 leading-relaxed">
              Orbyte is a high-velocity digital product engineering studio. We help ambitious companies architect, build, and scale world-class software.
            </p>

            {/* Social Icons with inline SVGs */}
            <div className="mt-6 flex items-center gap-3">
              {/* GitHub */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="GitHub"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>

              {/* Twitter / X */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Twitter / X"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="LinkedIn"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>

            {/* Live Operational Status */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>All Systems Operational (99.99%)</span>
            </div>
          </div>

          {/* Nav Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Capabilities
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li><a href="#services" className="hover:text-cyan-400 transition-colors">Custom Software</a></li>
                <li><a href="#services" className="hover:text-cyan-400 transition-colors">Cloud Architecture</a></li>
                <li><a href="#services" className="hover:text-cyan-400 transition-colors">Mobile Engineering</a></li>
                <li><a href="#services" className="hover:text-cyan-400 transition-colors">High-Performance APIs</a></li>
                <li><a href="#services" className="hover:text-cyan-400 transition-colors">Data & AI Systems</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Navigation
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li><a href="#about" className="hover:text-cyan-400 transition-colors">About Us</a></li>
                <li><a href="#process" className="hover:text-cyan-400 transition-colors">Our Methodology</a></li>
                <li><a href="#portfolio" className="hover:text-cyan-400 transition-colors">Case Studies</a></li>
                <li><a href="#why-us" className="hover:text-cyan-400 transition-colors">Why Orbyte</a></li>
                <li><a href="#contact" className="hover:text-cyan-400 transition-colors">Get in Touch</a></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Offices
              </h4>
              <ul className="mt-4 space-y-3 text-xs text-slate-400">
                <li>
                  <div className="font-semibold text-slate-200">San Francisco</div>
                  <div className="text-slate-500">548 Market St, Suite 3200</div>
                </li>
                <li>
                  <div className="font-semibold text-slate-200">London</div>
                  <div className="text-slate-500">25 Bank Street, Canary Wharf</div>
                </li>
                <li className="pt-2">
                  <a href="mailto:hello@orbyte.dev" className="text-cyan-400 hover:underline">
                    hello@orbyte.dev
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-14 border-t border-slate-800/80 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 Orbyte Technologies, Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#security" className="hover:text-slate-400 transition-colors">Security Whitepaper</a>
            <a
              href="#"
              className="flex items-center gap-1 hover:text-white transition-colors"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp size={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
