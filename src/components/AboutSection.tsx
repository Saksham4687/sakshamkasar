"use client";

import { motion } from "framer-motion";
import { Building2, Cloud, Cpu, Rocket } from "lucide-react";
import { ABOUT_HIGHLIGHTS, ABOUT_PARAGRAPHS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

const HIGHLIGHT_ICONS = [Cloud, Rocket, Cpu, Building2];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-white/[0.06] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Scalable Systems & Intelligent Products"
          description="Blending full-stack architecture, cloud cost engineering, and applied generative AI."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card min-w-0 rounded-3xl p-5 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-sm leading-7 text-slate-300 sm:text-base">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === 0 ? "text-base font-medium text-white sm:text-lg" : ""
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-6">
              {[
                "React",
                "Node.js",
                "Express",
                "Python",
                "JavaScript",
                "AWS",
                "Docker",
                "RAG & AI APIs",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Bento Highlights */}
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="glass-card glass-card-hover min-w-0 rounded-2xl p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-medium tracking-wider text-slate-400 uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1 text-lg font-bold text-white">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {item.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
