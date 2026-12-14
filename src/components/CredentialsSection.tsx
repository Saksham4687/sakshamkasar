"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck, Medal, Trophy } from "lucide-react";
import { ACHIEVEMENTS, CERTIFICATIONS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="relative border-b border-white/[0.06] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials & Recognition"
          title="Certifications & Achievements"
          description="Verified industry certifications in RAG & Generative AI alongside competitive engineering honors."
        />

        <div className="mt-10 grid gap-8 sm:mt-12 lg:grid-cols-12">
          {/* Certifications Column */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wider text-violet-300 uppercase">
              <BadgeCheck className="h-4 w-4" />
              Certifications
            </h3>
            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="glass-card glass-card-hover rounded-2xl p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                        <Award className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="inline-block rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                          {cert.tag}
                        </span>
                        <h4 className="mt-2 break-words text-base font-bold text-white">
                          {cert.title}
                        </h4>
                        <p className="mt-1 text-sm font-medium text-violet-300">
                          Issued by {cert.issuer}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements Column */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wider text-violet-300 uppercase">
              <Trophy className="h-4 w-4" />
              Achievements &amp; Hackathons
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {ACHIEVEMENTS.map((item, idx) => {
                const isFirst = item.rank === "1st";
                return (
                  <motion.div
                    key={item.event}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="glass-card glass-card-hover flex min-w-0 flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                            isFirst
                              ? "border-amber-400/40 bg-amber-500/15 text-amber-300"
                              : "border-violet-500/35 bg-violet-500/15 text-violet-300"
                          }`}
                        >
                          {isFirst ? (
                            <Trophy className="h-5 w-5" />
                          ) : (
                            <Medal className="h-5 w-5" />
                          )}
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${
                            isFirst
                              ? "border border-amber-400/35 bg-amber-500/15 text-amber-300"
                              : "border border-violet-500/35 bg-violet-500/15 text-violet-200"
                          }`}
                        >
                          {item.rank}
                        </span>
                      </div>
                      <h4 className="mt-4 text-base font-bold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm font-semibold text-violet-300">
                        {item.event}
                      </p>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      {item.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
