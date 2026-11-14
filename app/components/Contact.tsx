"use client";

import { useState } from "react";
import { Mail, Phone, Clock, ShieldCheck, Send, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "Web Application",
    budget: "$25K - $50K",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#f8faff] border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Contact Information */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100/70 px-3.5 py-1 text-xs font-semibold tracking-wider text-blue-700 uppercase">
              Contact Us
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl leading-tight">
              Let&apos;s Discuss Your Blueprint.
            </h2>

            <p className="mt-4 text-base text-slate-600 sm:text-lg leading-relaxed">
              Tell us about your upcoming project or technical challenge. We&apos;ll schedule a 30-minute discovery session with our senior engineering team.
            </p>

            {/* Contact Details List */}
            <div className="mt-8 space-y-4 w-full">
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">Direct Email</div>
                  <a href="mailto:hello@orbyte.dev" className="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors">
                    hello@orbyte.dev
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">Phone / WhatsApp</div>
                  <span className="text-sm font-bold text-slate-900">+1 (415) 890-3420</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm">
                  <Clock size={16} className="text-emerald-600 shrink-0" />
                  <span className="text-xs font-semibold text-slate-700">&lt; 2h Response SLA</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm">
                  <ShieldCheck size={16} className="text-blue-600 shrink-0" />
                  <span className="text-xs font-semibold text-slate-700">Mutual NDA Ready</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-xl shadow-slate-200/50">
            {submitted ? (
              <div className="py-12 text-center animate-in fade-in duration-300">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="mt-6 text-2xl font-bold text-slate-900">
                  Inquiry Received!
                </h3>
                <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out. A senior technical partner from Orbyte will review your blueprint and reply within 2 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-xl bg-slate-900 px-6 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="text-xl font-bold text-slate-900">
                    Start Project Fast
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill out the form below to receive a scoping blueprint and timeline estimate.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Your Name <span className="text-blue-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Morgan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Work Email <span className="text-blue-600">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      placeholder="Acme Technologies"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Project Type
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="Web Application">Web Platform / Next.js</option>
                      <option value="Mobile App">Mobile App (iOS & Android)</option>
                      <option value="Cloud & DevOps">Cloud & DevOps Migration</option>
                      <option value="AI & Data Engineering">AI & Data Engineering</option>
                      <option value="Full MVP Build">Full MVP from Scratch</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Estimated Budget Range
                  </label>
                  <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {["$10K - $25K", "$25K - $50K", "$50K - $100K", "$100K+"].map((tier) => (
                      <button
                        type="button"
                        key={tier}
                        onClick={() => setFormData({ ...formData, budget: tier })}
                        className={`rounded-xl border py-2.5 px-3 text-xs font-bold transition-all ${
                          formData.budget === tier
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Project Details & Goals <span className="text-blue-600">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Briefly describe what you're building, target timeline, and any key tech requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f1754] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-950/20 transition-all hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 active:scale-[0.99]"
                >
                  <span>Submit Blueprint Inquiry</span>
                  <Send size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
