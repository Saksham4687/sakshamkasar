"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, MapPin, TrendingUp } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative border-b border-white/[0.06] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Engineering Journey"
          description="Delivering measurable cloud cost savings, resilient REST architectures, and applied AI systems."
        />

        <div className="mx-auto mt-10 max-w-4xl sm:mt-12">
          <div className="relative space-y-8 pl-5 sm:pl-10 before:absolute before:top-2 before:bottom-2 before:left-2 sm:before:left-3 before:w-px before:bg-gradient-to-b before:from-violet-500 before:via-purple-500/40 before:to-transparent">
            {EXPERIENCES.map((exp) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="relative min-w-0"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[19px] sm:-left-[34px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-violet-400 bg-[#06060b] shadow-[0_0_16px_rgba(139,92,246,0.65)]"
                >
                  <span className="h-2 w-2 rounded-full bg-violet-400" />
                </span>

                <div className="glass-card glass-card-hover min-w-0 rounded-3xl p-4 sm:p-6 lg:p-8">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
                        <Briefcase className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                        <span className="truncate">{exp.company}</span>
                      </div>
                      <h3 className="mt-3 break-words text-lg font-bold text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                    </div>

                    <div className="flex shrink-0 flex-col gap-1.5 text-xs text-slate-300 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 font-mono text-violet-300">
                        <Calendar className="h-3.5 w-3.5 shrink-0" />
                        {exp.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-slate-400">
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Impact Highlights */}
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {exp.achievements.map((achievement) => (
                      <div
                        key={achievement.text}
                        className="min-w-0 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5 transition-colors hover:border-violet-500/30 sm:p-4"
                      >
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                          <div className="min-w-0">
                            {achievement.metric ? (
                              <span className="mb-1.5 inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                                <TrendingUp className="h-3 w-3" />
                                {achievement.metric}
                              </span>
                            ) : null}
                            <p className="text-sm leading-relaxed text-slate-300">
                              {achievement.text}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="mb-2.5 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Technologies Used
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
