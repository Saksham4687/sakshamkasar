"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative border-b border-white/[0.06] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic Foundation"
          description="Undergraduate training in Artificial Intelligence & Data Science alongside foundational schooling."
        />

        <div className="mx-auto mt-10 max-w-4xl sm:mt-12">
          <div className="relative space-y-6 pl-5 sm:pl-10 before:absolute before:top-3 before:bottom-3 before:left-2 sm:before:left-3 before:w-px before:bg-gradient-to-b before:from-violet-500 before:via-purple-500/40 before:to-transparent">
            {EDUCATION.map((edu, index) => (
              <motion.div
                key={`${edu.level}-${edu.institution}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative min-w-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[19px] sm:-left-[34px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-violet-400 bg-[#06060b] shadow-[0_0_14px_rgba(139,92,246,0.55)]"
                >
                  <span className="h-2 w-2 rounded-full bg-violet-400" />
                </span>

                <div className="glass-card glass-card-hover min-w-0 rounded-3xl p-4 sm:p-6">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
                        <GraduationCap className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                        <span className="truncate">{edu.level}</span>
                      </div>
                      <h3 className="mt-3 break-words text-lg font-bold text-white sm:text-xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 break-words text-sm font-medium text-slate-300">
                        {edu.institution}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col gap-1 text-xs sm:items-end">
                      {edu.period ? (
                        <span className="inline-flex w-fit rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono font-semibold text-violet-200">
                          {edu.period}
                        </span>
                      ) : null}
                      <span className="inline-flex items-center gap-1.5 text-slate-400">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                        {edu.location}
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-slate-400 sm:text-sm">
                    {edu.status}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
